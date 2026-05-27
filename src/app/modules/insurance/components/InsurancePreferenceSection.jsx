"use client";

import {
  BadgeDollarSign,
  Clock3,
  Headset,
  LifeBuoy,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  Waypoints,
  Zap,
} from "lucide-react";
import { useState } from "react";

import InsuranceAnsiHeader from "./InsuranceAnsiHeader";

function normalizeOption(option) {
  if (typeof option === "string") {
    return {
      label: option,
      prompt: option,
      icon: "default",
      sectionType: "insurance",
    };
  }

  return option;
}

function ChipIcon({ icon }) {
  const iconProps = { size: 15, strokeWidth: 2.2 };

  if (icon === "price") return <BadgeDollarSign {...iconProps} />;
  if (icon === "approval") return <Zap {...iconProps} />;
  if (icon === "coverage") return <ShieldCheck {...iconProps} />;
  if (icon === "support") return <Headset {...iconProps} />;
  if (icon === "driver") return <UserRound {...iconProps} />;
  if (icon === "existing") return <Waypoints {...iconProps} />;
  if (icon === "family") return <Users {...iconProps} />;
  if (icon === "compare") return <Search {...iconProps} />;
  if (icon === "urgent") return <Clock3 {...iconProps} />;
  return <LifeBuoy {...iconProps} />;
}

export default function InsurancePreferenceSection({
  title,
  subtitle,
  chips = [],
  selectionMode = "single",
  selected: controlledSelected,
  onChange,
  onOptionClick,
}) {
  const [internalSelected, setInternalSelected] = useState([]);
  const selected = controlledSelected ?? internalSelected;

  const toggleChip = (option) => {
    const normalizedOption = normalizeOption(option);
    const label = normalizedOption.label;
    let nextValue;

    if (selectionMode === "multiple") {
      nextValue = selected.includes(label)
        ? selected.filter((item) => item !== label)
        : [...selected, label];
    } else {
      nextValue = selected[0] === label ? [] : [label];
    }

    if (onChange) {
      onChange(nextValue);
    } else {
      setInternalSelected(nextValue);
    }

    onOptionClick?.(normalizedOption, nextValue);
  };

  return (
    <section className="rounded-[28px] border border-[#E3EAF5] bg-[#F4F7FC] px-5 py-5 shadow-[0_10px_24px_rgba(15,23,42,0.03)] sm:px-6 sm:py-6">
      <InsuranceAnsiHeader
        title={title}
        subtitle={subtitle}
        iconSize={32}
        titleClassName="text-[15px] font-semibold tracking-[-0.02em] text-[#101828] sm:text-[16px]"
        subtitleClassName="text-[14px] leading-[1.55] text-[#667085]"
      />

     <div className="mt-5 flex flex-wrap gap-3">
        {chips.map((chip) => {
          const option = normalizeOption(chip);
          const isSelected = selected.includes(option.label);

          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggleChip(option)}
              className={`inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center whitespace-nowrap gap-2 rounded-full border px-4 py-3 text-[13px] font-medium transition-all duration-150 ${isSelected
                  ? "border-[#97B7FF] bg-[#ECF3FF] text-[#0B57D0] shadow-[0_0_0_2px_rgba(37,99,235,0.08)]"
                  : "border-[#D4DDF0] bg-white text-[#2563EB] hover:border-[#BCD0F7] hover:bg-[#F9FBFF]"
                }`}
            >
              <span className="shrink-0">
                <ChipIcon icon={option.icon} />
              </span>
              <span className="whitespace-nowrap leading-none">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
