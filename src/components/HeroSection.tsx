import { useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

interface HeroSectionProps {
  onOpenWaitlist: () => void;
}

export function HeroSection({ onOpenWaitlist }: HeroSectionProps) {
  const { language, setLanguage, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#FAF7F2] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8 dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cinematic 16:9 Hero Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-[#0B1F3A]/10 bg-[#0B1F3A] dark:border-[#FAF7F2]/12">
          <div className="relative min-h-[500px] sm:min-h-[540px] lg:aspect-[16/9] lg:min-h-0">
            {!imgError ? (
              <img
                src="/src/assets/images/hero_coastal_commute_1796140235050.jpg"
                alt={t.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] via-[#103A4F] to-[#0F766E]"
              />
            )}

            {/* Measured contrast scrim ensuring >7:1 legibility for left-aligned editorial typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/95 via-[#0B1F3A]/75 to-[#0B1F3A]/25 lg:bg-gradient-to-r lg:from-[#0B1F3A]/92 lg:via-[#0B1F3A]/68 lg:to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:max-w-[56%] lg:justify-center lg:p-14">
              <p className="mb-3 text-xs font-medium tracking-wide text-[#FBBF24] sm:text-sm">
                <span>{t.hero.regionLine}</span>
                <span className="mx-2 text-[#FAF7F2]/45" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#FAF7F2]/90">{t.hero.audienceLine}</span>
              </p>

              <h1
                className="font-editorial text-[#FAF7F2] font-semibold tracking-tight leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.65rem)' }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FAF7F2]/90 sm:text-lg">
                {t.hero.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenWaitlist}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#FBBF24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#FAF7F2] underline decoration-[#FAF7F2]/45 underline-offset-4 transition-colors duration-150 hover:decoration-[#FAF7F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only quick theme & language strip below hero frame (desktop uses bottom-right PreferencesDock) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 md:hidden">
          <ThemeToggle />

          <div
            className="inline-flex items-center gap-1 rounded-lg border border-[#0B1F3A]/10 bg-[#F3ECE0] p-1 dark:border-[#FAF7F2]/15 dark:bg-[#0B1F3A]"
            role="group"
            aria-label={t.hero.languageLabel}
          >
            <Globe
              className="ml-2 mr-1 h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                language === 'en'
                  ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
                  : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('sw')}
              aria-pressed={language === 'sw'}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                language === 'sw'
                  ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
                  : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
              }`}
            >
              Kiswahili
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
