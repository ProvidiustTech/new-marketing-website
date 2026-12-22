import { createHash } from "node:crypto";
import type { EmailContent } from "@/lib/emailLayout";
import { EMAIL_RE, field, MailNotConfiguredError, replyLink, sendFormEmails, sendSiteMail } from "@/lib/mailer";
import { guidesFor } from "@/lib/precall-guides";
import { CHANNELS, DOCUMENTS, HELP_NEEDED, LIMITS, readyForCall, type Channel } from "@/lib/precall-questions";
import { SALES_EMAIL } from "@/lib/site";
import { countAttempt } from "@/lib/store";

// Pre-call form (/before-your-call): the link Tunde sends a business after it
// signs up, to get it ready for the onboarding call. Checks the answers against
// lib/precall-questions.ts, then (lib/mailer.ts) saves a backup copy, emails
// the team (PRECALL_FORM_TO, else sales@) with Reply-To set to the owner, and
// sends the owner a short confirmation.

const json = (body: unknown, status = 200) => Response.json(body, { status });

const MAX_BODY = 20_000; // bytes
const MIN_FILL_MS = 4_000; // faster than this is a bot
const MAX_PER_HOUR = 5; // per IP

/** Keeps only values from the allowed list. */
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

  const business = field(input.business, LIMITS.short);
  const contactName = field(input.contactName, LIMITS.short);
  const email = field(input.email, LIMITS.email);
  const phone = field(input.phone, LIMITS.phone);

  if (!business) return json({ error: "Please enter your business name." }, 400);
  if (!contactName) return json({ error: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid email address." }, 400);
  if (phone.replace(/\D/g, "").length < 7) return json({ error: "Please enter a phone or WhatsApp number we can reach you on." }, 400);

  const channels = pickMany(input.channels, CHANNEL_IDS) as Channel[];
  if (channels.length === 0) return json({ error: "Please pick at least one channel." }, 400);
  const commonQuestions = field(input.commonQuestions, LIMITS.long);
  const documents = pickMany(input.documents, DOCUMENTS);
  const help = pickMany(input.help, HELP_NEEDED);

  const rate = await countAttempt("pre-call", ipHash(request));
  if (rate > MAX_PER_HOUR) return json({ error: "Too many submissions from this connection. Please try again in an hour." }, 429);

  const list = (v: string[]) => (v.length ? v.join(", ") : "-");
  const details: [string, string][] = [
    ["Business", business],
    ["Contact", contactName],
    ["Email", email],
    ["Phone / WhatsApp", phone],
    ["Channels", channels.map(channelLabel).join(", ")],
    ["Can share", list(documents)],
    ["Help needed before the call", list(help)],
  ];

  const to = process.env.PRECALL_FORM_TO?.trim() || SALES_EMAIL;
  const subject = `Pre-call form: ${business}${help.length ? ` (needs help with ${help.length})` : ""}`;
  const teamContent: EmailContent = {
    label: "Pre-call form",
    headline: `${business} is getting ready for their call`,
    preheader: `${contactName} filled in the pre-call form.${help.length ? ` They want help with ${help.length} thing${help.length === 1 ? "" : "s"} before the call.` : ""}`,
    paragraphs: [
      help.length
        ? `${contactName} filled in the pre-call form and wants help before the call with: ${help.join("; ")}.`
        : `${contactName} filled in the pre-call form and needs no help before the call.`,
    ],
    detailsTitle: "Their answers",
    details,
    noteTitle: "Questions their customers ask most",
    note: commonQuestions || "(not given)",
    buttonText: `Reply to ${contactName}`,
    buttonUrl: replyLink(email, subject),
    socials: "text",
    reason: "You received this email because a business filled in the Providiustech pre-call form.",
  };

  const answers = { business, contactName, email, phone, channels, commonQuestions, documents, help };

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
          preheader: "We've got your answers for your onboarding call.",
          paragraphs: [
            "We've got your answers, thank you.",
            ...(documents.length
              ? [`If you can, have these ready to share on the call: ${documents.join(", ").toLowerCase()}.`]
              : []),
            ...(help.length ? ["We've sent you a separate email with step-by-step help for what you asked about."] : []),
          ],
          ...(readyForCall(channels).length
            ? {
                noteTitle: "To keep the call quick, please have these ready",
                note: readyForCall(channels)
                  .map((t, i) => `${i + 1}. ${t}`)
                  .join("\n"),
              }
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
  } catch (err) {
    console.error("Pre-call form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "This form is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't send your answers right now. Please try again shortly." }, 502);
  }

  // Step-by-step guides for each "help before the call" item, as a separate
  // email so it's easy to find later. Reply-To is the sales inbox. A failure
  // here is logged only: the team already has the answers.
  const guides = guidesFor(help);
  if (guides.length) {
    try {
      await sendSiteMail({
        to: email,
        replyTo: SALES_EMAIL,
        subject: "Step-by-step help before your Providiustech call",
        content: {
          label: "Before your call",
          headline: `Here's how to get set up, ${contactName}`,
          preheader: `Steps for: ${guides.map((g) => g.title.toLowerCase()).join("; ")}.`,
          paragraphs: [
            `You asked for help with ${guides.length === 1 ? "one thing" : `${guides.length} things`} before your onboarding call. Here are the steps for each. Most take about 5 minutes.`,
          ],
          sections: guides,
          ...(readyForCall(channels).length
            ? {
                noteTitle: "Have these ready for the call",
                note: readyForCall(channels)
                  .map((t, i) => `${i + 1}. ${t}`)
                  .join("\n"),
              }
            : {}),
          afterButton: [
            "Stuck on a step? Reply to this email with a screenshot and we'll help.",
            "Please don't send passwords or codes by email or chat. You'll enter them yourself on the call.",
          ],
          reason: "You received this email because you asked for help on the Providiustech pre-call form.",
        },
      });
    } catch (err) {
      console.error("Pre-call form: help guide email failed (team was notified)", err);
    }
  }

  return json({ ok: true });
}
