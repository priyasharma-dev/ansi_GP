"use client";

import { ChevronDown } from "lucide-react";

export default function CategoryHeader({
  title,
  className = "",
}) {
  if (!title) {
    return null;
  }

  return (
    <div className={`flex min-w-0 items-center gap-2 ${className}`}>
      <h1 className="truncate text-[24px] font-semibold tracking-[-0.04em] text-[#111827] sm:text-[28px]">
        {title}
      </h1>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E8EDF4] bg-white text-[#98A2B3]">
        <ChevronDown size={16} />
      </span>
    </div>
  );
}
