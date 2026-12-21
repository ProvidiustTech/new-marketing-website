/**
 * Prices are set in naira and shown in the visitor's local currency using the
 * FIXED rates below (naira per 1 unit of each currency). They do not follow the
 * market: update them by hand when you want new numbers.
 *
 * Source: Central Bank of Nigeria official rates, 7 December 2026.
 */
export const RATES_AS_OF = "7 December 2026";

/** The fixed annual package on /pricing, in naira. */
export const ANNUAL_PACKAGE_NGN = 200_000;

/** Pay as you go: this many naira for this many conversations. */
export const PACK_PRICE_NGN = 15_000;
export const PACK_CONVERSATIONS = 500;
/** Conversations a business can still have after its trial or its paid ones finish. */
export const GRACE_CONVERSATIONS = 20;
export const TRIAL_DAYS = 15;

export const NGN_PER: Record<string, number> = {
  USD: 1387.14,
  GBP: 1801.89,
  EUR: 1507.13,
  CAD: 971.03,
  AUD: 910,
  ZAR: 79.23,
  KES: 10.64,
  GHS: 116.37,
  INR: 14.9,
  AED: 377.07,
};

const EURO_COUNTRIES = [
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
];

const COUNTRY_CURRENCY: Record<string, string> = {
  NG: "NGN",
  US: "USD",
  GB: "GBP",
  CA: "CAD",
  AU: "AUD",
  ZA: "ZAR",
  KE: "KES",
  GH: "GHS",
  IN: "INR",
  AE: "AED",
  ...Object.fromEntries(EURO_COUNTRIES.map((c) => [c, "EUR"])),
};

/**
 * Currency for a two-letter country code. Nigeria and unknown locations
 * (no country header, e.g. local development) see naira; every other country
 * without its own rate above sees US dollars.
 */
export function currencyFor(country: string | null | undefined): string {
  if (!country) return "NGN";
  return COUNTRY_CURRENCY[country.toUpperCase()] ?? "USD";
}

/** Formats a naira amount in the given currency, rounded to whole units. */
export function formatFromNgn(ngn: number, currency: string): string {
  const amount = currency === "NGN" ? ngn : ngn / NGN_PER[currency];
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    // ₦ for naira; "CA$", "A$", "£", "€" and so on elsewhere, so dollars stay distinguishable.
    currencyDisplay: currency === "NGN" ? "narrowSymbol" : "symbol",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
