import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

export function PreferencesDock() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <aside
      aria-label={`${t.theme.label} & ${t.hero.languageLabel}`}
      className="fixed right-5 bottom-5 z-30 hidden items-center gap-2 rounded-xl border border-[#0B1F3A]/15 bg-[#FAF7F2]/95 p-1.5 shadow-[0_12px_30px_-10px_rgba(11,31,58,0.24)] backdrop-blur-md md:inline-flex dark:border-[#FAF7F2]/15 dark:bg-[#0B1F3A]/95 dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.65)]"
    >
      <div
        className="inline-flex items-center gap-0.5 rounded-lg border border-[#0B1F3A]/10 bg-[#F3ECE0] p-1 dark:border-[#FAF7F2]/15 dark:bg-[#071324]"
        role="group"
        aria-label={t.hero.languageLabel}
      >
        <Globe
          className="mr-1 ml-1.5 h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={() => setLanguage('en')}
          aria-pressed={language === 'en'}
          aria-label="English"
          className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
            language === 'en'
              ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
              : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage('sw')}
          aria-pressed={language === 'sw'}
          aria-label="Kiswahili"
          className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
            language === 'sw'
              ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
              : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
          }`}
        >
          SW
        </button>
      </div>

      <ThemeToggle />
    </aside>
  );
}
