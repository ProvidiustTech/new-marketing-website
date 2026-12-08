import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CapabilitiesCarousel from "@/components/figma/CapabilitiesCarousel";
import ChallengeTabs from "@/components/figma/ChallengeTabs";
import ChannelShortcuts from "@/components/figma/ChannelShortcuts";
import ConnectedSystem from "@/components/figma/ConnectedSystem";
import CropImg from "@/components/figma/CropImg";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { cq } from "@/components/figma/frame";
import { Reveal, Words } from "@/components/motion";

export const metadata: Metadata = pageMetadata({
  title: "AI Customer Support Services: WhatsApp, Web Chat & Omnichannel Inbox",
  description:
    "AI-powered customer interactions, centralised conversation management, business knowledge configuration and human escalation for your support team.",
  path: "/services",
});

// Sky panel from the Figma Service page (div.framer-59tqrf, 1379 x 852, starts 61px from the left).
const SKY_W = 1379;

export default function ServicesPage() {
  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumbJsonLd("Services", "/services")} />
      <PageNav active="SERVICES" />

      <section className="pt-[131px]">
        <div className="mx-auto flex max-w-[1062px] flex-col items-center gap-5 px-5 text-center">
          <h1 className="max-w-[972px] font-sans text-[clamp(34px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.325px] text-[#2563eb]">
            <Words segments={[{ text: "The tools and intelligence to run better customer support operations." }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.35} className="font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.2] text-[#1e293b]">
            <p>
              From AI-powered customer interactions and centralised conversation management to business knowledge
              configuration and human escalation, ProvidiusTech provides the capabilities businesses need to manage
              customer support more effectively.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <a
              href="#capabilities"
              className="inline-flex h-12 items-center rounded-full bg-[#146ef5] px-9 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2b7cff]"
            >
              Explore our services
            </a>
          </Reveal>
        </div>

        <div className="ml-[4.24%] mt-[23px] [container-type:inline-size]">
          <Reveal y={60} duration={1.1} className="relative w-full" style={{ aspectRatio: `${SKY_W} / 852` }}>
            <CropImg
              src="/figma/services/conversations-bg.jpg"
              className="absolute inset-0"
              style={{ borderTopLeftRadius: cq(120, SKY_W) }}
              crop={{ left: 0, top: -0.71, width: 100, height: 101.42 }}
            />
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 shadow-[0_106px_106px_rgba(0,0,0,0.09)]"
              style={{
                left: `calc(50% - ${cq(2.5, SKY_W)})`,
                top: `calc(50% + ${(52 / 852) * 100}%)`,
                width: `${(954 / SKY_W) * 100}%`,
                height: `${(654 / 852) * 100}%`,
                borderRadius: cq(44, SKY_W),
              }}
            >
              <CropImg
                src="/figma/services/conversations.png"
                alt="ProvidiusTech conversations dashboard"
                className="size-full"
                style={{ borderRadius: cq(44, SKY_W) }}
                crop={{ left: 0, top: -0.49, width: 100.63, height: 101.6 }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-[69px]">
        <ChannelShortcuts />
        <ChallengeTabs />
      </section>

      <div className="mt-[100px]">
        <CapabilitiesCarousel />
      </div>

      <div className="mt-[100px]">
        <ConnectedSystem />
      </div>

      <div className="my-[100px]">
        <FullControlBanner />
      </div>

      <SiteFooter />
    </main>
  );
}
