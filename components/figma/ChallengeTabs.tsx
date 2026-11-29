"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, Reveal } from "../motion";

/* eslint-disable @next/next/no-img-element */

const ROTATE_MS = 6500;

// Icons and copy from the Figma frames 2147224259 / 265 / 266.
const tabs = [
  {
    label: "Growing enquiry volume",
    icon: "/figma/services/icon-chart.svg",
    iconSize: 24,
    lead: "As your customer base expands, support requests multiply.",
    body: "More people need answers, more issues require attention, and your team is expected to keep pace without letting response quality slip.",
  },
  {
    label: "Fragmented conversations",
    icon: "/figma/services/icon-image1.svg",
    iconSize: 26,
    lead: "",
    body: "Now your customer conversations are happening across WhatsApp, email, various social media platform and web chat. Without a connected view, context gets scattered, follow-ups get missed, and your team has to jump between platforms to keep track.",
  },
  {
    label: "Repetitive support",
    icon: "/figma/services/icon-repeat.svg",
    iconSize: 24,
    lead: "",
    body: "A significant portion of customer support involves answering questions your team has already answered countless times. The repetition takes time away from troubleshooting, resolving complex issues, and actually improving the customer experience.",
  },
];

/** "The customer support challenge": three tabs that auto-rotate and pause on hover. */
export default function ChallengeTabs() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % tabs.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const active = tabs[idx];

  return (
    <section
      className="mx-auto flex w-full max-w-[1062px] flex-col items-center px-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal className="mt-10 max-w-[640px] text-center">
        <h2 className="font-jakarta text-[clamp(30px,3.4vw,48px)] font-normal leading-[1.4] tracking-[-1px] text-black">
          THE CUSTOMER SUPPORT CHALLENGE
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-7 text-center font-jakarta text-[clamp(14px,1.15vw,16px)] font-medium leading-[1.2] text-[#1e293b]">
        <p>
          As your businesses grow, customer conversations and workflow become harder to keep up with. Enquiries arrive
          from different channels, the same questions get answered repeatedly, and important requests and sales can get
          lost between conversations.
        </p>
        <p className="mt-[1.2em]">
          Your team shouldn&apos;t have to choose between responding quickly and giving customers the attention they
          deserve.
        </p>
      </Reveal>

      <div className="mt-9 w-full max-w-[960px]">
        <div role="tablist" className="grid grid-cols-3">
          {tabs.map((t, i) => {
            const isActive = i === idx;
            return (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setIdx(i)}
                className="flex flex-col items-center gap-[19px] pb-5"
              >
                <span
                  className={`grid size-[38px] place-items-center rounded-[12px] transition-all duration-500 ${
                    isActive
                      ? "bg-[#06b6d4] drop-shadow-[0_3px_2.5px_rgba(0,0,0,0.2)]"
                      : "bg-gradient-to-b from-[rgba(0,0,0,0.08)] to-[rgba(0,0,0,0.25)] shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                  }`}
                >
                  <img src={t.icon} alt="" style={{ width: t.iconSize, height: t.iconSize }} />
                </span>
                <span
                  className={`font-inter text-[clamp(12px,1.15vw,16px)] font-medium leading-[18px] text-black transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-40 hover:opacity-70"
                  }`}
                >
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grey rule with the black indicator under the active tab. */}
        <div className="relative h-px w-full bg-[#d6d6d6]">
          <motion.span
            className="absolute left-0 top-0 h-px w-1/3 bg-black"
            animate={{ x: `${idx * 100}%` }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>

        <div className="mx-auto min-h-[160px] max-w-[660px] pt-[38px] text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              role="tabpanel"
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex flex-col gap-[7px] font-jakarta text-[16px] text-[#222]"
            >
              {active.lead && <p className="leading-[22.4px]">{active.lead}</p>}
              <p className="leading-[26px]">{active.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
