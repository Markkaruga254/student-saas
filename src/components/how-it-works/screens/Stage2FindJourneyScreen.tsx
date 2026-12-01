import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';

export function Stage2FindJourneyScreen() {
  const { t } = useLanguage();
  const s = t.howItWorks.screens.stage2;
  const [selectedRouteId, setSelectedRouteId] = useState(s.routes[0]?.id ?? 'corridor-a');

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <h4 className="font-editorial text-base font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
          {s.title}
        </h4>
        <span className="text-[10px] font-medium text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
          {t.howItWorks.illustrativeBadge}
        </span>
      </div>

      {/* Origin & Destination inputs */}
      <div className="space-y-2.5 rounded-xl border border-[#0B1F3A]/12 bg-white p-3 dark:border-[#FAF7F2]/12 dark:bg-[#102642]">
        <div className="flex items-start gap-2.5">
          <MapPin
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-[10px] font-medium text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
              {s.pickupLabel}
            </p>
            <p className="truncate text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
              {s.pickupValue}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 border-t border-[#0B1F3A]/8 pt-2.5 dark:border-[#FAF7F2]/10">
          <Navigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] font-medium text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
              {s.schoolLabel}
            </p>
            <p className="truncate text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
              {s.schoolValue}
            </p>
          </div>
        </div>
      </div>

      {/* Route options */}
      <div className="flex-1">
        <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#0B1F3A]/60 uppercase dark:text-[#FAF7F2]/60">
          {s.optionsHeading}
        </p>
        <div className="space-y-2.5">
          {s.routes.map((route) => {
            const isSelected = route.id === selectedRouteId;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelectedRouteId(route.id)}
                className={`w-full rounded-xl border p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                  isSelected
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-[#FAF7F2] dark:border-[#2DD4BF] dark:bg-[#102642]'
                    : 'border-[#0B1F3A]/12 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/30 dark:border-[#FAF7F2]/12 dark:bg-[#071324] dark:text-[#FAF7F2] dark:hover:border-[#FAF7F2]/30'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-xs font-semibold">{route.name}</p>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-medium tabular-nums ${
                      isSelected ? 'text-[#F59E0B]' : 'text-[#0F766E] dark:text-[#2DD4BF]'
                    }`}
                  >
                    {route.window}
                  </span>
                </div>
                <p
                  className={`mt-1 text-[11px] ${
                    isSelected
                      ? 'text-[#FAF7F2]/80'
                      : 'text-[#0B1F3A]/70 dark:text-[#FAF7F2]/70'
                  }`}
                >
                  {route.stops}
                </p>
                <p
                  className={`mt-1 text-[10px] ${
                    isSelected
                      ? 'text-[#FAF7F2]/65'
                      : 'text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55'
                  }`}
                >
                  {route.scheduleNote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
