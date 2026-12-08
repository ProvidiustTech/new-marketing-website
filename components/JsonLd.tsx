import { jsonLdString } from "@/lib/seo";

/** Structured data for Google and AI search. Renders nothing visible. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
