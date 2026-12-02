import { profile } from "@/lib/portfolio";

const error = (message: string, status: number) => Response.json({ error: message }, { status });
const unavailable = "The contact form is temporarily unavailable.";
const limits = { name: 100, email: 254, subject: 140, message: 4000 } as const;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return error("Please submit the contact form from this page.", 415);
  }
  if (Number(request.headers.get("content-length")) > 24_000) {
    return error("Please shorten your message.", 413);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 24_000) return error("Please shorten your message.", 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    body = parsed as Record<string, unknown>;
  } catch {
    return error("Please check your form and try again.", 400);
  }

  const fields = Object.entries(limits).map(([key, limit]) => {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    return value.length > 0 && value.length <= limit ? value : "";
  });
  const [name, email, subject, message] = fields;
  if (body.website || fields.some((field) => !field) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || /[\r\n]/.test(subject)) {
    return error("Please enter a valid name, email, subject, and message.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return error(unavailable, 503);

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || profile.email],
        reply_to: email,
        subject: "[Portfolio] " + subject,
        text: "From: " + name + " <" + email + ">\n\n" + message,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sent.ok) return error("Couldn’t send your message. Please try again later.", 502);
    return Response.json({ sent: true });
  } catch {
    return error("Couldn’t send your message. Please try again later.", 502);
  }
}
