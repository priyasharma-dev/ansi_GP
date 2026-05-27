"use client";

import QuickPicksRow from "./QuickPicksRows";
import AllRecommendations from "./AllRecommendations";

export default function SkincareSearchExperience({
  content,
}) {

  const products =
    content.sections?.flatMap(
      (section) => section.products
    ) || [];

  return (
    <div className="space-y-10">

      <QuickPicksRow
        products={products}
      />

      <AllRecommendations
        products={products}
      />

    </div>
  );
}