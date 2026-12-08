"use client";

import { useState, type FormEvent } from "react";
import { EMAIL, PHONE_DISPLAY, SOCIALS } from "@/lib/site";
import { Reveal } from "../motion";

/* eslint-disable @next/next/no-img-element */

const info = [
  ["Company", "/#about"],
  ["Products", "/services"],
  ["Pricing", "/pricing"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["WhatsApp support", "/channels/whatsapp-customer-support"],
  ["Instagram DM support", "/channels/instagram-dm-automation"],
  ["Website live chat", "/channels/website-live-chat"],
  ["Support cost calculator", "/tools/support-cost-calculator"],
] as const;

const about = [
  ["Our Team", "/#about"],
  ["Contacts", "/#contact"],
] as const;

// Order and artwork from the Figma footer: Facebook, Instagram, YouTube, X.
const socials: { label: string; icon: string; href?: string }[] = [
  { label: "Facebook", icon: "/figma/services/item-1.svg", href: SOCIALS.facebook },
  { label: "Instagram", icon: "/figma/services/item-2.svg", href: SOCIALS.instagram },
  { label: "YouTube", icon: "/figma/services/item-3.svg" },
  { label: "X", icon: "/figma/services/item-4.svg", href: SOCIALS.x },
];

type Status = { type: "idle" | "sending" | "ok" | "error"; text?: string };

const heading = "font-sans text-[16px] font-medium uppercase leading-[1.4] tracking-[0.64px] text-[#146ef5]";
const linkCls = "font-sans text-[14px] leading-[1.4] text-white transition-colors hover:text-[#20edff]";

/** Footer from the Figma pages, with the "request a message" form wired to the contact API. */
export default function SiteFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: "Requested a message from the website footer." }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      setStatus({ type: "ok", text: "Thanks! Our team will be in touch shortly." });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <footer className="w-full overflow-hidden bg-[#22242a] px-5 pb-6 pt-16 text-white lg:px-[108px]">
      <div className="mx-auto flex max-w-[1224px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-[128px]">
        {/* Feedback card */}
        <Reveal className="flex w-full max-w-[392px] flex-col justify-between gap-9 rounded-[16px] bg-[#17181c] px-6 py-8 lg:h-[461px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              <p className="font-inter text-[10px] font-medium uppercase leading-[1.4] tracking-[0.4px] text-[#146ef5]">Feedback</p>
              <p className="w-[320px] max-w-full font-jakarta text-[28px] leading-[1.3] tracking-[-0.56px]">
                <span className="text-white/40">Seeking personalized support?</span> Request a message from our team
              </p>
            </div>

            <form onSubmit={submit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1 rounded-[12px] border border-white/60 px-3 py-[9px] transition-colors focus-within:border-[#20edff]">
                  <span className="font-sans text-[10px] font-medium uppercase leading-[1.4] tracking-[0.4px] text-white/40">Your name</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-transparent font-sans text-[14px] leading-[1.4] text-white outline-none placeholder:text-white/30"
                    placeholder="Michael"
                  />
                </label>
                <label className="flex h-14 flex-col gap-1 rounded-[12px] border border-white/25 px-3 py-2 transition-colors focus-within:border-[#20edff]">
                  <span className="font-sans text-[10px] font-medium uppercase leading-[1.4] tracking-[0.4px] text-white/40">Mail</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent font-sans text-[14px] leading-[1.4] text-white outline-none placeholder:text-white/30"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={status.type === "sending"}
                className="w-fit rounded-[50px] bg-[#146ef5] px-8 py-2.5 font-sans text-[14px] font-medium leading-[1.4] transition hover:-translate-y-0.5 hover:bg-[#2b7cff] disabled:opacity-60"
              >
                {status.type === "sending" ? "Sending…" : "Send a request"}
              </button>
              {status.text && (
                <p role="status" className={`font-sans text-[13px] ${status.type === "ok" ? "text-[#20edff]" : "text-[#fca5a5]"}`}>
                  {status.text}
                </p>
              )}
            </form>
          </div>
          <p className="font-inter text-[10px] leading-[1.4] text-white/40">Privacy</p>
        </Reveal>

        {/* Links */}
        <Reveal delay={0.1} className="flex w-full flex-col justify-between gap-10 py-8 lg:h-[461px] lg:w-[704px]">
          <div className="flex flex-col gap-9">
            <div className="flex items-start gap-6">
              <div className="flex flex-1 flex-col gap-6">
                <p className={heading}>Info</p>
                <div className="flex flex-col gap-[5px]">
                  {info.map(([label, href]) => (
                    <a key={label} href={href} className={linkCls}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-6">
                <p className={heading}>About us</p>
                <div className="flex flex-col gap-[5px]">
                  {about.map(([label, href]) => (
                    <a key={label} href={href} className={linkCls}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              {/* New brand logo (white version, same file as the dark nav). */}
              <img
                src="/img/logo.png"
                alt="Providiustech"
                width={720}
                height={135}
                className="h-[30px] w-[160px] shrink-0 object-contain object-right"
              />
            </div>

            <div className="flex flex-col gap-6">
              <p className={heading}>Contact us</p>
              <div className="flex flex-col gap-[5px]">
                <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`} className={linkCls}>
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${EMAIL}`} className={linkCls}>
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              {socials.map((s) =>
                s.href ? (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="rounded-full transition hover:-translate-y-1 hover:bg-white/10"
                  >
                    <img src={s.icon} alt="" className="size-[50px]" />
                  </a>
                ) : (
                  <span key={s.label} title={s.label} className="rounded-full opacity-90">
                    <img src={s.icon} alt={s.label} className="size-[50px]" />
                  </span>
                ),
              )}
            </div>
            <p className="font-inter text-[10px] leading-[1.4] text-white/40">© 2026 — Copyright</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
