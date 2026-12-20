import { createHash } from "node:crypto";
import type { EmailContent } from "@/lib/emailLayout";
import { EMAIL_RE, field, MailNotConfiguredError, replyLink, sendFormEmails } from "@/lib/mailer";
import {
  CHANNELS,
  DAILY_MESSAGES,
  DOCUMENTS,
  GOALS,
  HELP_NEEDED,
  LIMITS,
  READINESS,
  READY_ANSWERS,
  REPLY_SPEED,
  TEAM_SIZES,
  WEBSITE_PLATFORMS,
  WHO_REPLIES,
  type Channel,
  type ReadyAnswer,
} from "@/lib/precall-questions";
import { SALES_EMAIL } from "@/lib/site";
import { countAttempt } from "@/lib/store";

// Pre-call form (/before-your-call): the link Tunde sends a business after it
// signs up, to get it ready for the onboarding call. Checks the answers against
// lib/precall-questions.ts, then (lib/mailer.ts) saves a backup copy, emails
// the team (PRECALL_FORM_TO, else sales@) with Reply-To set to the owner, and
// sends the owner a confirmation listing anything to sort out before the call.

const json = (body: unknown, status = 200) => Response.json(body, { status });

const MAX_BODY = 20_000; // bytes
const MIN_FILL_MS = 4_000; // faster than this is a bot
const MAX_PER_HOUR = 5; // per IP

/** Keeps only values from the allowed list. */
const pick = (v: unknown, allowed: readonly string[]) => (typeof v === "string" && allowed.includes(v) ? v : "");
const pickMany = (v: unknown, allowed: readonly string[]) =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && allowed.includes(x)))] : [];

const CHANNEL_IDS = CHANNELS.map((c) => c.id);
const channelLabel = (id: Channel) => CHANNELS.find((c) => c.id === id)!.label;

function ipHash(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  return createHash("sha256").update(`${process.env.IP_HASH_SALT ?? "providiustech-precall"}:${ip}`).digest("hex").slice(0, 24);
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return json({ error: "That's more than this form takes." }, 413);

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ error: "That's more than this form takes." }, 413);
    input = JSON.parse(raw);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Spam checks. Bots get a normal-looking success so they don't retry.
  const tooFast = typeof input.startedAt !== "number" || Date.now() - input.startedAt < MIN_FILL_MS;
  if (field(input.company_fax, 200) || tooFast) return json({ ok: true });

  // About the business
  const business = field(input.business, LIMITS.short);
  const contactName = field(input.contactName, LIMITS.short);
  const email = field(input.email, LIMITS.email);
  const phone = field(input.phone, LIMITS.phone);
  const callDate = field(input.callDate, 20);
  const sells = field(input.sells, LIMITS.medium);
  const location = field(input.location, LIMITS.short);
  const teamSize = pick(input.teamSize, TEAM_SIZES);

  if (!business) return json({ error: "Please enter your business name." }, 400);
  if (!contactName) return json({ error: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid email address." }, 400);
  if (phone.replace(/\D/g, "").length < 7) return json({ error: "Please enter a phone or WhatsApp number we can reach you on." }, 400);

  // Channels
  const channels = pickMany(input.channels, CHANNEL_IDS) as Channel[];
  if (channels.length === 0) return json({ error: "Please pick at least one channel." }, 400);
  const dailyMessages = pick(input.dailyMessages, DAILY_MESSAGES);

  // Readiness, only for picked channels
  const rawReady = input.readiness && typeof input.readiness === "object" ? (input.readiness as Record<string, unknown>) : {};
  const readiness: { channel: Channel; id: string; label: string; answer: ReadyAnswer | "" }[] = channels.flatMap((ch) =>
    READINESS[ch].map((q) => ({ channel: ch, id: q.id, label: q.label, answer: pick(rawReady[q.id], READY_ANSWERS) as ReadyAnswer | "" })),
  );
  const websitePlatform = channels.includes("webchat") ? pick(input.websitePlatform, WEBSITE_PLATFORMS) : "";

  // Today
  const whoReplies = pick(input.whoReplies, WHO_REPLIES);
  const replySpeed = pick(input.replySpeed, REPLY_SPEED);
  const commonQuestions = field(input.commonQuestions, LIMITS.long);

  // Goals and help
  const goals = pickMany(input.goals, GOALS);
  const documents = pickMany(input.documents, DOCUMENTS);
  const help = pickMany(input.help, HELP_NEEDED);
  const notes = field(input.notes, LIMITS.long);

  const rate = await countAttempt("pre-call", ipHash(request));
  if (rate > MAX_PER_HOUR) return json({ error: "Too many submissions from this connection. Please try again in an hour." }, 429);

  const notReady = readiness.filter((r) => r.answer !== "Yes");
  const dash = (v: string) => v || "-";
  const list = (v: string[]) => (v.length ? v.join(", ") : "-");

  const details: [string, string][] = [
    ["Business", business],
    ["Contact", contactName],
    ["Email", email],
    ["Phone / WhatsApp", phone],
    ["Call date", dash(callDate)],
    ["What they sell", dash(sells)],
    ["Location", dash(location)],
    ["Team size", dash(teamSize)],
    ["Channels", channels.map(channelLabel).join(", ")],
    ["Messages a day", dash(dailyMessages)],
    ...(channels.includes("webchat") ? ([["Website built on", dash(websitePlatform)]] as [string, string][]) : []),
    ["Who replies today", dash(whoReplies)],
    ["How fast", dash(replySpeed)],
    ["Wants the assistant to", list(goals)],
    ["Can share", list(documents)],
    ["Help needed before the call", list(help)],
  ];

  const readinessText = channels
    .map(
      (ch) =>
        `${channelLabel(ch)}:\n` +
        readiness
          .filter((r) => r.channel === ch)
          .map((r) => `  ${r.answer || "No answer"}: ${r.label}`)
          .join("\n"),
    )
    .join("\n\n");

  const note = [
    `Readiness (${notReady.length === 0 ? "all set" : `${notReady.length} to sort out`}):`,
    readinessText,
    commonQuestions ? `\nQuestions customers ask most:\n${commonQuestions}` : "",
    notes ? `\nAnything else:\n${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const to = process.env.PRECALL_FORM_TO?.trim() || SALES_EMAIL;
  const subject = `Pre-call form: ${business}${notReady.length ? ` (${notReady.length} to sort out)` : " (ready)"}`;
  const teamContent: EmailContent = {
    label: "Pre-call form",
    headline: `${business} is getting ready for their call`,
    preheader: `${contactName} filled in the pre-call form. ${notReady.length ? `${notReady.length} readiness checks need attention.` : "Every readiness check is a yes."}`,
    paragraphs: [
      notReady.length
        ? `${contactName} filled in the pre-call form. ${notReady.length} readiness ${notReady.length === 1 ? "check needs" : "checks need"} sorting out before the call; they're marked No or Not sure below.`
        : `${contactName} filled in the pre-call form, and every readiness check is a yes.`,
    ],
    detailsTitle: "Their answers",
    details,
    noteTitle: "Channel readiness and notes",
    note,
    buttonText: `Reply to ${contactName}`,
    buttonUrl: replyLink(email, subject),
    socials: "text",
    reason: "You received this email because a business filled in the Providiustech pre-call form.",
  };

  const answers = {
    business, contactName, email, phone, callDate, sells, location, teamSize, channels, dailyMessages,
    readiness: Object.fromEntries(readiness.map((r) => [r.id, r.answer])), websitePlatform,
    whoReplies, replySpeed, commonQuestions, goals, documents, help, notes,
  };

  try {
    await sendFormEmails(
      { to, replyTo: email, subject, content: teamContent },
      {
        to: email,
        replyTo: to,
        subject: "We've got your answers. See you on the call",
        content: {
          label: "Before your call",
          headline: `Thanks, ${contactName}`,
          preheader: notReady.length ? "A few things to sort out before your onboarding call." : "You're all set for your onboarding call.",
          paragraphs: notReady.length
            ? ["We've got your answers. To keep the call short, please sort these out before it, or tell us which ones you'd like help with:"]
            : ["We've got your answers, and you're all set for your onboarding call."],
          ...(notReady.length
            ? { noteTitle: "Before the call", note: notReady.map((r) => `${channelLabel(r.channel)}: ${r.label}`).join("\n") }
            : {}),
          afterButton: [
            "Please don't send passwords or codes by email or chat. You'll enter them yourself on the call.",
            "Questions in the meantime? Just reply to this email.",
          ],
          reason: "You received this email because you filled in the Providiustech pre-call form.",
        },
      },
      "Pre-call form",
      answers,
    );
    return json({ ok: true });
  } catch (err) {
    console.error("Pre-call form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "This form is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't send your answers right now. Please try again shortly." }, 502);
  }
}
