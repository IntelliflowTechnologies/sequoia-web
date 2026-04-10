import { NextRequest, NextResponse } from "next/server";

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
}

function validate(body: unknown): body is ContactPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" && b.name.trim().length > 0 &&
    typeof b.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.message === "string" && b.message.trim().length > 0
  );
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!validate(body)) {
    return NextResponse.json(
      { error: "Missing required fields: name, email, message" },
      { status: 422 }
    );
  }

  const payload = body as ContactPayload;

  /* ─── Email delivery ────────────────────────────────────────────────────
   * Configure one of the options below and remove the placeholder block.
   *
   * Option A — Resend (recommended):
   *   1. npm install resend
   *   2. Set RESEND_API_KEY in .env.local
   *   3. Uncomment the Resend block below.
   *
   * Option B — Nodemailer (SMTP):
   *   1. npm install nodemailer
   *   2. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env.local
   *   3. Uncomment the Nodemailer block below.
   * ──────────────────────────────────────────────────────────────────── */

  // ── Option A: Resend ──────────────────────────────────────────────────
  // import { Resend } from "resend";
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // const { error } = await resend.emails.send({
  //   from: "Sequoia Website <no-reply@sequoialandscapesolutions.com>",
  //   to: "info@sequoialandscapesolutions.com",
  //   subject: `New project enquiry from ${payload.name}`,
  //   html: buildHtml(payload),
  // });
  // if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // ── Option B: Nodemailer ──────────────────────────────────────────────
  // import nodemailer from "nodemailer";
  // const transporter = nodemailer.createTransport({
  //   host: process.env.SMTP_HOST,
  //   port: Number(process.env.SMTP_PORT ?? 587),
  //   secure: false,
  //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  // });
  // await transporter.sendMail({
  //   from: `"Sequoia Website" <${process.env.SMTP_USER}>`,
  //   to: "info@sequoialandscapesolutions.com",
  //   subject: `New project enquiry from ${payload.name}`,
  //   html: buildHtml(payload),
  // });

  // ── Placeholder (remove once email is configured) ─────────────────────
  console.log("[Contact Form Submission]", {
    name: payload.name,
    email: payload.email,
    phone: payload.phone ?? "—",
    service: payload.service ?? "—",
    budget: payload.budget ?? "—",
    message: payload.message,
    receivedAt: new Date().toISOString(),
  });
  // ─────────────────────────────────────────────────────────────────────

  return NextResponse.json({ success: true }, { status: 200 });
}

function buildHtml(p: ContactPayload): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>New Enquiry</title></head>
<body style="font-family:Georgia,serif;max-width:600px;margin:0 auto;padding:24px;color:#0d150d;">
  <h1 style="font-size:1.5rem;font-weight:300;border-bottom:1px solid #e2ddd4;padding-bottom:12px;">
    New Project Enquiry — Sequoia Landscape Solutions
  </h1>
  <table style="width:100%;border-collapse:collapse;margin-top:20px;">
    ${row("Name", p.name)}
    ${row("Email", `<a href="mailto:${p.email}" style="color:#4d6e44;">${p.email}</a>`)}
    ${p.phone ? row("Phone", `<a href="tel:${p.phone}" style="color:#4d6e44;">${p.phone}</a>`) : ""}
    ${p.service ? row("Service", p.service.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())) : ""}
    ${p.budget ? row("Budget", p.budget) : ""}
    ${row("Message", `<p style="white-space:pre-wrap;margin:0;">${escHtml(p.message)}</p>`)}
  </table>
  <p style="margin-top:32px;font-size:0.75rem;color:#9c9488;">
    Received at ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST<br/>
    Sequoia Landscape Solutions — info@sequoialandscapesolutions.com
  </p>
</body>
</html>`;
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:10px 0;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:#9c9488;vertical-align:top;width:120px;">${label}</td>
      <td style="padding:10px 0 10px 16px;font-size:0.95rem;font-weight:300;">${value}</td>
    </tr>
    <tr><td colspan="2" style="height:1px;background:#e2ddd4;"></td></tr>`;
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
