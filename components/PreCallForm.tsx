"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CHANNELS, DOCUMENTS, HELP_NEEDED, LIMITS, readyForCall, type Channel } from "@/lib/precall-questions";

// Styling copied from the marketing site's Get started form
// (components/figma/GetStartedForm.tsx) so the two look the same.
const label = "font-inter text-[16px] leading-[1.3] text-[#1e1e1e]";
const hint = "mt-1 block font-inter text-[13px] leading-[1.4] text-[#6b7280]";
// 16px text on phones: iPhone Safari zooms the page in when you tap a field
// with smaller text, which makes the page scroll sideways.
const field =
  "mt-3 block h-12 w-full min-w-0 max-w-full rounded-[4px] border border-[#e5e7eb] bg-white px-4 font-inter text-[16px] text-[#1e1e1e] outline-none sm:text-[15px] transition placeholder:text-[#9ca3af] focus:border-[#146ef5] focus:shadow-[0_0_0_3px_rgba(20,110,245,0.15)]";
const box =
  "size-5 shrink-0 cursor-pointer appearance-none rounded-[4px] border border-[#d1d5db] bg-white bg-center bg-no-repeat transition checked:border-[#146ef5] checked:bg-[#146ef5] checked:bg-[url('/icons/check.svg')] checked:bg-[length:11px]";

type Status = { type: "idle" | "sending" | "error" | "done"; text?: string };

function Section({ n, title, intro, children }: { n: number; title: string; intro?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-5 border-t border-[#e5e7eb] pt-7 first:border-t-0 first:pt-0">
      <legend className="contents">
        <span className="flex items-center gap-3">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#146ef5] font-inter text-[13px] font-semibold text-white">{n}</span>
          <span className="font-jakarta text-[20px] font-semibold text-[#0b0b0d]">{title}</span>
        </span>
      </legend>
      {intro && <p className="-mt-2 font-inter text-[14px] leading-[1.5] text-[#4b5563]">{intro}</p>}
      {children}
    </fieldset>
  );
}

/** "Have these ready" list for the picked channels; nothing when none apply. */
function ReadyList({ items, title }: { items: string[]; title: string }) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-[8px] border border-[#146ef5]/25 bg-[#146ef5]/5 px-4 py-4 text-left sm:px-5">
      <p className="font-inter text-[15px] font-semibold text-[#0b0b0d]">{title}</p>
      <ol className="mt-2 list-decimal space-y-1.5 pl-5 font-inter text-[15px] leading-[1.45] text-[#1e1e1e]">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
    </div>
  );
}

function Checks({ name, options }: { name: string; options: readonly string[] }) {
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <label key={o} className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name={name} value={o} className={`${box} mt-0.5`} />
          <span className="font-inter text-[15px] leading-[1.4] text-[#1e1e1e]">{o}</span>
        </label>
      ))}
    </div>
  );
}

export default function PreCallForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [channels, setChannels] = useState<Channel[]>([]);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const toggleChannel = (id: Channel, on: boolean) =>
    setChannels((cur) => (on ? [...cur, id] : cur.filter((c) => c !== id)).sort((a, b) => order(a) - order(b)));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const all = (k: string) => data.getAll(k).map(String);

    if (channels.length === 0) {
      setStatus({ type: "error", text: "Please pick at least one channel." });
      return;
    }

    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/pre-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business: get("business"),
          contactName: get("contactName"),
          email: get("email"),
          phone: get("phone"),
          channels,
          commonQuestions: get("commonQuestions"),
          documents: all("documents"),
          help: all("help"),
          company_fax: get("company_fax"),
          startedAt: startedAt.current,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "We couldn't send your answers. Please try again.");
      setStatus({ type: "done" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "We couldn't send your answers. Please try again." });
    }
  }

  if (status.type === "done") {
    return (
      <div className="w-full max-w-[760px] rounded-[12px] bg-white p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-12">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#146ef5]/10">
          <svg viewBox="0 0 32 32" className="size-8" fill="none" aria-hidden>
            <path d="M7 16.5l6 6L25.5 10" stroke="#146ef5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="mt-6 font-jakarta text-[26px] font-semibold text-[#0b0b0d]">Thanks, we&apos;ve got your answers</h2>
        <p className="mx-auto mt-4 max-w-[520px] font-inter text-[16px] leading-[1.6] text-[#4b5563]">
          We&apos;ve emailed you a short confirmation. See you on your onboarding call.
        </p>
        <div className="mx-auto mt-6 max-w-[560px]">
          <ReadyList items={readyForCall(channels)} title="To keep the call quick, please have these ready:" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full min-w-0 max-w-[760px] overflow-hidden rounded-[12px] bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
      <div className="flex flex-col gap-8">
        {/* Hidden from people; bots that fill every field get caught. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty
            <input name="company_fax" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <Section n={1} title="About you" intro="Use the business name and email you signed up with, so we can match your account.">
          <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
            <label className="block">
              <span className={label}>Business name*</span>
              <input name="business" required maxLength={LIMITS.short} autoComplete="organization" className={field} />
            </label>
            <label className="block">
              <span className={label}>Your name*</span>
              <input name="contactName" required maxLength={LIMITS.short} autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className={label}>Email*</span>
              <input name="email" type="email" required maxLength={LIMITS.email} autoComplete="email" className={field} />
            </label>
            <label className="block">
              <span className={label}>Phone or WhatsApp number*</span>
              <input name="phone" type="tel" required maxLength={LIMITS.phone} autoComplete="tel" placeholder="+234 ..." className={field} />
            </label>
          </div>
        </Section>

        <Section n={2} title="Your channels" intro="Pick the channels you want Providiustech to answer on.">
          <div className="grid gap-3 sm:grid-cols-3">
            {CHANNELS.map((c) => (
              <label
                key={c.id}
                className={`flex cursor-pointer items-center gap-3 rounded-[8px] border px-4 py-3 transition ${channels.includes(c.id) ? "border-[#146ef5] bg-[#146ef5]/5" : "border-[#e5e7eb]"}`}
              >
                <input type="checkbox" className={box} checked={channels.includes(c.id)} onChange={(e) => toggleChannel(c.id, e.target.checked)} />
                <span className="font-inter text-[15px] text-[#1e1e1e]">{c.label}</span>
              </label>
            ))}
          </div>
          <ReadyList items={readyForCall(channels)} title="To keep the call quick, please have these ready:" />
        </Section>

        <Section n={3} title="Getting your assistant ready">
          <label className="block">
            <span className={label}>What do customers ask you most?</span>
            <span className={hint}>Optional. A few examples help us set up answers faster.</span>
            <textarea
              name="commonQuestions"
              rows={3}
              maxLength={LIMITS.long}
              placeholder={"How much is delivery to Ikeja?\nDo you have this in size 40?"}
              className={`${field} h-[100px] resize-none py-3`}
            />
          </label>
          <div>
            <span className={label}>What can you share on the call?</span>
            <Checks name="documents" options={DOCUMENTS} />
          </div>
          <div>
            <span className={label}>Need help with any of these before the call?</span>
            <Checks name="help" options={HELP_NEEDED} />
          </div>
        </Section>

        <p className="rounded-[8px] bg-[#fff7ed] px-4 py-3 font-inter text-[14px] leading-[1.5] text-[#9a3412]">
          Please don&apos;t put passwords, codes or bot tokens in this form. You&apos;ll enter them yourself on the call.
        </p>

        <button
          type="submit"
          disabled={status.type === "sending"}
          className="h-12 w-full rounded-full bg-[#146ef5] font-inter text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(20,110,245,0.3)] transition-colors hover:bg-[#0f62e0] disabled:opacity-70"
        >
          {status.type === "sending" ? "Sending…" : "Send my answers"}
        </button>

        {status.type === "error" && (
          <p role="alert" className="-mt-4 font-inter text-[14px] text-[#dc2626]">
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}

const order = (id: Channel) => CHANNELS.findIndex((c) => c.id === id);
