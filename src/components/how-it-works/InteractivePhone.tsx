import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { PhoneScreen } from './PhoneScreen';

interface InteractivePhoneProps {
  activeStep: number;
  totalSteps: number;
  onSelectStep: (index: number) => void;
  onJoinWaitlist?: () => void;
}

export function InteractivePhone({
  activeStep,
  totalSteps,
  onSelectStep,
  onJoinWaitlist,
}: InteractivePhoneProps) {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const currentStep = t.howItWorks.steps[activeStep] ?? t.howItWorks.steps[0];
  const progress = ((activeStep + 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col items-center">
      {/* Progress bar & stage counter */}
      <div className="mb-4 w-full max-w-[356px]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            {currentStep.kicker}
          </span>
          <span className="font-mono font-medium tabular-nums text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
            {currentStep.number} / 0{totalSteps}
          </span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#0B1F3A]/10 dark:bg-[#FAF7F2]/15">
          <motion.div
            className="h-full rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
          />
        </div>
      </div>

      {/* Smartphone Chassis */}
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[356px]">
        {/* Subtle side hardware accents */}
        <div
          aria-hidden="true"
          className="absolute top-24 -left-1 h-10 w-1 rounded-l-sm bg-[#0B1F3A]/85 dark:bg-[#FAF7F2]/30"
        />
        <div
          aria-hidden="true"
          className="absolute top-38 -left-1 h-12 w-1 rounded-l-sm bg-[#0B1F3A]/85 dark:bg-[#FAF7F2]/30"
        />
        <div
          aria-hidden="true"
          className="absolute top-32 -right-1 h-14 w-1 rounded-r-sm bg-[#0B1F3A]/85 dark:bg-[#FAF7F2]/30"
        />

        {/* Outer device frame (outer radius 44px - padding 10px = inner radius 34px) */}
        <div className="rounded-[44px] border border-[#0B1F3A]/20 bg-[#0B1F3A] p-[10px] shadow-[0_24px_60px_-15px_rgba(11,31,58,0.28)] dark:border-[#FAF7F2]/20 dark:bg-[#050E1C] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
          <div className="h-[548px] overflow-hidden rounded-[34px] border border-[#FAF7F2]/10 bg-[#FAF7F2] dark:bg-[#0B1F3A] sm:h-[572px]">
            <PhoneScreen activeStep={activeStep} onJoinWaitlist={onJoinWaitlist} />
          </div>
        </div>
      </div>

      {/* Direct stage navigation controls (useful on mobile and for keyboard users) */}
      <div className="mt-5 flex w-full max-w-[356px] items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectStep(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
          aria-label={t.howItWorks.prevLabel}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#0B1F3A]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]/40 disabled:opacity-40 dark:border-[#FAF7F2]/15 dark:bg-[#102642] dark:text-[#FAF7F2] dark:hover:border-[#FAF7F2]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{t.howItWorks.prevLabel}</span>
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label={t.howItWorks.progressLabel}>
          {t.howItWorks.steps.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${t.howItWorks.progressLabel} ${step.number}: ${step.title}`}
                onClick={() => onSelectStep(index)}
                className={`min-h-[36px] min-w-[36px] rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                  isActive
                    ? 'bg-[#0B1F3A] text-[#FAF7F2] dark:bg-[#F59E0B] dark:text-[#0B1F3A]'
                    : 'bg-[#FAF7F2] text-[#0B1F3A]/65 hover:bg-[#F3ECE0] hover:text-[#0B1F3A] dark:bg-[#102642] dark:text-[#FAF7F2]/70 dark:hover:bg-[#132E52] dark:hover:text-[#FAF7F2]'
                }`}
              >
                {step.number}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectStep(Math.min(totalSteps - 1, activeStep + 1))}
          disabled={activeStep === totalSteps - 1}
          aria-label={t.howItWorks.nextLabel}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#0B1F3A]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]/40 disabled:opacity-40 dark:border-[#FAF7F2]/15 dark:bg-[#102642] dark:text-[#FAF7F2] dark:hover:border-[#FAF7F2]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
        >
          <span className="hidden sm:inline">{t.howItWorks.nextLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
