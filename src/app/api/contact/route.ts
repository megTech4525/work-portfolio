import nodemailer from "nodemailer";
import { profile } from "@/data/profile";

export const runtime = "nodejs";

// Simple in-memory limit: 5 messages per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field (named so browsers won't autofill it).
  if (typeof body.bot_trap_x7 === "string" && body.bot_trap_x7.trim() !== "") {
    console.warn("[contact] honeypot triggered, message dropped");
    return Response.json({ ok: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);

  if (!name || !email || !message) {
    return Response.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json({ error: "Your message is a bit short. Add a little more detail." }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("[contact] GMAIL_USER / GMAIL_APP_PASSWORD are not set in .env.local");
    return Response.json(
      { error: "The message service isn't configured yet. Please email me directly." },
      { status: 500 },
    );
  }

  const to = process.env.CONTACT_TO || profile.email;
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

  try {
    // Plain-text only, personal-looking subject, no links or marketing-style HTML.
    // When you hit Reply, the quoted text then looks like a normal conversation,
    // which keeps your replies out of the recipient's spam folder.
    await transporter.sendMail({
      from: { name: profile.name, address: user },
      to,
      replyTo: { name: name.replace(/["<>]/g, ""), address: email },
      subject: `Portfolio enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `${message}\n\n--\n${name}\n${email}`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json({ error: "Sorry, the message couldn't be sent. Please try again or email me directly." }, { status: 502 });
  }
}
