"use client";

import { motion } from "motion/react";
import { EASE } from "../motion";
import CropImg, { type Crop } from "./CropImg";
import { cq, pct } from "./frame";

// Figma node 2093:7311 "Hero" (1225 x 570, radius 60).
const W = 1225;
const H = 570;

type Card = {
  src: string;
  alt: string;
  /** Horizontal centre, as an offset from the middle of the panel. */
  cx: number;
  top: number;
  /** Bounding box of the tilted card. */
  boxW: number;
  boxH: number;
  /** The card itself before the tilt is applied. */
  w: number;
  h: number;
  radius: number;
  /** Figma flattens the 3D turn into rotate + vertical squash + skew. */
  transform?: string;
  crop?: Crop;
  /** Distance from the centre card, for the entrance stagger. */
  ring: number;
};

// Listed in Figma's stacking order (later cards draw on top). Left to right on screen:
// warehouse, hotel, shop, packing (centre), delivery, office, courier.
const cards: Card[] = [
  {
    src: "/figma/industries/center-packing.jpg",
    alt: "Business owner packing a customer order",
    cx: 4.02, top: 151.02, boxW: 227, boxH: 379, w: 227, h: 379, radius: 20, ring: 0,
  },
  {
    src: "/figma/industries/left-hotel.jpg",
    alt: "Hotel receptionist welcoming a guest",
    cx: -403.99, top: 47.78, boxW: 70.88, boxH: 361.314, w: 74.087, h: 322.853, radius: 20, ring: 2,
    transform: "rotate(31.36deg) scale(1, 0.87) skewX(30deg)",
    crop: { left: -453.69, top: 0, width: 773.37, height: 100 },
  },
  {
    src: "/figma/industries/left-warehouse.jpg",
    alt: "Warehouse worker loading parcels",
    cx: -483.99, top: -8.23, boxW: 70.88, boxH: 361.314, w: 74.087, h: 322.853, radius: 20, ring: 3,
    transform: "rotate(31.36deg) scale(1, 0.87) skewX(30deg)",
    crop: { left: -405.52, top: 0.09, width: 653.58, height: 100 },
  },
  {
    src: "/figma/industries/left-shop.jpg",
    alt: "Shop assistant handing a customer their purchase",
    cx: -253.12, top: 86.11, boxW: 233.666, boxH: 417.07, w: 238.485, h: 347.244, radius: 20, ring: 1,
    transform: "rotate(17.04deg) scale(1, 0.96) skewX(16.1deg)",
    crop: { left: -73.84, top: -5.81, width: 236.89, height: 108.48 },
  },
  {
    src: "/figma/industries/right-delivery.jpg",
    alt: "Delivery rider handing over an order",
    cx: 257.35, top: 74.43, boxW: 228.513, boxH: 433.088, w: 230.837, h: 364.146, radius: 20, ring: 1,
    transform: "rotate(-17.4deg) scale(1, 0.96) skewX(-16.1deg)",
  },
  {
    src: "/figma/industries/right-office.jpg",
    alt: "Professional working in an office",
    cx: 405.61, top: 42.01, boxW: 70.813, boxH: 366.011, w: 67.504, h: 330.127, radius: 12, ring: 2,
    transform: "rotate(-32.4deg) scale(1, 0.87) skewX(-30deg)",
    crop: { left: -160.64, top: 1.36, width: 326.07, height: 100 },
  },
  {
    src: "/figma/industries/right-courier.jpg",
    alt: "Courier smiling with a parcel",
    cx: 475.62, top: -17.98, boxW: 70.813, boxH: 366.011, w: 67.504, h: 330.127, radius: 12, ring: 3,
    transform: "rotate(-32.4deg) scale(1, 0.87) skewX(-30deg)",
    crop: { left: -478.62, top: -0.1, width: 868.96, height: 100 },
  },
];

/** Curved wall of industry photos over the sky, exactly as laid out in Figma. */
export default function IndustryCollage() {
  return (
    <div className="mx-auto w-full max-w-[1225px] [container-type:inline-size]">
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${W} / ${H}`, borderRadius: cq(60, W) }}
      >
        <CropImg
          src="/figma/industries/sky.png"
          className="absolute inset-0"
          crop={{ left: 0, top: 0, width: 100, height: 272.81 }}
        />

        {cards.map((c) => (
          <motion.div
            key={c.src}
            className="absolute flex items-center justify-center"
            style={{
              left: pct(W / 2 + c.cx, W),
              top: pct(c.top, H),
              width: pct(c.boxW, W),
              height: pct(c.boxH, H),
              x: "-50%",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 + c.ring * 0.12 }}
          >
            <motion.div
              className="flex size-full items-center justify-center"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6 + c.ring, repeat: Infinity, ease: "easeInOut", delay: c.ring * 0.4 }}
            >
              {/* The tilt lives on a plain element so the float animation can't overwrite it. */}
              <div
                className="shrink-0"
                style={{ width: `${(c.w / c.boxW) * 100}%`, height: `${(c.h / c.boxH) * 100}%`, transform: c.transform }}
              >
                <CropImg src={c.src} alt={c.alt} crop={c.crop} className="size-full" style={{ borderRadius: cq(c.radius, W) }} />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
