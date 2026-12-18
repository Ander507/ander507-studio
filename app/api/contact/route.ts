import { NextResponse } from "next/server";

/** Discord user pinged above each new contact message. */
const NOTIFY_USER_ID = "1118073170499473431";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// Best-effort burst protection within one warm server instance.
const windowMs = 60_000;
const attempts = new Map<string, { count: number; until: number }>();

function retryAfter(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  // Fixed windows expire in insertion order.
  for (const [key, entry] of attempts) {
    if (entry.until > now) break;
    attempts.delete(key);
  }
  const entry = attempts.get(ip);
  if (entry) {
    if (entry.count >= 3) return Math.ceil((entry.until - now) / 1000);
    entry.count++;
  } else {
    if (attempts.size >= 10000) return 60;
    attempts.set(ip, { count: 1, until: now + windowMs });
  }
  return 0;
}

// Forwards contact form submissions to a Discord channel via webhook.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = text(body.name);
  const email = text(body.email);
  const subject = text(body.subject);
  const message = text(body.message);

  // Honeypot field: bots fill it, people never see it. Pretend it worked.
  if (text(body.website)) {
    return NextResponse.json({ success: true });
  }

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ error: "Message is too long (max 5000 characters)." }, { status: 400 });
  }

  const webhookUrl = process.env.DISCORD_CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("Contact form: DISCORD_CONTACT_WEBHOOK_URL is not set.");
    return NextResponse.json({ error: "Contact form is not configured yet." }, { status: 500 });
  }

  const wait = retryAfter(request);
  if (wait) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": String(wait) } },
    );
  }

  try {
    const attach = message.length > 1900;
    const payload = JSON.stringify({
      content: "<@" + NOTIFY_USER_ID + ">",
      allowed_mentions: { parse: [], users: [NOTIFY_USER_ID] },
      embeds: [{
        title: subject ? "Contact: " + subject.slice(0, 200) : "New contact message",
        color: 0xec4899,
        description: attach ? "See attached message.txt" : message,
        fields: [
          { name: "Name", value: name.slice(0, 256), inline: true },
          { name: "Email", value: email.slice(0, 256), inline: true },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "ander507.dev contact form" },
      }],
    });
    const data = new FormData();
    data.set("payload_json", payload);
    if (attach) data.set("files[0]", new Blob([message], { type: "text/plain" }), "message.txt");

    const response = await fetch(webhookUrl, {
      method: "POST",
      ...(attach ? { body: data } : { body: payload, headers: { "Content-Type": "application/json" } }),
    });

    if (!response.ok) {
      console.error("Contact form: Discord responded", response.status, await response.text());
      throw new Error("Failed to deliver message");
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 });
  }
}
