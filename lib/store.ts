import { randomUUID } from "node:crypto";

/**
 * Backup copies of every website form submission, in Upstash Redis. Add it to
 * the Vercel project from the Storage tab (Upstash, Redis); Vercel then sets
 * KV_REST_API_URL and KV_REST_API_TOKEN by itself. This talks to Upstash's
 * REST API with fetch, so no database package is needed.
 *
 * Keys, per form ("contact-sales", "contact", "demo-request", "pre-call"):
 *   submissions:<form>:<id>   one submission as JSON: what was sent, to whom, email status
 *   submissions:<form>        list of ids, newest first (LRANGE submissions:contact 0 49)
 *   ratelimit:<what>:<window> how often something happened in one time window (lib/formGuard.ts)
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

// Used when the store is missing or down. Each server only sees its own
// visitors, so this is a weaker limit, but it is better than none.
const localCounts = new Map<string, { count: number; until: number }>();

function countLocally(key: string, seconds: number) {
  const now = Date.now();
  if (localCounts.size > 5_000) {
    for (const [k, v] of localCounts) if (v.until <= now) localCounts.delete(k);
    if (localCounts.size > 5_000) localCounts.clear();
  }
  const entry = localCounts.get(key) ?? { count: 0, until: now + seconds * 1000 };
  entry.count += 1;
  localCounts.set(key, entry);
  return entry.count;
}

/** Counts one more of `what` in the current window of `seconds`, and returns the count so far. Never throws. */
export async function countAttempt(what: string, seconds: number): Promise<number> {
  const key = `ratelimit:${what}:${Math.floor(Date.now() / (seconds * 1000))}`;
  if (!storeConfigured()) return countLocally(key, seconds);
  try {
    const [count] = await pipeline([
      ["INCR", key],
      ["EXPIRE", key, seconds],
    ]);
    return Number(count) || countLocally(key, seconds);
  } catch (err) {
    console.error(`Limit check for ${what.split(":")[0]} failed, counting on this server only`, err);
    return countLocally(key, seconds);
  }
}
