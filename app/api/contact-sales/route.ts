import { greetingName, readForm, tooMany } from "@/lib/formGuard";
import { EMAIL_RE, field, MailNotConfiguredError, replyLink, sendFormEmails } from "@/lib/mailer";
import { SALES_EMAIL } from "@/lib/site";

// Contact Sales page: "message" is the form in the hero, "demo" is a Book A Demo
// slot request. Each emails the sales inbox and sends the person a confirmation
// (see lib/mailer.ts).

/** What the calendar sends, such as "Tuesday, 5 January 2027, 15:00 WAT". It is repeated in our email, so nothing else gets in. */
const SLOT_RE = /^(Mon|Tues|Wednes|Thurs|Fri)day,? [A-Za-z0-9 ,]{5,40}, \d{2}:\d{2} WAT$/;

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  const { input, refused } = await readForm(request);
  if (refused) return refused;

  const email = field(input.email, 200);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid work email address." }, 400);

  let emails: Parameters<typeof sendFormEmails>;

  if (input.kind === "demo") {
    const name = field(input.name, 120);
    const slot = field(input.slot, 120);
    const timezone = field(input.timezone, 80);
    if (!name) return json({ error: "Please enter your name." }, 400);
    if (!SLOT_RE.test(slot)) return json({ error: "Please pick a time on the calendar." }, 400);
    const subject = `Demo request: ${name} – ${slot}`;
    const details: [string, string][] = [
      ["Name", name],
      ["Email", email],
      ["Requested time", slot],
      ["Time zone", timezone || "-"],
      ["Length", "20 minutes, Google Meet"],
    ];
    emails = [
      {
        to: SALES_EMAIL,
        replyTo: email,
        subject,
        content: {
          label: "Demo request",
          headline: `${name} booked a demo`,
          preheader: `Requested time: ${slot}`,
          paragraphs: ["Someone asked for a demo on the Contact Sales page. Send them a calendar invite to confirm the time."],
          detailsTitle: "Demo details",
          details,
          buttonText: `Reply to ${name}`,
          buttonUrl: replyLink(email, subject),
          socials: "text",
          reason: "You received this email because someone booked a demo on providiustech.com.",
        },
      },
      {
        to: email,
        replyTo: SALES_EMAIL,
        subject: "Your Providiustech demo request",
        content: {
          label: "Demo requested",
          headline: greetingName(name) ? `Thanks, ${name}. Your demo is requested.` : "Thanks. Your demo is requested.",
          preheader: `We'll confirm ${slot} with a calendar invite shortly.`,
          paragraphs: [
            "Thanks for booking a demo with Providiustech. We'll send you a Google Meet calendar invite to confirm the time shortly.",
          ],
          detailsTitle: "Your request",
          details: [
            ["Requested time", slot],
            ["Length", "20 minutes, Google Meet"],
          ],
          afterButton: ["Need a different time? Just reply to this email."],
          reason: "You received this email because you booked a demo on providiustech.com.",
        },
      },
      "Demo request",
    ];
  } else {
    const first = field(input.firstName, 80);
    const last = field(input.lastName, 80);
    const company = field(input.company, 160);
    const message = field(input.message, 4000);
    if (!first || !last) return json({ error: "Please enter your first and last name." }, 400);
    if (!company) return json({ error: "Please enter your company name." }, 400);
    if (!message) return json({ error: "Please tell us how we can help." }, 400);
    const subject = `Sales enquiry: ${first} ${last} (${company})`;
    const details: [string, string][] = [
      ["Name", `${first} ${last}`],
      ["Work email", email],
      ["Company", company],
      ["Product updates", input.updates === true ? "Yes, opted in" : "No"],
    ];
    emails = [
      {
        to: SALES_EMAIL,
        replyTo: email,
        subject,
        content: {
          label: "Sales enquiry",
          headline: `${first} from ${company} wants to talk`,
          preheader: message.slice(0, 120),
          paragraphs: ["Someone sent a message from the Contact Sales page. Reply to this email to answer them directly."],
          detailsTitle: "Contact details",
          details,
          noteTitle: "Message",
          note: message,
          buttonText: `Reply to ${first}`,
          buttonUrl: replyLink(email, subject),
          socials: "text",
          reason: "You received this email because someone contacted sales on providiustech.com.",
        },
      },
      {
        to: email,
        replyTo: SALES_EMAIL,
        subject: "We got your message",
        content: {
          label: "Message received",
          headline: greetingName(first) ? `Thanks, ${first}. We'll be in touch.` : "Thanks. We'll be in touch.",
          preheader: "Our sales team will get back to you within one business day.",
          paragraphs: [
            "Thanks for contacting Providiustech. Our sales team will get back to you within one business day.",
          ],
          afterButton: ["Need to add something? Just reply to this email."],
          reason: "You received this email because you contacted our sales team on providiustech.com.",
        },
      },
      "Contact sales form",
    ];
  }

  const limited = await tooMany(request, "contact-sales");
  if (limited) return limited;

  try {
    await sendFormEmails(...emails);
    return json({ ok: true });
  } catch (err) {
    console.error("Contact sales form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "Our contact form is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't send your message right now. Please try again shortly." }, 502);
  }
}
