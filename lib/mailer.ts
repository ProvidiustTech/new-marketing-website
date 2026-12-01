import nodemailer from "nodemailer";

// Shared SMTP sender for the website forms. Needs SMTP_HOST, SMTP_PORT, SMTP_USER,
// SMTP_PASSWORD and FROM_EMAIL (see app/api/contact/route.ts).

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** Trims a string field from a JSON body and caps its length; anything else becomes "". */
export const field = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export class MailNotConfiguredError extends Error {}

type Mail = {
  to: string;
  replyTo: string;
  subject: string;
  heading: string;
  rows: [string, string][];
  note?: { label: string; text: string };
};

/** Sends a simple "label: value" notification email. Throws if SMTP isn't set up or the send fails. */
export async function sendSiteMail({ to, replyTo, subject, heading, rows, note }: Mail) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !FROM_EMAIL) {
    throw new MailNotConfiguredError("SMTP environment variables are not fully set.");
  }

  const text = [heading, "", ...rows.map(([k, v]) => `${k}: ${v}`), ...(note ? ["", `${note.label}:`, note.text] : [])].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#1f1f1f;line-height:1.6">
      <h2 style="margin:0 0 16px;font-size:18px">${escapeHtml(heading)}</h2>
      <table style="border-collapse:collapse">
        ${rows
          .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#71717a">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`)
          .join("")}
      </table>
      ${
        note
          ? `<p style="margin:20px 0 6px;color:#71717a">${escapeHtml(note.label)}</p><p style="margin:0;white-space:pre-wrap">${escapeHtml(note.text)}</p>`
          : ""
      }
    </div>`;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  await transporter.sendMail({ from: FROM_EMAIL, to, replyTo, subject, text, html });
}
