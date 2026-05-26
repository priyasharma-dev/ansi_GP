"use client";

export default function InsuranceProviderBrand({
  provider,
  className = "",
}) {
  if (provider.logoStyle === "geico") {
    return (
      <div
        className={`text-[40px] font-black leading-none tracking-[-0.08em] text-[#1F50C8] sm:text-[56px] ${className}`}
      >
        GEICO
      </div>
    );
  }

  if (provider.logoStyle === "statefarm") {
    return (
      <div
        className={`text-[28px] font-black leading-none tracking-[-0.06em] text-[#D92D20] sm:text-[38px] ${className}`}
      >
        State Farm
      </div>
    );
  }

  if (provider.logoStyle === "progressive") {
    return (
      <div
        className={`text-[20px] font-black leading-none tracking-[0.02em] text-[#2558D8] sm:text-[28px] ${className}`}
      >
        PROGRESSIVE
      </div>
    );
  }

  if (provider.logoStyle === "allstate") {
    return (
      <div
        className={`text-[28px] font-black leading-none tracking-[-0.03em] text-[#2558D8] sm:text-[36px] ${className}`}
      >
        Allstate
      </div>
    );
  }

  return (
    <div
      className={`text-[34px] font-black leading-none tracking-[-0.06em] text-[#173F9F] sm:text-[42px] ${className}`}
    >
      USAA
    </div>
  );
}
