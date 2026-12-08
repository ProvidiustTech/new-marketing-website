import { EMAIL_RE, field, MailNotConfiguredError, replyLink, sendFormEmails } from "@/lib/mailer";
import { SALES_EMAIL } from "@/lib/site";

// Get Started sign-ups. Emails the sales inbox and sends the business a
// confirmation (see lib/mailer.ts).

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const business = field(input.business, 160);
  const email = field(input.email, 200);
  const website = field(input.website, 300);
  const volume = field(input.volume, 80);
  const industry = field(input.industry, 80);
  const help = field(input.help, 3000);

  if (!business) return json({ error: "Please enter your business name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid business email address." }, 400);
  if (input.terms !== true) return json({ error: "Please accept the Terms of Service and Privacy Policy." }, 400);

  const subject = `New sign-up: ${business}`;
  const details: [string, string][] = [
    ["Business name", business],
    ["Business email", email],
    ["Website", website || "-"],
    ["Monthly enquiries", volume || "-"],
    ["Industry", industry || "-"],
  ];

  try {
    await sendFormEmails(
      {
        to: SALES_EMAIL,
        replyTo: email,
        subject,
        content: {
          label: "New lead",
          headline: `${business} wants to get started`,
          preheader: `${business} signed up on the Get Started page.`,
          paragraphs: ["A business signed up on the Get Started page. Reply to this email to reach them directly."],
          detailsTitle: "Sign-up details",
          details,
          noteTitle: "What they'd like help with",
          note: help || "(not given)",
          buttonText: `Reply to ${business}`,
          buttonUrl: replyLink(email, subject),
          socials: "text",
          reason: "You received this email because someone signed up on providiustech.com.",
        },
      },
      {
        to: email,
        replyTo: SALES_EMAIL,
        subject: "Welcome to Providiustech: next steps",
        content: {
          label: "Welcome",
          headline: `Thanks for signing up, ${business}`,
          preheader: "Our team will reach out within one business day to set you up.",
          paragraphs: [
            "Thanks for choosing Providiustech. We've received your details and a member of our team will reach out within one business day to set up your AI assistant.",
            "Here is what you told us:",
          ],
          details,
          noteTitle: "What you'd like help with",
          note: help || "(not given)",
          afterButton: ["Questions in the meantime? Just reply to this email."],
          reason: "You received this email because you signed up on providiustech.com.",
        },
      },
      "Get started form",
    );
    return json({ ok: true });
  } catch (err) {
    console.error("Get started form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "Sign-up is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't submit your details right now. Please try again shortly." }, 502);
  }
}
