import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AudienceRole } from '../i18n/translations';

export function ProductExperienceSection() {
  const { t } = useLanguage();
  const [activeRole, setActiveRole] = useState<AudienceRole>('parent');

  const activeTab =
    t.productExperience.tabs.find((tab) => tab.role === activeRole) ??
    t.productExperience.tabs[0];

  return (
    <section
      id="product-experience"
      className="border-t border-[#0B1F3A]/10 bg-[#FAF7F2] py-16 sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left editorial description + role switcher */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
              {t.productExperience.eyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl dark:text-[#FAF7F2]">
              {t.productExperience.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75 dark:text-[#FAF7F2]/75">
              {t.productExperience.intro}
            </p>

            <div
              className="mt-7 flex flex-col gap-2"
              role="tablist"
              aria-label={t.productExperience.eyebrow}
            >
              {t.productExperience.tabs.map((tab) => {
                const isActive = tab.role === activeRole;
                return (
                  <button
                    key={tab.role}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRole(tab.role)}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                      isActive
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-[#FAF7F2] dark:border-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#0B1F3A]'
                        : 'border-[#0B1F3A]/12 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/35 dark:border-[#FAF7F2]/12 dark:bg-[#0B1F3A] dark:text-[#FAF7F2] dark:hover:border-[#FAF7F2]/30'
                    }`}
                  >
                    <span className="text-sm font-semibold whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`text-xs ${
                        isActive
                          ? 'text-[#FAF7F2]/75 dark:text-[#0B1F3A]/75'
                          : 'text-[#0B1F3A]/55 dark:text-[#FAF7F2]/60'
                      }`}
                    >
                      {tab.screenTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#0B1F3A]/60 dark:text-[#FAF7F2]/60">
              {t.productExperience.disclaimer}
            </p>
          </div>

          {/* Right illustrative product mockup */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-lg rounded-2xl border border-[#0B1F3A]/15 bg-white p-5 sm:p-7 dark:border-[#FAF7F2]/12 dark:bg-[#0B1F3A]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0B1F3A]/10 pb-4 dark:border-[#FAF7F2]/12">
                <div>
                  <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                    {activeTab.screenSubtitle}
                  </p>
                  <h3 className="mt-0.5 font-editorial text-xl font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                    {activeTab.screenTitle}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#0B1F3A]/60 dark:text-[#FAF7F2]/60">
                  {activeTab.statusLabel}
                </span>
              </div>

              {/* Key schedule highlights */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                {activeTab.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#0B1F3A]/10 bg-[#FAF7F2] p-3.5 dark:border-[#FAF7F2]/12 dark:bg-[#102642]"
                  >
                    <p className="text-xs text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
                      {item.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0B1F3A] sm:text-base dark:text-[#FAF7F2]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Illustrative route timeline */}
              <div className="mt-6 space-y-4">
                {activeTab.timeline.map((event) => (
                  <div
                    key={`${event.time}-${event.title}`}
                    className="flex items-start gap-3.5 border-b border-[#0B1F3A]/8 pb-4 last:border-b-0 last:pb-0 dark:border-[#FAF7F2]/10"
                  >
                    <div className="mt-0.5 shrink-0">
                      {event.done ? (
                        <CheckCircle2
                          className="h-5 w-5 text-[#0F766E] dark:text-[#2DD4BF]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Clock
                          className="h-5 w-5 text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                          {event.title}
                        </p>
                        <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[#0B1F3A]/60 dark:text-[#FAF7F2]/60">
                          {event.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#0B1F3A]/70 dark:text-[#FAF7F2]/70">
                        {event.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
