"use client";

import { motion } from "motion/react";
import { EASE } from "../motion";

/* eslint-disable @next/next/no-img-element */

// The Figma panel shows a curved wall of photos inside a sky panel (1225 x 570, radius 60).
// The original photos could not be exported, so this uses the repo's industry photos.
// Swap `photos` for the exported images when they are available.
const photos = [
  "/img/ind-logistics.webp",
  "/img/ind-ecommerce.webp",
  "/img/ind-services.webp",
  "/img/ind-fintech.webp",
  "/img/ind-logistics.webp",
  "/img/ind-services.webp",
  "/img/ind-ecommerce.webp",
];

// Concave arc: outer cards turn toward the viewer and grow, the centre card sits back.
const slots = [
  { x: -44, ry: 58, s: 1.28 },
  { x: -33, ry: 46, s: 1.16 },
  { x: -18.5, ry: 26, s: 1.05 },
  { x: 0, ry: 0, s: 1 },
  { x: 18.5, ry: -26, s: 1.05 },
  { x: 33, ry: -46, s: 1.16 },
  { x: 44, ry: -58, s: 1.28 },
];

export default function IndustryCollage() {
  return (
    <div
      className="relative mx-auto aspect-[1225/570] w-full max-w-[1225px] overflow-hidden rounded-[clamp(28px,4.9vw,60px)]"
      style={{ perspective: "1100px" }}
    >
      <img src="/img/hero-bg.webp" alt="" className="absolute inset-0 size-full scale-125 object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/60 to-transparent" />

      {slots.map((slot, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 aspect-[3/5] w-[14.5%] overflow-hidden rounded-[clamp(10px,1.4vw,18px)] shadow-[0_24px_50px_rgba(0,30,80,0.35)]"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ opacity: 0, left: "50%", rotateY: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, left: `${50 + slot.x}%`, rotateY: slot.ry, scale: slot.s }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 + Math.abs(i - 3) * 0.08 }}
        >
          <motion.img
            src={photos[i]}
            alt=""
            className="size-full object-cover"
            animate={{ scale: [1.05, 1.12, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
          />
        </motion.div>
      ))}
    </div>
  );
}
