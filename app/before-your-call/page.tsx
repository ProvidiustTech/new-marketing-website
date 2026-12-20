import type { Metadata } from "next";
import PageNav from "@/components/figma/PageNav";
import PreCallForm from "@/components/PreCallForm";
import { Reveal, Words } from "@/components/motion";

/* eslint-disable @next/next/no-img-element */

// The pre-call form: a link Tunde sends a business after it signs up on Get
// started, so the onboarding call goes straight to setup. Shared by link only,
// so it is kept out of search results and the sitemap (lib/routes.ts UNLISTED).
export const metadata: Metadata = {
  title: "Before Your Onboarding Call",
  description: "A few quick questions so your Providiustech onboarding call goes straight to setup.",
  alternates: { canonical: "/before-your-call" },
  robots: { index: false, follow: false },
};

export default function BeforeYourCallPage() {
  return (
    <main className="relative min-h-svh overflow-x-clip bg-[#0b0b0d] text-white">
      <img src="/img/faq-bg.webp" alt="" className="pointer-events-none absolute inset-0 size-full object-cover" />

      <PageNav variant="dark" getStarted={false} />

      <section className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-5 pb-20 pt-32 md:px-12 lg:pt-[145px]">
        <div className="w-full max-w-[760px] text-center">
          <h1 className="font-sans text-[clamp(34px,4vw,54px)] font-semibold leading-[1.08] tracking-[-1.5px]">
            <Words segments={[{ text: "Before your onboarding call" }]} onView={false} stagger={0.05} />
          </h1>
          <Reveal delay={0.3} className="mt-6 font-jakarta text-[clamp(16px,1.5vw,20px)] leading-[1.5] text-white/85">
            <p>
              A few quick questions, about five minutes. Your answers let us spend the call setting up your assistant, not
              asking questions.
            </p>
          </Reveal>
        </div>

        <PreCallForm />
      </section>
    </main>
  );
}
