import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ANNUAL_PACKAGE_NGN, GRACE_CONVERSATIONS, PACK_CONVERSATIONS, PACK_PRICE_NGN, TRIAL_DAYS } from "@/lib/currency";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import Faq, { type FaqItem } from "@/components/Faq";
import LocalPrice from "@/components/LocalPrice";
import CropImg from "@/components/figma/CropImg";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";
import { DASHBOARD_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Pay As You Go AI Customer Support",
  description:
    `Start with a free ${TRIAL_DAYS}-day trial, then pay ₦15,000 for every ${PACK_CONVERSATIONS} customer conversations, or choose the ₦200,000 annual package.`,
  path: "/pricing",
});

const faqs: FaqItem[] = [
  {
    from: "Emma Wilson",
    ago: "2m ago",
    q: "Is the price per agent or per business?",
    a: [
      `Neither. With pay as you go, you pay for conversations: ₦15,000 for ${PACK_CONVERSATIONS}, with no monthly fee and as many team members as you like. The Fixed Package is one yearly price for your business.`,
    ],
  },
  {
    from: "James Rodriguez",
    ago: "1hrs ago",
    q: "Is the testing period paid?",
    a: [`No. The first ${TRIAL_DAYS} days are free, so you can set up your agents and test them with real conversations first.`],
  },
  {
    from: "Sophia Chen",
    ago: "3hrs ago",
    q: "What happens when the free trial ends?",
    a: [
      `You buy conversations to carry on, or talk to our team about the annual package. If you have not paid yet, you get ${GRACE_CONVERSATIONS} more conversations before your AI agents stop. Your agents, knowledge and conversation history stay in place.`,
    ],
  },
  {
    from: "Rukayat Ahmed",
    ago: "3hrs ago",
    q: "What counts as one conversation?",
    a: ["All the messages with one customer until they have been quiet for 24 hours. If they write again after that, it counts as a new conversation."],
  },
  {
    from: "Daniel Okoye",
    ago: "4hrs ago",
    q: `What happens when my ${PACK_CONVERSATIONS} conversations finish?`,
    a: [
      `We remind you when 50 are left. You can pay early, and the new conversations are added to what you have, or pay after they finish. You get ${GRACE_CONVERSATIONS} more conversations while you pay, and those come off your next ${PACK_CONVERSATIONS}. After that your AI agents stop until your payment is confirmed.`,
    ],
  },
  {
    from: "Aisha Bello",
    ago: "4hrs ago",
    q: "How do I pay?",
    a: ["By bank transfer. The account details are on the Billing page of your dashboard. Send us your receipt on WhatsApp, and we add your conversations once we confirm the payment."],
  },
  {
    from: "Andrew Thomas",
    ago: "4hrs ago",
    q: "Can I manage my AI agents myself?",
    a: ["Yes. You configure your agents, update your business knowledge and review conversations from your dashboard. Our team is there if you need help."],
  },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
      <path d="M6.5 1.5l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3L2 6l3.3-1.2zM12 9l.7 1.8 1.8.7-1.8.7L12 14l-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  );
}

function Badge({ children, solid = false }: { children: string; solid?: boolean }) {
  return (
    <span
      className={`mx-auto flex h-11 w-[216px] items-center justify-center gap-2 rounded-full font-inter text-[16px] ${
        solid ? "bg-white text-[#2563eb] shadow-[0_6px_16px_rgba(37,99,235,0.18)]" : "bg-white/35 text-white backdrop-blur-sm"
      }`}
    >
      <Sparkle className="size-4" />
      {children}
    </span>
  );
}

function Bullets({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-col gap-[9px] font-inter text-[14px] leading-[1.3] text-[#1e293b]">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-2.5">
          <svg width="11" height="11" viewBox="0 0 10 10" fill="none" aria-hidden className={`mt-[3px] shrink-0 ${light ? "text-[#1e293b]" : "text-[#2563eb]"}`}>
            <path d="M1.5 5.2l2.3 2.3L8.5 2.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}

const cta =
  "flex h-12 w-full items-center justify-center rounded-full bg-[#2563eb] font-inter text-[18px] font-semibold text-white shadow-[0_8px_18px_rgba(37,99,235,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]";
const glass = "rounded-[18px] border-[1.5px] border-white/80 bg-white/20 backdrop-blur-[2px]";

export default function PricingPage() {
  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumbJsonLd("Pricing", "/pricing")} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageNav active="PRICING" />

      <section className="pt-[131px]">
        <div className="mx-auto flex max-w-[1062px] flex-col items-center gap-5 px-5 text-center">
          <h1 className="max-w-[972px] font-sans text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.325px] text-[#2563eb]">
            <Words segments={[{ text: "Customer support that scales with your business. Without scaling your workload." }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.35} className="max-w-[960px] font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.2]">
            <p>
              Give your customers timely, consistent support with AI agents that handle routine enquiries, organise
              conversations and bring your team in when human attention is needed.
            </p>
          </Reveal>
          <Reveal delay={0.5} className="flex flex-wrap justify-center gap-3">
            <a href={DASHBOARD_URL} className="inline-flex h-12 w-[209px] items-center justify-center rounded-full bg-[#146ef5] font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5">
              Get started
            </a>
            <a href="/contact-sales" className="inline-flex h-12 w-[209px] items-center justify-center rounded-full bg-[#06b6d4] font-jakarta text-[14px] font-bold text-[#082249] transition hover:-translate-y-0.5">
              Talk to our team
            </a>
          </Reveal>
        </div>

        {/* Sky panel, same artwork and offset as the Services hero. */}
        <div className="relative mt-[23px] overflow-hidden rounded-tl-[clamp(48px,8.3vw,120px)] md:ml-[4.24%]">
          <CropImg src="/figma/services/conversations-bg.jpg" className="absolute inset-0" />
          <div className="relative mx-auto grid max-w-[1252px] gap-6 px-5 pb-[140px] pt-[50px] lg:grid-cols-3 lg:gap-[26px] lg:px-[63px]">
            {/* Free trial */}
            <Reveal className="flex flex-col gap-6">
              <Badge>Start here</Badge>
              <div className={`${glass} flex flex-1 flex-col p-8 pt-11`}>
                <h2 className="font-inter text-[28px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Free trial</h2>
                <p className="mt-3 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">{TRIAL_DAYS} days</p>
                <p className="mt-5 font-inter text-[16px] leading-[1.35]">Set up your AI agents and test them with real customers before you pay anything.</p>
                <div className="my-6 h-px bg-white/70" />
                <Bullets
                  light
                  items={[
                    "Every feature available in your region",
                    "Conversations are free for the whole trial",
                    `${GRACE_CONVERSATIONS} more conversations after it ends, while you pay`,
                  ]}
                />
                <div className="mt-auto pt-9">
                  <a href={DASHBOARD_URL} className={cta}>
                    Start free
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Pay as you go */}
            <Reveal delay={0.1} className="flex flex-col gap-6">
              <Badge solid>After the trial</Badge>
              <div className="flex flex-1 flex-col rounded-[18px] bg-white p-8 pt-11 shadow-[0_20px_50px_rgba(37,99,235,0.15)]">
                <h2 className="font-inter text-[28px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Pay as you go</h2>
                <p className="mt-3 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">
                  <LocalPrice ngn={PACK_PRICE_NGN} />
                </p>
                <p className="mt-2 font-inter text-[16px] text-[#1e293b]">for {PACK_CONVERSATIONS} conversations</p>
                <p className="mt-5 font-inter text-[16px] leading-[1.35]">No monthly subscription. Your conversations don&apos;t expire, and you can buy more any time.</p>
                <div className="my-6 h-px bg-[#e5e7eb]" />
                <Bullets
                  items={[
                    "AI agents on every supported channel",
                    "Your business knowledge",
                    "One inbox for all conversations",
                    "Human escalation",
                    "Unlimited team members",
                    "Analytics and AI Insights",
                    "Voice notes",
                  ]}
                />
                <div className="mt-auto pt-9">
                  <a href={DASHBOARD_URL} className={cta}>
                    Get started
                  </a>
                </div>
                <p className="mt-4 text-center font-inter text-[12px] leading-[1.4] text-[#334155]">
                  <LocalPrice
                    ngn={PACK_PRICE_NGN}
                    render={(_price, currency) =>
                      currency === "NGN" ? "Paid by bank transfer." : "Charged as ₦15,000 by bank transfer. Shown here at a fixed rate."
                    }
                  />
                </p>
              </div>
            </Reveal>

            {/* Fixed package */}
            <Reveal delay={0.2} className="flex flex-col gap-6">
              <Badge>For predictable costs</Badge>
              <div className={`${glass} flex flex-1 flex-col p-8 pt-11`}>
                <h2 className="font-inter text-[28px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Fixed Package</h2>
                <p className="mt-3 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">
                  <LocalPrice ngn={ANNUAL_PACKAGE_NGN} /> <span className="text-[16px] font-normal">/ yr</span>
                </p>
                <p className="mt-2 font-inter text-[16px] text-[#1e293b]">
                  Approximately <LocalPrice ngn={ANNUAL_PACKAGE_NGN / 12} />/month
                </p>
                <p className="mt-5 font-inter text-[16px] leading-[1.35]">A fixed annual subscription for businesses that want predictable platform costs.</p>
                <div className="my-6 h-px bg-white/70" />
                <Bullets
                  light
                  items={["AI-powered customer support", "Limited supported channel connections", "Human escalation", "Support monitoring and visibility"]}
                />
                <div className="mt-auto pt-9">
                  <a href="/contact-sales" className={cta}>
                    Talk to our team
                  </a>
                </div>
                <p className="mt-4 text-center font-inter text-[12px] leading-[1.4] text-[#1e293b]">
                  <LocalPrice
                    ngn={ANNUAL_PACKAGE_NGN}
                    render={(price, currency) =>
                      currency === "NGN"
                        ? `${price} billed annually.`
                        : `${price} billed annually (converted from ₦200,000 at a fixed rate).`
                    }
                  />
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Frequently Asked Questions" />

      <div className="my-[100px]">
        <FullControlBanner />
      </div>

      <SiteFooter />
    </main>
  );
}
