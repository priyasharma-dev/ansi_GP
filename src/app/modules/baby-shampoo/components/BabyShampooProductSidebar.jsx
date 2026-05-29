"use client";

import { useMemo } from "react";
import { ArrowRight, ExternalLink, Star, X } from "lucide-react";

import BabyShampooSidebarArticle from "./BabyShampooSidebarArticle";

function StarRow({ rating = 0 }) {
  const fullStars = Math.floor(Number(rating || 0));

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={14}
          className={
            index < fullStars
              ? "fill-[#F59E0B] text-[#F59E0B]"
              : "fill-transparent text-[#D0D5DD]"
          }
        />
      ))}
    </div>
  );
}

export default function BabyShampooProductSidebar({
  product,
  selectedProduct,
  content,
  onClose,
}) {
  const activeProduct = product || selectedProduct;
  const alternatives = useMemo(() => {
    const items = content?.products || [];
    return items.filter((item) => item.id !== activeProduct?.id).slice(0, 2);
  }, [activeProduct?.id, content?.products]);

  if (!activeProduct) {
    return null;
  }

  return (
    <div className="h-full min-h-0 overflow-hidden rounded-[28px] border border-[#E7ECF4] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.05)]">
      <div className="flex h-full min-h-0 flex-col">
        <div className="sticky top-0 z-10 border-b border-[#EEF2F7] bg-white/95 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                Selected baby shampoo
              </p>
              <h2 className="mt-2 text-[20px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#111827]">
                {activeProduct.title}
              </h2>
              <p className="mt-1 text-[13px] text-[#667085]">
                {activeProduct.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7ECF4] bg-white text-[#667085] transition hover:border-[#DBE6FF] hover:text-[#111827]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <div className="space-y-5">
            <section className="rounded-[24px] border border-[#E7EEF9] bg-[linear-gradient(180deg,#FDFEFF_0%,#F5F9FF_100%)] p-5">
              <div
                className="overflow-hidden rounded-[22px] border border-[#E3ECFA]"
                style={{ backgroundColor: activeProduct.imageBg || "#F8FAFC" }}
              >
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  className="h-[260px] w-full object-contain p-6"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                    {activeProduct.badge}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <StarRow rating={activeProduct.rating} />
                    <span className="text-[12px] font-semibold text-[#111827]">
                      {activeProduct.rating}
                    </span>
                    <span className="text-[12px] text-[#667085]">
                      ({activeProduct.reviews})
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[24px] font-semibold tracking-[-0.04em] text-[#111827]">
                    {activeProduct.price}
                  </p>
                  <p className="mt-1 text-[12px] text-[#667085]">
                    {activeProduct.store}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {(activeProduct.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#DCE7FF] bg-white px-3 py-1.5 text-[11px] font-medium text-[#2563EB]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                <a
                  href={activeProduct.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-4 text-[14px] font-semibold text-white transition hover:bg-[#1F2937]"
                >
                  Visit Website
                  <ExternalLink size={14} />
                </a>
                <a
                  href={`/?q=${encodeURIComponent("best baby shampoo")}`}
                  className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#DCE7FF] bg-white px-4 text-[14px] font-semibold text-[#2563EB] transition hover:bg-[#F7FAFF]"
                >
                  Compare Top Picks
                  <ArrowRight size={14} />
                </a>
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Why parents choose it
              </p>
              <div className="mt-4 space-y-3">
                {(activeProduct.whyParentsChoose || []).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-[13px] leading-[1.65] text-[#475467]"
                  >
                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Key ingredients
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(activeProduct.ingredients || []).map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-[#E6EDF8] bg-[#F8FBFF] px-3 py-1.5 text-[12px] font-medium text-[#2563EB]"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#475467]">
                <span className="font-semibold text-[#111827]">Best for: </span>
                {activeProduct.bestFor}
              </p>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Watchouts
              </p>
              <div className="mt-4 space-y-3">
                {(activeProduct.considerations || []).map((item) => (
                  <div
                    key={item}
                    className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-3 text-[13px] leading-[1.65] text-[#475467]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Nearby alternatives
                </p>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#98A2B3]">
                  compare
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {alternatives.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-[20px] border border-[#EEF2F7] bg-[#FCFDFE] px-3 py-3"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[16px]"
                      style={{ backgroundColor: item.imageBg || "#F8FAFC" }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain p-2"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold leading-[1.45] text-[#111827]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[12px] text-[#667085]">{item.badge}</p>
                      <div className="mt-2 flex items-center gap-2 text-[12px] text-[#667085]">
                        <span className="font-semibold text-[#111827]">{item.rating}</span>
                        <span>{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Helpful reads
              </p>
              <div className="mt-4">
                {(content?.sidebarArticles || []).map((article) => (
                  <BabyShampooSidebarArticle key={article.id} article={article} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
