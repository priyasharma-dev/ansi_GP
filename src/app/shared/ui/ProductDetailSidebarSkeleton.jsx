"use client";

export default function ProductDetailSidebarSkeleton() {
  return (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden">
      <div className="border-b border-[#E7EDF6] px-5 py-5">
        <div className="animate-pulse">
          <div className="h-6 w-28 rounded-full bg-[#EEF2F7]" />
          <div className="mt-3 h-4 w-44 rounded-full bg-[#F2F4F7]" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-5">
        <div className="animate-pulse space-y-5">
          <div className="rounded-[24px] border border-[#E8EEF6] bg-white p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)]">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 shrink-0 rounded-[16px] bg-[#EEF2F7]" />
              <div className="min-w-0 flex-1">
                <div className="h-3 w-24 rounded-full bg-[#EEF2F7]" />
                <div className="mt-3 h-5 w-40 rounded-full bg-[#E5EAF2]" />
                <div className="mt-2 h-4 w-32 rounded-full bg-[#F2F4F7]" />
                <div className="mt-5 h-10 w-full rounded-full bg-[#EEF2F7]" />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="h-3 w-full rounded-full bg-[#F2F4F7]" />
              <div className="h-3 w-[90%] rounded-full bg-[#F2F4F7]" />
              <div className="h-3 w-[72%] rounded-full bg-[#F2F4F7]" />
            </div>
          </div>

          <div className="rounded-[24px] border border-[#E8EEF6] bg-white p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)]">
            <div className="h-4 w-28 rounded-full bg-[#EEF2F7]" />
            <div className="mt-4 space-y-3">
              <div className="h-12 w-full rounded-[16px] bg-[#F2F4F7]" />
              <div className="h-12 w-full rounded-[16px] bg-[#F2F4F7]" />
              <div className="h-12 w-full rounded-[16px] bg-[#F2F4F7]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
