import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_FAQS } from "@/lib/faqs";
import { faqJsonLd, softwareJsonLd } from "@/lib/seo";
import Banner from "@/components/Banner";
import Channels from "@/components/Channels";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeCalculator from "@/components/HomeCalculator";
import HowItWorks from "@/components/HowItWorks";
import Industries from "@/components/Industries";
import Nav from "@/components/Nav";
import Partners from "@/components/Partners";
import Reviews from "@/components/Reviews";
import Stats from "@/components/Stats";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={faqJsonLd(DEFAULT_FAQS)} />
      <Nav />
      <Hero />
      <Partners />
      <Stats />
      <HowItWorks />
      <Channels />
      <Industries />
      <HomeCalculator />
      <Reviews />
      <Banner />
      <Faq />
      <Footer />
    </main>
  );
}
