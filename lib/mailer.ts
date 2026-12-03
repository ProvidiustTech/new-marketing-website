import nodemailer from "nodemailer";
import { INLINE_IMAGES } from "@/lib/emailAssets";
import { type EmailContent, renderEmail, renderText } from "@/lib/emailLayout";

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
//   2. a confirmation to that person, so they know it arrived.
// The request fails only if the team notification fails: a lead must never be
// lost silently. A failed confirmation is logged and otherwise ignored.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  return { transporter, from: `ProvidiusTech <${FROM_EMAIL}>` };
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
    attachments: INLINE_IMAGES.map(({ cid, filename, base64 }) => ({
      cid,
      filename,
      content: Buffer.from(base64, "base64"),
      contentType: "image/png",
      contentDisposition: "inline" as const,
    })),
  });
}

/**
 * Sends the team notification, then the confirmation to the person who filled
 * the form. Throws only if the team notification fails.
 */
export async function sendFormEmails(team: Mail, confirmation: Mail, formName: string) {
  await sendSiteMail(team);
  try {
    await sendSiteMail(confirmation);
  } catch (err) {
    console.error(`${formName}: confirmation email failed (team was notified)`, err);
  }
}

/** A mailto: link that opens a reply to the person, with the subject filled in. */
export const replyLink = (email: string, subject: string) =>
  `mailto:${email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
