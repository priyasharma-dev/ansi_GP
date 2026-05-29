"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Globe2 } from "lucide-react";
import SourcePreviewTooltip from "./SourcePreviewTooltip";

function WebsiteLogo({ website }) {
  if (website.logoStyle === "nerdwallet") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#00C853] text-[10px] font-bold text-white">
          N
        </span>
        <span className="text-[14px] font-semibold tracking-[-0.2px] text-[#111827]">
          NerdWallet
        </span>
      </div>
    );
  }

  if (website.logoStyle === "zebra") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-black text-[10px] font-bold italic text-white">
          Z
        </span>
        <span className="text-[14px] font-semibold tracking-[-0.2px] text-[#111827]">
          The Zebra
        </span>
      </div>
    );
  }

  if (website.logoStyle === "liberty") {
    return (
      <div className="flex items-center gap-1">
        <div className="flex h-4 w-4 items-end justify-center rounded-full bg-[#FBBC04]">
          <div className="h-[10px] w-2 rounded-t-full bg-white" />
        </div>
        <span className="font-serif text-[14px] font-bold tracking-[-0.35px] text-[#1E2939]">
          Liberty Mutual
        </span>
      </div>
    );
  }

  if (website.logoStyle === "farmers") {
    return (
      <div className="flex items-center gap-1.5">
        <div className="relative h-[14px] w-[14px]">
          <span className="absolute inset-x-[2px] top-0 h-[5px] rounded-t-[2px] border border-[#E5484D] border-b-0 bg-white" />
          <span className="absolute inset-x-0 bottom-0 h-[8px] rounded-[2px] border border-[#E5484D] bg-white" />
        </div>
        <span className="text-[14px] font-bold tracking-[-0.35px] text-[#0033A0]">
          FARMERS
        </span>
      </div>
    );
  }

  if (website.logoStyle === "nationwide") {
    return (
      <div className="flex items-center gap-1.5">
        <div className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#00529B] text-[10px] font-bold text-white">
          N
        </div>
        <span className="text-[14px] font-bold tracking-[-0.35px] text-[#00529B]">
          Nationwide
        </span>
      </div>
    );
  }

  if (website.logoStyle === "travelers") {
    return (
      <div className="flex items-center gap-1.5">
        <div className="relative h-[14px] w-[14px]">
          <span className="absolute inset-x-0 top-[1px] h-[6px] rounded-t-full bg-[#E5484D]" />
          <span className="absolute left-1/2 top-[6px] h-[6px] w-[1.5px] -translate-x-1/2 bg-[#101828]" />
        </div>
        <span className="text-[14px] font-bold tracking-[0.5px] text-[#101828]">
          TRAVELERS
        </span>
      </div>
    );
  }

  return (
    <span className="text-[15px] font-bold tracking-[-0.38px] text-[#E31C79]">
      esurance
    </span>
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
  const collapsedWebsites = useMemo(() => {
    if (rankedWebsites.length > 5) {
      return rankedWebsites.slice(2, 7);
    }

    return rankedWebsites.slice(0, 5);
  }, [rankedWebsites]);
  const websitesToRender = showAllWebsites ? rankedWebsites : collapsedWebsites;
  const canExpandWebsites = rankedWebsites.length > collapsedWebsites.length;

  return (
    <div className="flex h-[432px] max-h-[calc(100vh-137px)] min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-5 py-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
          <Globe2 size={20} strokeWidth={1.9} />
        </div>
        <div className="pt-0.5 text-[15px] font-semibold leading-[19px] tracking-[-0.02em] text-[#101828]">
          {title.split("Auto ").length > 1 ? (
            <>
              <p>{title.split("Auto ")[0]}Auto</p>
              <p>{title.split("Auto ")[1]}</p>
            </>
          ) : (
            <p>{title}</p>
          )}
        </div>
      </div>

      <div
        className={`mt-5 ${
          showAllWebsites
            ? "min-h-0 flex-1 overflow-y-auto overflow-x-visible overscroll-contain pr-1 scrollbar-none"
            : "overflow-hidden"
        }`}
      >
        {websitesToRender.map((website, index) => (
          <a
            key={`${website.rank}-${website.name}`}
            href={website.url}
            target="_blank"
            rel="noreferrer"
            className={`group relative flex items-center justify-between gap-3 py-4 ${
              index < websitesToRender.length - 1 ? "border-b border-[#F0F2F5]" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[12px] font-semibold text-[#2563EB]">
                {website.rank}
              </div>
              <div className="min-w-0 flex items-center gap-1.5">
                <WebsiteLogo website={website} />
              </div>
            </div>
            <ArrowUpRight size={16} className="shrink-0 text-[#2563EB]" strokeWidth={2.1} />
            <SourcePreviewTooltip
              label={website.name}
              url={website.url}
              description={website.description}
              logo={<WebsiteLogo website={website} />}
            />
          </a>
        ))}
      </div>

      {canExpandWebsites ? (
        <button
          type="button"
          onClick={() => setShowAllWebsites((currentValue) => !currentValue)}
          className="mt-5 inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#D0D5DD] px-4 text-[15px] font-medium text-[#2563EB]"
        >
          {showAllWebsites ? "Show Fewer Websites" : "View All Websites"}
        </button>
      ) : null}
    </div>
  );
}
