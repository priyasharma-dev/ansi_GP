"use client";

import { ArrowLeft, ExternalLink, Phone } from "lucide-react";

export default function DetailCTASection({ provider, onBack }) {
  return (
    <section className="rounded-[32px] border border-[#DDE7F6] bg-gradient-to-br from-[#EEF4FF] to-[#F5F8FF] p-6 sm:p-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2558D8]">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M11 2l2.1 5.5H19l-4.7 3.4 1.8 5.6L11 13l-5.1 3.5 1.8-5.6L3 7.5h5.9L11 2z"
              fill="white"
            />
          </svg>
        </div>

        <h2 className="text-[26px] font-semibold tracking-[-0.04em] text-[#0F172A] sm:text-[30px]">
          Ready to get covered with {provider.providerName}?
        </h2>
        <p className="max-w-[480px] text-[15px] leading-[1.75] text-[#526071]">
          Compare rates, explore coverage, and talk to an expert — no commitment needed.
        </p>

        <div className="mt-1 flex flex-wrap justify-center gap-3">
          <a
            href={provider.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-[50px] items-center gap-2 rounded-[16px] bg-[#2558D8] px-7 text-[15px] font-semibold text-white transition hover:bg-[#1F54D4]"
          >
            <ExternalLink size={15} />
            Visit Website
          </a>
          <button
            onClick={onBack}
            className="inline-flex h-[50px] items-center gap-2 rounded-[16px] border border-[#D6DEEC] bg-white px-7 text-[15px] font-medium text-[#526071] transition hover:bg-[#F0F4FF]"
          >
            <ArrowLeft size={15} />
            Back to results
          </button>
        </div>

        <p className="text-[12px] text-[#94A3B8]">
          No obligation · 100% free · No spam
        </p>
      </div>
    </section>
  );
}