import { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';

export function Stage3ConnectProviderScreen() {
  const { t } = useLanguage();
  const s = t.howItWorks.screens.stage3;
  const [requested, setRequested] = useState(false);

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div>
        <div className="flex items-center justify-between">
          <h4 className="font-editorial text-base font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
            {s.title}
          </h4>
          <span className="text-[10px] font-medium text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
            {t.howItWorks.illustrativeBadge}
          </span>
        </div>

        {/* Provider & Vehicle summary */}
        <div className="mt-2.5 rounded-xl border border-[#0B1F3A]/12 bg-white p-3 dark:border-[#FAF7F2]/12 dark:bg-[#102642]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] font-editorial text-sm font-semibold text-[#FAF7F2] dark:bg-[#F59E0B] dark:text-[#0B1F3A]">
              HM
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                {s.providerName}
              </p>
              <p className="truncate text-[11px] text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
                {s.vehicleLine}
              </p>
            </div>
          </div>
          <p className="mt-2 border-t border-[#0B1F3A]/8 pt-2 text-[11px] font-medium text-[#0F766E] dark:border-[#FAF7F2]/10 dark:text-[#2DD4BF]">
            {s.corridorLine}
          </p>
        </div>

        {/* Onboarding standards */}
        <div className="mt-3">
          <p className="mb-1.5 text-[10px] font-semibold tracking-wide text-[#0B1F3A]/60 uppercase dark:text-[#FAF7F2]/60">
            {s.standardsHeading}
          </p>
          <ul className="space-y-1.5">
            {s.standards.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] leading-snug text-[#0B1F3A]/85 dark:bg-[#071324] dark:text-[#FAF7F2]/85"
              >
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* School coordination card */}
        <div className="mt-2.5 rounded-xl border border-[#0F766E]/20 bg-[#F3ECE0] p-2.5 dark:border-[#2DD4BF]/25 dark:bg-[#102642]">
          <p className="text-[11px] font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
            {s.schoolSyncTitle}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#0B1F3A]/75 dark:text-[#FAF7F2]/75">
            {s.schoolSyncBody}
          </p>
        </div>
      </div>

      {/* Interactive connection action */}
      <button
        type="button"
        onClick={() => setRequested((prev) => !prev)}
        className={`flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
          requested
            ? 'bg-[#0F766E] text-white'
            : 'bg-[#0B1F3A] text-[#FAF7F2] hover:bg-[#132E52] dark:bg-[#F59E0B] dark:text-[#0B1F3A] dark:hover:bg-[#FBBF24]'
        }`}
      >
        {requested && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
        <span>{requested ? s.connectedAction : s.connectAction}</span>
      </button>
    </div>
  );
}
