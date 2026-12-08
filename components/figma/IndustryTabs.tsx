"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { EASE, Reveal } from "../motion";

type Tone = "hl" | "plain" | "accent";
type Card = { title: string; body: string; tone: Tone };
type Industry = { label: string; title: string; body: string[]; tags: string[]; cards: Card[] };

// Copy transcribed from the Figma Industries page and frames 2147224258 / 263 / 264.
// Card order is always: highlighted, plain, cyan, wide plain, highlighted.
const industries: Industry[] = [
  {
    label: "E-commerce & Retail",
    title: "More Orders Shouldn't Mean More Unanswered Messages.",
    body: [
      "As your store grows, customer support grows with it. Customers want to know what you're selling, how to order, when their order will arrive e.t.c.",
      "When the same questions keep coming through WhatsApp, Instagram, email and other channels, your team spends more time answering enquiries than actually managing your business.",
    ],
    tags: ["Online stores", "Retail brands", "Fashion", "Lifestyle", "Product-based businesses."],
    cards: [
      { title: "Product enquiries", body: "Guide customers through how to purchase, explain ordering processes and help them understand what they need to complete a purchase.", tone: "hl" },
      { title: "Shopping and ordering guidance", body: "Guide customers through how to purchase, explain ordering processes and help them understand what they need to complete a purchase.", tone: "plain" },
      { title: "Delivery and fulfilment enquiries", body: "Explain delivery timelines, shipping options, fulfilment policies and delivery procedures using your business's available information.", tone: "accent" },
      { title: "Returns, refunds and exchanges", body: "Explain your return and refund policies, eligibility, procedures and what customers need to do next.", tone: "plain" },
      { title: "Order-related questions", body: "Handle common questions about ordering, purchases, customer requests and next steps, while directing enquiries requiring order-specific investigation to your team.", tone: "hl" },
    ],
  },
  {
    label: "Financial Services",
    title: "When Money Is Involved, Customers Expect Answers Immediately.",
    body: [
      "Financial products come with questions that customers don't want to wait hours to have answered. Account access, fees, verification requirements, payment issues and product explanations all generate support requests.",
      "For fintech businesses, an inefficient response isn't just an inconvenience. It can affect trust in the product and confidence in the  support team.",
    ],
    tags: ["Digital banks", "Payment providers", "Money transfer services", "Payment platforms"],
    cards: [
      { title: "Product and account information", body: "Explain account features, available services, account types, eligibility, product requirements and how your financial products work.", tone: "hl" },
      { title: "Transaction and payment enquiries", body: "Guide customers through common payment questions, transfer processes, transaction terminology and the appropriate steps for reporting payment issues.", tone: "plain" },
      { title: "Verification and onboarding guidance", body: "Explain KYC requirements, verification steps, onboarding processes and documentation customers need to complete.", tone: "accent" },
      { title: "Fees, limits and service policies", body: "Answer questions about charges, limits, service conditions, product policies and other information using your approved knowledge base.", tone: "plain" },
      { title: "Sensitive issue escalation", body: "Recognise when a customer reports fraud, suspicious activity, an unresolved financial issue or a sensitive complaint that requires a trained support specialist.", tone: "hl" },
    ],
  },
  {
    label: "Delivery & Logistics",
    title: "Keep Deliveries Moving And Customers Informed Per Second.",
    body: [
      "Customers want to know where their package is, when it will arrive, how to arrange a delivery, what happens when a delivery fails, and how to resolve issues along the way.",
      "For logistics businesses, support enquiries can quickly become overwhelming especially when dispatch, operations and customer support are all dealing with the same customer issues",
    ],
    tags: ["Courier companies", "Last-mile delivery services", "Logistics operators", "Dispatch businesses", "Shipping providers"],
    cards: [
      { title: "Delivery service enquiries", body: "Explain delivery options, service coverage, delivery timelines, pricing information and the processes customers need to understand before booking.", tone: "hl" },
      { title: "Pickup and delivery arrangements", body: "Answer questions about pickup requests, delivery arrangements, scheduling procedures and the information customers need to provide.", tone: "plain" },
      { title: "Delayed, missed or unsuccessful deliveries", body: "Guide customers through your processes for delays, failed delivery attempts, missing packages and delivery-related complaints.", tone: "accent" },
      { title: "Tracking and delivery guidance", body: "Help customers understand how to track shipments, interpret delivery updates and navigate your tracking or delivery process. Live shipment status can be provided when the relevant tracking data is connected and available.", tone: "plain" },
      { title: "Customer and merchant support", body: "Respond to recurring questions from customers, merchants and delivery partners about your logistics services, requirements and processes.", tone: "hl" },
    ],
  },
  {
    label: "Professional & Service Businesses",
    title: "Your Customers Need Your Services, Support Shouldn’t Be A Blocker.",
    body: [
      "Whether you're providing consultations, treatments, repairs, professional services or specialised customer experiences, customers often need information before they're ready to book or engage.",
      "Providiustech helps service-based businesses turn incoming enquiries into informed customers, while keeping their teams available for the work that actually requires them.",
    ],
    tags: ["Beauty and wellness businesses", "Consulting firms", "Appointment-based services.", "Repair and maintenance businesses"],
    cards: [
      { title: "Service information", body: "Explain your services, packages, offerings, processes, what is included and how customers can determine which service is right for them.", tone: "hl" },
      { title: "Booking and appointment enquiries", body: "Answer questions about appointments, booking procedures, available services, scheduling requirements and how customers can secure a booking.", tone: "plain" },
      { title: "Pricing and consultation enquiries", body: "Provide information about service pricing, packages, consultation fees and other business-defined costs, helping customers understand what to expect before engaging.", tone: "accent" },
      { title: "Customer follow-up and human assistance", body: "Handle preliminary enquiries, guide prospective customers through next steps and hand conversations over to your team when individual attention is required.", tone: "plain" },
      { title: "Requirements and preparation", body: "Explain what customers need before an appointment, consultation, service visit or engagement, including preparation steps and relevant policies.", tone: "hl" },
    ],
  },
];

/** The "Live Conversation" card from the Figma panel. Messages play out on a loop. */
function ChatMock() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 7), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-[430px] w-full max-w-[953px] items-center justify-center rounded-[24px] bg-gradient-to-b from-[#e3edfd] to-[#bed6fb] px-4 md:h-[490px]">
      <div className="flex h-[400px] w-full max-w-[460px] flex-col rounded-[16px] bg-white p-5 shadow-[0_20px_50px_rgba(37,99,235,0.15)] md:h-[412px]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-[#e8f0ff]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M7 1.5c3 0 5.5 2.2 5.5 5s-2.5 5-5.5 5c-.7 0-1.4-.1-2-.3L2 12.5l.8-2.4C2 9.2 1.5 8 1.5 6.5c0-2.8 2.5-5 5.5-5z" stroke="#2563eb" strokeWidth="1.2" />
              </svg>
            </span>
            <div>
              <p className="font-inter text-[12px] font-semibold text-[#0f172a]">Live Conversation</p>
              <p className="font-inter text-[10px] text-[#94a3b8]">WhatsApp · Active now</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 font-inter text-[10px] text-[#64748b]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-[#22c55e]" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#22c55e]" />
            </span>
            Online
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 pt-6">
          <AnimatePresence>
            {step >= 1 && (
              <motion.div key="q" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="ml-auto text-right">
                <p className="rounded-[10px] bg-[#f1f5f9] px-3 py-2 font-inter text-[11px] text-[#334155]">Hi, where is my order?</p>
                <p className="mt-1 font-inter text-[9px] text-[#94a3b8]">2:34 PM</p>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="checking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-fit">
                <p className="flex items-center gap-1.5 rounded-[8px] bg-[#eef4ff] px-2.5 py-1.5 font-inter text-[10px] text-[#2563eb]">
                  <span className="size-2.5 animate-spin rounded-full border-[1.5px] border-[#2563eb] border-t-transparent" />
                  Checking order status...
                </p>
                <span className="mt-1 flex gap-1 pl-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-1 animate-wave rounded-full bg-[#2563eb]" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </span>
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div key="a" initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="w-[78%]">
                <div className="rounded-[10px] bg-[#2563eb] p-3 font-inter text-white shadow-[0_8px_18px_rgba(37,99,235,0.25)]">
                  <p className="text-[11px]">Your order will arrive tomorrow. Here&apos;s your tracking link.</p>
                  <p className="mt-2 rounded-[6px] bg-white/15 px-2 py-1.5 text-[10px]">🚚 Track Package →</p>
                  <p className="mt-2 text-[9px] text-white/70">2:34 PM</p>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-inter text-[9px] text-[#64748b]">
                  <span className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-[#22c55e]" />
                    Confidence: High
                  </span>
                  <span>Source: Order data</span>
                </div>
                <p className="mt-1 font-inter text-[9px] text-[#94a3b8]">Assign to human</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2 border-t border-[#f1f5f9] pt-3">
          <span className="font-inter text-[10px] text-[#cbd5e1]">⌀</span>
          <span className="flex-1 font-inter text-[10px] text-[#94a3b8]">Type a message...</span>
          <span className="grid size-5 place-items-center rounded-[5px] bg-[#2563eb]">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="white" aria-hidden>
              <path d="M1 1l6 3-6 3 1-3-1-3z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function CapabilityCard({ card, className = "", delay = 0 }: { card: Card; className?: string; delay?: number }) {
  const inner = (
    <>
      <h4 className="font-inter text-[clamp(20px,1.85vw,26px)] font-semibold leading-[1.1] tracking-[-0.6px]">{card.title}</h4>
      <p className={`mt-3 font-inter text-[clamp(13px,1.05vw,15px)] leading-[1.35] ${card.tone === "accent" ? "text-[#073042]" : "text-[#334155]"}`}>
        {card.body}
      </p>
    </>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      whileHover={{ y: -6 }}
      className={className}
    >
      {card.tone === "hl" ? (
        <div className="h-full rounded-[14px] bg-gradient-to-br from-[#1d4ed8] via-[#3b82f6] to-[#7dd3fc] p-[7px] shadow-[0_10px_26px_rgba(37,99,235,0.18)]">
          <div className="flex h-full flex-col rounded-[9px] bg-white p-5 text-[#171a20]">{inner}</div>
        </div>
      ) : card.tone === "accent" ? (
        <div className="flex h-full flex-col rounded-[14px] bg-gradient-to-b from-[#06b6d4] to-[#1cc6df] p-6 text-[#0b2540]">{inner}</div>
      ) : (
        <div className="flex h-full flex-col justify-center rounded-[14px] bg-[#e8ebf3] p-6 text-[#171a20]">{inner}</div>
      )}
    </motion.div>
  );
}

/** Industry tabs: one panel per sector with its copy, tags, live chat mock and capability cards. */
// Height of the fixed page nav (top offset + pill), so the tab bar pins just below it.
const NAV_OFFSET = { base: 96, md: 92 };

export default function IndustryTabs() {
  const [idx, setIdx] = useState(0);
  const [stuck, setStuck] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const industry = industries[idx];
  const [a, b, c, d, e] = industry.cards;

  // "Stuck" once the spot the bar starts from has scrolled up under the page nav.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < NAV_OFFSET.base),
      { rootMargin: `-${NAV_OFFSET.base}px 0px 0px 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = (i: number) => {
    setIdx(i);

    // Scrolled into the section? Go back to the top of the new industry's content.
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) {
      const offset = -(window.innerWidth >= 768 ? NAV_OFFSET.md : NAV_OFFSET.base);
      if (lenis) lenis.scrollTo(section, { offset });
      else window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
    }

    // Keep the chosen tab centred in the swipeable strip on smaller screens.
    const strip = stripRef.current;
    const btn = strip?.children[i] as HTMLElement | undefined;
    if (strip && btn && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="mx-auto w-full max-w-[1000px] px-5 xl:px-0">
      <div ref={sentinelRef} aria-hidden className="h-px" />

      {/* Second nav: pins under the page nav for the whole industry section, then scrolls away with it. */}
      <div className="sticky top-[96px] z-40 -mx-5 px-3 md:top-[92px] lg:mx-0 lg:px-0">
        <Reveal>
          <nav
            aria-label="Industries"
            className={`mx-auto w-full rounded-[18px] transition-all duration-300 lg:w-fit ${
              stuck ? "bg-white/85 p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.14)] backdrop-blur-xl md:p-2" : ""
            }`}
          >
            <div
              ref={stripRef}
              role="tablist"
              className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 lg:flex-wrap lg:justify-center lg:gap-4 lg:overflow-visible lg:px-0"
            >
              {industries.map((ind, i) => {
                const on = i === idx;
                return (
                  <button
                    key={ind.label}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => select(i)}
                    className={`flex shrink-0 snap-center flex-col justify-center rounded-[10px] px-4 text-left transition-all duration-300 md:px-6 ${
                      stuck ? "h-[52px] md:h-[60px]" : "h-[68px] md:h-[95px]"
                    } ${
                      on
                        ? "bg-[#14bfd6] text-white shadow-[0_10px_24px_rgba(6,182,212,0.3)]"
                        : "border border-[#eef0f4] bg-white text-[#1e293b] shadow-[0_2px_6px_rgba(15,23,42,0.04)] hover:border-[#14bfd6]/50"
                    }`}
                  >
                    <span
                      className={`font-inter font-medium uppercase tracking-[0.3px] transition-all duration-300 ${
                        stuck ? "text-[9px] leading-[12px]" : "text-[10px] leading-[16px] md:text-[11px] md:leading-[18px]"
                      } ${on ? "text-white/85" : "text-[#64748b]"}`}
                    >
                      By industry
                    </span>
                    <span
                      className={`whitespace-nowrap font-inter font-semibold leading-[1.4] transition-all duration-300 ${
                        stuck ? "text-[13px] md:text-[14px]" : "mt-0.5 text-[14px] md:mt-1 md:text-[15px]"
                      }`}
                    >
                      {ind.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-8 flex flex-col items-center"
        >
          <h2 className="text-center font-jakarta text-[clamp(30px,3.6vw,52px)] font-medium leading-[1.15] tracking-[-0.5px] text-[#2563eb]">
            {industry.title}
          </h2>
          <div className="mt-5 flex max-w-[1000px] flex-col gap-[1em] text-center font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.35] text-[#1e293b]">
            {industry.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {industry.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[rgba(37,99,235,0.45)] px-3.5 py-[5px] font-inter text-[11px] font-bold uppercase tracking-[0.5px] text-white"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 w-full">
            <ChatMock />
          </div>

          <h3 className="mt-16 w-full font-inter text-[clamp(26px,2.6vw,36px)] font-medium tracking-[-0.8px] text-[#171a20]">
            What Your AI Agent Can <span className="text-[#2563eb]">Handle</span>
          </h3>
          <div className="mt-6 grid w-full grid-cols-1 gap-5 md:grid-cols-12">
            <CapabilityCard card={a} className="min-h-[231px] md:col-span-4" />
            <CapabilityCard card={b} className="min-h-[231px] md:col-span-4" delay={0.08} />
            <CapabilityCard card={c} className="min-h-[231px] md:col-span-4" delay={0.16} />
            <CapabilityCard card={d} className="min-h-[240px] md:col-span-7" delay={0.08} />
            <CapabilityCard card={e} className="min-h-[240px] md:col-span-5" delay={0.16} />
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
