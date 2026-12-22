import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import FullControlBanner from "@/components/figma/FullControlBanner";
import PageNav from "@/components/figma/PageNav";
import PostMeta from "@/components/figma/PostMeta";
import SiteFooter from "@/components/figma/SiteFooter";
import { Reveal, Words } from "@/components/motion";
import { POSTS, formatPostDate, getPost } from "@/lib/blog";
import { CONTENT, readMinutes, type Block } from "@/lib/blog-content";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo";
import { DASHBOARD_URL } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const base = pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  const image = { url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, tags: post.tags, images: [image] },
    twitter: { ...base.twitter, images: [post.image.src] },
  };
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 font-jakarta text-[clamp(22px,2vw,28px)] font-bold leading-[1.2] text-[#1e293b] first:mt-0">{block.text}</h2>
      );
    case "p":
      return <p className="mt-4 font-inter text-[17px] leading-[1.65] text-[#1e293b]">{block.text}</p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`mt-4 flex flex-col gap-2 pl-6 font-inter text-[17px] leading-[1.6] text-[#1e293b] ${block.type === "ul" ? "list-disc" : "list-decimal"} marker:text-[#2563eb]`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }
  }
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  const blocks = post && CONTENT[post.slug];
  if (!post || !blocks) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const minutes = readMinutes(blocks);
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${post.image.src}`,
      datePublished: post.date,
      dateModified: post.date,
      keywords: post.tags.join(", "),
      mainEntityOfPage: url,
      url,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <main className="overflow-x-clip bg-[#fafafa] text-[#1e293b]">
      <JsonLd data={jsonLd} />
      <PageNav active="RESOURCES" variant="clear" order={["SERVICES", "PRICING", "INDUSTRIES", "RESOURCES"]} />

      <article className="relative px-4 pt-[130px]">
        {/* Same cyan backdrop as the blog index. */}
        <img src="/figma/blog/hero-bg.png" alt="" className="absolute inset-x-0 top-0 h-[669px] w-full object-cover" />

        <header className="relative mx-auto flex max-w-[972px] flex-col items-center gap-5 text-center">
          <Link href="/blog" className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb] hover:underline">
            ← All articles
          </Link>
          <h1 className="font-sans text-[clamp(30px,3.4vw,48px)] font-semibold leading-[1.1] tracking-[-1.2px]">
            <Words segments={[{ text: post.title }]} stagger={0.03} onView={false} />
          </h1>
          <Reveal delay={0.3} className="flex flex-col items-center gap-4">
            <PostMeta date={formatPostDate(post.date)} minutes={minutes} size="14px" />
            <div className="flex flex-wrap justify-center gap-3">
              {post.tags.map((t) => (
                <span key={t} className="rounded-[12px] bg-[rgba(62,207,178,0.1)] px-[18px] py-3 font-inter text-[14px] leading-[1.2] text-[#2563eb]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </header>

        <Reveal delay={0.45} y={50} className="relative mx-auto mt-10 w-full max-w-[1000px]">
          <div
            className="aspect-[457/276] w-full overflow-hidden rounded-[32px] drop-shadow-[0_8px_15px_rgba(0,0,0,0.04)]"
            style={{ background: post.image.bg ?? "#ffffff" }}
          >
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              className={`size-full ${post.image.fit === "contain" ? "object-contain p-6" : "object-cover"}`}
            />
          </div>
        </Reveal>

        <div className="relative mx-auto mt-12 w-full max-w-[1000px] rounded-[48px] bg-white px-6 py-10 md:px-16 md:py-14">
          <div className="mx-auto max-w-[720px]">
            {blocks.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={DASHBOARD_URL}
                className="inline-flex h-12 items-center rounded-full bg-[#146ef5] px-9 font-jakarta text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2b7cff]"
              >
                Get started
              </a>
              <a
                href="/contact-sales"
                className="inline-flex h-12 items-center rounded-full bg-[#06b6d4] px-9 font-jakarta text-[14px] font-bold text-[#082249] transition hover:-translate-y-0.5"
              >
                Talk to our team
              </a>
            </div>
          </div>
        </div>

        {others.length > 0 && (
          <section className="relative mx-auto mt-16 w-full max-w-[1000px]">
            <h2 className="font-jakarta text-[24px] font-bold text-[#1e293b]">Keep reading</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {others.map((p) => (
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
          </section>
        )}
      </article>

      <div className="my-[100px]">
        <FullControlBanner bgSrc="/figma/blog/banner-bg.png" />
      </div>

      <SiteFooter />
    </main>
  );
}
