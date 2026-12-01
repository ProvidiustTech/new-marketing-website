"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { whatsappLink } from "@/lib/site";
import { EASE, Reveal } from "../motion";

/* eslint-disable @next/next/no-img-element */

// Option lists are not spelled out in Figma; adjust to match the sales process.
const VOLUMES = ["Fewer than 100 a month", "100 – 500 a month", "500 – 2,000 a month", "2,000 – 10,000 a month", "More than 10,000 a month"];
const INDUSTRIES = ["E-commerce & Retail", "Financial Services", "Delivery & Logistics", "Professional & Service Businesses", "Other"];

const label = "font-inter text-[16px] leading-[1.3] text-[#1e1e1e]";
const field =
  "mt-3 h-12 w-full rounded-[4px] border border-[#e5e7eb] bg-white px-4 font-inter text-[15px] text-[#1e1e1e] outline-none transition placeholder:text-[#9ca3af] focus:border-[#146ef5] focus:shadow-[0_0_0_3px_rgba(20,110,245,0.15)]";

const noop = () => () => {};

type Status = { type: "idle" | "sending" | "error"; text?: string };

/** Native select styled like the text fields, greyed while the placeholder is showing. */
function Select({ name, placeholder, options }: { name: string; placeholder: string; options: string[] }) {
  const [value, setValue] = useState("");
  return (
    <span className="relative block">
      <select
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${field} cursor-pointer appearance-none pr-10 ${value ? "" : "text-[#9ca3af]"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-[#1e1e1e]">
            {o}
          </option>
        ))}
      </select>
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden className="pointer-events-none absolute right-4 top-[calc(50%+6px)] -translate-y-1/2 text-[#6b7280]">
        <path d="M1 1.5l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Success dialog from the Figma "Get started" confirmation frame. */
function SuccessModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-labelledby="signup-success-title"
            className="relative max-h-[calc(100svh-2rem)] w-full max-w-[1124px] overflow-y-auto overflow-x-hidden rounded-[18px] border border-white/10 bg-[#0b0b0d] px-6 py-14 text-center text-white shadow-[0_40px_120px_rgba(0,0,0,0.6)] md:px-16 md:py-[100px]"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src="/img/faq-bg.webp" alt="" className="pointer-events-none absolute inset-0 size-full object-cover opacity-90" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            <div className="relative flex flex-col items-center">
              <motion.div
                className="grid size-[96px] place-items-center rounded-full bg-white/25 md:size-[128px]"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.15 }}
              >
                <div className="grid size-[62px] place-items-center rounded-full bg-white md:size-[80px]">
                  <svg viewBox="0 0 32 32" className="size-8 md:size-10" fill="none" aria-hidden>
                    <motion.path
                      d="M7 16.5l6 6L25.5 10"
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
                    />
                  </svg>
                </div>
              </motion.div>

              <h2 id="signup-success-title" className="mt-12 font-jakarta text-[clamp(22px,2.4vw,32px)] font-semibold leading-[1.25] md:mt-[60px]">
                Your business is now on ProvidiusTech{" "}
                <motion.span
                  className="inline-block"
                  initial={{ rotate: -20, scale: 0.6 }}
                  animate={{ rotate: [0, -12, 8, 0], scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                >
                  🎉
                </motion.span>
              </h2>

              <div className="mt-10 flex max-w-[1000px] flex-col gap-10 font-jakarta text-[clamp(15px,1.55vw,22px)] leading-[1.6] text-white/90 md:mt-[72px]">
                <p>
                  Your account has been created successfully. You&apos;re one step closer to a smarter, more connected customer
                  support operation.
                </p>
                <p>
                  We&apos;re reviewing your application to understand your customer support workflow and determine how we can
                  best help you automate it.
                  <br />
                  We reach out within 24–48 hours to set up your business workspace. Want to move faster?
                  <br />
                  Skip the wait and{" "}
                  <a
                    href={whatsappLink("Hi, I just signed up on ProvidiusTech and would like to book a quick call.")}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#22c3ee] underline underline-offset-4 transition hover:text-[#7fe3ff]"
                  >
                    book a quick call now
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** The sign-up card. Sends the details to /api/get-started and shows the success dialog. */
export default function GetStartedForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [done, setDone] = useState(false);
  const [formKey, setFormKey] = useState(0);
  // True only in the browser, so the dialog can portal into <body> without a hydration mismatch.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    setStatus({ type: "sending" });
    try {
      // Emailed to SALES_EMAIL (lib/site.ts) by the server.
      const res = await fetch("/api/get-started", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business: get("business"),
          email: get("email"),
          website: get("website"),
          volume: get("volume"),
          industry: get("industry"),
          help: get("help"),
          terms: data.get("terms") === "on",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "We couldn't submit your details. Please try again.");
      setFormKey((k) => k + 1);
      setStatus({ type: "idle" });
      setDone(true);
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "We couldn't submit your details. Please try again." });
    }
  }

  return (
    <>
      <Reveal y={40} delay={0.2} className="w-full max-w-[700px] rounded-[12px] bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
        <form key={formKey} onSubmit={submit} className="flex flex-col gap-5">
          <label className="block">
            <span className={label}>Business name*</span>
            <input name="business" required autoComplete="organization" className={field} />
          </label>
          <label className="block">
            <span className={label}>Business email address*</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block">
            <span className={label}>Website (optional)</span>
            <input name="website" type="url" inputMode="url" placeholder="https://yourbusiness.com" className={field} />
          </label>
          <label className="block">
            <span className={label}>Approximately how many customer enquiries do you receive?</span>
            <Select name="volume" placeholder="Select monthly enquiry volume" options={VOLUMES} />
          </label>
          <label className="block">
            <span className={label}>Industry</span>
            <Select name="industry" placeholder="Select an Option" options={INDUSTRIES} />
          </label>
          <label className="block">
            <span className={label}>What would you like ProvidiusTech to help your business with? (Optional)</span>
            <textarea
              name="help"
              rows={5}
              placeholder="Tell us a little about your customer support challenges"
              className={`${field} h-[140px] resize-none py-4`}
            />
          </label>

          <label className="flex cursor-pointer items-center gap-4 py-1">
            <input
              type="checkbox"
              name="terms"
              required
              className="size-6 shrink-0 cursor-pointer appearance-none rounded-[4px] border border-[#d1d5db] bg-white bg-center bg-no-repeat transition checked:border-[#146ef5] checked:bg-[#146ef5] checked:bg-[url('/icons/check.svg')] checked:bg-[length:12px]"
            />
            <span className="font-inter text-[15px] leading-[1.35] text-[#1e1e1e] sm:text-[16px]">
              I agree to ProvidiusTech&apos;s Terms of Service and Privacy Policy.
            </span>
          </label>

          <motion.button
            type="submit"
            disabled={status.type === "sending"}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="h-12 w-full rounded-full bg-[#146ef5] font-inter text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(20,110,245,0.3)] transition-colors hover:bg-[#0f62e0] disabled:opacity-70"
          >
            {status.type === "sending" ? "Submitting…" : "Get Started"}
          </motion.button>

          {status.type === "error" && (
            <p role="alert" className="font-inter text-[14px] text-[#dc2626]">
              {status.text}
            </p>
          )}
        </form>
      </Reveal>

      {mounted && createPortal(<SuccessModal open={done} onClose={() => setDone(false)} />, document.body)}
    </>
  );
}
