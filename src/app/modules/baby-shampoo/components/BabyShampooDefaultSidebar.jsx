"use client";

import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  ExternalLink,
  MoreHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo } from "react";

import { useSearchUI } from "@/app/core/state/SearchUIContext";

function BrandBadge({ brand }) {
  const initials = brand
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#EEF4FF] text-[12px] font-bold text-[#2563EB]">
      {initials}
    </span>
  );
}

export default function BabyShampooDefaultSidebar({ content }) {
  const { openRightPanel } = useSearchUI();
  const articles = content?.sidebarArticles || [];
  const products = content?.products || [];
  const shortcuts = content?.comparisonShortcuts || [];
  const followUpQuestions = content?.followUpQuestions || [];
  const highlights = content?.sidebarHighlights || [];
  const buyingTips = content?.buyingTips || [];
  const featuredBrands = useMemo(
    () => products.slice(0, 4),
    [products],
  );
  const quickRecommendations = useMemo(
    () => products.slice(0, 3),
    [products],
  );

  return (
    <div className="h-full min-h-0 overflow-hidden rounded-[28px] border border-[#E7ECF4] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.05)]">
      <div className="h-full min-h-0 overflow-y-auto overscroll-contain px-5 py-5">
        <div className="space-y-5">
          <section className="rounded-[24px] border border-[#E7EEF9] bg-[linear-gradient(180deg,#FDFEFF_0%,#F5F9FF_100%)] p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[#EAF2FF] text-[#2563EB]">
                <Sparkles size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  Baby Care Snapshot
                </p>
                <h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#111827]">
                  Gentleness, tear-free comfort, and clear ingredient lists still win.
                </h2>
                <p className="mt-3 text-[13px] leading-[1.7] text-[#667085]">
                  {(content?.conversationalReply?.intro || "").slice(0, 165)}
                  {(content?.conversationalReply?.intro || "").length > 165 ? "…" : ""}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[18px] border border-[#E6EDF8] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {products.length || 5}
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  shampoos compared
                </p>
              </div>
              <div className="rounded-[18px] border border-[#E6EDF8] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  4.8
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  avg parent rating
                </p>
              </div>
              <div className="rounded-[18px] border border-[#E6EDF8] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {articles.length || 3}
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  reads saved
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Featured baby shampoo brands
                </p>
                <p className="mt-1 text-[12px] text-[#667085]">
                  Quick brand-level options parents usually compare first.
                </p>
              </div>

              <BadgeCheck size={16} className="text-[#98A2B3]" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {featuredBrands.map((brandProduct) => (
                <button
                  key={brandProduct.id}
                  type="button"
                  onClick={() => openRightPanel(brandProduct)}
                  className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] p-3 text-left transition hover:border-[#D5E3FF] hover:bg-[#F8FBFF]"
                >
                  <div className="flex items-start gap-3">
                    <BrandBadge brand={brandProduct.brand || brandProduct.title} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold leading-[1.35] text-[#111827]">
                        {brandProduct.brand || brandProduct.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                        {brandProduct.badge}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#667085]">
                    <span className="font-semibold text-[#111827]">
                      {brandProduct.rating}
                    </span>
                    <span>{brandProduct.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Quick recommendations
                </p>
                <p className="mt-1 text-[12px] text-[#667085]">
                  Fast shortlist if you want the safest first three to open.
                </p>
              </div>
              <MoreHorizontal size={16} className="text-[#98A2B3]" />
            </div>

            <div className="mt-4 space-y-3">
              {quickRecommendations.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => openRightPanel(product)}
                  className="flex w-full items-center gap-3 rounded-[20px] border border-[#EEF2F7] bg-[#FCFDFE] px-3 py-3 text-left transition hover:border-[#D5E3FF] hover:bg-[#F8FBFF]"
                >
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[16px]"
                    style={{ backgroundColor: product.imageBg || "#F8FAFC" }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold leading-[1.45] text-[#111827]">
                      {product.title}
                    </p>
                    <p className="mt-1 text-[12px] text-[#667085]">
                      {product.badge}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-[12px] text-[#667085]">
                      <span className="font-semibold text-[#111827]">
                        {product.rating}
                      </span>
                      <span>{product.price}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Helpful buying tips
                </p>
                <p className="mt-1 text-[12px] text-[#667085]">
                  Small checks that make narrowing the category faster.
                </p>
              </div>
              <ShieldCheck size={16} className="text-[#98A2B3]" />
            </div>

            <div className="mt-4 space-y-3">
              {buyingTips.map((tip) => (
                <div
                  key={tip.title}
                  className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-3"
                >
                  <p className="text-[13px] font-semibold text-[#111827]">
                    {tip.title}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-[1.65] text-[#667085]">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              What ANSI is watching
            </p>
            <div className="mt-4 space-y-3">
              {highlights.map((item) => (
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
                Comparison shortcuts
              </p>
              <ArrowRight size={16} className="text-[#98A2B3]" />
            </div>
            <div className="mt-4 space-y-2.5">
              {shortcuts.map((shortcut) => (
                <a
                  key={shortcut.query}
                  href={`/?q=${encodeURIComponent(shortcut.query)}`}
                  className="flex items-center justify-between rounded-[18px] border border-[#DBE6FF] bg-[#F7FAFF] px-4 py-3 text-[12px] font-medium text-[#2563EB] transition hover:bg-[#EFF4FF]"
                >
                  <span>{shortcut.label}</span>
                  <ArrowRight size={13} />
                </a>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {articles.slice(0, 2).map((article, index) => (
                    <div
                      key={article.id}
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold ${index === 0 ? "bg-[#EFF4FF] text-[#1D4ED8]" : "-ml-2 bg-[#FEF3C7] text-[#92400E]"}`}
                    >
                      {article.sourceInitials?.slice(0, 1)}
                    </div>
                  ))}
                </div>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  {content?.resourceCountLabel || `${articles.length} sites`}
                </p>
              </div>

              <BookOpenText size={16} className="text-[#98A2B3]" />
            </div>

            <div className="mt-4 space-y-3">
              {articles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-[20px] border border-[#EEF2F7] bg-[#FCFDFE] p-3 transition hover:border-[#D5E3FF] hover:bg-[#F8FBFF]"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[14px] bg-[#E5E7EB]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold leading-snug text-[#111827]">
                        {article.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">
                        {article.description}
                      </p>
                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
                        <span
                          className="flex h-[14px] w-[14px] items-center justify-center rounded-full text-[7px] font-bold"
                          style={{
                            background: article.sourceBg,
                            color: article.sourceColor,
                          }}
                        >
                          {article.sourceInitials?.slice(0, 1)}
                        </span>
                        <span>{article.source}</span>
                      </div>
                    </div>

                    <ExternalLink size={13} className="mt-1 shrink-0 text-[#98A2B3]" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {followUpQuestions.map((question) => (
                <a
                  key={question}
                  href={`/?q=${encodeURIComponent(question)}`}
                  className="rounded-full border border-[#DBE6FF] bg-[#F7FAFF] px-3.5 py-2 text-[12px] font-medium text-[#2563EB] transition hover:bg-[#EFF4FF]"
                >
                  {question}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
