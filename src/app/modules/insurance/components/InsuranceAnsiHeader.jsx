"use client";

import Image from "next/image";

export default function InsuranceAnsiHeader({
  title,
  subtitle,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  iconSize = 28,
}) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <Image
        src="/iconansi.svg"
        alt="ANSI"
        width={iconSize}
        height={iconSize}
        className="mt-0.5 shrink-0 object-contain"
        priority={false}
      />

      <div className="min-w-0">
        {title ? (
          <h3 className={`text-[15px] font-semibold text-[#111827] ${titleClassName}`}>
            {title}
          </h3>
        ) : null}

        {subtitle ? (
          <p className={`mt-[2px] text-[13px] text-[#6A7282] ${subtitleClassName}`}>
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
