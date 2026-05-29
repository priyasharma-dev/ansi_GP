"use client";

import Image from "next/image";

function SourceLogo({ source }) {
  if (source.logoStyle === "pcmag") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#D92D20] text-[8px] font-bold text-white">
        PM
      </span>
    );
  }

  if (source.logoStyle === "forbes") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#111827] text-[9px] font-bold text-white">
        F
      </span>
    );
  }

  if (source.logoStyle === "cnet") {
    return (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#C1121F] text-[9px] font-bold text-white">
        C
      </span>
    );
  }

  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#F43F5E] text-[9px] font-bold text-white">
      M
    </span>
  );
}

function SourcePill({ source }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-[34px] items-center gap-2 rounded-full border border-[rgba(15,23,42,0.10)] bg-white px-[12px] py-[7px] text-[13px] font-medium text-[#364153] shadow-[0_4px_10px_rgba(0,0,0,0.04)] transition hover:border-[#F7B0BF]"
    >
      <SourceLogo source={source} />
      {source.label}
    </a>
  );
}

export default function DatingResponseBlock({
  text,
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
        <p>Searching apps, reviews, safety guides</p>
      </div>

      <div className="ml-7 mt-4 min-w-0 max-w-[710px]">
        <p className="text-[16px] leading-[1.85] text-[#344054]">{text}</p>
      </div>

      <div className="ml-7 mt-4 flex flex-wrap gap-2.5">
        {(content?.sources || []).map((source) => (
          <SourcePill key={source.label} source={source} />
        ))}
      </div>
    </>
  );
}
