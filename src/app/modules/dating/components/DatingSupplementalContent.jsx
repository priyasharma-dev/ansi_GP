"use client";

import {
  ArrowRight,
  CheckCircle2,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

function AccentIcon({ icon }) {
  if (icon === "message") {
    return <MessageCircle size={16} className="text-[#E11D48]" />;
  }

  if (icon === "users") {
    return <Users size={16} className="text-[#E11D48]" />;
  }

  return <Sparkles size={16} className="text-[#E11D48]" />;
}

function ProviderBadge({ provider }) {
  return (
    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#FFF1F4,#FCE7F3)] text-[16px] font-semibold text-[#BE123C]">
      {provider?.brandMark || provider?.providerName?.slice(0, 2) || "D"}
    </div>
  );
}

function BestForSection({ items = [] }) {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          Best for Different Dating Goals
        </h3>
        <p className="mt-1 text-[14px] text-[#667085]">
          Different platforms feel stronger depending on whether you want depth, speed, or compatibility.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-[24px] border border-[#EDE7EC] bg-white p-5 shadow-[0_6px_18px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <ProviderBadge provider={item.provider} />
                <div className="min-w-0">
                  <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#BE123C]">
                    {item.provider?.providerName}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#FFF5F7] px-2.5 py-1 text-[11px] font-semibold text-[#9F1239]">
                {item.tag}
              </span>
            </div>
            <p className="mt-4 text-[13px] leading-[1.75] text-[#667085]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function MatchingModelsSection({ items = [] }) {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          How the Best Dating Platforms Match People
        </h3>
        <p className="mt-1 text-[14px] text-[#667085]">
          The matching model affects conversation quality as much as the audience itself.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-[24px] border border-[#F1E6EC] bg-[#FFFCFD] p-5"
          >
            <div className="inline-flex rounded-full bg-[#FFF1F4] p-2.5">
              <AccentIcon icon={item.icon} />
            </div>
            <h4 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              {item.title}
            </h4>
            <p className="mt-2 text-[13px] leading-[1.75] text-[#667085]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SafetyChecklistSection({ checklist }) {
  return (
    <section className="space-y-4">
      <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
        Safety Checklist Before You Match
      </h3>

      <div className="grid gap-0 rounded-[26px] border border-[#F2E8EE] bg-[#FFFCFD] min-[860px]:grid-cols-2">
        <div className="p-5 min-[860px]:border-r min-[860px]:border-[#F2E8EE]">
          <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111827]">
            <ShieldCheck size={16} className="text-[#E11D48]" />
            Green flags
          </div>

          <div className="mt-4 space-y-2.5">
            {(checklist?.greenFlags || []).map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-[1.7] text-[#526071]"
              >
                <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFF1F4] text-[#E11D48]">
                  <CheckCircle2 size={11} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111827]">
            <Heart size={16} className="text-[#E11D48]" />
            Watch for
          </div>

          <div className="mt-4 space-y-2.5">
            {(checklist?.watchFors || []).map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-[1.7] text-[#526071]"
              >
                <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ConversationStartersSection({ starters = [] }) {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          Better First-Message Ideas
        </h3>
        <p className="mt-1 text-[14px] text-[#667085]">
          The strongest openers feel specific, light, and grounded in something real from the profile.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {starters.map((starter) => (
          <div
            key={starter.title}
            className="rounded-[24px] border border-[#EDE7EC] bg-white p-5 shadow-[0_6px_18px_rgba(15,23,42,0.03)]"
          >
            <div className="inline-flex rounded-full bg-[#FFF1F4] p-2.5">
              <MessageCircle size={16} className="text-[#E11D48]" />
            </div>
            <h4 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
              {starter.title}
            </h4>
            <p className="mt-3 text-[13px] leading-[1.8] text-[#526071]">
              {starter.prompt}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContinueExploringSection({ questions = [] }) {
  return (
    <section className="space-y-4 pt-1">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          Continue Exploring
        </h3>
        <p className="mt-1 text-[14px] text-[#667085]">
          Helpful follow-up searches if you want a more targeted shortlist.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {questions.map((question) => (
          <a
            key={question}
            href={`/?q=${encodeURIComponent(question)}`}
            className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#F9A8D4] bg-white px-5 text-[14px] font-semibold text-[#BE123C] transition hover:bg-[#FFF7FB]"
          >
            {question}
            <ArrowRight size={14} className="-rotate-45" />
          </a>
        ))}
      </div>

      <p className="pt-1 text-[12px] text-[#94A3B8]">
        AI can make mistakes, so double-check details on the original platform before signing up.
      </p>
    </section>
  );
}

export default function DatingSupplementalContent({
  content,
}) {
  return (
    <div className="mt-10 w-full min-w-0 space-y-10">
      <BestForSection items={content.bestForCategories || []} />
      <MatchingModelsSection items={content.matchingModels || []} />
      <SafetyChecklistSection checklist={content.safetyChecklist} />
      <ConversationStartersSection starters={content.conversationStarters || []} />
      <ContinueExploringSection questions={content.followUpQuestions || []} />
    </div>
  );
}
