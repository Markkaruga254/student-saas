import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface JourneyStepData {
  number: string;
  id: string;
  kicker: string;
  title: string;
  summary: string;
  detail: string;
  highlights: string[];
}

interface JourneyStepProps {
  step: JourneyStepData;
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
}

export const JourneyStep = forwardRef<HTMLElement, JourneyStepProps>(
  function JourneyStep({ step, index, isActive, onActivate }, ref) {
    const shouldReduceMotion = useReducedMotion();

    return (
      <motion.article
        ref={ref}
        data-step-index={index}
        aria-current={isActive ? 'step' : undefined}
        initial={shouldReduceMotion ? false : { opacity: 0.75, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
        }
        className="py-6 lg:flex lg:min-h-[54vh] lg:flex-col lg:justify-center lg:py-10"
      >
        <button
          type="button"
          onClick={() => onActivate(index)}
          className={`group w-full rounded-2xl border p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] sm:p-8 ${
            isActive
              ? 'border-[#0B1F3A]/20 bg-[#FAF7F2] dark:border-[#2DD4BF]/35 dark:bg-[#102642]'
              : 'border-[#0B1F3A]/8 bg-white hover:border-[#0B1F3A]/20 dark:border-[#FAF7F2]/10 dark:bg-[#071324] dark:hover:border-[#FAF7F2]/25'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className={`text-xs font-semibold tracking-wider uppercase transition-colors ${
                isActive
                  ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                  : 'text-[#0B1F3A]/50 dark:text-[#FAF7F2]/50'
              }`}
            >
              {step.kicker}
            </span>
            <span
              className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                isActive
                  ? 'text-[#0B1F3A] dark:text-[#F59E0B]'
                  : 'text-[#0B1F3A]/40 dark:text-[#FAF7F2]/40'
              }`}
            >
              {step.number}
            </span>
          </div>

          <h3
            className={`mt-3 font-editorial text-2xl font-semibold tracking-tight text-balance transition-colors sm:text-3xl ${
              isActive
                ? 'text-[#0B1F3A] dark:text-[#FAF7F2]'
                : 'text-[#0B1F3A]/75 group-hover:text-[#0B1F3A] dark:text-[#FAF7F2]/75 dark:group-hover:text-[#FAF7F2]'
            }`}
          >
            {step.title}
          </h3>

          <p
            className={`mt-3 text-base font-medium leading-relaxed transition-colors ${
              isActive
                ? 'text-[#0B1F3A]/90 dark:text-[#FAF7F2]/90'
                : 'text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65'
            }`}
          >
            {step.summary}
          </p>

          <p
            className={`mt-2.5 text-sm leading-relaxed transition-colors sm:text-base ${
              isActive
                ? 'text-[#0B1F3A]/75 dark:text-[#FAF7F2]/75'
                : 'text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55'
            }`}
          >
            {step.detail}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[#0B1F3A]/10 pt-4 dark:border-[#FAF7F2]/10">
            {step.highlights.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm ${
                  isActive
                    ? 'text-[#0B1F3A]/80 dark:text-[#FAF7F2]/80'
                    : 'text-[#0B1F3A]/55 dark:text-[#FAF7F2]/55'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#0D9488] dark:bg-[#2DD4BF]'
                      : 'bg-[#0B1F3A]/25 dark:bg-[#FAF7F2]/25'
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </button>
      </motion.article>
    );
  }
);
