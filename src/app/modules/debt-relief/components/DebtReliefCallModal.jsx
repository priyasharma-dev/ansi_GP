"use client";

import { useEffect } from "react";
import { Phone } from "lucide-react";

export default function DebtReliefCallModal({
  isOpen,
  phoneNumber,
  phoneHref,
  providerName,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,42,0.42)] px-4 py-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="debt-relief-call-modal-title"
        className="w-full max-w-[420px] rounded-[28px] border border-[#DCE5F2] bg-white p-6 shadow-[0_24px_64px_rgba(15,23,42,0.18)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              id="debt-relief-call-modal-title"
              className="text-[20px] font-semibold tracking-[-0.03em] text-[#0F172A]"
            >
              Call {providerName}
            </p>
            <p className="mt-1 text-[14px] leading-[1.6] text-[#667085]">
              Use the number below to connect with the provider directly.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close call popup"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#98A2B3] transition hover:bg-[#F5F7FB] hover:text-[#475467]"
          >
            X
          </button>
        </div>

        <div className="mt-6 rounded-[20px] border border-[#E3EBF7] bg-[#F8FAFF] px-5 py-5">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#98A2B3]">
            Phone Number
          </p>
          <p className="mt-2 text-[30px] font-semibold tracking-[-0.05em] text-[#2558D8]">
            {phoneNumber || "Phone number not available."}
          </p>
        </div>

        {phoneHref ? (
          <a
            href={phoneHref}
            className="mt-5 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#2558D8] text-[15px] font-semibold text-white transition hover:bg-[#1F54D4]"
          >
            <Phone size={16} />
            Call {phoneNumber}
          </a>
        ) : (
          <p className="mt-5 rounded-[16px] border border-[#F1D7D7] bg-[#FFF8F8] px-4 py-3 text-[14px] text-[#B54747]">
            Phone number not available.
          </p>
        )}
      </div>
    </div>
  );
}
