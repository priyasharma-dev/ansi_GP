import Image from "next/image";
import { ChevronDown, Menu, Plus, Share2 } from "lucide-react";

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
        <div className="sticky top-0 z-20 border-b border-[rgba(9,9,11,0.10)] bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex h-[73px] w-full max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2">
              <p className="truncate text-[18px] font-semibold text-[#101828]">
                {title}
              </p>
              <ChevronDown size={18} className="shrink-0 text-[#667085]" />
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ECF1FF] px-3 py-1.5 text-[14px] font-medium text-[#4A81FF] transition hover:bg-[#E2EAFF]"
            >
              <Share2 size={15} />
              Share
            </button>
          </div>
        </div>

        <main className="relative w-full px-4 pb-8 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
            <div className="h-[380px] w-full max-w-[1120px] rounded-full bg-[radial-gradient(circle_at_center,rgba(95,134,255,0.16),rgba(255,255,255,0)_72%)] blur-3xl" />
          </div>
          <div className="category-page-top-spacing relative mx-auto w-full max-w-[1320px] min-w-0 break-words">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
