import { useState } from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AudienceRole } from '../i18n/translations';

interface CommunitySectionProps {
  onSelectRole: (role: AudienceRole) => void;
}

export function CommunitySection({ onSelectRole }: CommunitySectionProps) {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="community"
      className="border-t border-[#0B1F3A]/10 bg-white py-16 sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#0B1F3A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
            {t.community.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl dark:text-[#FAF7F2]">
            {t.community.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75 sm:text-lg dark:text-[#FAF7F2]/75">
            {t.community.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {t.community.pathways.map((pathway) => {
            const hasFailed = failedImages[pathway.role];

            return (
              <article
                key={pathway.role}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0B1F3A]/10 bg-[#FAF7F2] dark:border-[#FAF7F2]/12 dark:bg-[#102642]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE0] dark:bg-[#071324]">
                  {!hasFailed ? (
                    <img
                      src={pathway.image}
                      alt={pathway.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pathway.role]: true }))
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#0F766E] p-6 text-center text-[#FAF7F2]">
                      <Users className="mb-2 h-8 w-8 opacity-80" aria-hidden="true" />
                      <span className="font-editorial text-lg font-medium">{pathway.kicker}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    {pathway.kicker}
                  </p>
                  <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#0B1F3A] text-balance sm:text-2xl dark:text-[#FAF7F2]">
                    {pathway.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B1F3A]/80 sm:text-base dark:text-[#FAF7F2]/80">
                    {pathway.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B1F3A]/70 dark:text-[#FAF7F2]/70">
                    {pathway.participation}
                  </p>

                  <div className="mt-auto pt-6">
                    <p className="border-t border-[#0B1F3A]/10 pt-4 text-xs text-[#0B1F3A]/65 dark:border-[#FAF7F2]/10 dark:text-[#FAF7F2]/65">
                      {pathway.honestNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectRole(pathway.role)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#0B1F3A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-[#FAF7F2] dark:border-[#FAF7F2]/20 dark:bg-[#0B1F3A] dark:text-[#FAF7F2] dark:hover:border-[#F59E0B] dark:hover:bg-[#F59E0B] dark:hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                    >
                      <span className="truncate">{pathway.cta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
