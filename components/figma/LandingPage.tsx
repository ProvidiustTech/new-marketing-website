import Link from "next/link";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import FullControlBanner from "@/components/figma/FullControlBanner";
import { CapabilityCard } from "@/components/figma/IndustryTabs";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";
import { getPost } from "@/lib/blog";
import type { Card } from "@/lib/industries";
import { SITE_URL, faqJsonLd } from "@/lib/seo";
import { DASHBOARD_URL } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

// Same three steps as "How our AI customer support works" on the home page.
const STEPS = [
  { title: "A customer sends a message", body: "From your website, WhatsApp, or any channel you connect." },
  { title: "Our AI understands and replies instantly", body: "It uses your knowledge base and past conversations to give accurate answers." },
  { title: "It escalates when needed", body: "If the AI is unsure, it passes the conversation to your team." },
];

// Sender names for the FAQ "mail client", as on the other pages.
const SENDERS = ["Emma Wilson", "James Rodriguez", "Sophia Chen", "Andrew Thomas", "Rukayat Ahmed"];

/** A focused landing page for one industry or channel, built from the site's existing sections. */
export default function LandingPage({
  nav,
  eyebrow,
  title,
  body,
  tags,
  tagsLabel,
  image,
  cards,
  cardsTitle,
  faqs,
  related,
  crumbs,
}: {
  nav: "INDUSTRIES" | "SERVICES";
  eyebrow: string;
  title: string;
  body: string[];
  tags: string[];
  tagsLabel: string;
  image: { src: string; alt: string };
  cards: Card[];
  cardsTitle: string;
  faqs: { q: string; a: string }[];
  related: string[];
  /** Breadcrumb trail after Home, e.g. [["Industries", "/industries"], ["E-commerce", "/industries/ecommerce"]]. */
  crumbs: [string, string][];
}) {
  const posts = related.map(getPost).filter((p) => p !== undefined);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...crumbs].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    })),
  };

  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ q: f.q, a: [f.a] })))} />
      <PageNav active={nav} />

      {/* Hero, as on Services and Pricing. */}
      <section className="pt-[131px]">
        <div className="mx-auto flex max-w-[1062px] flex-col items-center gap-5 px-5 text-center">
          <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">{eyebrow}</p>
          <h1 className="max-w-[972px] font-sans text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.325px] text-[#2563eb]">
            <Words segments={[{ text: title }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.35} className="max-w-[960px] font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.3]">
            <p>{body[0]}</p>
          </Reveal>
          <Reveal delay={0.5} className="flex flex-wrap justify-center gap-3">
            <a href={DASHBOARD_URL} className="inline-flex h-12 w-[209px] items-center justify-center rounded-full bg-[#146ef5] font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5">
              Get started
            </a>
            <a href="/contact-sales" className="inline-flex h-12 w-[209px] items-center justify-center rounded-full bg-[#06b6d4] font-jakarta text-[14px] font-bold text-[#082249] transition hover:-translate-y-0.5">
              Talk to our team
            </a>
          </Reveal>
        </div>
      </section>

      {/* Overview panel: copy and tags beside the image. */}
      <section className="px-4 pt-16 md:pt-24">
        <Reveal y={40} className="mx-auto grid max-w-[1252px] items-center gap-10 rounded-[48px] bg-white p-6 md:p-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            {body.slice(1).map((p) => (
              <p key={p} className="font-inter text-[17px] leading-[1.6] text-[#1e293b]">
                {p}
              </p>
            ))}
            <div>
              <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#64748b]">{tagsLabel}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {tags.map((t) => (
                  <span key={t} className="rounded-[12px] bg-[rgba(62,207,178,0.1)] px-[18px] py-3 font-inter text-[14px] leading-[1.2] text-[#2563eb]">
                    {t.replace(/\.$/, "")}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="aspect-[457/276] w-full overflow-hidden rounded-[24px] bg-[#eaf2ff]">
            <img src={image.src} alt={image.alt} className={`size-full ${image.src.endsWith(".png") ? "object-contain p-6" : "object-cover"}`} />
          </div>
        </Reveal>
      </section>

      {/* What the agents handle: the industry capability cards. */}
      <section className="px-4 pt-20 md:pt-28">
        <div className="mx-auto max-w-[1252px]">
          <h2 className="text-center font-sans text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.1] tracking-[-0.9px] text-[#1f1f1f]">
            <Words segments={[{ text: cardsTitle }]} stagger={0.03} />
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => (
              <CapabilityCard key={c.title} card={c} delay={i * 0.06} className={i === 3 ? "lg:col-span-2" : ""} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works. */}
      <section className="px-4 pt-20 md:pt-28">
        <div className="mx-auto max-w-[1252px] rounded-[48px] bg-white p-6 md:p-12">
          <h2 className="font-sans text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.1] tracking-[-0.9px] text-[#1f1f1f]">How it works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[#146ef5] font-jakarta text-[16px] font-bold text-white">{i + 1}</span>
                <h3 className="font-inter text-[20px] font-bold leading-[1.2] text-[#1a1a1a]">{s.title}</h3>
                <p className="font-inter text-[16px] leading-[1.4] text-[#334155]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="px-4 pt-20 md:pt-28">
          <div className="mx-auto max-w-[1252px]">
            <h2 className="font-jakarta text-[24px] font-bold text-[#1e293b]">Related guides</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col gap-4 rounded-[32px] bg-white p-6 drop-shadow-[0_8px_15px_rgba(0,0,0,0.04)] transition hover:-translate-y-1"
                >
                  <div className="aspect-[457/276] w-full overflow-hidden rounded-[16px]" style={{ background: p.image.bg ?? "#ffffff" }}>
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      className={`size-full transition-transform duration-700 group-hover:scale-105 ${p.image.fit === "contain" ? "object-contain p-4" : "object-cover"}`}
                    />
                  </div>
                  <h3 className="font-inter text-[19px] font-bold leading-[1.2] tracking-[-0.3px] text-[#1a1a1a]">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="pt-10">
        <Faq items={faqs.map((f, i) => ({ from: SENDERS[i % SENDERS.length], q: f.q, a: [f.a] }))} title="Frequently Asked Questions" />
      </div>

      <div className="my-[100px]">
        <FullControlBanner />
      </div>

      <SiteFooter />
    </main>
  );
}
