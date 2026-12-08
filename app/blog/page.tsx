import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { POSTS, formatPostDate, type Post } from "@/lib/blog";
import { CONTENT, readMinutes } from "@/lib/blog-content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import BlogIndex, { type PostCard } from "@/components/figma/BlogIndex";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = pageMetadata({
  title: "Blog: AI, Agentic Systems & Customer Support Insights",
  description:
    "Insights, practical guides and fresh perspectives on customer experience, AI-powered support and building businesses that scale.",
  path: "/blog",
});

function toCard(p: Post): PostCard {
  return {
    slug: p.slug,
    title: p.title,
    highlight: p.highlight,
    description: p.description,
    tags: p.tags,
    date: formatPostDate(p.date),
    minutes: readMinutes(CONTENT[p.slug] ?? []),
    image: { src: p.image.src, alt: p.image.alt, fit: p.image.fit, bg: p.image.bg },
  };
}

export default function BlogPage() {
  // Only posts with a written article are listed; newest first.
  const published = POSTS.filter((p) => CONTENT[p.slug]).sort((a, b) => b.date.localeCompare(a.date));
  const featured = published.find((p) => p.featured) ?? published[0];
  const rest = published.filter((p) => p !== featured);

  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={breadcrumbJsonLd("Blog", "/blog")} />
      <PageNav active="RESOURCES" variant="clear" order={["SERVICES", "PRICING", "INDUSTRIES", "RESOURCES"]} />

      <section className="relative px-4 pt-[130px]">
        {/* Cyan backdrop behind the top 669px of the page (div.framer-oc5yo2). */}
        <img src="/figma/blog/hero-bg.png" alt="" className="absolute inset-x-0 top-0 h-[669px] w-full object-cover" />

        <div className="relative mx-auto flex max-w-[972px] flex-col items-center gap-5 text-center text-[#1e293b]">
          <h1 className="font-sans text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.08] tracking-[-1.325px]">
            <span className="block">
              <Words segments={[{ text: "Read our Topics on Ai, AGI," }]} stagger={0.04} onView={false} />
            </span>
            <span className="block">
              <Words segments={[{ text: "and Agentic Systems For SMEs" }]} stagger={0.04} delay={0.2} onView={false} />
            </span>
          </h1>
          <Reveal delay={0.4} className="font-jakarta text-[clamp(15px,1.4vw,20px)] leading-[1.2]">
            <p>
              Get Insights, practical guides and fresh perspectives on customer experience, AI-powered support and
              building businesses that scale.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-[60px] md:mt-[80px]">
          <BlogIndex featured={toCard(featured)} posts={rest.map(toCard)} />
        </div>
      </section>

      <div className="my-[100px]">
        <FullControlBanner bgSrc="/figma/blog/banner-bg.png" />
      </div>

      <SiteFooter />
    </main>
  );
}
