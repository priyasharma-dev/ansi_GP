"use client";

import {
  ExternalLink,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";

function ProviderBadge({ provider }) {
  return (
    <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-[24px] bg-[linear-gradient(135deg,#FFF1F4,#FCE7F3)] text-[20px] font-semibold tracking-[-0.03em] text-[#BE123C]">
      {provider?.brandMark || provider?.providerName?.slice(0, 2) || "D"}
    </div>
  );
}

function QuickFactIcon({ icon }) {
  if (icon === "sparkles") {
    return <Sparkles size={14} className="text-[#E11D48]" />;
  }

  if (icon === "users") {
    return <Users size={14} className="text-[#E11D48]" />;
  }

  if (icon === "shield") {
    return <ShieldCheck size={14} className="text-[#E11D48]" />;
  }

  if (icon === "heart") {
    return <Heart size={14} className="text-[#E11D48]" />;
  }

  return <MessageCircle size={14} className="text-[#E11D48]" />;
}

function ResourceBadge({ source }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1F4] text-[11px] font-semibold text-[#BE123C]">
      {(source.source || source.domain || "D").slice(0, 2).toUpperCase()}
    </span>
  );
}

function ResourceList({ items = [] }) {
  return (
    <div className="divide-y divide-[#EEF2F7]">
      {items.map((item) => (
        <a
          key={item.title}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-3 py-4 first:pt-0 last:pb-0"
        >
          <ResourceBadge source={item} />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[14px] font-semibold leading-[1.45] text-[#111827]">
                {item.title}
              </p>
              <ExternalLink size={14} className="mt-0.5 shrink-0 text-[#98A2B3]" />
            </div>
            <p className="mt-1 text-[12px] font-medium text-[#9F1239]">
              {item.source}
            </p>
            <p className="mt-1 text-[12px] leading-[1.65] text-[#667085]">
              {item.snippet}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}

function DefaultSidebarState({ content }) {
  const leadProvider = content?.providers?.[0];

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-[#E8ECF4] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(255,249,251,0.98))] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="inline-flex rounded-full bg-[#FFF1F4] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BE123C]">
          Dating Snapshot
        </div>
        <h2 className="mt-4 text-[22px] font-semibold tracking-[-0.04em] text-[#111827]">
          Stronger matches usually start with better intent signals.
        </h2>
        <p className="mt-3 text-[13px] leading-[1.75] text-[#667085]">
          {content?.sidebarSummary}
        </p>

        {leadProvider ? (
          <div className="mt-5 rounded-[22px] border border-[#F4E5EC] bg-white px-4 py-4">
            <div className="flex items-center gap-3">
              <ProviderBadge provider={leadProvider} />
              <div className="min-w-0">
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {leadProvider.providerName}
                </p>
                <p className="mt-1 text-[13px] text-[#9F1239]">
                  {leadProvider.metricValue}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-[#111827]">
                  <Star size={13} className="fill-[#FDB022] text-[#FDB022]" />
                  <span className="font-semibold">{leadProvider.rating}</span>
                  <span className="text-[#667085]">{leadProvider.reviews}</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid grid-cols-3 gap-2">
          {(content?.sidebarStats || []).map((item) => (
            <div
              key={item.label}
              className="rounded-[18px] border border-[#F4E5EC] bg-white px-3 py-3"
            >
              <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#111827]">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] leading-[1.45] text-[#667085]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[26px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              Trusted Resources
            </p>
            <p className="mt-1 text-[12px] text-[#667085]">
              Editorial guides worth checking before you decide.
            </p>
          </div>
          <span className="rounded-full bg-[#FFF1F4] px-2.5 py-1 text-[11px] font-semibold text-[#BE123C]">
            {(content?.resourceArticles || []).length} guides
          </span>
        </div>

        <div className="mt-4">
          <ResourceList items={(content?.resourceArticles || []).slice(0, 4)} />
        </div>
      </section>

      <section className="rounded-[26px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
        <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
          Try these next
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(content?.followUpQuestions || []).slice(0, 4).map((question) => (
            <a
              key={question}
              href={`/?q=${encodeURIComponent(question)}`}
              className="rounded-full border border-[#F9A8D4] bg-[#FFF7FB] px-3.5 py-2 text-[12px] font-medium text-[#BE123C] transition hover:bg-[#FFF1F4]"
            >
              {question}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export function DatingDefaultSidebar({
  content,
}) {
  return <DefaultSidebarState content={content} />;
}

function SelectedProviderState({ provider, onClose }) {
  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-[#E8ECF4] bg-[linear-gradient(180deg,rgba(255,255,255,0.99),rgba(255,249,251,0.98))] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        {onClose ? (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3D8E2] bg-white text-[#667085] transition hover:border-[#F9A8D4] hover:text-[#111827]"
            >
              <X size={16} />
            </button>
          </div>
        ) : null}

        <div className="flex items-start gap-4">
          <ProviderBadge provider={provider} />
          <div className="min-w-0">
            <div className="inline-flex rounded-full bg-[#FFF1F4] px-3 py-1 text-[11px] font-semibold text-[#BE123C]">
              {provider.badge}
            </div>
            <h2 className="mt-3 text-[23px] font-semibold tracking-[-0.04em] text-[#111827]">
              {provider.providerName}
            </h2>
            <p className="mt-1 text-[14px] text-[#9F1239]">{provider.metricValue}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[#111827]">
              <Star size={13} className="fill-[#FDB022] text-[#FDB022]" />
              <span className="font-semibold">{provider.rating}</span>
              <span className="text-[#667085]">{provider.reviews}</span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[13px] leading-[1.75] text-[#667085]">
          {provider.detailSummary}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {(provider.quickFacts || []).slice(0, 4).map((fact) => (
            <div
              key={fact.label}
              className="rounded-[18px] border border-[#F4E5EC] bg-white px-3 py-3"
            >
              <div className="flex items-center gap-2 text-[12px] font-medium text-[#8D5065]">
                <QuickFactIcon icon={fact.icon} />
                <span>{fact.label}</span>
              </div>
              <p className="mt-2 text-[13px] font-semibold leading-[1.45] text-[#111827]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {(provider.bestForTags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FFF5F7] px-2.5 py-1 text-[11px] font-medium text-[#9F1239]"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={provider.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#BE123C] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(190,18,60,0.20)] transition hover:bg-[#9F1239]"
        >
          Visit Website
          <ExternalLink size={15} />
        </a>
      </section>

      <section className="rounded-[26px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
        <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
          Why it stands out
        </p>
        <div className="mt-4 space-y-3">
          {(provider.highlights || []).map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[13px] text-[#526071]">
              <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFF1F4] text-[#BE123C]">
                <ShieldCheck size={11} />
              </span>
              <span className="leading-[1.7]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[26px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
        <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
          Things to know
        </p>
        <div className="mt-4 space-y-3">
          {(provider.considerations || []).map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[13px] text-[#526071]">
              <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
              <span className="leading-[1.7]">{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function DatingProductSidebar({
  selectedProduct,
  onClose,
}) {
  if (!selectedProduct) {
    return null;
  }

  return <SelectedProviderState provider={selectedProduct} onClose={onClose} />;
}

export function DatingDetailsPanel(props) {
  return <DatingProductSidebar {...props} />;
}

export default DatingDefaultSidebar;
