import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AudienceRole } from '../i18n/translations';

export function ProblemOpportunitySection() {
  const { t } = useLanguage();
  const [activeRole, setActiveRole] = useState<AudienceRole>('parent');

  const activePerspective =
    t.problemOpportunity.perspectives.find((p) => p.role === activeRole) ??
    t.problemOpportunity.perspectives[0];

  return (
    <section
      id="the-shift"
      className="border-t border-[#0B1F3A]/10 bg-[#FAF7F2] py-16 sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
              {t.problemOpportunity.eyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl dark:text-[#FAF7F2]">
              {t.problemOpportunity.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75 sm:text-lg dark:text-[#FAF7F2]/75">
              {t.problemOpportunity.intro}
            </p>
          </div>

          <div className="shrink-0">
            <span className="mb-2 block text-xs font-medium text-[#0B1F3A]/60 dark:text-[#FAF7F2]/60">
              {t.problemOpportunity.switchLabel}
            </span>
            <div
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[#0B1F3A]/10 bg-[#F3ECE0] p-1 dark:border-[#FAF7F2]/12 dark:bg-[#0B1F3A]"
              role="tablist"
              aria-label={t.problemOpportunity.switchLabel}
            >
              {t.problemOpportunity.perspectives.map((item) => {
                const isActive = item.role === activeRole;
                return (
                  <button
                    key={item.role}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRole(item.role)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                      isActive
                        ? 'bg-[#0B1F3A] text-[#FAF7F2] shadow-xs dark:bg-[#F59E0B] dark:text-[#0B1F3A]'
                        : 'text-[#0B1F3A]/75 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/75 dark:hover:text-[#FAF7F2]'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Today's Reality */}
          <div className="flex flex-col rounded-2xl border border-[#0B1F3A]/12 bg-white p-6 sm:p-9 dark:border-[#FAF7F2]/12 dark:bg-[#0B1F3A]">
            <p className="text-xs font-semibold tracking-wider text-[#0B1F3A]/55 uppercase dark:text-[#FAF7F2]/55">
              {t.problemOpportunity.todayKicker}
            </p>
            <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#0B1F3A] text-balance dark:text-[#FAF7F2]">
              {activePerspective.todayTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#0B1F3A]/75 dark:text-[#FAF7F2]/80">
              {activePerspective.todayBody}
            </p>
            <ul className="mt-6 space-y-3 border-t border-[#0B1F3A]/10 pt-5 dark:border-[#FAF7F2]/12">
              {activePerspective.todayDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#0B1F3A]/80 dark:text-[#FAF7F2]/80"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]/35 dark:bg-[#FAF7F2]/40"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connected Opportunity */}
          <div className="flex flex-col rounded-2xl border border-[#0F766E]/25 bg-[#0B1F3A] p-6 text-[#FAF7F2] sm:p-9 dark:border-[#2DD4BF]/25 dark:bg-[#102642]">
            <p className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              {t.problemOpportunity.shiftKicker}
            </p>
            <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#FAF7F2] text-balance">
              {activePerspective.shiftTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#FAF7F2]/85">
              {activePerspective.shiftBody}
            </p>
            <ul className="mt-6 space-y-3 border-t border-[#FAF7F2]/15 pt-5">
              {activePerspective.shiftDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#FAF7F2]/90"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
