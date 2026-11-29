"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EASE, Reveal } from "../motion";
import CropImg from "./CropImg";
import { cq, pct } from "./frame";

/* eslint-disable @next/next/no-img-element */

// The Figma grid repeats one article four times. Replace with real posts when they exist.
const posts = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  title: ["How Slow Response Times Are Costing You Sales", "(And How to Fix It)"],
  excerpt: [
    "Most businesses don’t realize how much revenue they’re losing",
    "because of slow response times. It’s not always obvious.",
    "There’s no notification that says:",
    "“You just lost a customer because you replied too late.”",
    "But it happens every day.",
  ],
  tags: ["E-commerce", "Enterprise Ai", "Sales"],
}));

// Hero box from Figma (node 2093:7494, 1225 x 570).
const W = 1225;
const H = 570;

function Meta({ media = false, size }: { media?: boolean; size?: string }) {
  return (
    <p className="whitespace-nowrap font-inter uppercase" style={{ fontSize: size }}>
      <span className="font-semibold text-[#2563eb]">{media ? "Providiustech Media" : "Providiustech"}</span>
      <span className="text-[1.5em] leading-none">. </span>
      <span className={`font-medium tracking-[0.04em] ${media ? "text-[#9ca3af]" : "text-[#1e293b]"}`}>April 25th 2026 .  4 mins read</span>
    </p>
  );
}

/** Blog hero box (search + featured post) and the filterable article grid. */
export default function BlogIndex() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl+K focuses search, like the keycaps in the design suggest.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => [...p.title, ...p.excerpt, ...p.tags].join(" ").toLowerCase().includes(q));
  }, [query]);

  const rows: (typeof posts)[] = [];
  for (let i = 0; i < filtered.length; i += 2) rows.push(filtered.slice(i, i + 2));

  const search = (
    <label className="flex h-11 items-center rounded-[10px] bg-[#f1f1f1] pl-4 pr-1.5 focus-within:ring-2 focus-within:ring-[#2563eb]/40">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search posts"
        aria-label="Search posts"
        className="min-w-0 flex-1 bg-transparent font-inter text-[15.4px] text-[#222] outline-none placeholder:text-[#666]"
      />
      <kbd className="grid h-8 w-8 place-items-center rounded-[6px] border border-[#ddd] bg-white font-sans text-[12px] text-[#555]">⌘</kbd>
      <kbd className="ml-1 grid h-8 w-[26px] place-items-center rounded-[6px] border border-[#ddd] bg-white font-sans text-[12px] text-[#555]">K</kbd>
    </label>
  );

  const readMore =
    "inline-flex h-12 items-center rounded-full bg-[#146ef5] px-9 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2b7cff]";

  return (
    <>
      {/* Hero box: Figma artboard from tablet up. */}
      <Reveal y={50} duration={1.1} className="mx-auto hidden w-full max-w-[1225px] [container-type:inline-size] md:block">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}`, borderRadius: cq(60, W) }}>
          <CropImg src="/figma/blog/hero-banner.png" className="absolute inset-0" crop={{ left: 0, top: 0, width: 100, height: 272.81 }} />

          <div className="absolute" style={{ left: pct(252, W), right: pct(253, W), top: pct(52, H) }}>
            {search}
          </div>

          <div
            className="absolute bg-white/50"
            style={{ left: pct(26, W), bottom: pct(52, H), width: pct(1173, W), height: pct(374, H), borderRadius: cq(48, W) }}
          >
            <div className="absolute flex flex-col" style={{ left: pct(80.5, 1173), top: pct(54, 374), gap: cq(24, W) }}>
              <h2 className="font-jakarta font-bold leading-[1.2] text-[#1e293b]" style={{ fontSize: cq(36, W), width: cq(496, W) }}>
                How to Automate <span className="text-[#2563eb]">Customer Support </span>for E-commerce (Step-by-Step Guide) that runs
                itself
              </h2>
              <Meta size={cq(16, W)} />
            </div>
            <motion.div
              className="absolute overflow-hidden"
              style={{ left: pct(621.5, 1173), top: pct(13, 374), width: pct(492, 1173), height: pct(348, 374), borderRadius: cq(24, W) }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img src="/figma/blog/blog-image.png" alt="" className="size-full object-cover" />
            </motion.div>
            <a href="#" className={`${readMore} absolute`} style={{ left: pct(81, 1173), top: pct(294, 374) }}>
              Read Full Story
            </a>
          </div>
        </div>
      </Reveal>

      {/* Hero box on phones. */}
      <div className="relative overflow-hidden rounded-[28px] p-4 md:hidden">
        <CropImg src="/figma/blog/hero-banner.png" className="absolute inset-0" crop={{ left: 0, top: 0, width: 100, height: 272.81 }} />
        <div className="relative flex flex-col gap-4">
          {search}
          <div className="flex flex-col gap-4 rounded-[24px] bg-white/60 p-5">
            <img src="/figma/blog/blog-image.png" alt="" className="aspect-[492/348] w-full rounded-[16px] object-cover" />
            <h2 className="font-jakarta text-[24px] font-bold leading-[1.2] text-[#1e293b]">
              How to Automate <span className="text-[#2563eb]">Customer Support</span> for E-commerce (Step-by-Step Guide) that runs itself
            </h2>
            <Meta size="12px" />
            <a href="#" className={`${readMore} w-fit`}>
              Read Full Story
            </a>
          </div>
        </div>
      </div>

      {/* Article panels: two cards per white panel. */}
      <div className="mx-auto mt-[100px] flex w-full max-w-[1352px] flex-col gap-12 md:mt-[161px]">
        {rows.map((row, r) => (
          <div key={r} className="rounded-[48px] bg-white p-5 md:p-9">
            <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-[100px]">
              {row.map((p, i) => (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
                  whileHover={{ y: -8 }}
                  className="w-full max-w-[542px] rounded-[32px] bg-white p-[33px] pb-12 drop-shadow-[0_8px_15px_rgba(0,0,0,0.04)] transition-[filter] hover:drop-shadow-[0_20px_30px_rgba(37,99,235,0.12)]"
                >
                  <div className="aspect-[457/276] w-full max-w-[457px] overflow-hidden rounded-[16px]">
                    <img src="/figma/blog/card-preview.png" alt="" className="size-full object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                  <div className="mt-[39px] flex max-w-[476px] flex-col gap-6">
                    <div className="flex flex-col gap-3">
                      <Meta media size="13px" />
                      <h3 className="font-inter text-[19px] font-bold leading-[1.2] tracking-[-0.3px] text-[#1a1a1a]">
                        {p.title[0]}
                        <br />
                        {p.title[1]}
                      </h3>
                    </div>
                    <div className="font-inter text-[clamp(13px,1.05vw,15px)] leading-[1.3] tracking-[-0.2px] text-[#1e293b]">
                      {p.excerpt.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-6">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-[12px] bg-[rgba(62,207,178,0.1)] px-[18px] py-3 font-inter text-[14px] leading-[1.2] text-[#2563eb]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#"
                      className="flex h-14 w-fit items-center rounded-[12px] bg-[#2563eb] px-[25px] font-inter text-[20px] font-semibold text-white transition hover:bg-[#1d4ed8]"
                    >
                      Read Full Story
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="rounded-[48px] bg-white p-12 text-center font-inter text-[16px] text-[#64748b]">No posts match “{query}”.</p>
        )}
      </div>
    </>
  );
}
