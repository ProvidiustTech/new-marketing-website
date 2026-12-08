import { headers } from "next/headers";
import { Suspense } from "react";
import SupportCostCalculator from "@/components/SupportCostCalculator";
import { currencyFor } from "@/lib/currency";

async function Localized() {
  const h = await headers();
  return <SupportCostCalculator defaultCurrency={currencyFor(h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry"))} />;
}

/** The support cost calculator, starting in the visitor's currency; the page around it stays prerendered. */
export default function LocalCalculator() {
  return (
    <Suspense fallback={<SupportCostCalculator defaultCurrency="USD" />}>
      <Localized />
    </Suspense>
  );
}
