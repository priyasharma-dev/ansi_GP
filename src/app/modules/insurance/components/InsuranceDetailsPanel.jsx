"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  ExternalLink,
  Phone,
  Check,
  ShieldCheck,
  Star,
  Tag,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { PhoneCallModal } from "./ProsConsSection";

import { getInsuranceDetailUrl } from "../routing/variation.js";

function ProviderLogo({ provider }) {
  if (provider.logoStyle === "geico") {
    return <div className="text-[24px] font-black tracking-[-1.1px] text-[#1E40AF]">GEICO</div>;
  }

  if (provider.logoStyle === "statefarm") {
    return <div className="text-[20px] font-bold tracking-[-0.45px] text-[#DC2626]">StateFarm</div>;
  }

  if (provider.logoStyle === "progressive") {
    return <div className="text-[16px] font-bold italic tracking-[0.04em] text-[#1D4ED8]">PROGRESSIVE</div>;
  }

  if (provider.logoStyle === "allstate") {
    return <div className="text-[21px] font-bold tracking-[-0.03em] text-[#2558D8]">Allstate</div>;
  }

  return <div className="text-[26px] font-bold text-[#1E3A8A]">USAA</div>;
}

function QuickFactIcon({ icon }) {
  if (icon === "star") return <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />;
  if (icon === "timer") return <Clock3 size={14} className="text-[#2563EB]" />;
  if (icon === "tag") return <Tag size={14} className="text-[#2563EB]" />;
  return <ShieldCheck size={14} className="text-[#2563EB]" />;
}

function StarRow({ rating = 4.4 }) {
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
                className="absolute inset-0 overflow-hidden text-[#F5A623]"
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

function getPhoneHref(phoneNumber) {
  if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/\D/g, "");

  return digitsOnly ? `tel:${digitsOnly}` : null;
}

export function InsuranceDefaultDetailPanel({
  selectedProduct,
  onClose,
  onViewFullDetails,
  onOpenCallModal,
  enableHoverOverlay = false,
}) {
  const phoneHref = getPhoneHref(selectedProduct.phoneNumber);
  const wrapperClassName = enableHoverOverlay
    ? "group relative overflow-hidden rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-6 py-6 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
    : "rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-6 py-6 shadow-[0_4px_20px_rgba(15,23,42,0.03)]";

  return (
    <div className={wrapperClassName}>
      {enableHoverOverlay ? (
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_top,rgba(77,123,255,0.12),rgba(77,123,255,0.04)_42%,rgba(255,255,255,0)_74%)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      ) : null}
      <div className="relative z-10">
      <div className="flex items-start justify-between gap-4">
        <ProviderLogo provider={selectedProduct} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details panel"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#98A2B3] transition hover:bg-[#F8FAFC] hover:text-[#667085]"
        >
          <X size={16} />
        </button>
      </div>

      <div className="mt-4 inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 text-[12px] font-semibold text-[#2563EB]">
        {selectedProduct.label}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px] text-[#667085]">
        <span className="font-semibold text-[#101828]">{selectedProduct.rating}</span>
        <div className="flex items-center gap-1">
          <StarRow rating={parseFloat(selectedProduct.rating || "4.4")} />
        </div>
        <span>({selectedProduct.reviews})</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
          <BadgeCheck size={12} />
          {selectedProduct.status}
        </span>
      </div>

      <div className="mt-6">
        <p className="text-[12px] font-medium text-[#667085]">
          {selectedProduct.estimatedMonthlyRateLabel || "Estimated Monthly Rate"}
        </p>
        <div className="mt-2 flex items-end gap-1.5">
          <p className="text-[38px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
          {selectedProduct.priceValue}
          </p>
          <p className="pb-[6px] text-[18px] text-[#667085]">{selectedProduct.priceSuffix}</p>
        </div>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#667085]">{selectedProduct.subtitle}</p>
      </div>

      {onOpenCallModal ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpenCallModal();
          }}
          className="mt-6 inline-flex h-[56px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#215CFF] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
        >
          <Phone size={17} />
          {selectedProduct.callToAction}
        </button>
      ) : phoneHref ? (
        <a
          href={phoneHref}
          className="mt-6 inline-flex h-[56px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#215CFF] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
        >
          <Phone size={17} />
          {selectedProduct.callToAction}
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="mt-6 inline-flex h-[56px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#B9CCFF] px-4 text-[15px] font-semibold text-white opacity-70"
        >
          <Phone size={17} />
          {selectedProduct.callToAction}
        </button>
      )}

      <p className="mt-4 text-center text-[12px] font-medium text-[#667085]">{selectedProduct.availability}</p>

      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">
          Why Choose {selectedProduct.providerName}?
        </h3>
        <div className="mt-4 space-y-3">
          {selectedProduct.whyChoose.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#344054]">
              <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
                <Check size={15} strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">Quick Facts</h3>
        <div className="mt-4 space-y-4">
          {selectedProduct.quickFacts.map((fact) => (
            <div key={`${selectedProduct.id}-${fact.label}`} className="flex items-start gap-3">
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

      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">Top Discounts</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedProduct.discounts.map((discount) => (
            <span
              key={`${selectedProduct.id}-${discount}`}
              className="rounded-full bg-[#EEF4FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]"
            >
              {discount}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onViewFullDetails}
        className="mt-7 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
      >
        View Full Details
        <ArrowRight size={16} />
      </button>
      </div>
    </div>
  );
}

export function InsuranceSponsoredDetailPanel({
  selectedProduct,
  onCollapse,
  onViewFullDetails,
  onOpenCallModal,
}) {
  return (
    <div className="group relative overflow-hidden rounded-[24px] border border-[#E0E8F7] bg-white px-5 py-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:px-6">
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_top,rgba(77,123,255,0.12),rgba(77,123,255,0.04)_42%,rgba(255,255,255,0)_74%)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="relative z-10">
      <div className="flex items-start justify-between gap-3">
        <ProviderLogo provider={selectedProduct} />
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse details panel"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#94A3B8] transition hover:bg-[#F5F7FB] hover:text-[#475467]"
        >
          <X size={17} />
        </button>
      </div>

      <div className="mt-4 inline-flex rounded-full bg-[#EEF3FF] px-3 py-1 text-[11px] font-semibold text-[#3267EB]">
        {selectedProduct.sidebarLabel || selectedProduct.label}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#526071]">
        <span className="font-semibold text-[#1D2433]">{selectedProduct.rating}</span>
        <StarRow rating={parseFloat(selectedProduct.rating || "4.4")} />
        <span>({selectedProduct.reviews})</span>
        <span className="inline-flex items-center rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-semibold text-[#16A34A]">
          {selectedProduct.status}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-[12px] text-[#7C8798]">
          {selectedProduct.estimatedMonthlyRateLabel || "Estimated Monthly Rate"}
        </p>
        <div className="mt-1 flex items-end gap-1.5">
          <p className="text-[38px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
            {selectedProduct.priceValue}
          </p>
          <p className="pb-[7px] text-[18px] text-[#667085]">{selectedProduct.priceSuffix}</p>
        </div>
        <p className="mt-2 text-[13px] leading-[1.55] text-[#526071]">
          {selectedProduct.detailSummary || selectedProduct.subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onOpenCallModal?.();
        }}
        className="mt-5 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#215CFF] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
      >
        <Phone size={16} />
        Call Now
      </button>

      <p className="mt-3 text-center text-[12px] text-[#677489]">
        {selectedProduct.phoneHours || "Available 7 AM – 10 PM (EST)"}
      </p>

      <div className="mt-7">
        <h3 className="text-[15px] font-semibold text-[#1D2433]">
          {selectedProduct.rightPanelTitle || `Why Choose ${selectedProduct.providerName}?`}
        </h3>
        <div className="mt-3 space-y-2.5">
          {selectedProduct.whyChoose.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#526071]">
              <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
                <ShieldCheck size={11} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <h3 className="text-[15px] font-semibold text-[#1D2433]">Quick Facts</h3>
        <div className="mt-3 space-y-3">
          {selectedProduct.quickFacts.map((fact) => (
            <div key={`${selectedProduct.id}-${fact.label}`} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
                <QuickFactIcon icon={fact.icon} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#94A3B8]">{fact.label}</p>
                <p className="mt-0.5 text-[13px] font-semibold leading-[1.45] text-[#1D2433]">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-[#EDF2F8] pt-5">
        <h3 className="text-[15px] font-semibold text-[#1D2433]">Top Discounts</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedProduct.discounts.map((discount) => (
            <span
              key={`${selectedProduct.id}-${discount}`}
              className="rounded-full bg-[#EEF3FF] px-3 py-1 text-[11px] font-semibold text-[#3267EB]"
            >
              {discount}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onViewFullDetails}
        className="mt-7 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#3267EB] transition hover:bg-[#F8FBFF]"
      >
        View Full Details
        <ExternalLink size={15} />
      </button>
      </div>
    </div>
  );
}

export function InsuranceProductSidebar({
  onClose,
  selectedProduct,
  query = "",
  content = null,
}) {
  const router = useRouter();
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const isSponsoredPicks = String(content?.resultMode || "").startsWith("sponsored-picks");
  const phoneNumber =
    typeof selectedProduct?.phoneNumber === "string" && selectedProduct.phoneNumber.trim()
      ? selectedProduct.phoneNumber.trim()
      : null;
  const phoneHref = getPhoneHref(phoneNumber);
  const availabilityText =
    selectedProduct?.phoneHours || "Available 7 AM – 10 PM (EST)";

  useEffect(() => {
    setIsCallModalOpen(false);
  }, [selectedProduct?.id, isSponsoredPicks]);

  if (!selectedProduct) {
    return null;
  }

  const detailPanel = isSponsoredPicks ? (
    <InsuranceSponsoredDetailPanel
      selectedProduct={selectedProduct}
      onCollapse={() => {
        setIsCallModalOpen(false);
        onClose?.();
      }}
      onOpenCallModal={() => setIsCallModalOpen(true)}
      onViewFullDetails={() =>
        router.push(getInsuranceDetailUrl(query, selectedProduct.id))
      }
    />
  ) : (
    <InsuranceDefaultDetailPanel
      selectedProduct={selectedProduct}
      onClose={() => {
        setIsCallModalOpen(false);
        onClose?.();
      }}
      onOpenCallModal={() => setIsCallModalOpen(true)}
      onViewFullDetails={() =>
        router.push(getInsuranceDetailUrl(query, selectedProduct.id))
      }
    />
  );

  return (
    <>
      <aside className="h-full min-h-0 overflow-hidden">
        <div className="h-full min-h-0 overflow-y-auto overscroll-contain pr-1">
          {detailPanel}
        </div>
      </aside>

      {isCallModalOpen ? (
        <PhoneCallModal
          isOpen={isCallModalOpen}
          phoneNumber={phoneNumber}
          phoneHref={phoneHref}
          providerName={selectedProduct.providerName}
          availabilityText={availabilityText}
          onClose={() => setIsCallModalOpen(false)}
        />
      ) : null}
    </>
  );
}

export default InsuranceProductSidebar;
