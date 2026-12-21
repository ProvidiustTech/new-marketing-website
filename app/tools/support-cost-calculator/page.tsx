import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import LocalCalculator from "@/components/LocalCalculator";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";
import { SITE_URL, pageMetadata } from "@/lib/seo";

const TITLE = "Customer Support Cost Calculator";
const DESCRIPTION =
  "Free calculator: work out how many hours and how much money your team spends answering customer messages each month, and compare it with what you get from Providiustech.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/tools/support-cost-calculator" });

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
              Enter your own numbers to see how many hours your team spends on customer messages each month and what that costs,
              side by side with what changes when Providiustech answers for you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pt-14">
        <div className="mx-auto max-w-[1252px] rounded-[48px] bg-white p-6 md:p-12">
          <LocalCalculator />
        </div>
      </section>

      <section className="px-4 pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-4 font-inter text-[17px] leading-[1.6] text-[#1e293b]">
          <h2 className="font-jakarta text-[clamp(22px,2vw,28px)] font-bold leading-[1.2]">How the calculation works</h2>
          <p>
            Monthly hours are your monthly messages multiplied by the minutes spent on each, divided by 60. Monthly cost is those
            hours multiplied by the hourly cost of a support person. The Providiustech figure is ₦15,000 for
            every 500 conversations, converted from naira at a fixed rate. It counts every message as its own conversation, so it is
            the most you would pay. A conversation covers all the messages with one customer until they have been quiet for 24 hours.
          </p>
          <p>
            Many customer messages are questions your business has already answered somewhere: prices, availability, delivery,
            policies and how-tos. With Providiustech, AI agents answer those instantly from your business knowledge on WhatsApp, web chat, Instagram, Telegram, Facebook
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
