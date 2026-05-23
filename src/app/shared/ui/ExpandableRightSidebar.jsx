"use client";

import { X } from "lucide-react";

function IconButton({ onClick, label, children, className = "" }) {
  if (!onClick) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DCE4F0] bg-white text-[#516074] shadow-[0_12px_28px_rgba(15,23,42,0.07)] transition-all duration-300 ease-in-out hover:border-[#C7D5EC] hover:bg-[#F8FAFD] ${className}`}
    >
      {children}
    </button>
  );
}

export default function ExpandableRightSidebar({
  title = "Details",
  subtitle = "Focused context for the selected result",
  onClose,
  className = "",
  bodyClassName = "",
  headerClassName = "",
  showHeader = true,
  showCloseButton = true,
  children,
}) {
  return (
    <div className={`relative flex h-full w-full min-w-0 flex-col overflow-hidden ${className}`}>
      {showHeader ? (
        <div className={`sticky top-0 z-10 border-b border-[#E7EDF6] bg-white/94 px-5 py-5 backdrop-blur-xl ${headerClassName}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827]">
                {title}
              </h2>
              {subtitle ? (
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#7A8497]">
                  {subtitle}
                </p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {showCloseButton ? (
                <IconButton onClick={onClose} label="Close sidebar" className="lg:hidden">
                  <X size={18} />
                </IconButton>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="pointer-events-none absolute right-3 top-3 z-20 hidden lg:block">
          <div className="pointer-events-auto flex items-center gap-2">
            {showCloseButton ? (
              <IconButton onClick={onClose} label="Close sidebar" className="lg:hidden">
                <X size={18} />
              </IconButton>
            ) : null}
          </div>
        </div>
      )}

      <div className={`flex-1 overflow-y-auto overflow-x-hidden ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
}
