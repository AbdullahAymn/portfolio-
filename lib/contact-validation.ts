export interface ValidContactData {
  name: string;
  email: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; honeypot: false; data: ValidContactData }
  | { ok: true; honeypot: true }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function stripCrlf(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}

export function validateContactPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      ok: false,
      error: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const record = body as Record<string, unknown>;

  // Honeypot trap — bots frequently fill hidden "website" fields
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return { ok: true, honeypot: true };
  }

  const rawName = typeof record.name === "string" ? record.name.trim() : "";
  const rawEmail = typeof record.email === "string" ? record.email.trim() : "";
  const rawMessage =
    typeof record.message === "string" ? record.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (rawName.length < 2) {
    fieldErrors.name = "Name must be at least 2 characters.";
  } else if (rawName.length > 100) {
    fieldErrors.name = "Name must be 100 characters or fewer.";
  }

  if (!rawEmail) {
    fieldErrors.email = "Email address is required.";
  } else if (rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (rawMessage.length < 10) {
    fieldErrors.message = "Message must be at least 10 characters.";
  } else if (rawMessage.length > 2000) {
    fieldErrors.message = "Message must be 2000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    honeypot: false,
    data: {
      name: rawName,
      email: rawEmail,
      message: rawMessage,
    },
  };
}

// Lightweight in-memory rate limiter (5 requests / 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();

  // Opportunistic cleanup to keep memory bounded
  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }

  const key = ip || "unknown";
  const existing = (rateBuckets.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (existing.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(key, existing);
    return { allowed: false };
  }

  existing.push(now);
  rateBuckets.set(key, existing);
  return { allowed: true };
}
