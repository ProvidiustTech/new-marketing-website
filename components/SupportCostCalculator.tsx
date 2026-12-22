"use client";

import { useMemo, useState } from "react";
import { PACK_CONVERSATIONS, PACK_PRICE_NGN, TRIAL_DAYS, formatFromNgn } from "@/lib/currency";
import { DASHBOARD_URL } from "@/lib/site";

const CURRENCIES = ["NGN", "USD", "GBP", "EUR", "CAD", "AUD", "ZAR", "KES", "GHS", "INR", "AED"];

// Example starting values only; every number is the visitor's to change.
const DEFAULTS = { messages: 1500, minutes: 4, hourly: { NGN: 2500, USD: 20 } as Record<string, number> };

// Each field spans three rows of the parent grid (label, box, hint) so labels, boxes and hints
// line up across columns even when one label wraps onto two lines.
const FIELD = "row-span-3 grid grid-rows-subgrid gap-2";
const LABEL = "self-end font-inter text-[15px] font-semibold leading-[1.3] text-[#1e293b]";
const BOX = "flex h-12 items-center rounded-[12px] border border-[#dbe3ef] bg-white px-4";

function Field({
  label,
  hint,
  value,
  onChange,
  suffix,
  min = 0,
  max,
  step = 1,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className={FIELD}>
      <span className={LABEL}>{label}</span>
      <span className={`${BOX} focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20`}>
        <input
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className="min-w-0 flex-1 bg-transparent font-inter text-[16px] text-[#1e293b] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && <span className="ml-2 font-inter text-[14px] text-[#64748b]">{suffix}</span>}
      </span>
      <span className="font-inter text-[13px] leading-[1.35] text-[#64748b]">{hint}</span>
    </label>
  );
}

/** Today vs with Providiustech, one row per point. Every Providiustech line repeats what the site says. */
type Row = { label: string; today: string; us: string };

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="#146ef5" />
      <path d="m6 10.2 2.6 2.6L14 7.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dash() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="9.25" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M6.5 10h7" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Works out what answering messages costs a team today, beside what Providiustech gives them. */
export default function SupportCostCalculator({ defaultCurrency }: { defaultCurrency: string }) {
  const [currency, setCurrency] = useState(CURRENCIES.includes(defaultCurrency) ? defaultCurrency : "USD");
  const [messages, setMessages] = useState(DEFAULTS.messages);
  const [minutes, setMinutes] = useState(DEFAULTS.minutes);
  const [hourly, setHourly] = useState(DEFAULTS.hourly[currency] ?? DEFAULTS.hourly.USD);

  const r = useMemo(() => {
    const hours = (Math.max(0, messages) * Math.max(0, minutes)) / 60;
    return { hours, cost: hours * Math.max(0, hourly) };
  }, [messages, minutes, hourly]);

  // The most it could cost: every message counted as its own conversation. Real
  // conversations hold several messages, so the true figure is lower.
  const packs = Math.ceil(Math.max(0, messages) / PACK_CONVERSATIONS);

  const money = (n: number) =>
    new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      currencyDisplay: currency === "NGN" ? "narrowSymbol" : "symbol",
      maximumFractionDigits: 0,
    }).format(Math.round(n));
  const num = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(Math.round(n));

  const rows: Row[] = [
    {
      label: "Replies",
      today: "When someone on your team is free to read and answer",
      us: "Instant answers to routine questions, the moment a message arrives",
    },
    {
      label: "Hours covered",
      today: "Your team’s working hours",
      us: "Any time of day, evenings and weekends included",
    },
    {
      label: "Channels",
      today: "Messages spread across separate apps and phones",
      us: "WhatsApp, web chat, Instagram, Telegram, Facebook and email in one inbox",
    },
    {
      label: "Answers",
      today: "Depend on who is on shift and what they remember",
      us: "Consistent answers from your own products, services, policies and FAQs",
    },
    {
      label: "Your team",
      today: `Reads and replies to all ${num(messages)} messages`,
      us: "Steps in only when a person is needed, with the full conversation in front of them",
    },
    {
      label: "Voice notes",
      today: "Played and answered one by one",
      us: "Supported across all channels",
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4 [&>*]:mb-4 sm:[&>*]:mb-2">
        <Field label="Customer messages per month" value={messages} onChange={setMessages} hint="Across WhatsApp, Instagram, email, web chat and any other channel." />
        <Field label="Minutes your team spends per message" value={minutes} onChange={setMinutes} step={0.5} suffix="min" hint="Reading, finding the answer and replying." />
        <label className={FIELD}>
          <span className={LABEL}>Currency</span>
          <span className={`relative ${BOX} focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20`}>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="h-full min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-8 font-inter text-[16px] text-[#1e293b] outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="pointer-events-none absolute right-4 size-4">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
          <span className="font-inter text-[13px] leading-[1.35] text-[#64748b]">Prices are shown in this currency.</span>
        </label>
        <Field label="Hourly cost of a support person" value={hourly} onChange={setHourly} suffix={currency} hint="Salary and overheads, per hour." />
      </div>

      {/* Headline numbers: the team's time and cost today, beside pay as you go. */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-[24px] border border-[#e2e8f0] bg-[#f8fafc] p-6 md:p-8">
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#64748b]">Your team today</p>
          <p className="font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">{money(r.cost)}<span className="text-[18px] font-medium text-[#64748b]"> / month</span></p>
          <p className="font-inter text-[15px] text-[#334155]">{num(r.hours)} hours a month answering customer messages by hand</p>
        </div>
        <div className="flex flex-col gap-2 rounded-[24px] bg-gradient-to-b from-[#e3edfd] to-[#bed6fb] p-6 md:p-8">
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">With Providiustech</p>
          <p className="font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">
            <span className="text-[18px] font-medium text-[#334155]">At most </span>
            {formatFromNgn(packs * PACK_PRICE_NGN, currency)}<span className="text-[18px] font-medium text-[#334155]"> / month</span>
          </p>
          <p className="font-inter text-[15px] text-[#334155]">
            {formatFromNgn(PACK_PRICE_NGN, currency)} for every {PACK_CONVERSATIONS} conversations, counting each message as its own conversation. Most
            conversations have several messages, so you would usually pay less. The first {TRIAL_DAYS} days are free.
          </p>
        </div>
      </div>

      {/* What changes, point by point. */}
      <div className="overflow-hidden rounded-[24px] border border-[#e2e8f0]">
        <div className="grid grid-cols-2 bg-white md:grid-cols-[170px_1fr_1fr]">
          <span className="hidden md:block" />
          <p className="px-5 py-4 md:px-6 font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#64748b]">Today</p>
          <p className="bg-[#eaf2ff] px-5 py-4 md:px-6 font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">With Providiustech</p>
        </div>
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-2 border-t border-[#e2e8f0] md:grid-cols-[170px_1fr_1fr]">
            <p className="col-span-2 bg-white px-5 pb-1 pt-4 font-inter text-[13px] font-semibold uppercase tracking-[0.04em] text-[#1e293b] md:col-span-1 md:px-6 md:py-5 md:text-[14px]">
              {row.label}
            </p>
            <p className="flex gap-2.5 bg-white px-5 pb-4 pt-2 font-inter text-[14px] leading-[1.45] text-[#64748b] md:px-6 md:py-5 md:text-[15px]">
              <Dash />
              {row.today}
            </p>
            <p className="flex gap-2.5 bg-[#eaf2ff] px-5 pb-4 pt-2 font-inter text-[14px] font-semibold leading-[1.45] text-[#0f172a] md:px-6 md:py-5 md:text-[15px]">
              <Tick />
              {row.us}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[640px] font-inter text-[12.5px] leading-[1.45] text-[#64748b]">
          Your team cost is an estimate from the numbers you entered. Your team still handles the conversations that need a person.
          Prices are converted from naira at a fixed rate; see the pricing page for how pay as you go works.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={DASHBOARD_URL} className="inline-flex h-12 items-center rounded-full bg-[#146ef5] px-8 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5">
            Get started free
          </a>
          <a href="/pricing" className="inline-flex h-12 items-center rounded-full border border-[#146ef5] bg-white px-8 font-jakarta text-[14px] font-bold text-[#146ef5] transition hover:-translate-y-0.5">
            See pricing
          </a>
        </div>
      </div>
    </div>
  );
}
