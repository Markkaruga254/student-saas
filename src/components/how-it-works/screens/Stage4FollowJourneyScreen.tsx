import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../../i18n/LanguageContext';

export function Stage4FollowJourneyScreen() {
  const { t } = useLanguage();
  const s = t.howItWorks.screens.stage4;
  const [activeIndex, setActiveIndex] = useState(2);
  const shouldReduceMotion = useReducedMotion();

  const currentState = s.states[activeIndex] ?? s.states[0];
  const progressRatio = (activeIndex + 1) / s.states.length;

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-editorial text-base font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
            {s.title}
          </h4>
          <span className="font-mono text-[11px] font-medium tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
            {currentState.time}
          </span>
        </div>
        <p className="text-[11px] text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
          {s.corridorSubtitle}
        </p>

        {/* Active milestone card */}
        <div className="mt-3 rounded-xl bg-[#0B1F3A] p-3.5 text-[#FAF7F2] dark:bg-[#102642]">
          <p className="text-[10px] font-semibold tracking-wider text-[#F59E0B] uppercase">
            {s.statusPrefix} · {currentState.label}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#FAF7F2]">{currentState.summary}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#FAF7F2]/75">
            {currentState.detail}
          </p>

          <div className="mt-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#FAF7F2]/15">
              <motion.div
                className="h-full rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                style={{ transformOrigin: 'left center' }}
              />
            </div>
          </div>
        </div>

        {/* Interactive 4-state selector */}
        <div className="mt-3 space-y-1.5">
          {s.states.map((st, idx) => {
            const isPassed = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] ${
                  isCurrent
                    ? 'border-[#0F766E] bg-white dark:border-[#2DD4BF] dark:bg-[#102642]'
                    : 'border-[#0B1F3A]/10 bg-white/70 hover:bg-white dark:border-[#FAF7F2]/10 dark:bg-[#071324] dark:hover:bg-[#102642]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      isCurrent
                        ? 'bg-[#F59E0B]'
                        : isPassed
                          ? 'bg-[#0F766E] dark:bg-[#2DD4BF]'
                          : 'bg-[#0B1F3A]/20 dark:bg-[#FAF7F2]/25'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate text-xs font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                    {st.label}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#0B1F3A]/60 dark:text-[#FAF7F2]/60">
                  {st.time}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-center text-[10px] leading-snug text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55">
        {s.disclaimer}
      </p>
    </div>
  );
}
