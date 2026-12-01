import { EMAIL_RE, field, MailNotConfiguredError, sendSiteMail } from "@/lib/mailer";
import { SALES_EMAIL } from "@/lib/site";

// Emails each Get Started sign-up to the sales inbox.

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

  try {
    await sendSiteMail({
      to: SALES_EMAIL,
      replyTo: email,
      subject: `New sign-up: ${business}`,
      heading: "New Get Started sign-up from the Providiustech website",
      rows: [
        ["Business name", business],
        ["Business email", email],
        ["Website", website || "-"],
        ["Monthly enquiries", volume || "-"],
        ["Industry", industry || "-"],
      ],
      note: { label: "What they'd like help with", text: help || "(not given)" },
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Get started form:", err);
    if (err instanceof MailNotConfiguredError) {
      return json({ error: "Sign-up is being set up. Please email us directly." }, 500);
    }
    return json({ error: "We couldn't submit your details right now. Please try again shortly." }, 502);
  }
}
