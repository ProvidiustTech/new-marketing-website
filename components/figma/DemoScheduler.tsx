"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { EASE, Reveal } from "../motion";

/* eslint-disable @next/next/no-img-element */

// Sales availability: weekdays, 9:00–17:00 West Africa Time (UTC+1, no daylight saving),
// in 30-minute slots. A pick is a request; the sales team confirms it by email.
const OPEN_UTC_HOUR = 8; // 9:00 WAT
const SLOTS_PER_DAY = 16; // 8 hours
const MIN_NOTICE_MS = 2 * 60 * 60 * 1000;

const TIMEZONES = [
  { id: "Africa/Lagos", label: "West Africa Time (Lagos)" },
  { id: "Europe/London", label: "London" },
  { id: "America/New_York", label: "New York" },
  { id: "Asia/Dubai", label: "Dubai" },
  { id: "UTC", label: "UTC" },
];

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A calendar day, held as midnight UTC so arithmetic never drifts with the visitor's clock. */
type Day = number;

const dayOf = (y: number, m: number, d: number): Day => Date.UTC(y, m, d);
const parts = (day: Day) => {
  const dt = new Date(day);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth(), d: dt.getUTCDate(), w: dt.getUTCDay() };
};
/** The date in Lagos (where the sales team works) at a given instant. */
function lagosDay(ms: number): Day {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
  const [y, m, d] = p.split("-").map(Number);
  return dayOf(y, m - 1, d);
}
const slotInstant = (day: Day, row: number) => day + (OPEN_UTC_HOUR * 60 + row * 30) * 60 * 1000;

const fmt = (ms: number, tz: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, ...opts }).format(ms);

const noop = () => () => {};
let clientNow = 0;
/** The time the page opened, read once in the browser (0 on the server). */
const getNow = () => (clientNow ||= Date.now());
const getServerNow = () => 0;

/** The Calendly-style "Book A Demo" card from the Contact Sales frame. */
export default function DemoScheduler() {
  // Dates depend on the visitor's clock, so the calendar only renders in the browser.
  const now = useSyncExternalStore(noop, getNow, getServerNow);
  const ready = now > 0;
  const today = useMemo(() => (ready ? lagosDay(now) : dayOf(2026, 11, 1)), [ready, now]);

  const [picked, setPicked] = useState<Day | null>(null);
  const selectedDay = picked ?? today;
  const [monthCursor, setMonthCursor] = useState<{ y: number; m: number } | null>(null);
  const month = monthCursor ?? { y: parts(selectedDay).y, m: parts(selectedDay).m };
  const [tz, setTz] = useState("Africa/Lagos");
  const [slot, setSlot] = useState<number | null>(null);
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "sent" | "error"; text?: string }>({ type: "idle" });

  const weekStart = selectedDay - parts(selectedDay).w * DAY_MS;
  const week = Array.from({ length: 7 }, (_, i) => weekStart + i * DAY_MS);

  const isOpen = (day: Day, row: number) => {
    const w = parts(day).w;
    return w !== 0 && w !== 6 && ready && slotInstant(day, row) - now > MIN_NOTICE_MS;
  };

  const pickDay = (day: Day) => {
    setPicked(day);
    setMonthCursor(null);
  };
  const shiftWeek = (n: number) => pickDay(selectedDay + n * 7 * DAY_MS);

  // Mini month grid
  const first = dayOf(month.y, month.m, 1);
  const lead = parts(first).w;
  const daysInMonth = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate();
  const cells: (Day | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => dayOf(month.y, month.m, i + 1))];
  const shiftMonth = (n: number) => {
    const dt = new Date(Date.UTC(month.y, month.m + n, 1));
    setMonthCursor({ y: dt.getUTCFullYear(), m: dt.getUTCMonth() });
  };

  const monthTitle = fmt(dayOf(month.y, month.m, 1), "UTC", { month: "long", year: "numeric" });
  const weekTitle = fmt(selectedDay, "UTC", { month: "long", year: "numeric" });
  const tzLabel = TIMEZONES.find((t) => t.id === tz)?.label ?? tz;
  const slotLabel = (ms: number) =>
    `${fmt(ms, tz, { weekday: "short", day: "numeric", month: "short" })}, ${fmt(ms, tz, { hour: "numeric", minute: "2-digit", hour12: true })}`;

  async function request(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (slot === null) return;
    const data = new FormData(e.currentTarget);
    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact-sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "demo",
          name: String(data.get("name") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          slot: `${fmt(slot, "Africa/Lagos", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, ${fmt(slot, "Africa/Lagos", { hour: "2-digit", minute: "2-digit" })} WAT`,
          timezone: tzLabel,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "We couldn't send your request. Please try again.");
      setStatus({ type: "sent" });
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "We couldn't send your request. Please try again." });
    }
  }

  const iconBtn = "grid size-7 place-items-center rounded-full text-[#6b7280] transition hover:bg-[#f3f4f6] disabled:opacity-30";

  return (
    <Reveal y={50} className="relative mx-4 -mt-[58px] rounded-[16px] border border-[#eef0f4] bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:mx-[38px] sm:p-8 lg:p-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Event details and month picker */}
        <aside className="flex w-full shrink-0 flex-col gap-3 lg:w-[230px]">
          <img src="/img/mariam-yusuf.png" alt="Mariam Yusuf" className="size-14 rounded-full object-cover" />
          <h3 className="font-jakarta text-[18px] font-bold text-[#111827]">Providius Tech Demo</h3>
          <p className="font-inter text-[13px] leading-[1.5] text-[#6b7280]">
            See how Providius Tech would work across your different existing channels and your team&apos;s workflows.
          </p>
          <ul className="mt-1 flex flex-col gap-2.5 font-inter text-[14px] text-[#374151]">
            <li className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#9ca3af]"><circle cx="8" cy="5.5" r="2.8" stroke="currentColor" strokeWidth="1.2" /><path d="M2.5 14c.8-2.6 3-4 5.5-4s4.7 1.4 5.5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
              Mariam Yusuf
            </li>
            <li className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#9ca3af]"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" /><path d="M8 4.8V8l2.2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
              20 minutes
            </li>
            <li className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#9ca3af]"><rect x="1.5" y="4" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M10.5 7l4-2v6l-4-2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
              Google Meet
            </li>
          </ul>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="font-inter text-[13px] font-medium text-[#111827]">{monthTitle}</p>
              <div className="flex">
                <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)} className={iconBtn}>‹</button>
                <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className={iconBtn}>›</button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-y-1 text-center font-inter text-[11px]">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <span key={d} className="py-1 text-[#9ca3af]">{d}</span>
              ))}
              {cells.map((day, i) => {
                if (day === null) return <span key={`e${i}`} />;
                const past = day < today;
                const on = day === selectedDay;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={past}
                    onClick={() => pickDay(day)}
                    className={`mx-auto grid size-7 place-items-center rounded-full transition ${
                      on ? "bg-[#e8f0ff] font-semibold text-[#146ef5]" : past ? "text-[#d1d5db]" : "text-[#374151] hover:bg-[#f3f4f6]"
                    }`}
                  >
                    {parts(day).d}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-4 flex items-center gap-1.5 font-inter text-[10px] text-[#9ca3af]">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden><rect x="1" y="2" width="10" height="9" rx="1.5" stroke="currentColor" /><path d="M1 5h10M4 1v2M8 1v2" stroke="currentColor" /></svg>
            Scheduling by ProvidiusTech
          </p>
        </aside>

        {/* Week view */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-[16px] border border-[#eef0f4]">
          <p className="flex items-center gap-3 border-b border-[#eef0f4] px-6 py-4 font-inter text-[14px] font-semibold text-[#146ef5]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><rect x="1.5" y="2.5" width="13" height="12" rx="2" fill="#146ef5" /><path d="M1.5 6h13" stroke="white" /><rect x="7" y="8.5" width="2.5" height="2.5" rx=".5" fill="white" /></svg>
            Select an open slot on the calendar
          </p>

          <div className="px-4 pb-5 pt-4 sm:px-6">
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => pickDay(today)} className="rounded-[6px] px-2 py-1 font-inter text-[12px] text-[#374151] transition hover:bg-[#f3f4f6]">
                Today
              </button>
              <button type="button" aria-label="Previous week" onClick={() => shiftWeek(-1)} disabled={weekStart <= today} className={iconBtn}>‹</button>
              <button type="button" aria-label="Next week" onClick={() => shiftWeek(1)} className={iconBtn}>›</button>
              <p className="ml-auto font-inter text-[15px] font-semibold text-[#111827]">{weekTitle}</p>
            </div>

            <div className="no-scrollbar mt-4 overflow-x-auto">
              <div className="min-w-[520px]">
                <div className="grid grid-cols-[52px_repeat(7,1fr)] pb-2 font-inter text-[11px] text-[#6b7280]">
                  <span className="text-[10px] uppercase text-[#9ca3af]">{fmt(now || slotInstant(weekStart, 0), tz, { timeZoneName: "short" }).split(" ").pop()}</span>
                  {week.map((day) => (
                    <span key={day} className={`text-center ${day === selectedDay ? "font-semibold text-[#146ef5]" : ""}`}>
                      {WEEKDAYS[parts(day).w]} <b className="font-semibold text-[#111827]">{parts(day).d}</b>
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-[52px_1fr]">
                  {/* Hour labels in the chosen time zone */}
                  <div className="flex flex-col">
                    {Array.from({ length: SLOTS_PER_DAY }, (_, r) => (
                      <span key={r} className="h-[26px] pr-2 font-inter text-[10px] leading-none text-[#9ca3af]">
                        {r % 2 === 0 ? fmt(slotInstant(weekStart + DAY_MS, r), tz, { hour: "numeric", hour12: true }) : ""}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 overflow-hidden rounded-[10px] border border-[#e5e7eb]">
                    {week.map((day) => (
                      <div key={day} className="flex flex-col border-l border-[#eef0f4] first:border-l-0">
                        {Array.from({ length: SLOTS_PER_DAY }, (_, r) => {
                          const ms = slotInstant(day, r);
                          const open = isOpen(day, r);
                          const chosen = slot === ms;
                          return open ? (
                            <button
                              key={r}
                              type="button"
                              aria-label={`Request ${slotLabel(ms)}`}
                              aria-pressed={chosen}
                              onClick={() => {
                                setSlot(ms);
                                setStatus({ type: "idle" });
                              }}
                              className={`h-[26px] border-t border-[#f1f3f6] transition first:border-t-0 ${
                                chosen ? "bg-[#146ef5]" : "bg-white hover:bg-[#e8f0ff]"
                              }`}
                            />
                          ) : (
                            <span
                              key={r}
                              className="h-[26px] border-t border-[#eef0f4] bg-[#f3f4f6] bg-[repeating-linear-gradient(135deg,transparent_0_5px,rgba(148,163,184,0.25)_5px_6px)] first:border-t-0"
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 font-inter text-[12px] text-[#6b7280]">
              Times shown in
              <select
                value={tz}
                onChange={(e) => setTz(e.target.value)}
                className="rounded-[6px] border border-[#eef0f4] bg-[#f9fafb] px-3 py-1.5 text-[#111827] outline-none focus:border-[#146ef5]"
              >
                {TIMEZONES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <AnimatePresence initial={false}>
              {slot !== null && (
                <motion.div
                  key="request"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  {status.type === "sent" ? (
                    <div className="mt-5 rounded-[12px] bg-[#ecfdf5] p-4 text-center font-inter text-[14px] text-[#065f46]">
                      Request sent for <b>{slotLabel(slot)}</b>. Our team will confirm by email with a Google Meet link.
                    </div>
                  ) : (
                    <form onSubmit={request} className="mt-5 flex flex-col gap-3 rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] p-4">
                      <p className="font-inter text-[14px] text-[#111827]">
                        Request <b>{slotLabel(slot)}</b> <span className="text-[#6b7280]">({tzLabel})</span>
                      </p>
                      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                        <input name="name" required placeholder="Your name" autoComplete="name" className="h-11 rounded-[6px] border border-[#e5e7eb] bg-white px-3 font-inter text-[14px] outline-none focus:border-[#146ef5]" />
                        <input name="email" type="email" required placeholder="Work email" autoComplete="email" className="h-11 rounded-[6px] border border-[#e5e7eb] bg-white px-3 font-inter text-[14px] outline-none focus:border-[#146ef5]" />
                        <button
                          type="submit"
                          disabled={status.type === "sending"}
                          className="h-11 rounded-[6px] bg-[#146ef5] px-5 font-inter text-[14px] font-semibold text-white transition hover:bg-[#0f62e0] disabled:opacity-70"
                        >
                          {status.type === "sending" ? "Sending…" : "Request demo"}
                        </button>
                      </div>
                      {status.type === "error" && <p role="alert" className="font-inter text-[13px] text-[#dc2626]">{status.text}</p>}
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
