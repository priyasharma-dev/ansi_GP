"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  ExternalLink,
  Phone,
  ShieldCheck,
  Star,
  Wallet,
  ChevronUp,
  MoreVertical,
} from "lucide-react";

import { DEBT_RELIEF_COMPARISON_URL, getDebtReliefDetailUrl } from "../routing/variation.js";
import DebtReliefCallModal from "./DebtReliefCallModal";
import DebtReliefProviderBrand from "./DebtReliefProviderBrand";

function StarRow({ rating = 4.8 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < Math.floor(rating);
        const half = !filled && index < rating;

        return (
          <span key={index} className="relative inline-block text-[14px] leading-none">
            <span className="text-[#D0D5DD]">★</span>
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden text-[#F59E0B]"
                style={{ width: filled ? "100%" : "50%" }}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

function QuickFactIcon({ icon }) {
  if (icon === "clock") {
    return <Clock3 size={14} className="text-[#2563EB]" />;
  }

  if (icon === "dollar") {
    return <Wallet size={14} className="text-[#2563EB]" />;
  }

  if (icon === "star") {
    return <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />;
  }

  return <ShieldCheck size={14} className="text-[#2563EB]" />;
}

function getPhoneHref(phoneNumber) {
  if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/\D/g, "");
  return digitsOnly ? `tel:${digitsOnly}` : null;
}

function ResourceCard({ article }) {
  return (
    <div className="py-4 flex items-start gap-4 justify-between">
      <div className="flex-1 min-w-0">
        {/* Title */}
        <a 
          href={article.url} 
          target="_blank" 
          rel="noreferrer" 
          className="text-[18px] font-bold leading-[1.3] text-[#111625] hover:underline cursor-pointer block"
        >
          {article.title}
        </a>
        
        {/* Subtitle / Snippet */}
        <p className="mt-1.5 text-[14px] leading-[1.4] text-[#707684]">
          {article.subtitle || article.snippet}
        </p>
        
        {/* Source attribution Footer */}
        <div className="mt-3 flex items-center gap-2">
          <div className="h-4 w-4 rounded-sm overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
            {article.sourceLogo ? (
              <img src={article.sourceLogo} alt="" className="h-full w-full object-contain" />
            ) : (
              <div className="w-full h-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[8px]">G</div>
            )}
          </div>
          <span className="text-[13px] font-semibold text-[#111625]">
            {article.source || "Google"}
          </span>
        </div>
      </div>

      {/* Right side Thumbnail & Row Options Menu */}
      <div className="flex flex-col items-end justify-between h-full min-h-[96px]">
        <div className="w-[84px] h-[64px] rounded-[14px] overflow-hidden bg-gradient-to-br from-[#E2E8F0] to-[#CBD5E1] shrink-0 flex items-center justify-center">
          {article.thumbnail || article.image ? (
            <img src={article.thumbnail || article.image} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-[18px]">📄</span>
          )}
        </div>
        <button className="text-[#707684] hover:text-black mt-auto pt-2">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}

function ResourcesRail({ content }) {
  const [showAll, setShowAll] = useState(false);
  const articles = content.resourceArticles || [];
  
  const displayedArticles = showAll ? articles : articles.slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] border border-[#F2F2F2] bg-[#F9F9F9] p-[20px] font-sans antialiased shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
        
        {/* Top Header Section with Overlapping Source Logos */}
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center">
            {/* Overlapping Logo Stack */}
            <div className="flex items-center -space-x-2 mr-3">
              {articles.slice(0, 3).map((article, idx) => (
                <div 
                  key={idx} 
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F9F9F9] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] overflow-hidden shadow-sm text-white text-[10px] font-bold"
                >
                  {article.sourceLogo ? (
                    <img src={article.sourceLogo} alt="" className="h-full w-full object-contain p-1" />
                  ) : (
                    <span>G</span>
                  )}
                </div>
              ))}
            </div>
            
            {/* Total Dynamic Count Label */}
            <span className="text-[22px] font-medium text-[#111111]">
              {content.resourceCountLabel || `${articles.length} sites`}
            </span>
          </div>
          
          <button className="text-[#666666] hover:text-black">
            <MoreVertical size={20} />
          </button>
        </div>

        <hr className="border-[#EDEDED] mb-1" />

        {/* Height Restricted & Auto-Scrollable Container */}
        <div className={`divide-y divide-[#EDEDED] ${showAll ? "max-h-[380px] overflow-y-auto pr-1 scrollbar-thin" : ""}`}>
          {displayedArticles.map((article, index) => (
            <ResourceCard key={article.title || index} article={article} />
          ))}
        </div>

        {/* Action Button */}
        {!showAll && articles.length > 2 ? (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="mt-4 flex h-[46px] w-full items-center justify-center rounded-full bg-[#EAEAEA] text-[14px] font-semibold text-[#111111] transition-colors hover:bg-[#DDDDDD]"
          >
            Show All Resources
          </button>
        ) : showAll ? (
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="mt-4 flex h-[46px] w-full items-center justify-center rounded-full bg-[#EAEAEA] text-[14px] font-semibold text-[#111111] transition-colors hover:bg-[#DDDDDD]"
          >
            Show Less
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function DebtReliefDefaultSidebar({
  content,
}) {
  return <ResourcesRail content={content || {}} />;
}

function DetailActions({ provider, onViewFullDetails }) {
  const phoneHref = getPhoneHref(provider.phoneNumber);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  return (
    <>
      <DebtReliefCallModal
        isOpen={isCallModalOpen}
        phoneNumber={provider.phoneNumber}
        phoneHref={phoneHref}
        providerName={provider.providerName}
        onClose={() => setIsCallModalOpen(false)}
      />

      <div className="mt-5 space-y-3">
        <button
          type="button"
          onClick={() => setIsCallModalOpen(true)}
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#215CFF] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
        >
          <Phone size={16} />
          Call Now 
        </button>
        <a
          href={provider.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          Visit Website
          <ExternalLink size={15} />
        </a>
        <a
          href={DEBT_RELIEF_COMPARISON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#D4DCE9] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          Quick Comparison
          <ArrowRight size={15} />
        </a>
      </div>

      <p className="mt-4 text-center text-[12px] font-medium text-[#667085]">
        {provider.phoneHours || "Phone availability varies by provider"}
      </p>

      {onViewFullDetails ? (
        <button
          type="button"
          onClick={onViewFullDetails}
          className="mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          View Full Details
          <ArrowRight size={15} />
        </button>
      ) : null}
    </>
  );
}

function DefaultDetailPanel({ provider, onViewFullDetails }) {

  const info = provider.keyInformation || {};
  const sideHighlights = provider.sidebarHighlights || [];
  const tags = provider.bestForTags || [];
  const starsBreakdown = provider.reviewBreakdown || { star5: 0, star4: 0, star3: 0, star2: 0, star1: 0 };
  const feedbacks = provider.recentFeedback || [];

  return (
    <div className="rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-6 py-6 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
      <DebtReliefProviderBrand provider={provider} />

      <div className="mt-4 inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 text-[12px] font-semibold text-[#2563EB]">
        {provider.label}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px] text-[#667085]">
        <span className="font-semibold text-[#101828]">{provider.rating}</span>
        <StarRow rating={parseFloat(provider.rating || "4.8")} />
        <span>({provider.reviews})</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
          <BadgeCheck size={12} />
          {provider.status}
        </span>
      </div>

      <div className="mt-6">
        <p className="text-[12px] font-medium text-[#667085]">{provider.metricLabel}</p>
        <div className="mt-2 flex items-end gap-1.5">
          <p className="text-[38px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
            {provider.metricValue}
          </p>
        </div>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#667085]">
          {provider.detailSummary}
        </p>
      </div>

      <DetailActions provider={provider} onViewFullDetails={onViewFullDetails} />

      <div className="mt-7 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">
          Why Choose {provider.providerName}?
        </h3>
        <div className="mt-4 space-y-3">
          {(provider.whyChoose || []).map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#344054]">
              <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
                <BadgeCheck size={15} strokeWidth={2.4} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">Quick Facts</h3>
        <div className="mt-4 space-y-4">
          {(provider.quickFacts || []).map((fact) => (
            <div key={`${provider.id}-${fact.label}`} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
                <QuickFactIcon icon={fact.icon} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#94A3B8]">{fact.label}</p>
                <p className="mt-0.5 text-[14px] font-semibold leading-[1.45] text-[#1D2433]">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1. Key Information Section (Fully Dynamic) */}
      {info.founded && (
        <div className="mt-6 border-t border-[#EDF2F7] pt-6">
          <h3 className="text-[15px] font-bold text-[#101828]">Key Information</h3>
          <div className="mt-3.5 space-y-3 text-[13px]">
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Founded</span>
              <span className="font-medium text-[#111827]">{info.founded}</span>
            </div>
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Services</span>
              <span className="font-medium text-[#111827]">{info.services}</span>
            </div>
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Minimum Debt</span>
              <span className="font-medium text-[#111827]">{info.minimumDebt}</span>
            </div>
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Typical Program Length</span>
              <span className="font-medium text-[#111827]">{info.programLength}</span>
            </div>
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Settled Amount</span>
              <span className="font-medium text-[#111827]">{info.settledAmount}</span>
            </div>
            <div className="flex justify-between border-b border-[#F2F4F7] pb-2">
              <span className="text-[#667085]">Fees</span>
              <span className="font-medium text-[#111827]">{info.fees}</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-[#667085]">Accreditations</span>
              <span className="font-medium text-right text-[12px] text-[#111827] flex items-center gap-1">
               {info.accreditationText}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Highlights Section (Fully Dynamic) */}
      {sideHighlights.length > 0 && (
        <div className="mt-6 border-t border-[#EDF2F7] pt-6">
          <h3 className="text-[15px] font-bold text-[#101828]">Highlights</h3>
          <div className="mt-3.5 space-y-2.5">
            {sideHighlights.map((highlight, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[13px] text-[#344054]">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-[#16A34A]">
                  ✓
                </span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Best For Tags Section (Fully Dynamic) */}
      {tags.length > 0 && (
        <div className="mt-6 border-t border-[#EDF2F7] pt-6">
          <h3 className="text-[15px] font-bold text-[#101828]">Best For</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag, idx) => (
              <span key={idx} className="rounded-md bg-[#F2F4F7] px-2.5 py-1 text-[12px] font-medium text-[#344054]">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. Customer Reviews Breakdown Section (Fully Dynamic) */}
      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-bold text-[#101828]">Customer Reviews</h3>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[24px] font-bold text-[#101828]">{provider.rating || "4.8"}</span>
          <div className="space-y-0.5">
            <StarRow rating={parseFloat(provider.rating || "4.8")} />
            <p className="text-[11px] text-[#667085]">({provider.reviews || "0"} reviews)</p>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="mt-4 space-y-2 text-[12px] text-[#667085]">
          {[
            { label: "5 ★", val: starsBreakdown.star5 },
            { label: "4 ★", val: starsBreakdown.star4 },
            { label: "3 ★", val: starsBreakdown.star3 },
            { label: "2 ★", val: starsBreakdown.star2 },
            { label: "1 ★", val: starsBreakdown.star1 },
          ].map((bar, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-6 text-left shrink-0">{bar.label}</span>
              <div className="h-2 w-full rounded-full bg-[#F2F4F7] overflow-hidden">
                <div className="h-full bg-[#2563EB]" style={{ width: `${bar.val || 0}%` }} />
              </div>
              <span className="w-8 text-right shrink-0">{bar.val || 0}%</span>
            </div>
          ))}
        </div>

        <a
          href="https://www.trustpilot.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-[40px] w-full items-center justify-center rounded-xl bg-[#EEF4FF] text-[13px] font-semibold text-[#2558D8] transition hover:bg-[#E0ECFF]"
        >
          Read All Reviews on Trustpilot <ArrowRight size={14} className="ml-1.5" />
        </a>
      </div>

      {/* 5. Recent Customer Feedback Section (Fully Dynamic) */}
      {feedbacks.length > 0 && (
        <div className="mt-6 border-t border-[#EDF2F7] pt-6">
          <h3 className="text-[15px] font-bold text-[#101828]">Recent Customer Feedback</h3>
          <div className="mt-3.5 space-y-3.5">
            {feedbacks.map((fb, idx) => (
              <div key={idx} className="rounded-2xl border border-[#F2F4F7] bg-[#FAFAFA] p-3.5 text-[13px]">
                <p className="italic leading-relaxed text-[#344054]">"{fb.text}"</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[#667085]">— {fb.author}</span>
                  <div className="text-[#F59E0B] text-[11px]">★★★★★</div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-5 inline-flex h-[44px] w-full items-center justify-center gap-1.5 rounded-[16px] bg-[#EEF2F6] text-[13px] font-semibold text-[#2563EB] transition hover:bg-[#E2E8F0]"
          >
            Show Less <ChevronUp size={14} className="text-[#2563EB]" />
          </button>
        </div>
      )}
    </div>
  );
}

export function DebtReliefProductSidebar({
  selectedProduct,
  query = "",
}) {
  const router = useRouter();

  if (!selectedProduct) {
    return null;
  }

  return (
    <DefaultDetailPanel
      provider={selectedProduct}
      onViewFullDetails={() =>
        router.push(getDebtReliefDetailUrl(query, selectedProduct.id))
      }
    />
  );
}

export default DebtReliefProductSidebar;
