"use client";

import {
  ArrowUpRight,
  Droplets,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
} from "lucide-react";
import { useMemo } from "react";

function formatPrice(price) {
  if (typeof price !== "number") {
    return price || "";
  }

  return `₹${price}`;
}

function getSidebarProducts(content) {
  if (Array.isArray(content?.recommendations) && content.recommendations.length) {
    return content.recommendations;
  }

  if (Array.isArray(content?.sections)) {
    return content.sections.flatMap((section) => section.products || []);
  }

  return [];
}

export default function SkincareDefaultSidebar({ content }) {
  const products = useMemo(() => getSidebarProducts(content), [content]);
  const featuredProducts = products.slice(0, 3);
  const averageRating = products.length
    ? (
        products.reduce((total, product) => total + Number(product.rating || 0), 0) /
        products.length
      ).toFixed(1)
    : "4.6";
  const uniqueCategories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean)),
  ).slice(0, 4);
  const focusTags = Array.from(
    new Set(products.flatMap((product) => product.tags || []).filter(Boolean)),
  ).slice(0, 6);
  const resourceItems = content?.sidebarResources || [];
  const followUpQuestions = content?.followUpQuestions || [];
  const highlights = content?.sidebarHighlights || [];

  return (
    <div className="h-full min-h-0 overflow-hidden rounded-[28px] border border-[#E7ECF4] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.05)]">
      <div className="h-full min-h-0 overflow-y-auto overscroll-contain px-5 py-5">
        <div className="space-y-5">
          <section className="rounded-[24px] border border-[#F2E8EE] bg-[linear-gradient(180deg,#FFFDFE_0%,#FFF6F9_100%)] p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#FFF1F4,#FCE7F3)] text-[#BE123C]">
                <Sparkles size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BE123C]">
                  Skincare Snapshot
                </p>
                <h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#111827]">
                  Smart routines usually start with barrier support and daily SPF.
                </h2>
                <p className="mt-3 text-[13px] leading-[1.7] text-[#667085]">
                  {content?.conversationalReply?.intro ||
                    "These picks balance gentle cleansing, lightweight hydration, and targeted actives for common skin goals."}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[18px] border border-[#F3E8EE] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {products.length || 20}
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  products compared
                </p>
              </div>

              <div className="rounded-[18px] border border-[#F3E8EE] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {averageRating}
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  avg rating
                </p>
              </div>

              <div className="rounded-[18px] border border-[#F3E8EE] bg-white px-3 py-3">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {uniqueCategories.length || 4}
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                  routine types
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {focusTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#F4E5EC] bg-white px-3 py-1.5 text-[11px] font-medium text-[#9F1239]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Top quick picks
                </p>
                <p className="mt-1 text-[12px] text-[#667085]">
                  Balanced picks across hydration, cleansing, and treatment.
                </p>
              </div>

              <span className="rounded-full bg-[#FFF1F4] px-2.5 py-1 text-[11px] font-semibold text-[#BE123C]">
                curated
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-[20px] border border-[#EEF2F7] bg-[#FCFDFE] px-3 py-3"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-16 w-16 shrink-0 rounded-[16px] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold leading-[1.45] text-[#111827]">
                      {product.title}
                    </p>
                    <p className="mt-1 text-[12px] text-[#667085]">
                      {product.badge || product.category}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-[12px] text-[#667085]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111827]">
                        <Star size={12} className="fill-[#FDB022] text-[#FDB022]" />
                        {product.rating}
                      </span>
                      <span>{formatPrice(product.price)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              Routine notes
            </p>

            <div className="mt-4 space-y-3">
              {highlights.map((item, index) => {
                const Icon = index === 0 ? ShieldCheck : index === 1 ? SunMedium : Droplets;

                return (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-3"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[14px] bg-[#FFF1F4] text-[#BE123C]">
                      <Icon size={16} />
                    </span>
                    <p className="text-[13px] leading-[1.65] text-[#475467]">{item}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Helpful reads
              </p>
              <ArrowUpRight size={16} className="text-[#98A2B3]" />
            </div>

            <div className="mt-4 space-y-4">
              {resourceItems.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  className="block rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-4 transition hover:border-[#F4DCE7]"
                >
                  <p className="text-[13px] font-semibold leading-[1.45] text-[#111827]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-[#9F1239]">
                    {item.source}
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#667085]">
                    {item.snippet}
                  </p>
                </a>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
            <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              Explore next
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {followUpQuestions.map((question) => (
                <a
                  key={question}
                  href={`/?q=${encodeURIComponent(question)}`}
                  className="rounded-full border border-[#F4E5EC] bg-[#FFF7FB] px-3.5 py-2 text-[12px] font-medium text-[#BE123C] transition hover:bg-[#FFF1F4]"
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
