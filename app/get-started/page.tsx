import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import GetStartedForm from "@/components/figma/GetStartedForm";
import PageNav from "@/components/figma/PageNav";
import { Reveal, Words } from "@/components/motion";

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = pageMetadata({
  title: "Get Started: Create Your Business Account",
  description:
    "Create your business account and take the first step towards a more manageable customer support experience.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <main className="relative min-h-svh overflow-x-clip bg-[#0b0b0d] text-white">
      <JsonLd data={breadcrumbJsonLd("Get Started", "/get-started")} />
      <img src="/img/faq-bg.webp" alt="" className="pointer-events-none absolute inset-0 size-full object-cover" />

      {/* No active item: this page is reached from the GET STARTED button, not a nav section. */}
      <PageNav variant="dark" />

      <section className="relative mx-auto flex min-h-svh max-w-[1440px] flex-col items-center justify-center gap-10 px-5 pb-16 pt-32 md:px-12 lg:flex-row lg:justify-between lg:gap-16 lg:pb-24 lg:pt-[145px] xl:pl-[49px] xl:pr-[71px]">
        <div className="w-full max-w-[560px] text-center lg:text-left">
          <h1 className="font-sans text-[clamp(36px,4.2vw,58px)] font-semibold leading-[1.08] tracking-[-1.5px]">
            <span className="block">
              <Words segments={[{ text: "Get started with" }]} onView={false} stagger={0.05} />
            </span>
            <span className="block">
              <Words segments={[{ text: "Providiustech." }]} onView={false} delay={0.15} />
            </span>
          </h1>
          <Reveal delay={0.35} className="mt-6 font-jakarta text-[clamp(16px,1.6vw,22px)] leading-[1.4] text-white/85 lg:mt-8">
            <p>Create your business account and take the first step towards a more manageable customer support experience.</p>
          </Reveal>
        </div>

        <GetStartedForm />
      </section>
    </main>
  );
}
