import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/figma/LandingPage";
import { INDUSTRIES, getIndustry } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";

// Guides linked from each industry page.
const RELATED: Record<string, string[]> = {
  ecommerce: ["automate-customer-support-for-ecommerce", "slow-response-times-cost-sales"],
  "financial-services": ["when-ai-should-hand-over-to-a-human", "one-inbox-for-every-customer-channel"],
  logistics: ["when-ai-should-hand-over-to-a-human", "one-inbox-for-every-customer-channel"],
  "service-businesses": ["whatsapp-customer-support-for-small-businesses", "slow-response-times-cost-sales"],
};

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.seoTitle, description: industry.description, path: `/industries/${industry.slug}` });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  return (
    <LandingPage
      nav="INDUSTRIES"
      eyebrow={`AI customer support for ${industry.label}`}
      title={industry.title}
      body={industry.body}
      tags={industry.tags}
      tagsLabel="Built for"
      image={industry.image}
      cards={industry.cards}
      cardsTitle="What your AI agents handle"
      faqs={industry.faqs}
      related={RELATED[industry.slug] ?? []}
      crumbs={[
        ["Industries", "/industries"],
        [industry.label, `/industries/${industry.slug}`],
      ]}
    />
  );
}
