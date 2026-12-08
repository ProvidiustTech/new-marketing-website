"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { EASE, Reveal } from "../motion";

import { INDUSTRIES as industries, type Card } from "@/lib/industries";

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

export function CapabilityCard({ card, className = "", delay = 0 }: { card: Card; className?: string; delay?: number }) {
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
          <a
            href={`/industries/${industry.slug}`}
            className="mt-4 font-inter text-[15px] font-semibold text-[#2563eb] hover:underline"
          >
            Learn more about AI support for {industry.label} →
          </a>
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
