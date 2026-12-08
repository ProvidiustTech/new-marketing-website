import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ANNUAL_PACKAGE_NGN } from "@/lib/currency";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import Faq, { type FaqItem } from "@/components/Faq";
import LocalPrice from "@/components/LocalPrice";
import CropImg from "@/components/figma/CropImg";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: AI Customer Support Plans & Free Early Access",
  description:
    "Simple pricing for AI customer support: an early access package, usage-based billing, or a fixed annual subscription.",
  path: "/pricing",
});

/** Fixed Package price in naira; shown in the visitor's currency by LocalPrice. */
const FIXED_NGN = ANNUAL_PACKAGE_NGN;

// The first answer is from Figma; the other answers are drafted and need sign-off.
const faqs: FaqItem[] = [
  {
    from: "Emma Wilson",
    ago: "2m ago",
    q: "Is the price per agent or per business?",
    a: [
      "Our pricing is structured around the Providiustech platform subscription rather than simply charging for each individual support agent. The final account structure and any usage-based limits should be confirmed in our pricing terms.",
    ],
  },
  {
    from: "James Rodriguez",
    ago: "1hrs ago",
    q: "Is the testing period paid?",
    a: ["No. The Early Access Package is free for 14 days, so you can set up your agents and test them with real conversations first."],
  },
  {
    from: "Sophia Chen",
    ago: "3hrs ago",
    q: "For the Early Access Program what happens when the testing period ends?",
    a: [
      "When the 14 days end, you choose the plan that fits: pay as you go, or the fixed annual package. Your agents, knowledge and conversation history stay in place.",
    ],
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
            <a href="/get-started" className="inline-flex h-12 w-[209px] items-center justify-center rounded-full bg-[#146ef5] font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5">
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
          <div className="relative mx-auto grid max-w-[1252px] gap-6 px-5 pb-[140px] pt-[50px] md:grid-cols-3 md:gap-[26px] md:px-[63px]">
            {/* Early access */}
            <Reveal className="flex flex-col gap-6">
              <Badge>Limited Slot</Badge>
              <div className={`${glass} flex min-h-[575px] flex-col p-8 pt-11`}>
                <h2 className="font-inter text-[28px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Early Access Package</h2>
                <p className="mt-5 font-inter text-[16px] leading-[1.35]">Be among the businesses shaping the future of customer support.</p>
                <div className="my-6 h-px bg-white/70" />
                <Bullets light items={["Every Feature available on Providiustech in your region"]} />
                <a href="/get-started" className={`${cta} mt-auto mb-16`}>
                  Free for 14 Days
                </a>
              </div>
            </Reveal>

            {/* Pay as you go */}
            <Reveal delay={0.1} className="flex flex-col gap-6">
              <Badge solid>Standard</Badge>
              <div className="-my-[15px] flex min-h-[602px] flex-col rounded-[18px] bg-white p-8 shadow-[0_20px_50px_rgba(37,99,235,0.15)]">
                <h2 className="text-center font-inter text-[30px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Pay as you go</h2>
                <div className="my-4 h-px bg-[#e5e7eb]" />
                <p className="font-inter text-[16px] leading-[1.35]">Pay for what your business uses. Get started without committing to a fixed subscription.</p>
                <div className="my-5 h-px bg-[#e5e7eb]" />
                <Bullets
                  items={[
                    "AI-powered customer support",
                    "Business knowledge configuration",
                    "Unlimited supported channel connections",
                    "Unified customer conversations",
                    "Human escalation",
                    "Support monitoring",
                    "AI agent configuration",
                    "Support analytics and AI Insights",
                    "Usage-based billing",
                  ]}
                />
                <a href="/contact-sales" className={`${cta} mt-7`}>
                  Talk to our team
                </a>
                <a href="/contact-sales" className="mt-5 text-center font-inter text-[18px] font-medium text-[#2563eb] hover:underline">
                  Custom quote
                </a>
                <p className="mt-4 text-center font-inter text-[11px] leading-[1.4] text-[#334155]">
                  Charged according to platform usage, with usage rates defined upfront.
                </p>
              </div>
            </Reveal>

            {/* Fixed package */}
            <Reveal delay={0.2} className="flex flex-col gap-6">
              <Badge>for predictable costs</Badge>
              <div className={`${glass} flex min-h-[575px] flex-col p-8 pt-11`}>
                <h2 className="font-inter text-[28px] font-semibold leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">Fixed Package</h2>
                <p className="mt-3 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">
                  <LocalPrice ngn={FIXED_NGN} /> <span className="text-[16px] font-normal">/ yr</span>
                </p>
                <p className="mt-2 font-inter text-[15px] text-[#1e293b]">
                  Approximately <LocalPrice ngn={FIXED_NGN / 12} />/month
                </p>
                <p className="mt-7 font-inter text-[16px] leading-[1.35]">A fixed annual subscription for businesses that want predictable platform costs.</p>
                <div className="my-6 h-px bg-white/70" />
                <Bullets
                  light
                  items={["AI-powered customer support", "limited supported channel connections", "Human escalation", "Support monitoring and Visibility"]}
                />
                <div className="mt-auto pt-7">
                  <a href="/contact-sales" className={cta}>
                    Talk to our team
                  </a>
                </div>
                <a href="/contact-sales" className="mt-5 text-center font-inter text-[18px] font-medium text-[#2563eb] hover:underline">
                  Custom quote
                </a>
                <p className="mt-4 font-inter text-[11px] leading-[1.4] text-[#1e293b]">
                  <LocalPrice
                    ngn={FIXED_NGN}
                    render={(price, currency) =>
                      currency === "NGN"
                        ? `${price} billed annually. Monthly equivalent shown for reference only.`
                        : `${price} billed annually (converted from ₦200,000 at a fixed rate). Monthly equivalent shown for reference only.`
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
