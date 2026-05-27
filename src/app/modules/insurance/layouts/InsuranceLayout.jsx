import Image from "next/image";
import { Menu, Plus } from "lucide-react";

import ResultsPageHeader from "@/app/shared/ui/ResultsPageHeader";
import insuranceConfig from "@/app/modules/insurance/config/insuranceConfig";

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

export default function InsuranceLayout({
  children,
  title = "Best cheap auto insurance in USA",
}) {
  const layoutContentInset =
    insuranceConfig.workspace?.centerContentInset || "";
  const layoutFrameMaxWidth =
    "calc(100% - var(--search-feed-side-padding, 24px) - var(--search-feed-side-padding, 24px))";
  const alignedFrameStyle = {
    maxWidth: layoutFrameMaxWidth,
    paddingInline: `calc(var(--search-feed-side-padding, 24px) + ${layoutContentInset})`,
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white font-['Inter',Arial,sans-serif] text-[#111827]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[120px] border-r border-[rgba(15,23,42,0.06)] bg-[#F7F8FA] lg:flex lg:flex-col lg:items-center">
        <div className="flex h-[88px] w-full items-start justify-center pt-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-[0_12px_32px_rgba(15,23,42,0.07)]">
            <Image
              src="/iconansi.svg"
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

      <div className="lg:pl-[120px]">
        <ResultsPageHeader
          title={title}
          contentInset={layoutContentInset}
        />

        <main className="relative w-full pb-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
            <div className="h-[380px] w-full max-w-[1120px] rounded-full bg-[radial-gradient(circle_at_center,rgba(95,134,255,0.16),rgba(255,255,255,0)_72%)] blur-3xl" />
          </div>
          <div className="category-page-top-spacing relative w-full min-w-0 break-words">
            <div
              className="content-frame min-w-0 break-words"
              style={alignedFrameStyle}
            >
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
