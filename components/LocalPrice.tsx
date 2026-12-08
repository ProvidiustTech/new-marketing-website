import { headers } from "next/headers";
import { Suspense } from "react";
import { currencyFor, formatFromNgn } from "@/lib/currency";

/** Country of the request, from the host's geo header (Vercel, or Cloudflare in front). */
async function visitorCurrency(): Promise<string> {
  const h = await headers();
  return currencyFor(h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry"));
}

async function Converted({ ngn, render }: { ngn: number; render?: (price: string, currency: string) => React.ReactNode }) {
  const currency = await visitorCurrency();
  const price = formatFromNgn(ngn, currency);
  return <>{render ? render(price, currency) : price}</>;
}

/**
 * A naira price shown in the visitor's local currency at a fixed rate (lib/currency.ts).
 * The rest of the page stays prerendered; only this text is filled in per request.
 * Until it arrives, the naira price shows.
 */
export default function LocalPrice({
  ngn,
  render,
}: {
  ngn: number;
  /** Optional wrapper, e.g. to add a note when the price was converted. */
  render?: (price: string, currency: string) => React.ReactNode;
}) {
  const fallback = formatFromNgn(ngn, "NGN");
  return (
    <Suspense fallback={render ? render(fallback, "NGN") : fallback}>
      <Converted ngn={ngn} render={render} />
    </Suspense>
  );
}
