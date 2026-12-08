"use client";

import { useMemo, useState } from "react";

const CURRENCIES = ["NGN", "USD", "GBP", "EUR", "CAD", "AUD", "ZAR", "KES", "GHS", "INR", "AED"];

// Example starting values only; every number is the visitor's to change.
const DEFAULTS = { messages: 1500, minutes: 4, hourly: { NGN: 2500, USD: 20 } as Record<string, number>, routine: 50 };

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
    <label className="flex flex-col gap-2">
      <span className="font-inter text-[15px] font-semibold text-[#1e293b]">{label}</span>
      <span className="flex h-12 items-center rounded-[12px] border border-[#dbe3ef] bg-white px-4 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className="min-w-0 flex-1 bg-transparent font-inter text-[16px] text-[#1e293b] outline-none"
        />
        {suffix && <span className="font-inter text-[14px] text-[#64748b]">{suffix}</span>}
      </span>
      {hint && <span className="font-inter text-[13px] leading-[1.35] text-[#64748b]">{hint}</span>}
    </label>
  );
}

/** Works out how much time and money a team spends answering messages, from the visitor's own numbers. */
export default function SupportCostCalculator({ defaultCurrency }: { defaultCurrency: string }) {
  const [currency, setCurrency] = useState(CURRENCIES.includes(defaultCurrency) ? defaultCurrency : "USD");
  const [messages, setMessages] = useState(DEFAULTS.messages);
  const [minutes, setMinutes] = useState(DEFAULTS.minutes);
  const [hourly, setHourly] = useState(DEFAULTS.hourly[currency] ?? DEFAULTS.hourly.USD);
  const [routine, setRoutine] = useState(DEFAULTS.routine);

  const r = useMemo(() => {
    const hours = (Math.max(0, messages) * Math.max(0, minutes)) / 60;
    const cost = hours * Math.max(0, hourly);
    const share = Math.min(100, Math.max(0, routine)) / 100;
    return { hours, cost, savedHours: hours * share, savedCost: cost * share };
  }, [messages, minutes, hourly, routine]);

  const money = (n: number) =>
    new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      currencyDisplay: currency === "NGN" ? "narrowSymbol" : "symbol",
      maximumFractionDigits: 0,
    }).format(Math.round(n));
  const num = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(Math.round(n));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Customer messages per month" value={messages} onChange={setMessages} hint="Across WhatsApp, Instagram, email, web chat and any other channel." />
        <Field label="Minutes your team spends per message" value={minutes} onChange={setMinutes} step={0.5} suffix="min" hint="Reading, finding the answer and replying." />
        <label className="flex flex-col gap-2">
          <span className="font-inter text-[15px] font-semibold text-[#1e293b]">Currency</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="h-12 rounded-[12px] border border-[#dbe3ef] bg-white px-4 font-inter text-[16px] text-[#1e293b] outline-none focus:border-[#2563eb]"
          >
            {CURRENCIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <Field label="Hourly cost of a support person" value={hourly} onChange={setHourly} suffix={currency} hint="Salary and overheads, per hour." />
        <div className="sm:col-span-2">
          <Field
            label="Share of messages that are routine questions"
            value={routine}
            onChange={setRoutine}
            max={100}
            suffix="%"
            hint="Your estimate of questions answered from information you already have: prices, availability, delivery, policies, how-tos."
          />
        </div>
      </div>

      <div className="flex flex-col gap-5 rounded-[24px] bg-gradient-to-b from-[#e3edfd] to-[#bed6fb] p-6 md:p-8">
        <div>
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">Your team today</p>
          <p className="mt-2 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">{num(r.hours)} hrs</p>
          <p className="mt-1 font-inter text-[15px] text-[#334155]">a month answering messages, costing about {money(r.cost)}</p>
        </div>
        <div className="h-px bg-white/70" />
        <div>
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">Spent on routine questions</p>
          <p className="mt-2 font-inter text-[34px] font-semibold leading-none text-[#1a1a1a]">{num(r.savedHours)} hrs</p>
          <p className="mt-1 font-inter text-[15px] text-[#334155]">a month, about {money(r.savedCost)}, that AI agents could take on</p>
        </div>
        <p className="font-inter text-[12px] leading-[1.4] text-[#334155]">
          An estimate from the numbers you entered. Actual results depend on your questions, your business knowledge and how many
          conversations need a person.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/pricing" className="inline-flex h-12 items-center rounded-full bg-[#146ef5] px-8 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5">
            See pricing
          </a>
          <a href="/get-started" className="inline-flex h-12 items-center rounded-full bg-white px-8 font-jakarta text-[14px] font-bold text-[#146ef5] transition hover:-translate-y-0.5">
            Get started
          </a>
        </div>
      </div>
    </div>
  );
}
