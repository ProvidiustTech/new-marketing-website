import { EMAIL_RE, field, MailNotConfiguredError, replyLink, sendFormEmails } from "@/lib/mailer";
import { EMAIL } from "@/lib/site";

// The footer contact form. Emails the support inbox and sends the person a
// confirmation (see lib/mailer.ts).

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const name = field(input.name, 120);
  const email = field(input.email, 200);
  const phone = field(input.phone, 40);
  const message = field(input.message, 3000);

  if (!name) return json({ error: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid email address." }, 400);

  const subject = `Website enquiry from ${name}`;
  const details: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "-"],
  ];

  try {
    await sendFormEmails(
      {
        to: EMAIL,
        replyTo: email,
        subject,
        content: {
          label: "Website enquiry",
          headline: `New message from ${name}`,
          preheader: message ? message.slice(0, 120) : `${name} filled in the contact form.`,
          paragraphs: ["Someone filled in the contact form on providiustech.com. Reply to this email to answer them directly."],
          detailsTitle: "Contact details",
          details,
          noteTitle: "Message",
          note: message || "(no message)",
          buttonText: `Reply to ${name}`,
          buttonUrl: replyLink(email, subject),
          socials: "text",
          reason: "You received this email because someone used the contact form on providiustech.com.",
        },
      },
      {
        to: email,
        replyTo: EMAIL,
        subject: "We got your message",
        content: {
          label: "Message received",
          headline: `Thanks, ${name}. We got your message.`,
          preheader: "Our team will get back to you within one business day.",
          paragraphs: [
            "Thanks for reaching out to Providiustech. Our team will get back to you within one business day.",
            "Here is a copy of what you sent us:",
          ],
          details,
          noteTitle: "Your message",
          note: message || "(no message)",
          afterButton: ["Need to add something? Just reply to this email."],
          reason: "You received this email because you contacted us through providiustech.com.",
        },
      },
      "Contact form",
    );
    return json({ ok: true });
  } catch (err) {
    console.error("Contact form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "Our contact form is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't send your message right now. Please try again shortly." }, 502);
  }
}
