"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import InsurancePreferenceSection from "./InsurancePreferenceSection";
import InsuranceQuickComparisonSection from "./InsuranceQuickComparisonSection";
import WhyAnsiPickedSection from "./WhyAnsiPickedSection";

function RelatedInsuranceGrid({ items }) {
  const toneMap = {
    violet: "bg-[#F3E8FF] text-[#8B5CF6]",
    green: "bg-[#DCFCE7] text-[#16A34A]",
    amber: "bg-[#FEF3C7] text-[#D97706]",
    blue: "bg-[#DBEAFE] text-[#2563EB]",
  };

  return (
    <section className="mt-10">
      <h3 className="text-[22px] font-medium text-[#111827]">Explore Related Insurance</h3>
      <p className="mt-1 text-[14px] text-[#6A7282]">Protect what matters beyond your car.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-[20px] border border-[#E8ECF2] bg-white p-5">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${toneMap[item.tone]}`}>
              <ShieldCheck size={14} />
            </div>
            <h4 className="mt-4 text-[14px] font-semibold text-[#111827]">{item.title}</h4>
            <p className="mt-2 text-[12px] leading-5 text-[#667085]">{item.body}</p>
            <button type="button" className="mt-5 inline-flex items-center gap-1 text-[12px] font-medium text-[#2563EB]">
              {item.cta}
              <ArrowRight size={13} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function getActiveOptionLabels(options = [], query = "") {
  const normalized = String(query || "").toLowerCase();
  const matched = options.find((option) => {
    const prompt = String(option.prompt || option.label || "").toLowerCase();
    const label = String(option.label || "").toLowerCase();

    return normalized === prompt || normalized === label;
  });

  return matched ? [matched.label] : [];
}

export default function InsuranceSupplementalContent({
  content,
  query = "",
  onSearch,
}) {
  const variation = content.variation || "comparison";
  const router = useRouter();
  const [activeSituationPrompt, setActiveSituationPrompt] = useState(null);
  const [activePriorityPrompt, setActivePriorityPrompt] = useState(null);
  const activeSituationLabels = useMemo(
    () =>
      activeSituationPrompt
        ? [activeSituationPrompt]
        : getActiveOptionLabels(content.situationOptions || [], query),
    [activeSituationPrompt, content.situationOptions, query]
  );
  const activePriorityLabels = useMemo(
    () =>
      activePriorityPrompt
        ? [activePriorityPrompt]
        : getActiveOptionLabels(content.priorityOptions || [], query),
    [activePriorityPrompt, content.priorityOptions, query]
  );

  const handlePromptOptionClick = (option, section) => {
    if (section === "situation") {
      setActiveSituationPrompt(option.label);
    } else {
      setActivePriorityPrompt(option.label);
    }

    const promptText = option.prompt || option.label;

    if (onSearch) {
      onSearch(promptText);
      return;
    }

    router.push(`/?q=${encodeURIComponent(promptText)}`);
  };

  if (String(content?.resultMode || "").startsWith("sponsored-picks")) {
    return null;
  }

  return (
    <div className="mt-10 w-full min-w-0">
      {variation !== "preference" ? (
        <InsurancePreferenceSection
          title="Which best describes your situation"
          subtitle="This helps ANSI personalize the best recommendations for you."
          chips={content.situationOptions || []}
          selectionMode="single"
          selected={activeSituationLabels}
          onOptionClick={(option) => handlePromptOptionClick(option, "situation")}
        />
      ) : null}

      <InsuranceQuickComparisonSection
        rows={content.comparisonRows || []}
        query={query}
        category="insurance"
      />

      <WhyAnsiPickedSection reasons={content.ansiReasons || []} />

      <div className="mt-10">
        <InsurancePreferenceSection
          title="What Matters The Most To You"
          subtitle="This helps ANSI personalize the best recommendations for you."
          chips={content.priorityOptions || []}
          selectionMode="single"
          selected={activePriorityLabels}
          onOptionClick={(option) => handlePromptOptionClick(option, "priority")}
        />
      </div>

      <RelatedInsuranceGrid items={content.relatedInsurance || []} />
    </div>
  );
}
