"use client";

import { ExternalLink, FileText, Globe, ShoppingBag } from "lucide-react";

function KindIcon({ kind }) {
  if (kind === "product") {
    return <ShoppingBag size={16} />;
  }

  if (kind === "website") {
    return <Globe size={16} />;
  }

  return <FileText size={16} />;
}

function CardContent({ item }) {
  return (
    <div className="group -mx-2 flex min-w-0 items-start gap-3 rounded-[20px] px-2 py-3 transition-colors duration-200 hover:bg-[#F8FAFD]">
      {item.image ? (
        <img
          src={item.image}
          alt={item.title}
          className="h-14 w-14 shrink-0 rounded-[16px] object-cover"
        />
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#F5F7FB] text-[#445064]">
          {item.logoText ? (
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em]">
              {item.logoText}
            </span>
          ) : (
            <KindIcon kind={item.kind} />
          )}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="line-clamp-2 text-[14px] font-semibold leading-5 text-[#111827]">
              {item.title}
            </p>
            {item.subtitle ? (
              <p className="mt-1 truncate text-[12px] text-[#667085]">
                {item.subtitle}
              </p>
            ) : null}
          </div>

          <span className="mt-0.5 shrink-0 text-[#B0B8C6] transition-colors duration-200 group-hover:text-[#6B7280]">
            <ExternalLink size={14} />
          </span>
        </div>

        {item.description ? (
          <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-[#667085]">
            {item.description}
          </p>
        ) : null}

        <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2 text-[11px] font-medium text-[#98A2B3]">
          {item.badge ? (
            <span className="rounded-full bg-[#F5F7FB] px-2 py-1 text-[#344054]">
              {item.badge}
            </span>
          ) : null}
          {item.meta ? <span className="truncate">{item.meta}</span> : null}
        </div>
      </div>
    </div>
  );
}

export default function SourceCard({ item }) {
  if (item?.href) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" className="block">
        <CardContent item={item} />
      </a>
    );
  }

  return <CardContent item={item} />;
}
