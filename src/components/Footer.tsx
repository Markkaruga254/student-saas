import { useLanguage } from '../i18n/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <footer className="border-t border-[#FAF7F2]/10 bg-[#08172B] py-12 text-[#FAF7F2] dark:bg-[#050E1C]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-editorial text-xl font-bold tracking-tight text-[#FAF7F2]"
            >
              SchoolRide
            </a>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#FAF7F2]/80">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-xs text-[#FAF7F2]/60">{t.footer.origin}</p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#FAF7F2]/60 uppercase">
              {t.footer.linksTitle}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#community" className="text-[#FAF7F2]/80 hover:text-[#FAF7F2]">
                  {t.nav.community}
                </a>
              </li>
              <li>
                <a href="#the-shift" className="text-[#FAF7F2]/80 hover:text-[#FAF7F2]">
                  {t.nav.journey}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-[#FAF7F2]/80 hover:text-[#FAF7F2]">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#trust" className="text-[#FAF7F2]/80 hover:text-[#FAF7F2]">
                  {t.nav.trust}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#FAF7F2]/60 uppercase">
                {t.footer.languageTitle}
              </p>
              <div className="mt-3 inline-flex rounded-lg border border-[#FAF7F2]/15 bg-[#0B1F3A] p-1">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    language === 'en'
                      ? 'bg-[#FAF7F2] text-[#0B1F3A]'
                      : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('sw')}
                  aria-pressed={language === 'sw'}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    language === 'sw'
                      ? 'bg-[#FAF7F2] text-[#0B1F3A]'
                      : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
                  }`}
                >
                  Kiswahili
                </button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#FAF7F2]/60 uppercase">
                {t.theme.label}
              </p>
              <ThemeToggle variant="darkFooter" />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#FAF7F2]/10 pt-6 text-xs text-[#FAF7F2]/55">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
