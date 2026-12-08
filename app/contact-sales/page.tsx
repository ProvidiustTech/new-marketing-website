import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import ContactSalesForm from "@/components/figma/ContactSalesForm";
import DemoScheduler from "@/components/figma/DemoScheduler";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = pageMetadata({
  title: "Contact Sales & Book a Demo",
  description:
    "Questions about Providiustech, implementation, pricing or partnerships? Talk to our sales team or book a 20-minute demo.",
  path: "/contact-sales",
});

export default function ContactSalesPage() {
  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumbJsonLd("Contact Sales", "/contact-sales")} />
      {/* Figma highlights INDUSTRIES here; ignored, as on Get Started. */}
      <PageNav variant="dark" />

      {/* Hero: dark glow, intro on the left, message form on the right. */}
      <section className="relative overflow-hidden bg-[#0b0b0d] text-white">
        <img src="/img/faq-bg.webp" alt="" className="pointer-events-none absolute inset-0 size-full object-cover" />
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-5 pb-16 pt-32 md:px-12 lg:min-h-[770px] lg:flex-row lg:justify-between lg:gap-16 lg:pb-[72px] lg:pt-[145px] xl:pl-[51px] xl:pr-[70px]">
          <div className="w-full max-w-[560px] text-center lg:text-left">
            <h1 className="font-sans text-[clamp(34px,3.8vw,52px)] font-semibold leading-[1.1] tracking-[-1.4px]">
              <Words segments={[{ text: "Let’s Talk About Your Operation." }]} onView={false} stagger={0.05} />
            </h1>
            <Reveal delay={0.35} className="mt-5 font-jakarta text-[clamp(15px,1.4vw,19px)] leading-[1.35] text-white/90">
              <p>
                Questions about Providius Tech, implementation, pricing, partnerships, or something else? Tell us what you
                need and we&apos;ll get you to the right person.
              </p>
            </Reveal>
          </div>
          <ContactSalesForm />
        </div>
      </section>

      {/* Book A Demo */}
      <section id="book-demo" className="mx-auto mt-16 max-w-[1121px] scroll-mt-24 px-4 xl:px-0">
        <div className="relative h-[220px] overflow-hidden rounded-[24px] sm:h-[288px]">
          <img src="/img/hero-bg.webp" alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#fafafa]" />
          <div className="relative px-6 pt-10 sm:px-12 sm:pt-[60px]">
            <h2 className="font-jakarta text-[clamp(40px,5vw,64px)] font-bold leading-[1.05] tracking-[-1px] text-[#111827]">
              <Words segments={[{ text: "Book A Demo" }]} stagger={0.08} />
            </h2>
            <Reveal delay={0.2} className="mt-4 font-jakarta text-[clamp(16px,1.5vw,20px)] text-[#1e293b]">
              <p>Have a one on one with our Team</p>
            </Reveal>
          </div>
        </div>
        <DemoScheduler />
      </section>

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
