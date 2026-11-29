"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { whatsappLink } from "@/lib/site";
import { EASE, Reveal, Words } from "../motion";
import { cq, pct } from "./frame";

/* eslint-disable @next/next/no-img-element */

// Figma node "Photographic banner background" (1149 x 452).
const W = 1149;
const H = 452;

// Line breaks as set in Figma.
const FULL_CONTROL = {
  title: ["Full control", "of your support"],
  body: [
    "A ready-made AI customer support",
    "infrastructure that connects your",
    "channels, automates responses,",
    "and scales with your business.",
  ],
};

/**
 * The photo banner with the stacked "GET STARTED" / "VIEW DEMO" pill. In Figma the dark
 * demo pill sits behind the cyan one, so only its animated chevrons show.
 */
export default function FullControlBanner({
  bgSrc = "/figma/services/banner-bg.png",
  title = FULL_CONTROL.title,
  body = FULL_CONTROL.body,
  bodySize = 20,
}: {
  bgSrc?: string;
  title?: string[];
  /** One entry per line. */
  body?: string[];
  /** Body font size in Figma pixels. */
  bodySize?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04]);

  return (
    <section className="mx-auto w-full max-w-[1149px] px-4 xl:px-0">
      {/* Tablet and up: the Figma artboard. */}
      <div className="hidden [container-type:inline-size] md:block">
        <div
          ref={ref}
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: `${W} / ${H}`, borderRadius: cq(25, W) }}
        >
          <motion.img src={bgSrc} alt="" className="absolute inset-0 size-full object-cover" style={{ scale: bgScale }} />

          <div
            className="absolute font-sans font-medium text-white"
            style={{ left: pct(70, W), top: pct(115, H), width: pct(320, W), fontSize: cq(43, W), lineHeight: 1.05, letterSpacing: "-0.031em" }}
          >
            {title.map((line, i) => (
              <span key={line} className="block">
                <Words segments={[{ text: line }]} delay={0.12 * i} />
              </span>
            ))}
          </div>

          <Reveal
            delay={0.25}
            className="absolute whitespace-nowrap font-sans text-white"
            style={{ left: pct(847, W), top: pct(206, H), fontSize: cq(bodySize, W), lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            {body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </Reveal>

          {/* Demo pill (behind) */}
          <motion.a
            href={whatsappLink("Hi, I'd like to see a demo of ProvidiusTech.")}
            target="_blank"
            rel="noreferrer"
            aria-label="View demo"
            className="absolute bg-[#04549b]"
            style={{ left: pct(890, W), top: pct(319, H), width: pct(167, W), height: pct(41, H), borderRadius: cq(24, W) }}
            whileHover={{ x: 4 }}
          >
            {[116, 128, 140].map((x, i) => (
              <img
                key={x}
                src={`/figma/services/chevron-${i + 1}.svg`}
                alt=""
                className="absolute -rotate-90 animate-chev"
                style={{ left: pct(x, 167), top: pct(10, 41), width: cq(23, W), height: cq(23, W), animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </motion.a>

          {/* Get started pill (front) */}
          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="group absolute bg-[#20edff]"
            style={{ left: pct(836, W), top: pct(319, H), width: pct(175, W), height: pct(41, H), borderRadius: cq(24, W) }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span
              className="absolute font-sans font-semibold text-[#03294a]"
              style={{ left: pct(17, 175), top: pct(12, 41), fontSize: cq(13, W), lineHeight: 1.15, letterSpacing: "-0.018em" }}
            >
              GET STARTED
            </span>
            <span
              className="absolute grid place-items-center bg-[#00425d] transition-transform duration-300 group-hover:translate-x-0.5"
              style={{ left: pct(136, 175), top: pct(4, 41), width: cq(33, W), height: cq(33, W), borderRadius: cq(18, W) }}
            >
              <img src="/figma/services/arrow-group.svg" alt="" style={{ width: cq(13, W), height: cq(11, W) }} />
            </span>
          </motion.a>
        </div>
      </div>

      {/* Phones: stacked banner. */}
      <div className="relative overflow-hidden rounded-[22px] md:hidden">
        <img src={bgSrc} alt="" className="absolute inset-0 size-full object-cover object-[30%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04305a]/85 via-[#04305a]/30 to-transparent" />
        <div className="relative flex min-h-[420px] flex-col justify-end gap-4 p-6 text-white">
          <h3 className="font-sans text-[32px] font-medium leading-[1.05] tracking-[-1px]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
          <p className="font-sans text-[15px] leading-[1.3]">{body.join(" ")}</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="flex h-[41px] w-fit items-center gap-3 rounded-[24px] bg-[#20edff] pl-4 pr-1 font-sans text-[13px] font-semibold text-[#03294a]"
          >
            GET STARTED
            <span className="grid size-[33px] place-items-center rounded-[18px] bg-[#00425d]">
              <img src="/figma/services/arrow-group.svg" alt="" className="h-[11px] w-[13px]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
