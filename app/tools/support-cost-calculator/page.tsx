import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import JsonLd from "@/components/JsonLd";
import SupportCostCalculator from "@/components/SupportCostCalculator";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";
import { currencyFor } from "@/lib/currency";
import { SITE_URL, pageMetadata } from "@/lib/seo";

const TITLE = "Customer Support Cost Calculator";
const DESCRIPTION =
  "Free calculator: work out how many hours and how much money your team spends answering customer messages each month, and how much of it goes on routine questions.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/tools/support-cost-calculator" });

/** Starts the calculator in the visitor's currency; the rest of the page is prerendered. */
async function LocalCalculator() {
  const h = await headers();
  return <SupportCostCalculator defaultCurrency={currencyFor(h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry"))} />;
}

export default function CalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/tools/support-cost-calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={jsonLd} />
      <PageNav />

      <section className="pt-[131px]">
        <div className="mx-auto flex max-w-[1062px] flex-col items-center gap-5 px-5 text-center">
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">Free tool</p>
          <h1 className="max-w-[972px] font-sans text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.325px] text-[#2563eb]">
            <Words segments={[{ text: "How much is answering customer messages costing you?" }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.35} className="max-w-[860px] font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.3]">
            <p>
              Enter your own numbers to see how many hours your team spends on customer messages each month, what that costs,
              and how much of it goes on routine questions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pt-14">
        <div className="mx-auto max-w-[1252px] rounded-[48px] bg-white p-6 md:p-12">
          <Suspense fallback={<SupportCostCalculator defaultCurrency="USD" />}>
            <LocalCalculator />
          </Suspense>
        </div>
      </section>

      <section className="px-4 pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-4 font-inter text-[17px] leading-[1.6] text-[#1e293b]">
          <h2 className="font-jakarta text-[clamp(22px,2vw,28px)] font-bold leading-[1.2]">How the calculation works</h2>
          <p>
            Monthly hours are your monthly messages multiplied by the minutes spent on each, divided by 60. Monthly cost is those
            hours multiplied by the hourly cost of a support person. The routine share applies your own estimate of how many
            messages are questions your business has already answered somewhere: prices, availability, delivery, policies and
            how-tos.
          </p>
          <p>
            Routine questions are what AI agents handle well, because the answer comes from information you already have. With
            Providiustech, AI agents answer those from your business knowledge on WhatsApp, web chat, Instagram, Telegram, Facebook
            and email, and pass anything that needs a person to your team with the full context.
          </p>
        </div>
      </section>

      <div className="my-[100px]">
        <FullControlBanner />
      </div>

      <SiteFooter />
    </main>
  );
}
