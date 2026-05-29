"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, Share, X } from "lucide-react";

export default function ResultsPageHeader({
  title,
  contentInset = "",
}) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const shareRef = useRef(null);

  useEffect(() => {
    if (!isShareOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!shareRef.current?.contains(event.target)) {
        setIsShareOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsShareOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isShareOpen]);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setIsCopied(false);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [isCopied]);

  const handleCopyLink = async () => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopied(true);
      }
    } catch {
      // Swallow share/copy failures to keep the header interaction unobtrusive.
    }
  };

  if (!title) {
    return null;
  }

  const framePadding = contentInset
    ? `calc(var(--search-feed-side-padding, 24px) + ${contentInset})`
    : "var(--search-feed-side-padding, 24px)";

  return (
    <>
      <div aria-hidden="true" className="h-[74px] w-full shrink-0" />

      <div
        className="fixed inset-x-0 top-0 z-[110] border-b border-[rgba(9,9,11,0.10)] bg-white/95 backdrop-blur-[4px]"
        style={{
          left: "var(--shell-left-offset, 0px)",
        }}
      >
        <div
          className="relative flex h-[73px] w-full items-center"
          style={{
            paddingLeft: framePadding,
            paddingRight: framePadding,
          }}
        >
          <div className="flex min-w-0 items-center gap-[6px] pr-[132px]">
            <h1 className="truncate text-[18px] font-semibold leading-[22.5px] tracking-[-0.02em] text-[#101828]">
              {title}
            </h1>
            <ChevronDown size={20} className="shrink-0 text-[#667085]" strokeWidth={1.9} />
          </div>

          <div
            ref={shareRef}
            className="absolute right-0 top-1/2 z-[120] -translate-y-1/2"
            style={{
              right: framePadding,
            }}
          >
            <button
              type="button"
              onClick={() => setIsShareOpen((current) => !current)}
              className="inline-flex h-[33px] min-w-[95px] shrink-0 items-center justify-center gap-[4px] rounded-[9.429px] bg-[#ECF1FF] px-[9.429px] py-[2.357px] text-[14px] font-medium leading-[28.286px] text-[#4A81FF] backdrop-blur-[18.857px] transition hover:bg-[#E5EDFF]"
            >
              <Share size={18} strokeWidth={1.9} />
              Share
            </button>

            {isShareOpen ? (
              <div className="absolute right-0 top-[calc(100%+10px)] z-[120] w-[248px] rounded-[18px] border border-[#E2E8F0] bg-white p-3 shadow-[0_18px_36px_rgba(15,23,42,0.14)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-semibold text-[#101828]">Share link</p>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#667085]">
                      Copy this page link to share it.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsShareOpen(false)}
                    aria-label="Close share popover"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#98A2B3] transition hover:bg-[#F5F7FB] hover:text-[#475467]"
                  >
                    <X size={16} strokeWidth={2.1} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] border border-[#D7E2F7] bg-[#F8FAFF] px-4 text-[14px] font-medium text-[#2558D8] transition hover:bg-[#EEF4FF]"
                >
                  {isCopied ? (
                    <>
                      <Check size={16} strokeWidth={2.4} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={2.1} />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
