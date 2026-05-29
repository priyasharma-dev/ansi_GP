import Image from "next/image";
import { Menu, Plus } from "lucide-react";

import ResultsPageHeader from "@/app/shared/ui/ResultsPageHeader";

import debtReliefConfig from "../config/debtReliefConfig";

function RailActionButton({ children, className = "" }) {
  return (
    <button
      type="button"
      className={`flex h-10 w-10 items-center justify-center rounded-full text-[#111827] transition hover:bg-white hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)] ${className}`}
    >
      {children}
    </button>
  );
}

export default function DebtReliefLayout({
  children,
  title = "Debt Relief Services USA",
  contentInset,
  contentWrapperClassName = "content-frame min-w-0 break-words",
  contentWrapperStyle,
}) {
  const layoutContentInset =
    contentInset ?? debtReliefConfig.workspace?.centerContentInset ?? "";
  const searchFeedSidePadding =
    debtReliefConfig.workspace?.searchFeedSidePadding || "clamp(22px, 2vw, 30px)";
  const searchFeedMaxWidth =
    debtReliefConfig.workspace?.searchFeedMaxWidth || "1196px";
  const alignedFrameStyle = {
    paddingInline: `calc(var(--search-feed-side-padding, 24px) + ${layoutContentInset})`,
  };
  const resolvedContentWrapperStyle =
    contentWrapperStyle === undefined ? alignedFrameStyle : contentWrapperStyle;

  return (
    <div
      className="relative flex h-screen min-h-0 w-full overflow-hidden bg-white font-['Inter',Arial,sans-serif] text-[#111827] [--shell-left-offset:0px] lg:[--shell-left-offset:120px]"
      style={{
        "--search-feed-side-padding": searchFeedSidePadding,
        "--search-feed-max-width": searchFeedMaxWidth,
        "--search-thread-max-width": "100%",
      }}
    >
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[120px] border-r border-[rgba(15,23,42,0.06)] bg-[#F7F8FA] lg:flex lg:flex-col lg:items-center">
        <div className="flex h-[88px] w-full items-start justify-center pt-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-[0_12px_32px_rgba(15,23,42,0.07)]">
            <Image
              src="/iconansi.png"
              alt="ANSI"
              width={28}
              height={28}
              className="object-contain"
              priority={false}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-5">
          <RailActionButton>
            <Menu size={22} strokeWidth={2} />
          </RailActionButton>
          <RailActionButton className="h-9 w-9">
            <Plus size={22} strokeWidth={2} />
          </RailActionButton>
        </div>
      </aside>

      <div className="flex min-h-0 flex-1 flex-col lg:pl-[120px]">
        <ResultsPageHeader
          title={title}
          contentInset={layoutContentInset}
        />

        <main className="scrollbar-none relative min-h-0 flex-1 overflow-y-auto overscroll-y-contain pb-8">
          <div className="category-page-top-spacing relative w-full min-w-0 break-words">
            <div
              className={contentWrapperClassName}
              style={resolvedContentWrapperStyle}
            >
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
