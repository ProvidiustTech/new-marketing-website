import nodemailer from "nodemailer";
import { type EmailContent, renderEmail, renderText } from "@/lib/emailLayout";
import { mayConfirm } from "@/lib/formGuard";
import { newSubmission, saveSubmission } from "@/lib/store";

// Shared SMTP sender for the website forms (Resend's SMTP relay). Required env
// vars, set in Vercel and in .env.local for local development:
//   SMTP_HOST=smtp.resend.com
//   SMTP_PORT=587
//   SMTP_USER=resend
//   SMTP_PASSWORD=re_...            (a Resend API key)
//   FROM_EMAIL=no-reply@contact.providiustech.com
//
// Every form submission sends two branded emails:
//   1. the team notification (support@ or sales@), with Reply-To set to the
//      person who filled the form, so hitting Reply answers them directly;
//   2. a confirmation to that person, so they know it arrived. Anyone can type
//      anyone's address into a form, so it never repeats what was typed, and
//      lib/formGuard.ts limits how many go out.
// The request fails only if the team notification fails: a lead must never be
// lost silently. A failed confirmation is logged and otherwise ignored.
//
// Every submission is also saved as a backup copy (lib/store.ts) before the
// emails go, with the email's status updated after. If the backup can't be
// saved, the emails still go and the failure is logged.

export const EMAIL_RE = /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/;

/** Trims a string field from a JSON body and caps its length; anything else becomes "". */
export const field = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export class MailNotConfiguredError extends Error {}

type Mail = { to: string; replyTo?: string; subject: string; content: EmailContent };

function transport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !FROM_EMAIL) {
    throw new MailNotConfiguredError("SMTP environment variables are not fully set.");
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
  return { transporter, from: `Providiustech <${FROM_EMAIL}>` };
}

/** Sends one branded email. Throws if SMTP isn't set up or the send fails. */
export async function sendSiteMail({ to, replyTo, subject, content }: Mail) {
  const { transporter, from } = transport();
  await transporter.sendMail({
    from,
    to,
    replyTo,
    subject,
    text: renderText(content),
    html: renderEmail(content),
  });
}

/** "Contact sales form" -> "contact-sales": the form's key in the backup store. */
const formKey = (formName: string) =>
  formName
    .toLowerCase()
    .replace(/\bform\b/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Saves a backup copy, sends the team notification, then the confirmation to
 * the person who filled the form. Throws only if the team notification fails
 * (the backup copy is kept either way, marked "failed").
 */
export async function sendFormEmails(team: Mail, confirmation: Mail, formName: string, answers?: Record<string, unknown>) {
  const backup = newSubmission(
    formKey(formName),
    { to: team.to, replyTo: team.replyTo, subject: team.subject, text: renderText(team.content) },
    answers,
  );
  const saved = await saveSubmission(backup, true);

  try {
    await sendSiteMail(team);
    backup.email.status = "sent";
  } catch (err) {
    backup.email.status = "failed";
    backup.email.error = err instanceof MailNotConfiguredError ? "SMTP not configured" : "Send failed";
    throw err;
  } finally {
    if (saved) await saveSubmission(backup, false);
  }

  try {
    if (await mayConfirm(confirmation.to)) await sendSiteMail(confirmation);
    else console.warn(`${formName}: confirmation skipped, limit reached (team was notified)`, backup.id);
  } catch (err) {
    console.error(`${formName}: confirmation email failed (team was notified)`, err);
  }
}

/** A mailto: link that opens a reply to the person, with the subject filled in. */
export const replyLink = (email: string, subject: string) =>
  `mailto:${email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
