import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, phone, email, service, message } = await req.json();

  if (!name || !phone || !email || !service || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp-mail.outlook.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Peel Excavation Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO_EMAIL ?? "contracta2172@outlook.com",
    replyTo: email,
    subject: `New Quote Request — ${service} — ${name}`,
    html: `
      <h2>New Project Inquiry</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:560px">
        <tr><td><strong>Name</strong></td><td>${name}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
        <tr><td><strong>Email</strong></td><td>${email}</td></tr>
        <tr><td><strong>Service</strong></td><td>${service}</td></tr>
        <tr><td style="vertical-align:top"><strong>Details</strong></td><td>${message.replace(/\n/g, "<br>")}</td></tr>
      </table>
    `,
  });

  return NextResponse.json({ ok: true });
}
