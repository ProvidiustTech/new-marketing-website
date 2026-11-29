"use client";

import { motion } from "motion/react";
import { EASE } from "../motion";

/* eslint-disable @next/next/no-img-element */

// Offsets (px) and tilts taken from the Figma frame.
const channels = [
  { name: "WhatsApp", icon: "/figma/services/icon-whatsapp.svg", x: -162, rot: -14 },
  { name: "Telegram", icon: "/figma/services/icon-telegram.svg", x: -92, rot: 9 },
  { name: "Instagram", icon: "/figma/services/icon-instagram.svg", x: -18, rot: -8 },
  { name: "Messenger", icon: "/figma/services/icon-messenger.svg", x: 45, rot: 2 },
  { name: "Email", icon: "/figma/services/icon-email.svg", x: 108, rot: -8 },
  { name: "Website chat", icon: "/figma/services/icon-webchat.svg", x: 162, rot: -14 },
];

/** The row of channel tiles. Tiles pop in on scroll, then bob gently and lift on hover. */
export default function ChannelShortcuts() {
  return (
    <div
      role="img"
      aria-label="WhatsApp, Telegram, Instagram, Messenger, email and website chat"
      className="relative mx-auto h-[127px] w-[534px] max-w-full rounded-[60px] bg-gradient-to-b from-[#fafafa] to-[#ededed] shadow-[0_4px_6px_rgba(0,0,0,0.12)]"
    >
      {channels.map((c, i) => (
        <div
          key={c.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `calc(50% + ${c.x}px)`, top: "calc(50% - 3px)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 * i, ease: EASE }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
              whileHover={{ scale: 1.1 }}
              style={{ rotate: c.rot }}
              className="grid size-[78px] place-items-center rounded-[20px] border border-[#dfe9fd] bg-white shadow-[0_12px_14px_rgba(0,64,133,0.18)]"
            >
              <img src={c.icon} alt={c.name} className="size-[44px]" />
            </motion.div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
