"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE, Reveal } from "../motion";
import CropImg, { type Crop } from "./CropImg";
import { cq, pct } from "./frame";

/* eslint-disable @next/next/no-img-element */

// Figma node 2093:4486 "Connected customer support hero".
const W = 1210;
const H = 610;

/** Absolutely placed box inside the artboard, in Figma pixels. */
function At({ x, y, w, h, children, className = "" }: { x: number; y: number; w: number; h: number; children: ReactNode; className?: string }) {
  return (
    <div className={`absolute ${className}`} style={{ left: pct(x, W), top: pct(y, H), width: pct(w, W), height: pct(h, H) }}>
      {children}
    </div>
  );
}

/** A floating channel card: rises in on scroll, then bobs. Optional tilt and image crop. */
function Card({
  src,
  alt,
  crop,
  rot = 0,
  inner,
  radius = 12,
  shadow,
  delay,
  float,
}: {
  src: string;
  alt: string;
  crop?: Crop;
  rot?: number;
  inner?: { w: number; h: number; boxW: number; boxH: number };
  radius?: number;
  shadow?: string;
  delay: number;
  float: number;
}) {
  return (
    <motion.div
      className="size-full"
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      <motion.div
        className="flex size-full items-center justify-center"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5 + float * 0.4, repeat: Infinity, ease: "easeInOut", delay: float * 0.3 }}
      >
        <CropImg
          src={src}
          alt={alt}
          crop={crop}
          className="shrink-0"
          style={{
            width: inner ? `${(inner.w / inner.boxW) * 100}%` : "100%",
            height: inner ? `${(inner.h / inner.boxH) * 100}%` : "100%",
            rotate: `${rot}deg`,
            borderRadius: cq(radius, W),
            boxShadow: shadow,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

const copy = {
  title: "One connected system. From customer enquiry to resolution.",
  body: "Each capability plays a role in delivering a more connected customer support experience. From the moment a customer reaches your business to the point their request is handled or escalated, Providiustech helps keep the process organised.",
};

/** Channel cards floating over a dotted grid, tied together by the headline copy. */
export default function ConnectedSystem() {
  return (
    <section className="mx-auto w-full max-w-[1210px] px-4 xl:px-0">
      <div className="[container-type:inline-size]">
        <div
          className="relative w-full overflow-hidden rounded-[27px] border border-[#cbddff] bg-[#fbfdff]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <img
            src="/figma/services/dotted-bg.svg"
            alt=""
            className="absolute max-w-none"
            style={{ left: pct(-1, W), top: pct(-1, H), width: "100%", height: pct(801, H) }}
          />
          <motion.img
            src="/figma/services/dotted-channels.svg"
            alt=""
            className="absolute max-w-none"
            style={{ left: pct(-121, W), top: pct(115, H), width: pct(1111, W), height: pct(415, H) }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4 }}
          />

          <At x={590} y={-1} w={283} h={180}>
            <Card src="/figma/services/telegram-card.png" alt="Telegram conversation" radius={0} delay={0.1} float={0} />
          </At>
          <At x={69} y={-24} w={298.568} h={244.375}>
            <Card
              src="/figma/services/instagram-card.png"
              alt="Instagram message"
              rot={24.34}
              inner={{ w: 259.458, h: 150.848, boxW: 298.568, boxH: 244.375 }}
              crop={{ left: -12.21, top: -10.07, width: 125, height: 143.39 }}
              shadow="0 7px 19px rgba(59,130,246,0.09), 0 5px 10px rgba(0,0,0,0.1)"
              delay={0.2}
              float={1}
            />
          </At>
          <At x={21} y={201} w={226.667} h={131.499}>
            <Card
              src="/figma/services/whatsapp-card.png"
              alt="WhatsApp conversation"
              rot={7.34}
              inner={{ w: 215.033, h: 104.902, boxW: 226.667, boxH: 131.499 }}
              crop={{ left: -12.39, top: -7.7, width: 123.63, height: 157.53 }}
              radius={24}
              shadow="0 6px 56px rgba(59,130,246,0.24)"
              delay={0.3}
              float={2}
            />
          </At>
          <At x={873} y={11} w={283} h={215}>
            <Card src="/figma/services/email-card.png" alt="Email enquiry" radius={0} delay={0.4} float={3} />
          </At>
          <At x={387} y={11} w={179} h={147}>
            <Card
              src="/figma/services/webchat-card.png"
              alt="Website chat"
              crop={{ left: -8.3, top: -0.11, width: 116.61, height: 116.26 }}
              shadow="0 36px 21px rgba(59,130,246,0.05), 0 4px 9px rgba(59,130,246,0.1)"
              delay={0.5}
              float={4}
            />
          </At>
          <At x={994.5} y={218} w={222} h={129}>
            <Card
              src="/figma/services/facebook-card.png"
              alt="Facebook delivery message"
              radius={0}
              crop={{ left: -10.86, top: -10.85, width: 110.92, height: 144.19 }}
              shadow="0 24px 24px rgba(37,99,235,0.09), 0 6px 13px rgba(37,99,235,0.1)"
              delay={0.6}
              float={5}
            />
          </At>

          {/* Brand tile */}
          <At x={563.5} y={226} w={100} h={99}>
            <motion.div
              className="relative size-full border border-[#e2edff] bg-[#f8fcff] drop-shadow-[0_14px_10px_rgba(10,89,178,0.18)]"
              style={{ borderRadius: cq(17, W) }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            >
              <CropImg
                src="/figma/blog/logo.png"
                alt="Providiustech"
                className="absolute"
                style={{ left: "14%", top: `${(19 / 99) * 100}%`, width: "70%", height: `${(58 / 99) * 100}%` }}
                crop={{ left: -0.62, top: -45.61, width: 459.57, height: 184.21 }}
              />
            </motion.div>
          </At>

          {/* Headline: inside the artboard from tablet up. */}
          <div
            className="absolute hidden flex-col items-center text-center md:flex"
            style={{ left: pct(230.5, W), top: pct(359, H), width: pct(766, W), gap: cq(20, W) }}
          >
            <Reveal>
              <h3
                className="font-sans font-semibold leading-[1.2] text-[#2563eb]"
                style={{ fontSize: cq(40, W), letterSpacing: "-0.033em" }}
              >
                {copy.title}
              </h3>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="font-jakarta leading-[1.2] text-[#1e293b]" style={{ fontSize: cq(20, W) }}>
                {copy.body}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Phones: headline below the artwork. */}
      <div className="mt-6 text-center md:hidden">
        <h3 className="font-sans text-[26px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#2563eb]">{copy.title}</h3>
        <p className="mt-4 font-jakarta text-[15px] leading-[1.4] text-[#1e293b]">{copy.body}</p>
      </div>
    </section>
  );
}
