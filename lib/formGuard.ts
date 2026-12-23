import { createHash } from "node:crypto";
import { countAttempt } from "@/lib/store";

// Shared protection for the website forms. Each one emails a confirmation to
// whatever address was typed, from our own domain. Without limits, a script
// could use that to send thousands of emails to strangers as Providiustech.
//
// What a real visitor notices: nothing, unless they send one form more than
// MAX_PER_HOUR times in an hour. A lead is never dropped by the confirmation
// limits: the team is always told, only the confirmation is skipped.

const MAX_BODY = 20_000; // characters
// One form, one address. Not lower: phones on one mobile network often share an address.
const MAX_PER_HOUR = 10;
const MAX_CONFIRMATIONS_PER_ADDRESS = 4; // a day, all forms together (the pre-call form sends two)
const MAX_CONFIRMATIONS = 60; // an hour, whole site

const HOUR = 3600;
const DAY = 24 * HOUR;

const refuse = (error: string, status: number) => ({ refused: Response.json({ error }, { status }) });

/** Limits keep a scrambled form of addresses, never the address itself. */
const scramble = (value: string) =>
  createHash("sha256").update(`${process.env.IP_HASH_SALT ?? "providiustech-precall"}:${value}`).digest("hex").slice(0, 24);

/** The visitor's address. Vercel sets this header itself, so a visitor can't fake it. */
const visitor = (request: Request) => (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";

/** Browsers always say which site a form was sent from. Only ours may use these. */
function fromOurSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
}

/** The form's fields, or the answer to send back if this shouldn't be read. */
export async function readForm(
  request: Request,
): Promise<{ input: Record<string, unknown>; refused?: undefined } | { refused: Response; input?: undefined }> {
  if (!fromOurSite(request)) return refuse("Please send this from our website.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return refuse("That's more than this form takes.", 413);
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return refuse("That's more than this form takes.", 413);
    const input = JSON.parse(raw);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
    return { input };
  } catch {
    return refuse("Invalid request.", 400);
  }
}

/** The answer to send if this visitor has used this form too often. Call it once the fields are valid, so typos don't count. */
export async function tooMany(request: Request, form: string): Promise<Response | null> {
  if ((await countAttempt(`${form}:${scramble(visitor(request))}`, HOUR)) <= MAX_PER_HOUR) return null;
  return refuse("Too many submissions from this connection. Please try again in an hour.", 429).refused;
}

/** Whether another confirmation may go to this address now. */
export async function mayConfirm(email: string): Promise<boolean> {
  if ((await countAttempt(`to:${scramble(email.toLowerCase())}`, DAY)) > MAX_CONFIRMATIONS_PER_ADDRESS) return false;
  return (await countAttempt("confirmations", HOUR)) <= MAX_CONFIRMATIONS;
}

/**
 * A name that is safe to greet someone with in an email we send: letters only,
 * and short. Anything else (links, numbers, whole sentences) gives "", so the
 * name box can't be used to write our emails.
 */
export function greetingName(name: string) {
  return /^\p{L}[\p{L}\p{M}'’ -]{0,29}$/u.test(name) && name.split(/\s+/).length <= 3 ? name : "";
}
