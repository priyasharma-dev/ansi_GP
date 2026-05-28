"use client";

import { ExternalLink, Search, Bookmark } from "lucide-react";

function SourceLogo({ label }) {
  if (label === "IMDb") {
    return (
      <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#F5C518] text-[11px] font-black text-black">
        IMDb
      </span>
    );
  }

  if (label === "RT") {
    return (
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FA4B2A] text-[12px] font-black text-white">
        RT
      </span>
    );
  }

  if (label === "Reddit" || label === "R") {
    return (
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5700] text-[14px] font-black text-white">
        r
      </span>
    );
  }

  if (label === "Letterboxd") {
    return (
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] text-[11px] font-black text-white">
        lb
      </span>
    );
  }

  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF2FF] text-[14px] font-bold text-[#344054]">
      {label}
    </span>
  );
}

function SidebarCard({ children, className = "" }) {
  return (
    <section
      className={`rounded-[12px] border border-[#E3EBF7] bg-[#F2F5FB] p-5 shadow-[0_18px_44px_rgba(86,123,255,0.06)] ${className}`}
    >
      {children}
    </section>
  );
}

export default function MovieRightSidebar({
  selectedProduct,
  topSources = [],
  relatedSearches = [],
  collections = [],
  content,
}) {
  const lookedAtSites = content?.lookedAtSites || [];
  const hasSelectedProduct = Boolean(selectedProduct);

  return (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden px-3 py-4 lg:px-6 lg:py-5">
      <div className="flex-1 space-y-5 overflow-y-auto overflow-x-hidden scrollbar-none">
        {hasSelectedProduct ? (
          <SidebarCard>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col min-w-0 items-start  gap-4">
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="h-full w-full shrink-0 rounded-[14px] object-cover"
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <h3 className="mt-2 text-[20px] font-semibold text-[#111827]">
                    {selectedProduct.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#667085]">
                    {selectedProduct.subtitle || selectedProduct.brand}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-[14px] text-[#111827]">
                    {selectedProduct.price ? (
                      <span className="font-semibold">
                        {selectedProduct.price}
                      </span>
                    ) : null}
                    {selectedProduct.reviews ? (
                      <span>{selectedProduct.reviews}</span>
                    ) : null}
                  </div>
                </div>
              </div>

              {selectedProduct.description ? (
                <p className="text-[14px] leading-7 text-[#667085]">
                  {selectedProduct.description}
                </p>
              ) : null}
            </div>
          </SidebarCard>
        ) : null}

        <SidebarCard>
          <h3 className="text-[20px]  font-semibold tracking-[-0.03em] text-[#111827] px-4 py-3">
            Looked at 8 sites
          </h3>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {lookedAtSites.map((site) => (
              <SourceLogo key={site} label={site} />
            ))}
          </div>
        </SidebarCard>

        <SidebarCard>
          <div className="space-y-5">
            {topSources.map((source, index) => (
              <a
                key={source.title}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-start gap-3 ${index < topSources.length - 1 ? "border-b border-[rgba(15,23,42,0.08)] pb-5" : ""}`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[17px] font-medium leading-[1.45] text-[#111827]">
                    {source.title}
                  </p>
                  <p className="mt-2 text-[14px] text-[#667085]">
                    {source.domain}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SourceLogo label={source.logo} />
                  <ExternalLink size={14} className="text-[#98A2B3]" />
                </div>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="mt-5 inline-flex w-full items-center justify-center rounded-[14px] bg-[#d3d8e1] px-4 py-3 text-[15px] font-semibold text-[#111827]"
          >
            See all sources
          </button>
        </SidebarCard>

        <SidebarCard>
          <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
            Related searches
          </h3>
          <div className="mt-4 space-y-4">
            {relatedSearches.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <Search size={18} className="mt-1 shrink-0 text-[#667085]" />
                <p className="text-[16px] leading-[1.55] text-[#344054]">
                  {item}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-[14px] bg-[#d3d8e1] px-4 py-3 text-[15px] font-semibold text-[#111827]"
          >
            See more
          </button>
        </SidebarCard>

        <SidebarCard>
          <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
            Popular collections
          </h3>
          <div className="mt-4 space-y-3">
            {collections.map((collection) => (
              <div
                key={collection.title}
                className="relative overflow-hidden rounded-[14px] border border-[rgba(15,23,42,0.05)]"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="h-[105px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.85),rgba(2,6,23,0.35),rgba(2,6,23,0.08))]" />
                <div className="absolute inset-0 flex flex-col justify-center px-4">
                  <p className="max-w-[160px] text-[17px] font-semibold leading-[1.35] text-white">
                    {collection.title}
                  </p>
                  <p className="mt-1 text-[13px] text-white/80">
                    {collection.count}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-[14px] bg-[#d3d8e1] px-4 py-3 text-[15px] font-semibold text-[#323336]"
          >
            View all collections
          </button>
        </SidebarCard>

        <SidebarCard>
          <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
            Save this search
          </h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#667085]">
            Get updates when new movie rankings or streaming options change.
          </p>
          <button
            type="button"
            className="mt-5 gap-2 cursor-pointer inline-flex w-full items-center justify-center rounded-[14px] bg-blue-100 px-4 py-3 text-[15px] font-semibold text-[#195cd0]"
          >
            <span>
              <Bookmark size={16} />
            </span>
            Save search
          </button>
        </SidebarCard>
      </div>
    </div>
  );
}
