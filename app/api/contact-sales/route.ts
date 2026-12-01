import { EMAIL_RE, field, MailNotConfiguredError, sendSiteMail } from "@/lib/mailer";
import { SALES_EMAIL } from "@/lib/site";

// Contact Sales page: "message" is the form in the hero, "demo" is a Book A Demo slot request.

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const email = field(input.email, 200);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid work email address." }, 400);

  let mail: Parameters<typeof sendSiteMail>[0];

  if (input.kind === "demo") {
    const name = field(input.name, 120);
    const slot = field(input.slot, 120);
    const timezone = field(input.timezone, 80);
    if (!name) return json({ error: "Please enter your name." }, 400);
    if (!slot) return json({ error: "Please pick a time on the calendar." }, 400);
    mail = {
      to: SALES_EMAIL,
      replyTo: email,
      subject: `Demo request: ${name} – ${slot}`,
      heading: "New demo request from the Contact Sales page",
      rows: [
        ["Name", name],
        ["Email", email],
        ["Requested time", slot],
        ["Time zone", timezone || "-"],
        ["Length", "20 minutes, Google Meet"],
      ],
    };
  } else {
    const first = field(input.firstName, 80);
    const last = field(input.lastName, 80);
    const company = field(input.company, 160);
    const message = field(input.message, 4000);
    if (!first || !last) return json({ error: "Please enter your first and last name." }, 400);
    if (!company) return json({ error: "Please enter your company name." }, 400);
    if (!message) return json({ error: "Please tell us how we can help." }, 400);
    mail = {
      to: SALES_EMAIL,
      replyTo: email,
      subject: `Sales enquiry: ${first} ${last} (${company})`,
      heading: "New enquiry from the Contact Sales page",
      rows: [
        ["Name", `${first} ${last}`],
        ["Work email", email],
        ["Company", company],
        ["Product updates", input.updates === true ? "Yes, opted in" : "No"],
      ],
      note: { label: "Message", text: message },
    };
  }

  try {
    await sendSiteMail(mail);
    return json({ ok: true });
  } catch (err) {
    console.error("Contact sales form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "Our contact form is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't send your message right now. Please try again shortly." }, 502);
  }
}
