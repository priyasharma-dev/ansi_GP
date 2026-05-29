"use client";

function NationalMark({ large = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative overflow-hidden rounded-[10px] bg-[#C91F2E] ${
          large ? "h-10 w-10" : "h-8 w-8"
        }`}
      >
        <span className="absolute inset-x-0 top-[5px] h-[2px] bg-white/80" />
        <span className="absolute inset-x-0 top-[11px] h-[2px] bg-white/75" />
        <span className="absolute inset-x-0 top-[17px] h-[2px] bg-white/70" />
        <span className="absolute -left-1 top-2 h-7 w-3 rotate-[30deg] bg-[#173F9F]" />
      </div>

      {/* FIXED: text containment added */}
      <div className="leading-none max-w-[140px] overflow-hidden">
        <p
          className={`font-black tracking-[-0.04em] text-[#183153] break-words ${
            large ? "text-[30px]" : "text-[18px]"
          }`}
        >
          NATIONAL
        </p>

        <p
          className={`font-semibold tracking-[0.18em] text-[#697586] break-words ${
            large ? "text-[10px]" : "text-[8px]"
          }`}
        >
          DEBT RELIEF
        </p>
      </div>
    </div>
  );
}

function FreedomMark({ large = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`relative ${large ? "h-10 w-10" : "h-8 w-8"}`}>
        <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-[#F97316]" />
        <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 rotate-45 bg-[#F97316]" />
        <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 -rotate-45 bg-[#F97316]" />
      </div>

      {/* FIXED */}
      <div className="leading-none max-w-[140px] overflow-hidden">
        <p
          className={`font-black tracking-[-0.04em] text-[#234077] break-words ${
            large ? "text-[28px]" : "text-[18px]"
          }`}
        >
          FREEDOM
        </p>

        <p
          className={`font-black tracking-[0.04em] text-[#2D5BDA] break-words ${
            large ? "text-[18px]" : "text-[12px]"
          }`}
        >
          FDR
        </p>
      </div>
    </div>
  );
}

function AccreditedMark({ large = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`relative ${large ? "h-10 w-10" : "h-8 w-8"}`}>
        <span className="absolute bottom-0 left-0 h-full w-1/2 skew-x-[-18deg] rounded-tl-[10px] bg-[#CC2B3B]" />
        <span className="absolute bottom-0 right-0 h-full w-1/2 skew-x-[18deg] rounded-tr-[10px] bg-[#1E4E9A]" />
      </div>

      {/* FIXED */}
      <div className="leading-none max-w-[140px] overflow-hidden">
        <p
          className={`font-black tracking-[-0.04em] text-[#17345C] break-words ${
            large ? "text-[24px]" : "text-[17px]"
          }`}
        >
          ACCREDITED
        </p>

        <p
          className={`font-semibold tracking-[0.16em] text-[#697586] break-words ${
            large ? "text-[10px]" : "text-[8px]"
          }`}
        >
          DEBT RELIEF
        </p>
      </div>
    </div>
  );
}

export default function DebtReliefProviderBrand({
  provider,
  size = "md",
}) {
  const large = size === "lg";

  if (provider.logoStyle === "national") {
    return <NationalMark large={large} />;
  }

  if (provider.logoStyle === "freedom") {
    return <FreedomMark large={large} />;
  }

  return <AccreditedMark large={large} />;
}