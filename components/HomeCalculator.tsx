import Link from "next/link";
import LocalCalculator from "@/components/LocalCalculator";
import { Reveal, Words } from "@/components/motion";

/** Home page section: the free support cost calculator, inline. */
export default function HomeCalculator() {
  return (
    <section id="calculator" className="mx-auto mt-20 w-full max-w-[1352px] px-5 font-jakarta md:mt-[100px] md:px-[60px]">
      <div className="flex flex-col gap-3 pb-8 pt-8 md:max-w-[640px]">
        <p className="font-inter text-[14px] font-semibold uppercase tracking-[0.04em] text-[#2563eb]">Free tool</p>
        <h2 className="text-[26px] font-bold leading-[1.08] text-[#171a20] md:text-[32px]">
          <Words segments={[{ text: "How much is answering customer messages costing you?" }]} />
        </h2>
        <Reveal delay={0.15} className="text-[15px] leading-[1.55] text-[#1e293b] md:text-[16px]">
          Enter your own numbers to see the hours and money your team spends on customer messages each month, side by side
          with what changes when Providiustech answers for you.
        </Reveal>
      </div>
      <Reveal y={30} className="rounded-[32px] bg-white p-6 drop-shadow-[0_8px_15px_rgba(0,0,0,0.04)] md:p-10">
        <LocalCalculator />
        <Link
          href="/tools/support-cost-calculator"
          className="mt-8 inline-block font-inter text-[15px] font-semibold text-[#2563eb] hover:underline"
        >
          How the calculation works →
        </Link>
      </Reveal>
    </section>
  );
}
