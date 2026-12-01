import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';

interface Stage5CommunityScreenProps {
  onJoinWaitlist?: () => void;
}

export function Stage5CommunityScreen({ onJoinWaitlist }: Stage5CommunityScreenProps) {
  const { t } = useLanguage();
  const s = t.howItWorks.screens.stage5;

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-editorial text-base font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
            {s.title}
          </h4>
          <span className="text-[10px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
            {s.subtitle}
          </span>
        </div>

        <p className="mt-1 text-[11px] font-semibold tracking-wide text-[#0B1F3A]/60 uppercase dark:text-[#FAF7F2]/60">
          {s.communityHeading}
        </p>

        {/* Three ecosystem pillars */}
        <div className="mt-2.5 space-y-2">
          {s.pillars.map((pillar) => (
            <div
              key={pillar.role}
              className="rounded-xl border border-[#0B1F3A]/10 bg-white p-2.5 dark:border-[#FAF7F2]/12 dark:bg-[#071324]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[10px] font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
                  {pillar.role}
                </span>
                <span className="text-[10px] text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
                  {pillar.note}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Community invitation */}
      <div className="rounded-xl bg-[#0B1F3A] p-3.5 text-[#FAF7F2] dark:bg-[#102642]">
        <p className="font-editorial text-sm font-semibold">{s.termSummaryTitle}</p>
        <p className="mt-1 text-[11px] leading-snug text-[#FAF7F2]/80">{s.termSummaryBody}</p>
        <button
          type="button"
          onClick={onJoinWaitlist}
          className="mt-3 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-bold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FAF7F2]"
        >
          <span>{s.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
