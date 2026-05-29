"use client";

import { useSearchUI } from "@/app/core/state/SearchUIContext";

import BabyShampooImportantChecklist from "./BabyShampooImportantChecklist";
import BabyShampooParentPreferenceCards from "./BabyShampooParentPreferenceCards";
import BabyShampooProductCard from "./BabyShampooProductCard";
import BabyShampooQuickDecisionTable from "./BabyShampooQuickDecisionTable";
import BabyShampooReelsSection from "./BabyShampooReelsSection";
import BabyShampooSectionHeading from "./BabyShampooSectionHeading";
import BabyShampooTipBox from "./BabyShampooTipBox";

export default function BabyShampooSearchExperience({
  content,
  onSelectProduct,
}) {
  const { selectedProduct, openRightPanel } = useSearchUI();
  const handleSelect = onSelectProduct || openRightPanel;
  const section = content?.sections?.[0];
  const products = content?.products || [];

  return (
    <div className="w-full min-w-0">
      <BabyShampooSectionHeading
        title={section?.title || "Top 5 Recommended Baby Shampoos"}
        subtitle={section?.description}
      />

      <div className="space-y-3">
        {products.map((product, index) => (
          <BabyShampooProductCard
            key={product.id}
            product={product}
            featured={index === 0}
            isSelected={selectedProduct?.id === product.id}
            onSelect={handleSelect}
          />
        ))}
      </div>

      <div className="mt-6">
        <BabyShampooTipBox text={content?.pediatricianTip} />
      </div>

      <BabyShampooSectionHeading title="Quick Decision Guide" />
      <BabyShampooQuickDecisionTable rows={content?.quickDecisionRows} />

      <BabyShampooSectionHeading title="Important Before Choosing Any Baby Shampoo" />
      <BabyShampooImportantChecklist checklist={content?.checklist} />

      <BabyShampooSectionHeading
        title="What Parents Look For"
        subtitle="Key features families usually prioritise before adding a shampoo to the nursery shelf."
      />
      <BabyShampooParentPreferenceCards cards={content?.preferenceCards} />

      <BabyShampooSectionHeading
        title="Parents Are Loving These Reels"
        subtitle="Short routines and parent perspectives that can help you narrow the shortlist."
      />
      <BabyShampooReelsSection reels={content?.reels} />
    </div>
  );
}
