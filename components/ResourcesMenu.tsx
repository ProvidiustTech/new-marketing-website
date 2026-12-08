"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./motion";

/** Pages under RESOURCES, in both navs (desktop dropdown and mobile menu). */
export const RESOURCE_GROUPS: { title: string; links: { label: string; href: string; note: string }[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "Blog", href: "/blog", note: "Guides to AI customer support" },
      { label: "Support cost calculator", href: "/tools/support-cost-calculator", note: "See what answering messages costs you" },
    ],
  },
  {
    title: "Channels",
    links: [
      { label: "WhatsApp support", href: "/channels/whatsapp-customer-support", note: "AI agents on WhatsApp" },
      { label: "Instagram DMs", href: "/channels/instagram-dm-automation", note: "Answer DMs instantly" },
      { label: "Website live chat", href: "/channels/website-live-chat", note: "AI chat for your website" },
    ],
  },
];

/** Standard chevron-down that flips when the menu is open. */
export function Chevron({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""} ${className}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Desktop RESOURCES item: opens on hover or click, closes on outside click, Escape or navigation. */
export function ResourcesDropdown({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // When hover has just opened the menu, the click that follows should keep it open, not toggle it shut.
  const hoveredAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = () => {
    clearTimeout(timer.current);
    if (!open) hoveredAt.current = Date.now();
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div ref={root} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => (o && Date.now() - hoveredAt.current < 600 ? true : !o))}
        className={`flex items-center gap-1.5 ${className}`}
      >
        RESOURCES
        <Chevron open={open} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
          >
            <div className="grid w-[520px] grid-cols-2 gap-2 rounded-[20px] border border-[#e2e8f0] bg-white p-3 text-left shadow-[0_20px_50px_-12px_rgba(3,20,50,0.25)]">
              {RESOURCE_GROUPS.map((g) => (
                <div key={g.title} className="flex flex-col">
                  <p className="px-3 pb-1 pt-2 font-inter text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">{g.title}</p>
                  {g.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="rounded-[12px] px-3 py-2.5 transition-colors hover:bg-[#f1f5f9]"
                    >
                      <span className="block font-inter text-[14px] font-semibold tracking-normal text-[#0f172a]">{l.label}</span>
                      <span className="mt-0.5 block font-inter text-[12.5px] font-normal tracking-normal text-[#64748b]">{l.note}</span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Mobile RESOURCES item: expands in place inside the menu. */
export function ResourcesAccordion({
  className,
  linkClassName,
  onNavigate,
}: {
  className: string;
  linkClassName: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`flex w-full items-center justify-between ${className}`}>
        RESOURCES
        <Chevron open={open} className="size-4" />
      </button>
      {open && (
        <div className="flex flex-col pb-1 pl-3">
          {RESOURCE_GROUPS.flatMap((g) => g.links).map((l) => (
            <Link key={l.href} href={l.href} onClick={onNavigate} className={linkClassName}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
