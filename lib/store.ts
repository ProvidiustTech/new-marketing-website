import { randomUUID } from "node:crypto";

/**
 * Backup copies of every website form submission, in Upstash Redis. Add it to
 * the Vercel project from the Storage tab (Upstash, Redis); Vercel then sets
 * KV_REST_API_URL and KV_REST_API_TOKEN by itself. This talks to Upstash's
 * REST API with fetch, so no database package is needed.
 *
 * Keys, per form ("get-started", "contact-sales", "contact", "pre-call"):
 *   submissions:<form>:<id>   one submission as JSON: what was sent, to whom, email status
 *   submissions:<form>        list of ids, newest first (LRANGE submissions:get-started 0 49)
 *   ratelimit:<form>:<ip>:<h> submissions from one hashed IP in one hour
 *
 * If the store isn't set up or is down, saving is skipped and logged and the
 * email still goes: a lead is never lost because the backup failed.
 */

const url = () => process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const storeConfigured = () => Boolean(url() && token());

type Command = (string | number)[];

async function pipeline(commands: Command[]): Promise<unknown[]> {
  const res = await fetch(`${url()!.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Store request failed: ${res.status}`);
  const rows = (await res.json()) as { result?: unknown; error?: string }[];
  const failed = rows.find((r) => r.error);
  if (failed) throw new Error(`Store command failed: ${failed.error}`);
  return rows.map((r) => r.result);
}

export type EmailStatus = "pending" | "sent" | "failed";

export type Submission = {
  id: string;
  form: string;
  receivedAt: string;
  /** The team notification: who it went to, its subject and its plain-text body (the full answers). */
  email: { to: string; replyTo?: string; subject: string; text: string; status: EmailStatus; error?: string };
  /** Structured answers, where the form keeps them (the pre-call form does). */
  answers?: Record<string, unknown>;
};

export function newSubmission(form: string, email: Omit<Submission["email"], "status">, answers?: Record<string, unknown>): Submission {
  return { id: randomUUID(), form, receivedAt: new Date().toISOString(), email: { ...email, status: "pending" }, answers };
}

/**
 * Saves a submission, or overwrites it with a new email status. Never throws:
 * returns false (and logs) when the store is missing or fails.
 */
export async function saveSubmission(sub: Submission, isNew: boolean): Promise<boolean> {
  if (!storeConfigured()) {
    if (isNew) console.warn(`${sub.form} form: KV_REST_API_URL / KV_REST_API_TOKEN not set, backup copy not saved`, sub.id);
    return false;
  }
  const commands: Command[] = [["SET", `submissions:${sub.form}:${sub.id}`, JSON.stringify(sub)]];
  if (isNew) commands.push(["LPUSH", `submissions:${sub.form}`, sub.id]);
  try {
    await pipeline(commands);
    return true;
  } catch (err) {
    console.error(`${sub.form} form: saving the backup copy failed`, sub.id, err);
    return false;
  }
}

/** Counts this submission against the hourly limit. Returns the count so far, or 0 if the store is off or fails. */
export async function countAttempt(form: string, ipHash: string): Promise<number> {
  if (!storeConfigured()) return 0;
  const key = `ratelimit:${form}:${ipHash}:${Math.floor(Date.now() / 3_600_000)}`;
  try {
    const [count] = await pipeline([
      ["INCR", key],
      ["EXPIRE", key, 3600],
    ]);
    return Number(count) || 0;
  } catch (err) {
    console.error(`${form} form: rate limit check failed`, err);
    return 0;
  }
}
