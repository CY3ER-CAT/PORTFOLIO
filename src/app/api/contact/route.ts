import { contactRequestSchema, fieldErrors } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/config/site";

const MAX_BODY = 12_000;
const MIN_FILL_MS = 3_000;

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/**
 * Contact endpoint. Defences: same-origin check, content-type + size limits,
 * schema validation, honeypot, minimum fill time and per-IP rate limiting.
 * Delivery uses the Resend REST API when RESEND_API_KEY and CONTACT_TO_EMAIL
 * are set; otherwise responds 503 "not_configured" so the UI offers email.
 */
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ error: "forbidden" }, 403);
  if (!req.headers.get("content-type")?.includes("application/json")) return json({ error: "unsupported_media_type" }, 415);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const limited = rateLimit(`contact:${ip}`);
  if (!limited.ok) return json({ error: "rate_limited" }, 429, { "Retry-After": String(limited.retryAfter) });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ error: "payload_too_large" }, 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) return json({ error: "validation", fields: fieldErrors(parsed.error) }, 422);
  const { name, email, subject, message, website, startedAt } = parsed.data;

  // Bots: filled honeypot or impossibly fast submission → pretend success, drop silently.
  if (website || Date.now() - startedAt < MIN_FILL_MS) return json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  if (!key || !to) return json({ error: "not_configured" }, 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "CY3ER-CAT Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject.replace(/[\r\n]+/g, " ")}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return json({ error: "delivery_failed" }, 502);
    return json({ ok: true });
  } catch {
    return json({ error: "delivery_failed" }, 502);
  }
}
