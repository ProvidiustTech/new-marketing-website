"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CHANNELS,
  DAILY_MESSAGES,
  DOCUMENTS,
  GOALS,
  HELP_NEEDED,
  LIMITS,
  READINESS,
  READY_ANSWERS,
  REPLY_SPEED,
  TEAM_SIZES,
  WEBSITE_PLATFORMS,
  WHO_REPLIES,
  type Channel,
} from "@/lib/precall-questions";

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

function Checks({ name, options }: { name: string; options: string[] }) {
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

/** Yes / No / Not sure as a row of pills. */
function ReadyQuestion({ id, text }: { id: string; text: string }) {
  return (
    <div role="radiogroup" aria-label={text} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="font-inter text-[15px] leading-[1.4] text-[#1e1e1e]">{text}</span>
      <span className="flex shrink-0 flex-wrap gap-2">
        {READY_ANSWERS.map((a) => (
          <label key={a} className="cursor-pointer">
            <input type="radio" name={`ready_${id}`} value={a} className="peer sr-only" />
            <span className="block rounded-full border border-[#d1d5db] px-3.5 py-1.5 font-inter text-[14px] text-[#374151] transition peer-checked:border-[#146ef5] peer-checked:bg-[#146ef5] peer-checked:text-white peer-focus-visible:shadow-[0_0_0_3px_rgba(20,110,245,0.3)]">
              {a}
            </span>
          </label>
        ))}
      </span>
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

    const readiness: Record<string, string> = {};
    for (const ch of channels) for (const q of READINESS[ch]) readiness[q.id] = get(`ready_${q.id}`);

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
          callDate: get("callDate"),
          sells: get("sells"),
          location: get("location"),
          teamSize: get("teamSize"),
          channels,
          dailyMessages: get("dailyMessages"),
          readiness,
          websitePlatform: get("websitePlatform"),
          whoReplies: get("whoReplies"),
          replySpeed: get("replySpeed"),
          commonQuestions: get("commonQuestions"),
          goals: all("goals"),
          documents: all("documents"),
          help: all("help"),
          notes: get("notes"),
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
          We&apos;ve emailed you a copy with anything to sort out before your onboarding call. See you then.
        </p>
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

        <Section n={1} title="About you" intro="Use the same business name and email you signed up with, so we can match your account.">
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
            <label className="block">
              <span className={label}>Where are you based?</span>
              <input name="location" maxLength={LIMITS.short} placeholder="City, state" className={field} />
            </label>
            <label className="block">
              <span className={label}>How many people work in the business?</span>
              <Select name="teamSize" placeholder="Select team size" options={TEAM_SIZES} />
            </label>
          </div>
          <label className="block">
            <span className={label}>What do you sell?</span>
            <input name="sells" maxLength={LIMITS.medium} placeholder="For example: women's clothing, home delivery in Lagos" className={field} />
          </label>
          <label className="block min-w-0 sm:max-w-[50%]">
            <span className={label}>Date of your onboarding call, if you have one</span>
            {/* iPhone Safari gives date fields a fixed native width; appearance-none lets it take the field's width. */}
            <input
              name="callDate"
              type="date"
              className={`${field} appearance-none text-left [&::-webkit-date-and-time-value]:text-left [&::-webkit-date-and-time-value]:leading-[46px]`}
            />
          </label>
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
          <label className="block">
            <span className={label}>Roughly how many customer messages do you get a day, across all channels?</span>
            <Select name="dailyMessages" placeholder="Select messages a day" options={DAILY_MESSAGES} />
          </label>
        </Section>

        <Section
          n={3}
          title="Ready to connect"
          intro={
            channels.length
              ? "A quick check for each channel you picked. A No or Not sure is fine: we'll tell you how to sort it before the call."
              : "Pick your channels above and the checks for each one show up here."
          }
        >
          {channels.map((ch) => (
            <div key={ch} className="flex flex-col gap-4 rounded-[8px] bg-[#f8fafc] p-4 sm:p-5">
              <span className="font-inter text-[15px] font-semibold text-[#0b0b0d]">{CHANNELS.find((c) => c.id === ch)!.label}</span>
              {READINESS[ch].map((q) => (
                <ReadyQuestion key={q.id} id={q.id} text={q.label} />
              ))}
              {ch === "webchat" && (
                <label className="block">
                  <span className={label}>What is your website built on?</span>
                  <Select name="websitePlatform" placeholder="Select a platform" options={WEBSITE_PLATFORMS} />
                </label>
              )}
            </div>
          ))}
        </Section>

        <Section n={4} title="How you reply today">
          <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
            <label className="block">
              <span className={label}>Who replies to customers now?</span>
              <Select name="whoReplies" placeholder="Select one" options={WHO_REPLIES} />
            </label>
            <label className="block">
              <span className={label}>How fast do customers usually get a reply?</span>
              <Select name="replySpeed" placeholder="Select one" options={REPLY_SPEED} />
            </label>
          </div>
          <label className="block">
            <span className={label}>What do customers ask most?</span>
            <span className={hint}>A few examples help us set up your assistant faster.</span>
            <textarea
              name="commonQuestions"
              rows={4}
              maxLength={LIMITS.long}
              placeholder={"How much is delivery to Ikeja?\nDo you have this in size 40?"}
              className={`${field} h-[120px] resize-none py-3`}
            />
          </label>
        </Section>

        <Section n={5} title="Goals and help">
          <div>
            <span className={label}>What should your assistant do?</span>
            <Checks name="goals" options={GOALS} />
          </div>
          <div>
            <span className={label}>What can you share for us to train it on?</span>
            <Checks name="documents" options={DOCUMENTS} />
          </div>
          <div>
            <span className={label}>Do you need help with any of these before the call?</span>
            <Checks name="help" options={HELP_NEEDED} />
          </div>
          <label className="block">
            <span className={label}>Anything else we should know?</span>
            <textarea name="notes" rows={3} maxLength={LIMITS.long} className={`${field} h-[100px] resize-none py-3`} />
          </label>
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
