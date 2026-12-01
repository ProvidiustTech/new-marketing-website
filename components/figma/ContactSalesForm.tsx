"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { EASE, Reveal } from "../motion";

const label = "font-inter text-[14px] font-medium leading-[1.3] text-[#1e1e1e]";
const input =
  "mt-2.5 h-12 w-full rounded-[4px] border border-[#e5e7eb] bg-white px-4 font-inter text-[15px] text-[#1e1e1e] outline-none transition placeholder:text-[#9ca3af] focus:border-[#146ef5] focus:shadow-[0_0_0_3px_rgba(20,110,245,0.15)]";

type Status = { type: "idle" | "sending" | "error"; text?: string };

/** Contact Sales hero form. Posts to /api/contact-sales, which emails the sales inbox. */
export default function ContactSalesForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact-sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "message",
          firstName: get("firstName"),
          lastName: get("lastName"),
          email: get("email"),
          company: get("company"),
          message: get("message"),
          updates: data.get("updates") === "on",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "We couldn't send your message. Please try again.");
      setStatus({ type: "idle" });
      setSentTo(get("firstName"));
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "We couldn't send your message. Please try again." });
    }
  }

  return (
    <Reveal y={40} delay={0.2} className="w-full max-w-[700px] rounded-[12px] bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-6">
      <AnimatePresence mode="wait" initial={false}>
        {sentTo !== null ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center"
          >
            <span className="grid size-16 place-items-center rounded-full bg-[#e8f0ff]">
              <svg viewBox="0 0 32 32" className="size-8" fill="none" aria-hidden>
                <motion.path
                  d="M7 16.5l6 6L25.5 10"
                  stroke="#146ef5"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
                />
              </svg>
            </span>
            <h2 className="font-jakarta text-[22px] font-semibold text-[#1e1e1e]">Thanks{sentTo ? `, ${sentTo}` : ""}. Your message is with our sales team.</h2>
            <p className="max-w-[420px] font-inter text-[15px] leading-[1.5] text-[#4b5563]">
              We&apos;ll reply to the work email you gave us. Want to talk sooner? Pick a time in Book A Demo below.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <a href="#book-demo" className="rounded-full bg-[#146ef5] px-6 py-2.5 font-inter text-[14px] font-semibold text-white transition hover:bg-[#0f62e0]">
                Book a demo
              </a>
              <button
                type="button"
                onClick={() => setSentTo(null)}
                className="rounded-full border border-[#e5e7eb] px-6 py-2.5 font-inter text-[14px] font-semibold text-[#1e1e1e] transition hover:bg-[#f3f4f6]"
              >
                Send another message
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2"
          >
            <label className="block">
              <span className={label}>First name*</span>
              <input name="firstName" required autoComplete="given-name" className={input} />
            </label>
            <label className="block">
              <span className={label}>Last name*</span>
              <input name="lastName" required autoComplete="family-name" className={input} />
            </label>
            <label className="block">
              <span className={label}>Work email*</span>
              <input name="email" type="email" required autoComplete="email" className={input} />
            </label>
            <label className="block">
              <span className={label}>Company name*</span>
              <input name="company" required autoComplete="organization" className={input} />
            </label>
            <label className="block sm:col-span-2">
              <span className={label}>Message*</span>
              <textarea name="message" required rows={5} className={`${input} h-[138px] resize-none py-3`} />
            </label>

            <label className="flex cursor-pointer items-start gap-4 sm:col-span-2">
              <input
                type="checkbox"
                name="updates"
                className="mt-0.5 size-[22px] shrink-0 cursor-pointer appearance-none rounded-[4px] border border-[#d1d5db] bg-white bg-center bg-no-repeat transition checked:border-[#146ef5] checked:bg-[#146ef5] checked:bg-[url('/icons/check.svg')] checked:bg-[length:11px]"
              />
              <span className="font-inter text-[13px] leading-[1.45] text-[#1e1e1e]">
                Yes, I&apos;d like to receive product updates, resources, and news from ProvidiusTech. I can unsubscribe at any time.
              </span>
            </label>

            <div className="flex flex-col items-end gap-2 sm:col-span-2">
              <motion.button
                type="submit"
                disabled={status.type === "sending"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="h-[36px] w-full rounded-[6px] bg-[#146ef5] px-4 font-inter text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(20,110,245,0.3)] transition-colors hover:bg-[#0f62e0] disabled:opacity-70 sm:w-auto"
              >
                {status.type === "sending" ? "Sending…" : "Send Message"}
              </motion.button>
              {status.type === "error" && (
                <p role="alert" className="font-inter text-[14px] text-[#dc2626]">
                  {status.text}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Reveal>
  );
}
