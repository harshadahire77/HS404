
import { z } from "zod";
import { randomUUID } from "node:crypto";

import {
  db,
  eq,
  identity,
  onlyAdmin,
  ownProject,
  snapshot,
  errorResponse,
  fail,
  sameOrigin,
  supa,
  razor,
  reconcile,
  paymentMode,
  type InvoiceRecord,
} from "@/lib/hs404-workspace/server";

import {
  taskStates,
  ticketStates,
  type Row,
} from "@/lib/hs404-workspace/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ==========================================
// VALIDATION
// ==========================================

const uuid = z.uuid();

const str = (n: number) =>
  z.string().trim().min(1).max(n);

const amount = z
  .number()
  .int()
  .min(100)
  .max(100000000);

const date = z.iso.date().nullable();

const bodySchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("quote"),
    projectId: uuid,
    amount,
    scope: str(5000),
    timeline: str(200),
  }),

  z.object({
    action: z.literal("decide"),
    projectId: uuid,
    decision: z.enum(["Accepted", "Rejected"]),
    version: z.iso.datetime({ offset: true }),
  }),

  z.object({
    action: z.literal("stage"),
    projectId: uuid,
    stage: z.enum([
      "Approved",
      "Design",
      "Development",
      "Testing",
      "Delivered",
      "Closed",
    ]),
    progress: z.number().int().min(0).max(100),
  }),

  z.object({
    action: z.literal("task"),
    projectId: uuid,
    title: str(200),
    assignee: z.string().trim().max(100),
    due: date,
  }),

  z.object({
    action: z.literal("taskState"),
    projectId: uuid,
    id: uuid,
    status: z.enum(taskStates),
  }),

  z.object({
    action: z.literal("message"),
    projectId: uuid,
    body: str(4000),
  }),

  z.object({
    action: z.literal("ticket"),
    projectId: uuid,
    subject: str(200),
    body: str(4000),
  }),

  z.object({
    action: z.literal("ticketReply"),
    projectId: uuid,
    id: uuid,
    status: z.enum(ticketStates),
    reply: z.string().trim().max(4000),
  }),

  z.object({
    action: z.literal("invoice"),
    projectId: uuid,
    amount,
    description: str(300),
    due: date,
  }),

  z.object({
    action: z.literal("pay"),
    projectId: uuid,
    id: uuid,
  }),

  z.object({
    action: z.literal("checkPayment"),
    projectId: uuid,
    id: uuid,
  }),

  z.object({
    action: z.literal("feedback"),
    projectId: uuid,
    rating: z.number().int().min(1).max(5),
    body: str(2000),
  }),

  z.object({
    action: z.literal("markRead"),
  }),
]);

// ==========================================
// PRIVATE FILE STORAGE
// ==========================================

const bucket = "/storage/v1/object";

const safePath = (p: string) =>
  p.split("/").map(encodeURIComponent).join("/");

// ==========================================
// CHECK RECORD OWNERSHIP
// ==========================================

async function child<T extends Row>(
  table: string,
  id: string,
  projectId: string
) {
  const rows = await db<T[]>(table, {
    id: eq(id),
    project_id: eq(projectId),
  });

  if (!rows[0]) {
    fail(404, "Record not found.");
  }

  return rows[0];
}

// ==========================================
// GET: DASHBOARD DATA AND FILE DOWNLOADS
// ==========================================

export async function GET(req: Request) {
  try {
    const u = await identity();

    const file = new URL(
      req.url
    ).searchParams.get("file");

    if (file) {
      const parsed = uuid.safeParse(file);

      if (!parsed.success) {
        fail(400, "Invalid file ID.");
      }

      const id = parsed.data;

      const rows = await db<
        (Row & {
          name: string;
          object_path: string;
        })[]
      >("hs_files", {
        id: eq(id),
      });

      const f = rows[0];

      if (!f) {
        fail(404, "File not found.");
      }

      await ownProject(u, f.project_id);

      const res = await supa(
        `${bucket}/authenticated/hs404-workspace/${safePath(
          f.object_path
        )}`
      );

      if (!res.ok) {
        fail(404, "File is unavailable.");
      }

      return new Response(res.body, {
        headers: {
          "Content-Type": "application/octet-stream",

          "Content-Disposition":
            `attachment; filename*=UTF-8''${encodeURIComponent(
              f.name
            ).replace(/'/g, "%27")}`,

          "X-Content-Type-Options": "nosniff",

          "Cache-Control": "private, no-store",
        },
      });
    }

    return Response.json(await snapshot(u), {
      headers: {
        "Cache-Control": "private, no-store",
      },
    });

  } catch (e) {
    return errorResponse(e);
  }
}

// ==========================================
// POST: WORKSPACE ACTIONS
// ==========================================

export async function POST(req: Request) {
  try {
    sameOrigin(req);

    const u = await identity();

    const length = Number(
      req.headers.get("content-length") || 0
    );

    if (length > 4200000) {
      fail(413, "Request exceeds upload limit.");
    }

    // ======================================
    // PROJECT FILE UPLOAD
    // ======================================

    if (
      req.headers
        .get("content-type")
        ?.includes("multipart/form-data")
    ) {
      const data = await req.formData();

      const parsed = uuid.safeParse(
        data.get("projectId")
      );

      if (!parsed.success) {
        fail(400, "Invalid project.");
      }

      const project = await ownProject(
        u,
        parsed.data
      );

      const file = data.get("file");

      if (
        !(file instanceof File) ||
        file.size < 1 ||
        file.size > 4000000
      ) {
        fail(400, "Choose a file up to 4 MB.");
      }

      const name = file.name
        .replace(/[\\/\u0000-\u001f]/g, "_")
        .slice(0, 150);

      if (
        !/\.(pdf|png|jpe?g|webp|txt|csv|zip|docx|xlsx|pptx)$/i.test(
          name
        )
      ) {
        fail(400, "Unsupported file type.");
      }

      const path =
        `${project.id}/${randomUUID()}`;

      const res = await supa(
        `${bucket}/hs404-workspace/${path}`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/octet-stream",

            "x-upsert": "false",
          },

          body: await file.arrayBuffer(),
        }
      );

      if (!res.ok) {
        fail(502, "Upload failed.");
      }

      try {
        await db("hs_files", {}, "POST", {
          project_id: project.id,
          uploader_id: u.id,
          name,
          object_path: path,
          size: file.size,
        });

      } catch (e) {
        await supa(
          `${bucket}/hs404-workspace`,
          {
            method: "DELETE",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              prefixes: [path],
            }),
          }
        ).catch(() => null);

        throw e;
      }

      return Response.json({
        message: "File uploaded.",
      });
    }

    // ======================================
    // REQUEST VALIDATION
    // ======================================

    const raw = await req.text();

    if (raw.length > 25000) {
      fail(413, "Request too long.");
    }

    let json: unknown;

    try {
      json = JSON.parse(raw);

    } catch {
      fail(400, "Invalid JSON.");
    }

    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      fail(400, "Check the required fields.");
    }

    const a = parsed.data;

    const now = new Date().toISOString();

    // ======================================
    // NOTIFICATIONS
    // ======================================

    if (a.action === "markRead") {
      await db(
        "rpc/hs_mark_read",
        {},
        "POST",
        {
          p_user: u.id,
        }
      );

      return Response.json({
        message: "Notifications marked as read.",
      });
    }

    // Verify access before changing a project.

    const p = await ownProject(
      u,
      a.projectId
    );

    switch (a.action) {

      // ====================================
      // CREATE QUOTATION - ADMIN
      // ====================================

      case "quote": {
        onlyAdmin(u);

        await db(
          "rpc/hs_quote_offer",
          {},
          "POST",
          {
            p_id: p.id,
            p_amount: a.amount,
            p_scope: a.scope,
            p_timeline: a.timeline,
          }
        );

        break;
      }

      // ====================================
      // ACCEPT / REJECT QUOTATION - CLIENT
      // ====================================

      case "decide": {
        if (u.admin) {
          fail(
            403,
            "Only the client can approve a quote."
          );
        }

        await db(
          "rpc/hs_quote_decide",
          {},
          "POST",
          {
            p_id: p.id,
            p_user: u.id,
            p_decision: a.decision,
            p_version: a.version,
          }
        );

        break;
      }

      // ====================================
      // UPDATE PROJECT PROGRESS - ADMIN
      // ====================================

      case "stage": {
        onlyAdmin(u);

        if (
          ![
            "Approved",
            "Design",
            "Development",
            "Testing",
            "Delivered",
          ].includes(p.stage)
        ) {
          fail(
            409,
            "Accept the quotation first."
          );
        }

        if (
          a.stage === "Closed" &&
          p.stage !== "Delivered"
        ) {
          fail(
            409,
            "Deliver the project before closing it."
          );
        }

        await db(
          "hs_projects",

          {
            id: eq(p.id),
            stage: eq(p.stage),
          },

          "PATCH",

          {
            stage: a.stage,

            progress: [
              "Delivered",
              "Closed",
            ].includes(a.stage)
              ? 100
              : Math.min(a.progress, 99),

            updated_at: now,
          }
        );

        break;
      }

      // ====================================
      // CREATE PROJECT TASK - ADMIN
      // ====================================

      case "task": {
        onlyAdmin(u);

        await db(
          "hs_tasks",
          {},
          "POST",
          {
            project_id: p.id,
            title: a.title,
            assignee: a.assignee,
            due_date: a.due,
          }
        );

        break;
      }

      // ====================================
      // UPDATE TASK STATUS - ADMIN
      // ====================================

      case "taskState": {
        onlyAdmin(u);

        await child(
          "hs_tasks",
          a.id,
          p.id
        );

        await db(
          "hs_tasks",

          {
            id: eq(a.id),
            project_id: eq(p.id),
          },

          "PATCH",

          {
            status: a.status,
            updated_at: now,
          }
        );

        break;
      }

      // ====================================
      // SEND MESSAGE
      // ====================================

      case "message": {
        await db(
          "hs_messages",
          {},
          "POST",
          {
            project_id: p.id,
            sender_id: u.id,

            sender_role: u.admin
              ? "Admin"
              : "Client",

            body: a.body,
          }
        );

        break;
      }

      // ====================================
      // CREATE SUPPORT TICKET - CLIENT
      // ====================================

      case "ticket": {
        if (u.admin) {
          fail(
            403,
            "Only clients open support tickets."
          );
        }

        await db(
          "hs_tickets",
          {},
          "POST",
          {
            project_id: p.id,
            subject: a.subject,
            body: a.body,
          }
        );

        break;
      }

      // ====================================
      // REPLY TO SUPPORT TICKET - ADMIN
      // ====================================

      case "ticketReply": {
        onlyAdmin(u);

        await child(
          "hs_tickets",
          a.id,
          p.id
        );

        await db(
          "hs_tickets",

          {
            id: eq(a.id),
            project_id: eq(p.id),
          },

          "PATCH",

          {
            status: a.status,
            reply: a.reply,
            updated_at: now,
          }
        );

        break;
      }

      // ====================================
      // GENERATE INVOICE - ADMIN
      // ====================================

      case "invoice": {
        onlyAdmin(u);

        await db(
          "rpc/hs_invoice_issue",
          {},
          "POST",
          {
            p_id: p.id,
            p_amount: a.amount,
            p_description: a.description,
            p_due: a.due,
          }
        );

        break;
      }

      // ====================================
      // ONLINE PAYMENT AND VERIFICATION
      // ====================================

      case "pay":
      case "checkPayment": {
        let inv = await child<InvoiceRecord>(
          "hs_invoices",
          a.id,
          p.id
        );

        if (inv.status === "Paid") {
          return Response.json({
            message: "Payment already verified.",
          });
        }

        if (
          u.admin &&
          a.action === "pay"
        ) {
          fail(
            403,
            "Only the client can pay."
          );
        }

        const mode = paymentMode();

        if (mode === "disabled") {
          fail(
            503,
            "Payments are not configured."
          );
        }

        if (!inv.payment_mode) {
          if (a.action === "checkPayment") {
            return Response.json({
              message: "No payment initiated yet.",
            });
          }

          await db(
            "hs_invoices",

            {
              id: eq(inv.id),
              payment_mode: "is.null",
            },

            "PATCH",

            {
              payment_mode: mode,
            }
          );

          inv = await child<InvoiceRecord>(
            "hs_invoices",
            a.id,
            p.id
          );
        }

        if (inv.payment_mode !== mode) {
          fail(
            409,
            "This invoice belongs to a different payment environment."
          );
        }

        let link;

        if (inv.provider_id) {
          link = await razor(
            "payment_links/" +
            encodeURIComponent(inv.provider_id)
          );

        } else {
          const found = await razor(
            "payment_links?reference_id=" +
            encodeURIComponent(inv.id)
          );

          link = found.payment_links?.find(
            (x: { reference_id: string }) =>
              x.reference_id === inv.id
          );

          if (
            !link &&
            a.action === "pay"
          ) {
            try {
              link = await razor(
                "payment_links",
                "POST",
                {
                  amount: inv.amount,

                  currency: "INR",

                  accept_partial: false,

                  reference_id: inv.id,

                  description:
                    `HS404 ${inv.code}`,

                  notify: {
                    sms: false,
                    email: false,
                  },

                  reminder_enable: false,
                }
              );

            } catch (e) {
              const retry = await razor(
                "payment_links?reference_id=" +
                encodeURIComponent(inv.id)
              );

              link = retry.payment_links?.find(
                (x: {
                  reference_id: string;
                }) =>
                  x.reference_id === inv.id
              );

              if (!link) {
                throw e;
              }
            }
          }
        }

        if (!link) {
          return Response.json({
            message: "No payment initiated yet.",
          });
        }

        if (await reconcile(inv, link)) {
          return Response.json({
            message: "Payment verified.",
          });
        }

        if (link.status !== "created") {
          fail(
            409,
            "Payment link is not payable. Contact HS404 support."
          );
        }

        const url = new URL(link.short_url);

        if (
          url.protocol !== "https:" ||
          ![
            "rzp.io",
            "razorpay.com",
            "rzp.in",
          ].some(
            (d) =>
              url.hostname === d ||
              url.hostname.endsWith("." + d)
          )
        ) {
          fail(
            502,
            "Unexpected payment link."
          );
        }

        await db(
          "hs_invoices",

          {
            id: eq(inv.id),
            status: "eq.Unpaid",
          },

          "PATCH",

          {
            provider_id: link.id,
            payment_url: url.href,
            updated_at: now,
          }
        );

        return Response.json({
          message: "Payment pending.",

          ...(a.action === "pay"
            ? {
                paymentUrl: url.href,
              }
            : {}),
        });
      }

      // ====================================
      // CLIENT FEEDBACK
      // ====================================

      case "feedback": {
        if (
          u.admin ||
          ![
            "Delivered",
            "Closed",
          ].includes(p.stage)
        ) {
          fail(
            403,
            "Feedback is available after delivery."
          );
        }

        await db(
          "hs_feedback",
          {},
          "POST",
          {
            project_id: p.id,
            rating: a.rating,
            body: a.body,
          }
        );

        break;
      }
    }

    // ======================================
    // SUCCESS RESPONSE
    // ======================================

    return Response.json({
      message: "Saved successfully.",
    });

  } catch (e) {
    return errorResponse(e);
  }
}
