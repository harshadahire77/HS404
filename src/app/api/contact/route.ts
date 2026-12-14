import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  service: z.string().min(1).max(100),
  budget: z.string().max(100).optional(),
  details: z.string().trim().min(1).max(5000),
  website: z.string().max(100).optional(),
});

export async function POST(req: Request) {
  try {
    const origin = req.headers.get("origin");

    if (origin && origin !== new URL(req.url).origin) {
      return NextResponse.json(
        { message: "Invalid request origin." },
        { status: 403 }
      );
    }

    const raw = await req.text();

    if (raw.length > 20000) {
      return NextResponse.json(
        { message: "Enquiry too long." },
        { status: 413 }
      );
    }

    const parsed = schema.safeParse(JSON.parse(raw));

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check the enquiry fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;

    if (d.website) {
      return NextResponse.json(
        { message: "Unable to accept enquiry." },
        { status: 400 }
      );
    }

    const {
      RESEND_API_KEY,
      CONTACT_FROM_EMAIL,
      CONTACT_TO_EMAIL,
    } = process.env;

    if (
      !RESEND_API_KEY ||
      !CONTACT_FROM_EMAIL ||
      !CONTACT_TO_EMAIL
    ) {
      return NextResponse.json(
        {
          message:
            "Email delivery is not configured. Download your brief instead.",
        },
        { status: 503 }
      );
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: d.email,
          subject: "New HS404 project enquiry",

          text: `
Name: ${d.name}
Email: ${d.email}
Service: ${d.service}
Budget: ${d.budget || "Not specified"}
Details: ${d.details}
          `,
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            "Email could not be delivered. Download your brief instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "Enquiry submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "Unable to process enquiry. Download your brief instead.",
      },
      { status: 400 }
    );
  }
}