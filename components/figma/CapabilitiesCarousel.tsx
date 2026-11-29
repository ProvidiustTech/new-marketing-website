"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, Reveal, Words } from "../motion";
import CropImg, { type Crop } from "./CropImg";
import { cq, pct } from "./frame";

/* eslint-disable @next/next/no-img-element */

// The card frame from Figma (div.framer-1kd7nbz).
const W = 1000;
const H = 372.75;
const AUTOPLAY_MS = 7000;

type Art = {
  src: string;
  left: number;
  top?: number;
  bottom?: number;
  w: number;
  h: number;
  crop?: Crop;
  radius?: string;
  shadow?: boolean;
};

type Slide = {
  title: string;
  body: string[];
  text: { left: number; bottom: number; titleW: number };
  art: Art[];
};

// Positions, sizes and image crops copied from Figma nodes 2093:8641, 8669, 8680, 8711.
const slides: Slide[] = [
  {
    title: "AI-powered customer support",
    body: [
      "Using Agentic system, our AI understand customer requests, provide relevant responses and guide customers through processes such as product discovery, service enquiries, order questions and booking requests.",
    ],
    text: { left: 64, bottom: 102.75, titleW: 371 },
    art: [
      {
        src: "/figma/services/ui-ai-agent.png",
        left: 500,
        bottom: -159.25,
        w: 489,
        h: 472,
        radius: cq(34, W),
        shadow: true,
        crop: { left: -67.14, top: -7.52, width: 168.79, height: 116.63 },
      },
    ],
  },
  {
    title: "Unified customer conversations",
    body: [
      "Managing separate inboxes makes it difficult to maintain context and keep track of customer requests. This feature enables you to manage conversations across connected channels, View customer interaction history, Monitor ongoing and unresolved conversations,  Identify conversations requiring attention and Move between AI-assisted and human-led support.",
    ],
    text: { left: 64, bottom: 42.75, titleW: 404 },
    art: [
      {
        src: "/figma/services/unified-inbox.png",
        left: 633,
        bottom: 63.75,
        w: 334,
        h: 198,
        crop: { left: -40.76, top: -27.31, width: 144.26, height: 162.18 },
      },
      {
        src: "/figma/services/unified-inbox.png",
        left: 457,
        bottom: -34.25,
        w: 182,
        h: 466,
        crop: { left: 0, top: 0, width: 384.45, height: 100 },
      },
    ],
  },
  {
    title: "Business knowledge management",
    body: [
      "Give your AI agents the information to represent your business accurately.",
      "ProvidiusTech provides a knowledge management environment where your businesses can organise the information their agents use when responding to customers. From company information and business documentation, Organise FAQs, products and service information and also update knowledge as your business evolves.",
    ],
    text: { left: 59, bottom: 17.75, titleW: 404 },
    art: [{ src: "/figma/services/knowledge-ui.png", left: 473, top: 106, w: 527, h: 351 }],
  },
  {
    title: "Human escalation and collaboration",
    body: [
      "Keep human expertise part of every customer support journey.",
      "Our AI agents allows  escalation in sensitive interactions to your support team, providing conversation context so employees can continue assisting customers.",
    ],
    text: { left: 59, bottom: 69.75, titleW: 404 },
    art: [
      {
        src: "/figma/services/escalation-ui.png",
        left: 532,
        bottom: 0,
        w: 370,
        h: 267,
        radius: `${cq(16, W)} ${cq(16, W)} 0 0`,
        crop: { left: 0, top: -1.29, width: 100, height: 102.58 },
      },
    ],
  },
];

function Controls({ idx, setIdx }: { idx: number; setIdx: (i: number) => void }) {
  const go = (dir: number) => setIdx((idx + dir + slides.length) % slides.length);
  const btn =
    "grid size-11 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur transition hover:bg-white/25";
  return (
    <div className="flex items-center gap-6">
      <button type="button" aria-label="Previous capability" onClick={() => go(-1)} className={btn}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="flex items-center gap-2" role="tablist" aria-label="Capabilities">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={s.title}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === idx ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
      <button type="button" aria-label="Next capability" onClick={() => go(1)} className={btn}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

/** "A complete set of capabilities" section: dark glow background and the four capability cards. */
export default function CapabilitiesCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const slide = slides[idx];

  return (
    <section
      id="capabilities"
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* The image carries the rounded top-right corner of the Figma section. */}
      <img
        src="/figma/services/capabilities-bg.png"
        alt=""
        className="absolute inset-0 size-full object-cover object-right-top"
      />

      <div className="relative mx-auto flex max-w-[1443px] flex-col items-center px-5 pb-16 pt-[92px] md:px-10 xl:px-[220px]">
        <div className="flex max-w-[1003px] flex-col items-center gap-3 text-center text-white">
          <h2 className="font-jakarta text-[clamp(24px,2.3vw,32px)] font-bold leading-[1.08]">
            <Words segments={[{ text: "A complete set of capabilities for modern customer support." }]} stagger={0.03} />
          </h2>
          <Reveal delay={0.2} className="max-w-[802px] font-jakarta text-[clamp(14px,1.15vw,16px)] leading-[1.55]">
            <p>
              No matter your industry or how your support operations are structured, We adapts to your existing
              workflows. Our AI agents integrate into the way your business already serves customers, without
              disrupting the way your team works.
            </p>
          </Reveal>
        </div>

        {/* Desktop: the Figma artboard, scaled with the container. */}
        <div className="mt-[60px] hidden w-full max-w-[1000px] md:block [container-type:inline-size]">
        <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-roledescription="carousel">
          <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: cq(48, W) }}>
            <CropImg
              src="/figma/services/cyan-card-bg.png"
              className="absolute inset-0"
              crop={{ left: -1.44, top: 0, width: 102.88, height: 100 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="absolute flex flex-col"
                style={{ left: pct(slide.text.left, W), bottom: pct(slide.text.bottom, H), width: cq(404, W), gap: cq(24, W) }}
                initial={{ opacity: 0, x: -24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
              >
                <h3
                  className="font-jakarta font-bold leading-[1.08] text-[#171a20]"
                  style={{ fontSize: cq(32, W), width: cq(slide.text.titleW, W) }}
                >
                  {slide.title}
                </h3>
                <div className="font-jakarta leading-[1.55] text-[#1e293b]" style={{ fontSize: cq(16, W) }}>
                  {slide.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </motion.div>

              {slide.art.map((a, i) => (
                <motion.div
                  key={`${a.src}-${i}`}
                  className={`absolute ${a.shadow ? "shadow-[0_15px_34px_rgba(0,0,0,0.1)]" : ""}`}
                  style={{
                    left: pct(a.left, W),
                    top: a.top !== undefined ? pct(a.top, H) : undefined,
                    bottom: a.bottom !== undefined ? pct(a.bottom, H) : undefined,
                    width: pct(a.w, W),
                    height: pct(a.h, H),
                    borderRadius: a.radius,
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.1 }}
                >
                  <motion.div
                    className="size-full"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  >
                    <CropImg src={a.src} crop={a.crop} className="size-full" style={{ borderRadius: a.radius }} />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
          {/* Room for the artwork that hangs below the card. */}
          <div style={{ height: cq(170, W) }} />
        </div>

        {/* Phones: the same card stacked, text first. */}
        <div className="mt-10 w-full md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative overflow-hidden rounded-[28px] p-6"
            >
              <img src="/figma/services/cyan-card-bg.png" alt="" className="absolute inset-0 size-full object-cover" />
              <div className="relative">
                <h3 className="font-jakarta text-[24px] font-bold leading-[1.08] text-[#171a20]">{slide.title}</h3>
                <div className="mt-4 flex flex-col gap-2 font-jakarta text-[14px] leading-[1.55] text-[#1e293b]">
                  {slide.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <img src={slide.art[slide.art.length - 1].src} alt="" className="mt-6 w-full rounded-[18px] object-contain" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10">
          <Controls idx={idx} setIdx={setIdx} />
        </div>
      </div>
    </section>
  );
}
