"use client";

import { Headphones, ShieldCheck, Sparkles, Link2 } from "lucide-react";

import BestHeadphonesCard from "./BestHeadphonesCard";
import RelatedBestHeadphonesCarousel from "./RelatedBestHeadphonesCarousel";

const insightIcons = [Headphones, ShieldCheck, Sparkles];

function InsightCard({ title, body, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 border-r border-[#F1F5F9] px-5 py-5 last:border-r-0 max-md:border-r-0">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#F5F3FF] text-[#6D28D9]">
        <Icon size={18} />
      </span>
      <p className="text-[14px] leading-[1.65] text-[#475467]">
        <span className="font-semibold text-[#111827]">{title}</span> {body}
      </p>
    </div>
  );
}

function PlatformPill({ logo, id }) {
  return (
    <div className="flex min-h-20 items-center justify-center rounded-[18px] border border-[#E5E7EB] bg-white px-4 py-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
      <img src={logo} alt={id} className="h-9 w-auto object-contain" />
    </div>
  );
}

export default function BestHeadphonesResultsView({
  content,
  onSelectProduct,
}) {
  return (
    <div className="w-full min-w-0 space-y-8">
      <section>
        <div className="flex items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="h-[24px] w-[4px] rounded-full bg-blue-500" />

            <h1 className="text-[20px] font-bold text-[#111827]">
              Top 5 Recommended Best Headphones
            </h1>
          </div>
        </div>

        <p className="mt-3  text-[14px] leading-[1.6] text-[#6B7280]">
          Based on current expert reviews and user consensus, here are the top
          headphone picks for focused sound, comfort, and battery life:
        </p>
      </section>

      <section>
        <div className="flex items-center gap-3">
          <h3 className="text-[18px] font-semibold text-[#111827] sm:text-[22px]">
            {content.sections?.[0]?.title}
          </h3>
          <Link2 size={16} className="text-[#9CA3AF]" />
        </div>
        <p className="mt-2 text-[14px] text-[#667085]">
          {content.sections?.[0]?.description}
        </p>

        <div className="mt-5 grid gap-4">
          {(content.results || []).map((product) => (
            <BestHeadphonesCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-[18px] border border-[#F3F4F6] bg-[#F8FAFF]">
        <div className="border-b border-[#E5E7EB] px-5 py-4">
          <h4 className="text-[18px] font-semibold text-[#111827]">
            Why these premium headphone picks stand out
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {(content.insights || []).map((item, index) => {
            const Icon = insightIcons[index];

            return (
              <InsightCard
                key={item.title}
                title={item.title}
                body={item.body}
                icon={Icon}
              />
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-[20px] font-semibold text-[#111827]">
              Where to buy
            </h4>
            <p className="mt-1 text-[14px] text-[#667085]">
              Trusted audio retailers, gaming stores, and listening hubs
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {(content.platforms || []).map((platform) => (
            <PlatformPill
              key={platform.id}
              logo={platform.logo}
              id={platform.id}
            />
          ))}
        </div>
      </section>

      <RelatedBestHeadphonesCarousel products={content.results || []} />
    </div>
  );
}
