import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactMessage = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const badRequest = () =>
  NextResponse.json({ error: "Please check the submitted details." }, { status: 400 });

export async function POST(request: NextRequest) {
  let body: ContactMessage;

  try {
    body = await request.json();
  } catch {
    return badRequest();
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return badRequest();
  }

  // Silently accept honeypot submissions without sending an email.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return badRequest();
  }

  const name = body.name.trim().replace(/[\r\n]+/g, " ");
  const email = body.email.trim();
  const message = body.message.trim();

  if (
    name.length < 1 ||
    name.length > 120 ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    message.length < 1 ||
    message.length > 4000
  ) {
    return badRequest();
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const contactEmail = process.env.PORTFOLIO_CONTACT_EMAIL;

  if (!gmailUser || !gmailAppPassword || !contactEmail) {
    return NextResponse.json(
      { error: "The contact form is not configured yet. Please email me directly." },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `Anurag Kumar Portfolio <${gmailUser}>`,
      to: contactEmail,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    console.error("Unable to send portfolio contact email.");
    return NextResponse.json(
      { error: "The message could not be sent. Please email me directly." },
      { status: 502 }
    );
  }
}
