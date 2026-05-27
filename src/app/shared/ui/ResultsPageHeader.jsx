"use client";

import { ChevronDown, Share2 } from "lucide-react";

export default function ResultsPageHeader({
  title,
  contentInset = "",
}) {
  if (!title) {
    return null;
  }

  const handleShare = async () => {
    if (typeof window === "undefined") {
      return;
    }

    const shareData = {
      title,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Swallow share/copy failures to keep the header interaction unobtrusive.
    }
  };

  const framePadding = contentInset
    ? `calc(var(--search-feed-side-padding, 24px) + ${contentInset})`
    : "var(--search-feed-side-padding, 24px)";

  return (
    <>
      <div aria-hidden="true" className="h-[74px] w-full shrink-0" />

      <div
        className="fixed inset-x-0 top-0 z-30 border-b border-[rgba(9,9,11,0.10)] bg-white/95 backdrop-blur-[4px]"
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

          <button
            type="button"
            onClick={handleShare}
            className="absolute right-0 inline-flex h-[33px] min-w-[95px] shrink-0 items-center justify-center gap-[4px] rounded-[9.429px] bg-[#ECF1FF] px-[9.429px] py-[2.357px] text-[14px] font-medium leading-[28.286px] text-[#4A81FF] backdrop-blur-[18.857px] transition hover:bg-[#E5EDFF]"
            style={{
              right: framePadding,
            }}
          >
            <Share2 size={18} strokeWidth={1.9} />
            Share
          </button>
        </div>
      </div>
    </>
  );
}
