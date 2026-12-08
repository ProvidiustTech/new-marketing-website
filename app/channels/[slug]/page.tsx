import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/figma/LandingPage";
import { CHANNELS, getChannel } from "@/lib/channels";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CHANNELS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/channels/[slug]">): Promise<Metadata> {
  const channel = getChannel((await params).slug);
  if (!channel) return {};
  return pageMetadata({ title: channel.seoTitle, description: channel.description, path: `/channels/${channel.slug}` });
}

export default async function ChannelPage({ params }: PageProps<"/channels/[slug]">) {
  const channel = getChannel((await params).slug);
  if (!channel) notFound();

  return (
    <LandingPage
      nav="SERVICES"
      eyebrow={`${channel.name} customer support`}
      title={channel.title}
      body={channel.body}
      tags={channel.tags}
      tagsLabel="Popular with"
      image={channel.image}
      cards={channel.cards}
      cardsTitle={`What Providiustech does on ${channel.name}`}
      faqs={channel.faqs}
      related={channel.related}
      crumbs={[
        ["Services", "/services"],
        [channel.name, `/channels/${channel.slug}`],
      ]}
    />
  );
}
