import { useState } from 'react';
import { Bus, GraduationCap, Users } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';
import type { AudienceRole } from '../../../i18n/translations';

export function Stage1DiscoverScreen() {
  const { t } = useLanguage();
  const s = t.howItWorks.screens.stage1;
  const [highlightedRole, setHighlightedRole] = useState<AudienceRole>('parent');

  const roleIcons: Record<AudienceRole, typeof Users> = {
    parent: Users,
    school: GraduationCap,
    driver: Bus,
  };

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Welcome card */}
      <div className="rounded-xl bg-[#0B1F3A] p-4 text-[#FAF7F2] dark:bg-[#102642]">
        <p className="text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
          {s.greeting}
        </p>
        <h4 className="mt-1 font-editorial text-lg font-semibold leading-snug text-[#FAF7F2]">
          {s.headline}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/80">{s.subtext}</p>
      </div>

      {/* Interactive role entry points */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#0B1F3A]/60 uppercase dark:text-[#FAF7F2]/60">
          {s.chooseRole}
        </p>
        <div className="space-y-2">
          {s.roles.map((item) => {
            const Icon = roleIcons[item.role];
            const isSelected = highlightedRole === item.role;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => setHighlightedRole(item.role)}
                className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                  isSelected
                    ? 'border-[#0F766E] bg-white shadow-xs dark:border-[#2DD4BF] dark:bg-[#102642]'
                    : 'border-[#0B1F3A]/10 bg-white/70 hover:bg-white dark:border-[#FAF7F2]/12 dark:bg-[#071324] dark:hover:bg-[#102642]'
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? 'bg-[#0D9488] text-white'
                      : 'bg-[#F3ECE0] text-[#0B1F3A] dark:bg-[#132E52] dark:text-[#FAF7F2]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                    {item.title}
                  </p>
                  <p className="truncate text-[11px] text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-center text-[10px] text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
        {s.footerHint}
      </p>
    </div>
  );
}
