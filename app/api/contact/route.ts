import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { profile } from "@/data/portfolio";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a name, email, and message." }, { status: 400 });
  }

  const body = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
  const name = text(body.name, 120);
  const email = text(body.email, 160);
  const message = text(body.message, 4000);
  const permission = body.permission === true;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!permission) {
    return NextResponse.json(
      { error: "Permission to contact you at this email address is required." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return NextResponse.json(
      { error: "Mail is not configured yet. Add the SMTP settings, then try again." },
      { status: 503 },
    );
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || user,
      to: process.env.CONTACT_TO || profile.email,
      replyTo: email,
      subject: `Portfolio note from ${name}`,
      text: [`From: ${name} <${email}>`, "", message].join("\n"),
    });
  } catch {
    return NextResponse.json(
      { error: "The note could not be sent. Check the SMTP settings and try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
