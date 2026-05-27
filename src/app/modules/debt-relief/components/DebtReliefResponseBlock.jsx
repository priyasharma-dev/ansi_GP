"use client";

import Image from "next/image";

function SourceLogo({ source }) {
  if (source.logoStyle === "consumeraffairs") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#1F5E97] text-[9px] font-bold text-white">
        CA
      </span>
    );
  }

  if (source.logoStyle === "trustpilot") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#00B67A] text-[10px] font-bold text-white">
        T
      </span>
    );
  }

  if (source.logoStyle === "debtorg") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#1E293B] text-[9px] font-bold text-white">
        Da
      </span>
    );
  }

  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#EEF2FF] text-[10px] font-bold text-[#2558D8]">
      +
    </span>
  );
}

function SourcePill({ source }) {
  if (source.kind === "meta") {
    return (
      <span className="inline-flex h-[34px] items-center gap-2 rounded-full border border-[rgba(15,23,42,0.10)] bg-white px-[12px] py-[7px] text-[13px] font-medium text-[#364153] shadow-[0_4px_10px_rgba(0,0,0,0.04)]">
        <SourceLogo source={source} />
        {source.label}
      </span>
    );
  }

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-[34px] items-center gap-2 rounded-full border border-[rgba(15,23,42,0.10)] bg-white px-[12px] py-[7px] text-[13px] font-medium text-[#364153] shadow-[0_4px_10px_rgba(0,0,0,0.04)] transition hover:border-[#BFD3F8]"
    >
      <SourceLogo source={source} />
      {source.label}
    </a>
  );
}

export default function DebtReliefResponseBlock({
  text,
  currentTime,
  content,
}) {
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
        <p>Searching Website, Reviews, Articles</p>
      </div>

      <div className="ml-7 mt-4 min-w-0 max-w-[700px]">
        <p className="text-[16px] leading-[1.8] text-[#344054]">{text}</p>
      </div>

      <div className="ml-7 mt-1 text-[12px] text-[#98A2B3]">
        {currentTime}
      </div>

      <div className="ml-7 mt-4 flex flex-wrap gap-2.5">
        {(content?.sources || []).map((source) => (
          <SourcePill key={source.label} source={source} />
        ))}
      </div>
    </>
  );
}
