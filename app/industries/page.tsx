import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import Faq, { type FaqItem } from "@/components/Faq";
import FullControlBanner from "@/components/figma/FullControlBanner";
import IndustryCollage from "@/components/figma/IndustryCollage";
import IndustryTabs from "@/components/figma/IndustryTabs";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";

export const metadata: Metadata = pageMetadata({
  title: "AI Customer Support for E-commerce, Finance & Logistics",
  description:
    "See how Providiustech AI agents support e-commerce, financial services, delivery and logistics, and professional service businesses.",
  path: "/industries",
});

// The first question and answer are from Figma; the other answers are drafted and need sign-off.
const faqs: FaqItem[] = [
  {
    from: "Emma Wilson",
    ago: "2m ago",
    q: "Can Providius Tech work for my particular business?",
    a: [
      "Providiustech is designed for businesses that receive recurring customer enquiries and need a more efficient way to respond. Your agents can be configured around the information, policies and processes relevant to your business.",
    ],
  },
  {
    from: "James Rodriguez",
    ago: "1hrs ago",
    q: "Will the AI understand my products and services?",
    a: [
      "Yes. Your agents answer from the business knowledge you provide: your products, services, policies and FAQs. Keep that knowledge up to date and your agents stay accurate.",
    ],
  },
  {
    from: "Sophia Chen",
    ago: "3hrs ago",
    q: "Can Providius Tech provide live order, payment or delivery updates?",
    a: [
      "Yes, when the relevant data is connected. Live order, payment or delivery status can be shared when your systems provide that information. Otherwise your agents guide customers through the next steps and hand over to your team.",
    ],
  },
  {
    from: "Andrew Thomas",
    ago: "4hrs ago",
    q: "Does my business need to operate in one of these industries to use Providiustech?",
    a: [
      "No. Providiustech works for any business that receives recurring customer enquiries. These industries are examples of where it fits well.",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumbJsonLd("Industries", "/industries")} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageNav active="INDUSTRIES" variant="dark" />

      <section className="relative pt-[135px]">
        {/* Dark glow behind the top of the page, down to the middle of the photo panel. */}
        <div className="absolute inset-x-0 top-0 h-[670px] overflow-hidden bg-[#0b0b0d]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/faq-bg.webp" alt="" className="size-full object-cover" />
        </div>

        <div className="relative mx-auto flex max-w-[1000px] flex-col items-center gap-5 px-5 text-center text-white">
          <h1 className="max-w-[840px] font-sans text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.3px]">
            <Words segments={[{ text: "From payment enquiries to delivery updates, Support built around your business." }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.35} className="max-w-[960px] font-sans text-[clamp(14px,1.25vw,18px)] leading-[1.35] text-white/90">
            <p>
              Customer support doesn&apos;t look the same for every business, Neither should the solution. We adapt to the
              customer enquiries, business knowledge and support demands unique to your industry.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <a
              href="#industries"
              className="inline-flex h-11 items-center rounded-full bg-[#146ef5] px-9 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2b7cff]"
            >
              Explore your industry
            </a>
          </Reveal>
        </div>

        <div className="relative mt-10 px-4">
          <IndustryCollage />
        </div>
      </section>

      <div id="industries" className="scroll-mt-28 pt-16">
        <IndustryTabs />
      </div>

      <Faq items={faqs} title="Frequently Asked Questions" />

      <div className="my-[100px]">
        <FullControlBanner
          title={["See your", "business in the", "workflow"]}
          bodySize={16}
          body={[
            "See how Providiustech can fit into",
            "your business, handle recurring",
            "customer enquiries and help your",
            "team focus on the conversations",
            "that matter most.",
          ]}
        />
      </div>

      <SiteFooter />
    </main>
  );
}
