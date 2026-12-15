
import "server-only";

import { auth, currentUser } from "@clerk/nextjs/server";

import type { Project, Workspace } from "./types";

// ==========================================
// ERROR HANDLING
// ==========================================

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export function fail(
  status: number,
  message: string
): never {
  throw new HttpError(status, message);
}

export function errorResponse(e: unknown) {
  if (e instanceof HttpError) {
    return Response.json(
      { message: e.message },
      { status: e.status }
    );
  }

  console.error(
    "HS404 workspace operation failed",
    e instanceof Error ? e.name : "Unknown"
  );

  return Response.json(
    {
      message:
        "Workspace operation failed. Check server configuration or retry.",
    },
    { status: 500 }
  );
}

// ==========================================
// REQUEST SECURITY
// ==========================================

export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");

  const allowed =
    process.env.HS404_APP_ORIGIN ||
    new URL(req.url).origin;

  if (origin && origin !== allowed) {
    fail(403, "Invalid request origin.");
  }
}

// ==========================================
// CLERK AUTHENTICATION
// ==========================================

export function isAdmin(id: string) {
  return (process.env.HS404_ADMIN_USER_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .includes(id);
}

export async function identity() {
  const { userId } = await auth();

  if (!userId) {
    fail(401, "Please sign in.");
  }

  return {
    id: userId,
    admin: isAdmin(userId),
  };
}

export function onlyAdmin(u: {
  admin: boolean;
}) {
  if (!u.admin) {
    fail(403, "Admin access required.");
  }
}

// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

function config() {
  const url = process.env.SUPABASE_URL?.replace(
    /\/$/,
    ""
  );

  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    fail(503, "Supabase is not configured.");
  }

  return { url, key };
}

// ==========================================
// SUPABASE API CONNECTION
// ==========================================

export async function supa(
  path: string,
  init: RequestInit = {}
) {
  const { url, key } = config();

  const headers = new Headers(init.headers);

  headers.set("apikey", key);

  if (!key.startsWith("sb_secret_")) {
    headers.set("Authorization", `Bearer ${key}`);
  }

  return fetch(url + path, {
    ...init,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
}

// ==========================================
// DATABASE OPERATIONS
// ==========================================

export async function db<T = unknown>(
  table: string,
  params: Record<string, string> = {},
  method = "GET",
  body?: unknown
): Promise<T> {
  const qs = new URLSearchParams(params).toString();

  const res = await supa(
    `/rest/v1/${table}${qs ? "?" + qs : ""}`,
    {
      method,

      headers: {
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },

      body:
        body === undefined
          ? undefined
          : JSON.stringify(body),
    }
  );

  if (!res.ok) {
    console.error(
      "Supabase operation",
      table,
      res.status
    );

    if (res.status === 409 || res.status === 400) {
      fail(
        409,
        "Record changed or the requested operation is not permitted. Refresh and check the project state."
      );
    }

    fail(
      502,
      "Database request failed. Check schema and permissions."
    );
  }

  const text = await res.text();

  return (text ? JSON.parse(text) : null) as T;
}

export function eq(v: string) {
  return "eq." + v;
}

// ==========================================
// CLIENT PROJECT OWNERSHIP
// ==========================================

export async function ownProject(
  u: {
    id: string;
    admin: boolean;
  },
  id: string
) {
  const rows = await db<Project[]>(
    "hs_projects",
    {
      id: eq(id),

      ...(!u.admin
        ? { client_id: eq(u.id) }
        : {}),
    }
  );

  if (!rows[0]) {
    fail(404, "Project not found.");
  }

  return rows[0];
}

// ==========================================
// CONNECT ENQUIRIES TO VERIFIED CLIENT
// ==========================================

export async function claimEnquiries(
  id: string
) {
  const user = await currentUser();

  if (!user || user.id !== id) {
    return;
  }

  const verified = user.emailAddresses
    .filter(
      (e) => e.verification?.status === "verified"
    )
    .map((e) =>
      e.emailAddress.trim().toLowerCase()
    );

  for (const email of verified) {
    await db(
      "hs_projects",

      {
        client_id: "is.null",
        email: eq(email),
      },

      "PATCH",

      {
        client_id: id,
      }
    );
  }
}

// ==========================================
// WORKSPACE DASHBOARD DATA
// ==========================================

export async function snapshot(
  u: {
    id: string;
    admin: boolean;
  }
): Promise<Workspace> {
  const projects = await db<Project[]>(
    "hs_projects",
    {
      ...(!u.admin
        ? { client_id: eq(u.id) }
        : {}),

      order: "created_at.desc",

      limit: "100",
    }
  );

  const filter = projects.length
    ? `in.(${projects.map((p) => p.id).join(",")})`
    : null;

  const read = async <T>(
    table: string,
    select = "*"
  ): Promise<T[]> => {
    return filter
      ? db<T[]>(table, {
          project_id: filter,
          select,
          order: "created_at.desc",
          limit: "500",
        })
      : [];
  };

  const [
    quotes,
    tasks,
    messages,
    files,
    tickets,
    invoices,
    feedback,
    readState,
  ] = await Promise.all([
    read<Workspace["quotes"][number]>(
      "hs_quotes"
    ),

    read<Workspace["tasks"][number]>(
      "hs_tasks"
    ),

    read<Workspace["messages"][number]>(
      "hs_messages"
    ),

    read<Workspace["files"][number]>(
      "hs_files",
      "id,project_id,name,size,uploader_id,created_at"
    ),

    read<Workspace["tickets"][number]>(
      "hs_tickets"
    ),

    read<Workspace["invoices"][number]>(
      "hs_invoices",
      "id,project_id,code,description,amount,due_date,status,paid_at,payment_mode,created_at,updated_at"
    ),

    read<Workspace["feedback"][number]>(
      "hs_feedback"
    ),

    db<{ read_at: string }[]>(
      "hs_read_state",
      {
        user_id: eq(u.id),
      }
    ),
  ]);

  return {
    role: u.admin ? "Admin" : "Client",

    userId: u.id,

    projects,

    quotes,

    tasks,

    messages,

    files,

    tickets,

    invoices,

    feedback,

    readAt:
      readState[0]?.read_at || "1970-01-01",

    paymentMode: paymentMode(),
  };
}

// ==========================================
// RAZORPAY PAYMENT CONFIGURATION
// ==========================================

export function paymentMode() {
  const key =
    process.env.RAZORPAY_KEY_ID || "";

  return !process.env.RAZORPAY_KEY_SECRET ||
    !process.env.RAZORPAY_WEBHOOK_SECRET
    ? "disabled"
    : key.startsWith("rzp_test_")
      ? "test"
      : key.startsWith("rzp_live_")
        ? "live"
        : "disabled";
}

// ==========================================
// RAZORPAY API
// ==========================================

export async function razor(
  path: string,
  method = "GET",
  body?: unknown
) {
  if (paymentMode() === "disabled") {
    fail(503, "Payments are not configured.");
  }

  const response = await fetch(
    "https://api.razorpay.com/v1/" + path,

    {
      method,

      headers: {
        Authorization:
          "Basic " +
          Buffer.from(
            `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
          ).toString("base64"),

        "Content-Type": "application/json",
      },

      body: body
        ? JSON.stringify(body)
        : undefined,

      cache: "no-store",

      signal: AbortSignal.timeout(20000),
    }
  );

  if (!response.ok) {
    fail(
      502,
      "Payment provider request failed. Do not retry payment if already debited; contact support."
    );
  }

  return response.json();
}

// ==========================================
// INVOICE DATABASE TYPE
// ==========================================

export type InvoiceRecord =
  Workspace["invoices"][number] & {
    provider_id: string | null;
    payment_url: string | null;
  };

// ==========================================
// SECURE PAYMENT VERIFICATION
// ==========================================

export async function reconcile(
  inv: InvoiceRecord,

  link: {
    id: string;
    reference_id: string;
    currency: string;
    amount: number;
    amount_paid: number;
    status: string;
  }
) {
  if (inv.payment_mode !== paymentMode()) {
    fail(409, "Payment environment mismatch.");
  }

  if (
    link.reference_id !== inv.id ||
    link.currency !== "INR" ||
    link.amount !== inv.amount ||
    (
      inv.provider_id &&
      inv.provider_id !== link.id
    )
  ) {
    fail(
      409,
      "Payment reference or amount mismatch."
    );
  }

  if (
    link.status === "paid" &&
    link.amount_paid === inv.amount
  ) {
    await db(
      "hs_invoices",

      {
        id: eq(inv.id),
        status: "eq.Unpaid",
      },

      "PATCH",

      {
        provider_id: link.id,
        status: "Paid",
        paid_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
    );

    return true;
  }

  return false;
}
