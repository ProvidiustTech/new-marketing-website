"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "../motion";
import CropImg from "./CropImg";
import { ResourcesAccordion, ResourcesDropdown } from "../ResourcesMenu";

/* eslint-disable @next/next/no-img-element */

type Label = "SERVICES" | "INDUSTRIES" | "PRICING" | "RESOURCES";

const HREF: Record<Label, string> = {
  SERVICES: "/services",
  INDUSTRIES: "/industries",
  PRICING: "/pricing",
  RESOURCES: "/blog",
};

/**
 * light: white pill (Services, Pricing).
 * dark:  transparent over a dark hero, white text (Industries).
 * clear: transparent over a bright hero, dark text (Blog).
 * Once the page scrolls, every variant turns into the white pill so it stays readable.
 */
type Variant = "light" | "dark" | "clear";

export default function PageNav({
  active,
  variant = "light",
  order = ["SERVICES", "INDUSTRIES", "PRICING", "RESOURCES"],
  getStarted = true,
}: {
  active?: Label;
  variant?: Variant;
  order?: Label[];
  /** Show the blue GET STARTED pill (Figma "Get started" frame). */
  getStarted?: boolean;
}) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mode: Variant = stuck ? "light" : variant;
  const isLight = mode === "light";

  const linkText = mode === "dark" ? "text-white" : "text-[#1e293b]";
  const activePill = isLight
    ? "bg-[rgba(37,99,235,0.12)] font-bold text-[#2563eb]"
    : mode === "dark"
      ? "bg-[rgba(37,99,235,0.5)] text-[#8fb4ff]"
      : "bg-[rgba(37,99,235,0.5)] text-[#1e293b]";

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed inset-x-0 top-6 z-50 flex flex-col items-center px-4"
    >
      <nav
        className={`w-full max-w-[1337px] rounded-[24px] py-3 transition-[background-color,box-shadow] duration-500 ${
          isLight ? "bg-white" : "bg-transparent"
        } ${stuck ? "shadow-[0_8px_30px_rgba(0,64,133,0.12)]" : ""}`}
      >
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-4 md:px-10">
          <Link href="/" aria-label="Providiustech home" className="shrink-0">
            {mode === "dark" ? (
              <img src="/img/logo.png" alt="Providiustech" width={720} height={135} className="h-[30px] w-[160px] object-contain object-left" />
            ) : (
              <CropImg
                src="/figma/blog/logo.png"
                alt="Providiustech"
                className="h-[30px] w-[165px]"
                crop={{ left: -0.13, top: -45.61, width: 100.27, height: 184.21 }}
              />
            )}
          </Link>

          <ul className="hidden items-center gap-[35px] md:flex">
            {order.map((label) => {
              const isActive = active === label;
              const cls = `flex items-center gap-[9px] font-sans text-[12px] font-medium leading-[13.8px] tracking-[1px] transition-colors ${
                isActive ? `rounded-[12px] px-3 py-2 ${activePill}` : `${linkText} hover:text-[#2563eb]`
              }`;
              return (
                <li key={label}>
                  {label === "RESOURCES" ? (
                    <ResourcesDropdown className={cls} />
                  ) : (
                    <Link href={HREF[label]} aria-current={isActive ? "page" : undefined} className={cls}>
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3 lg:gap-8">
            {getStarted && (
              <Link
                href="/get-started"
                className="hidden h-[41px] items-center justify-center rounded-full bg-[#146ef5] px-7 font-sans text-[13px] font-semibold tracking-[-0.24px] text-white shadow-[0_8px_20px_rgba(20,110,245,0.35)] transition-transform hover:scale-[1.04] sm:flex"
              >
                GET STARTED
              </Link>
            )}
            <Link
              href="/contact-sales"
              className={`hidden h-[35px] w-[142px] items-center justify-center rounded-[22px] font-sans text-[12px] font-semibold tracking-[-0.24px] text-[#082249] transition-transform hover:scale-[1.04] sm:flex ${
                isLight ? "bg-[#06b6d4]" : "bg-white"
              }`}
            >
              CONTACT SALES
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full bg-[#f1f5f9] md:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-[#1e293b] transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-[#1e293b] transition-opacity ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-[#1e293b] transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="mt-2 w-full max-w-[1337px] rounded-[24px] bg-white p-4 shadow-[0_8px_30px_rgba(0,64,133,0.12)] md:hidden">
          <ul className="flex flex-col">
            {order.map((label) => {
              const cls = `rounded-[12px] px-4 py-3 font-sans text-[13px] font-medium tracking-[1px] hover:bg-[#f1f5f9] ${
                active === label ? "bg-[rgba(37,99,235,0.12)] text-[#2563eb]" : "text-[#1e293b]"
              }`;
              return (
                <li key={label}>
                  {label === "RESOURCES" ? (
                    <ResourcesAccordion
                      onNavigate={() => setOpen(false)}
                      className={cls}
                      linkClassName="rounded-[12px] px-4 py-2.5 font-sans text-[14px] text-[#334155] hover:bg-[#f1f5f9]"
                    />
                  ) : (
                    <Link href={HREF[label]} onClick={() => setOpen(false)} className={`block ${cls}`}>
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
            {getStarted && (
              <li className="sm:hidden">
                <Link
                  href="/get-started"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex h-11 items-center justify-center rounded-[22px] bg-[#146ef5] font-sans text-[13px] font-semibold text-white"
                >
                  GET STARTED
                </Link>
              </li>
            )}
            <li className="sm:hidden">
              <Link
                href="/contact-sales"
                className="mt-2 flex h-11 items-center justify-center rounded-[22px] bg-[#06b6d4] font-sans text-[13px] font-semibold text-[#082249]"
              >
                CONTACT SALES
              </Link>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
