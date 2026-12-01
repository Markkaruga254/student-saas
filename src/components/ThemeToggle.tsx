import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

interface ThemeToggleProps {
  variant?: 'surface' | 'darkFooter';
}

export function ThemeToggle({ variant = 'surface' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  if (variant === 'darkFooter') {
    return (
      <div
        className="inline-flex rounded-lg border border-[#FAF7F2]/15 bg-[#0B1F3A] p-1"
        role="group"
        aria-label={t.theme.label}
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={theme === 'light'}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2DD4BF] ${
            theme === 'light'
              ? 'bg-[#FAF7F2] text-[#0B1F3A]'
              : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
          }`}
        >
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.theme.light}</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={theme === 'dark'}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2DD4BF] ${
            theme === 'dark'
              ? 'bg-[#FAF7F2] text-[#0B1F3A]'
              : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
          }`}
        >
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.theme.dark}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-lg border border-[#0B1F3A]/10 bg-[#F3ECE0] p-1 dark:border-[#FAF7F2]/15 dark:bg-[#0B1F3A]"
      role="group"
      aria-label={t.theme.label}
    >
      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
          theme === 'light'
            ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
            : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.theme.light}</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
          theme === 'dark'
            ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
            : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.theme.dark}</span>
      </button>
    </div>
  );
}
