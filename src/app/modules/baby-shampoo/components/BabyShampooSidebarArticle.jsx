"use client";

export default function BabyShampooSidebarArticle({ article }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="flex items-start justify-between gap-3 border-b border-[#EBEBEB] py-2.5 last:border-b-0"
    >
      <div className="min-w-0 flex-1">
        <p className="mb-[2px] text-[12px] font-semibold leading-snug text-[#111827]">
          {article.title}
        </p>
        <p className="mb-1.5 text-[11px] leading-snug text-[#6B7280]">
          {article.description}
        </p>
        <div className="flex items-center gap-1">
          <div
            className="flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full text-[7px] font-bold"
            style={{
              background: article.sourceBg,
              color: article.sourceColor,
            }}
          >
            {article.sourceInitials?.slice(0, 1)}
          </div>
          <span className="text-[10px] text-[#9CA3AF]">{article.source}</span>
        </div>
      </div>

      <div className="h-[54px] w-[54px] shrink-0 overflow-hidden rounded-lg bg-[#E5E7EB]">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover"
        />
      </div>
    </a>
  );
}
