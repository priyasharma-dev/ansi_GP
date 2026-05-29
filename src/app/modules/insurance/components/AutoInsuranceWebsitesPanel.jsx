"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Globe2 } from "lucide-react";

function getBrandInitials(name = "") {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!parts.length) {
    return "W";
  }

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function WebsiteLogoBadge({ website }) {
  const imageSrc =
    website?.brandImage ||
    website?.image ||
    website?.logo ||
    website?.favicon ||
    null;

  if (imageSrc) {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E5EAF3] bg-white">
        <Image
          src={imageSrc}
          alt={website?.name || "Website logo"}
          width={40}
          height={40}
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  if (website.logoStyle === "nerdwallet") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00C853] text-[18px] font-bold text-white">
        N
      </span>
    );
  }

  if (website.logoStyle === "zebra") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-black text-[18px] font-bold italic text-white">
        Z
      </span>
    );
  }

  if (website.logoStyle === "liberty") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-end justify-center rounded-[12px] bg-[#FBBC04]">
        <span className="mb-[7px] h-[18px] w-[12px] rounded-t-full bg-white" />
      </span>
    );
  }

  if (website.logoStyle === "farmers") {
    return (
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white border border-[#E5EAF3]">
        <span className="absolute inset-x-[11px] top-[8px] h-[8px] rounded-t-[2px] border border-[#E5484D] border-b-0 bg-white" />
        <span className="absolute inset-x-[9px] bottom-[8px] h-[11px] rounded-[2px] border border-[#E5484D] bg-white" />
      </span>
    );
  }

  if (website.logoStyle === "nationwide") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00529B] text-[18px] font-bold text-white">
        N
      </span>
    );
  }

  if (website.logoStyle === "travelers") {
    return (
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white border border-[#E5EAF3]">
        <span className="absolute inset-x-[9px] top-[10px] h-[8px] rounded-t-full bg-[#E5484D]" />
        <span className="absolute left-1/2 top-[18px] h-[9px] w-[2px] -translate-x-1/2 bg-[#101828]" />
      </span>
    );
  }

  if (website.logoStyle === "esurance") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FFF0F7] text-[15px] font-bold text-[#E31C79]">
        e
      </span>
    );
  }

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EEF4FF] text-[14px] font-semibold text-[#2563EB]">
      {getBrandInitials(website?.name)}
    </span>
  );
}

function WebsiteLogo({ website }) {
  if (website.logoStyle === "nerdwallet") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] bg-[#00C853] text-[11px] font-bold text-white">
          N
        </span>
        <span className="text-[15px] font-semibold tracking-[-0.2px] text-[#111827]">
          NerdWallet
        </span>
      </div>
    );
  }

  if (website.logoStyle === "zebra") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] bg-black text-[11px] font-bold italic text-white">
          Z
        </span>
        <span className="text-[15px] font-semibold tracking-[-0.2px] text-[#111827]">
          The Zebra
        </span>
      </div>
    );
  }

  if (website.logoStyle === "liberty") {
    return (
      <div className="flex items-center gap-2">
        <div className="flex h-[20px] w-[20px] items-end justify-center rounded-full bg-[#FBBC04]">
          <div className="h-[13px] w-[10px] rounded-t-full bg-white" />
        </div>
        <span className="font-serif text-[15px] font-bold tracking-[-0.35px] text-[#1E2939]">
          Liberty Mutual
        </span>
      </div>
    );
  }

  if (website.logoStyle === "farmers") {
    return (
      <div className="flex items-center gap-2">
        <div className="relative h-[18px] w-[16px]">
          <span className="absolute inset-x-[2px] top-0 h-[7px] rounded-t-[2px] border border-[#E5484D] border-b-0 bg-white" />
          <span className="absolute inset-x-0 bottom-0 h-[10px] rounded-[2px] border border-[#E5484D] bg-white" />
        </div>
        <span className="text-[15px] font-bold tracking-[-0.35px] text-[#0033A0]">
          FARMERS
        </span>
      </div>
    );
  }

  if (website.logoStyle === "nationwide") {
    return (
      <div className="flex items-center gap-2">
        <div className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] bg-[#00529B] text-[11px] font-bold text-white">
          N
        </div>
        <span className="text-[15px] font-bold tracking-[-0.35px] text-[#00529B]">
          Nationwide
        </span>
      </div>
    );
  }

  if (website.logoStyle === "travelers") {
    return (
      <div className="flex items-center gap-2">
        <div className="relative h-[18px] w-[18px]">
          <span className="absolute inset-x-0 top-[2px] h-[8px] rounded-t-full bg-[#E5484D]" />
          <span className="absolute left-1/2 top-[8px] h-[8px] w-[2px] -translate-x-1/2 bg-[#101828]" />
        </div>
        <span className="text-[15px] font-bold tracking-[0.5px] text-[#101828]">
          TRAVELERS
        </span>
      </div>
    );
  }

  return (
    <span className="text-[16px] font-bold tracking-[-0.38px] text-[#E31C79]">
      esurance
    </span>
  );
}

function WebsitePreviewTooltip({ website, children }) {
  const triggerRef = useRef(null);
  const hideTimeoutRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 300 });

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  const updatePosition = () => {
    if (!triggerRef.current || typeof window === "undefined") {
      return;
    }

    const rect = triggerRef.current.getBoundingClientRect();
    const maxWidth = Math.min(320, window.innerWidth - 32);
    const width = Math.min(maxWidth, Math.max(rect.width, 260));
    const left = Math.max(
      16,
      Math.min(rect.left, window.innerWidth - width - 16)
    );
    const estimatedTooltipHeight = 210;
    const top = Math.max(
      16,
      Math.min(rect.bottom + 8, window.innerHeight - estimatedTooltipHeight - 16)
    );

    setPosition({ top, left, width });
  };

  const openTooltip = () => {
    if (hideTimeoutRef.current) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    updatePosition();
    setIsOpen(true);
  };

  const closeTooltip = () => {
    if (hideTimeoutRef.current) {
      window.clearTimeout(hideTimeoutRef.current);
    }

    hideTimeoutRef.current = window.setTimeout(() => {
      setIsOpen(false);
      hideTimeoutRef.current = null;
    }, 90);
  };

  return (
    <div
      ref={triggerRef}
      className="group relative"
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onFocus={openTooltip}
      onBlur={closeTooltip}
    >
      {children}

      {isOpen ? (
        <div
          role="tooltip"
          onMouseEnter={openTooltip}
          onMouseLeave={closeTooltip}
          style={{
            top: position.top,
            left: position.left,
            width: position.width,
          }}
          className="fixed z-[110] rounded-[18px] border border-[#DDE5F0] bg-white p-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
        >
          <div className="flex items-start gap-3">
            <WebsiteLogoBadge website={website} />
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-2">
                <p className="truncate text-[13px] font-semibold text-[#111827]">
                  {website.name}
                </p>
              </div>
              <p className="mt-2 text-[12px] leading-5 text-[#667085]">
                {website.description}
              </p>
              <p className="mt-2 truncate text-[11px] text-[#94A3B8]">
                {website.url}
              </p>
              <a
                href={website.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D7E2F7] bg-[#F8FAFF] px-3 py-1.5 text-[12px] font-medium text-[#2558D8] transition hover:bg-[#EEF4FF]"
              >
                Open website
                <ArrowUpRight size={12} strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function AutoInsuranceWebsitesPanel({
  title = "Top Websites to Buy Auto Insurance",
  websites = [],
}) {
  const [showAllWebsites, setShowAllWebsites] = useState(false);

  const rankedWebsites = useMemo(
    () =>
      (Array.isArray(websites) ? websites : []).map((website, index) => ({
        ...website,
        rank: website.rank ?? index + 1,
      })),
    [websites]
  );

  const collapsedWebsites = useMemo(
    () => rankedWebsites.slice(0, 5),
    [rankedWebsites]
  );

  const canExpand = rankedWebsites.length > 5;
  const websitesToRender = showAllWebsites ? rankedWebsites : collapsedWebsites;

  return (
    // Fixed height container — never grows
    <div className="flex h-[432px] w-full min-w-0 flex-col overflow-hidden rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white px-5 py-5 shadow-[0_2px_16px_rgba(15,23,42,0.06)]">
      {/* Header */}
      <div className="flex shrink-0 items-start gap-4">
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#EEF4FF]">
          <Globe2 size={24} strokeWidth={1.8} className="text-[#2563EB]" />
        </div>
        <div className="min-w-0 flex-1 pt-1">
          <div className="text-[17px] font-bold leading-[1.25] tracking-[-0.02em] text-[#101828]">
            {title.includes("Auto ") ? (
              <>
                <span>{title.split("Auto ")[0]}Auto </span>
                <span>{title.split("Auto ")[1]}</span>
              </>
            ) : (
              title
            )}
          </div>
        </div>
      </div>



      {/* List — fixed area, scrollable only when expanded */}
      <div
        className={`min-h-0 flex-1 ${
          showAllWebsites
            ? "overflow-y-auto overscroll-contain scrollbar-none"
            : "overflow-hidden"
        }`}
      >
        {websitesToRender.map((website, index) => (
          <WebsitePreviewTooltip
            key={`${website.rank}-${website.name}`}
            website={website}
          >
            <a
              href={website.url}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center justify-between gap-3 px-1 py-[18px] transition hover:opacity-90 hover:scale-103 ${
                index < websitesToRender.length - 1
                  ? "border-b border-[#F0F2F5]"
                  : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[13px] font-semibold text-[#2563EB]">
                  {website.rank}
                </div>
                <WebsiteLogo website={website} />
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-[#2563EB]"
                strokeWidth={2}
              />
            </a>
          </WebsitePreviewTooltip>
        ))}
      </div>

      {/* CTA */}
      {canExpand && !showAllWebsites && (
        <button
          type="button"
          onClick={() => setShowAllWebsites(true)}
          className="mt-4 inline-flex h-[48px] w-full shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[15px] font-medium text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          View All Websites
        </button>
      )}
    </div>
  );
}
