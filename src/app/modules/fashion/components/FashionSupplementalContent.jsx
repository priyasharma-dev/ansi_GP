"use client";

import FashionSourcesReferences from "./FashionSourcesReferences";

export default function FashionSupplementalContent({ content }) {
  if (!content?.styleTips) {
    return null;
  }

  return (
    <div className="mt-8 space-y-8">
      <div className="border-t border-[#E3EBF7]" />

      <div className="max-w-[960px]">
        <p className="text-[15px] leading-7 text-[#4B5568]">
          {content.sections[1]?.description}
        </p>
      </div>

      <div className="border-t border-[#E3EBF7]" />

      <div className="max-w-[960px]">
        <h4 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111827]">
          💡 {content.styleTips.title}
        </h4>
        <ul className="mt-5 space-y-2 text-[15px] leading-7 text-[#344054]">
          {content.styleTips.bullets.map((tip) => (
            <li key={tip} className="break-words">
              • {tip}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E3EBF7]" />

      <FashionSourcesReferences
        sources={content.sourcesRow}
        ctaLabel="View all sources"
      />
    </div>
  );
}
