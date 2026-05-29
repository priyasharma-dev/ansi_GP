"use client";

function SourceChip({ chip }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-medium text-[#4B5563] shadow-[0_4px_10px_rgba(15,23,42,0.04)]">
      {chip.label}
    </span>
  );
}

export default function GamesResponse({ text, currentTime, content }) {
  return (
    <>
      <p className="text-[15px] text-[#6B7280]">
        Searching the web ,reviews & player communities
      </p>

      <div className="mt-4 min-w-0 max-w-[760px]">
        <p className="text-[18px] leading-[1.7] text-[#1F2937]">{text}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(content?.sourceChips || []).map((chip) => (
          <SourceChip key={chip.label} chip={chip} />
        ))}
      </div>

      <p className="mt-3 text-[12px] text-[#94A3B8]">{currentTime}</p>
    </>
  );
}
