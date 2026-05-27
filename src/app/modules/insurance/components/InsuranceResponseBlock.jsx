"use client";

import Image from "next/image";

import InsuranceExpandableText from "./InsuranceExpandableText";
import SourcePreviewTooltip from "./SourcePreviewTooltip";

function SourceLogo({ source }) {
  if (source.logoStyle === "nerdwallet") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#00C853] text-[10px] font-bold text-white">
        N
      </span>
    );
  }

  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-black text-[10px] font-bold italic text-white">
      Z
    </span>
  );
}

function SourcePill({ source }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex h-[34px] items-center gap-2 rounded-full border border-[rgba(15,23,42,0.10)] bg-white px-[12px] py-[7px] shadow-[0_4px_10px_rgba(0,0,0,0.04)] outline-none transition hover:border-[#BFD3F8] focus-visible:ring-2 focus-visible:ring-[#BFD3F8]"
    >
      <SourceLogo source={source} />
      <span className="text-[13px] font-medium text-[#364153]">{source.label}</span>
      <SourcePreviewTooltip
        label={source.label}
        url={source.url}
        description={source.description}
        logo={<SourceLogo source={source} />}
      />
    </a>
  );
}

export default function InsuranceResponseBlock({
  text,
  currentTime,
  content,
}) {
  const isSponsoredPicks = String(content?.resultMode || "").startsWith("sponsored-picks");
  const bodyInsetClass = "ml-7";

  return (
    <>
      <div className="flex items-center gap-2 text-[15px] text-[rgba(74,85,101,0.78)]">
        <Image
          src="/iconansi.svg"
          alt="ANSI"
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
          priority={false}
        />
        <p>Thought for 8 seconds</p>
      </div>

      <div className={`${bodyInsetClass} mt-4 min-w-0 ${isSponsoredPicks ? "max-w-[720px]" : "max-w-[690px]"}`}>
        <InsuranceExpandableText
          text={text}
          className={isSponsoredPicks ? "max-w-[720px]" : "max-w-[690px]"}
          collapsedLinesClass="line-clamp-3"
        />
      </div>

      <div className={`${bodyInsetClass} mt-4 flex flex-wrap gap-2.5`}>
        {(content?.sources || []).map((source) => (
          <SourcePill key={source.label} source={source} />
        ))}
      </div>
    </>
  );
}
