import "server-only";
import { rateLimit } from "@/lib/rate-limit";

export function jsonOk(message: string) {
  return Response.json({ ok: true, message });
}

export function jsonFail(message: string, status: number, fieldErrors?: Record<string, string>) {
  return Response.json({ ok: false, message, fieldErrors: fieldErrors ?? {} }, { status });
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  return ip.slice(0, 80);
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function spamMessage(form: FormData) {
  const honeypot = String(form.get("fax_number") ?? "").trim();
  if (honeypot) return "The submission could not be accepted.";

  const started = Number(form.get("form_started_at"));
  if (!Number.isFinite(started)) return "The submission could not be accepted.";

  const elapsed = Date.now() - started;
  if (elapsed < 1500 || elapsed > 12 * 60 * 60 * 1000) {
    return "The submission could not be accepted.";
  }

  return null;
}

export function guardForm(request: Request, bucket: string, form: FormData) {
  if (!sameOrigin(request)) {
    return jsonFail("The submission was rejected.", 403);
  }

  const limit = rateLimit(`${bucket}:${clientKey(request)}`);
  if (!limit.ok) {
    return Response.json(
      {
        ok: false,
        message: "Too many submissions from this network. Please try again later.",
        fieldErrors: {},
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const spam = spamMessage(form);
  if (spam) return jsonFail(spam, 400);

  return null;
}

export function serviceUnavailable() {
  console.error("Supabase server credentials are not configured.");
  const message =
    process.env.NODE_ENV === "development"
      ? "Supabase server credentials are not set. Add them to the server environment and try again."
      : "Your submission could not be delivered. Please try again later.";
  return jsonFail(message, 503);
}
