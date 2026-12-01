import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { InteractivePhone } from './how-it-works/InteractivePhone';
import { JourneySteps } from './how-it-works/JourneySteps';

interface HowItWorksSectionProps {
  onOpenWaitlist?: () => void;
}

export function HowItWorksSection({ onOpenWaitlist }: HowItWorksSectionProps) {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const isProgrammaticScroll = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const elements = stepRefs.current.filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) {
          return;
        }

        // Find the intersecting entry closest to the upper-middle reading band
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const indexAttr = visible[0].target.getAttribute('data-step-index');
          const parsed = indexAttr ? Number.parseInt(indexAttr, 10) : NaN;
          if (!Number.isNaN(parsed)) {
            setActiveStep(parsed);
          }
        }
      },
      {
        rootMargin: '-32% 0px -38% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [t.howItWorks.steps.length]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleSelectStep = useCallback((index: number, shouldScrollToStep = false) => {
    setActiveStep(index);

    if (shouldScrollToStep && typeof window !== 'undefined') {
      const target = stepRefs.current[index];
      if (target) {
        isProgrammaticScroll.current = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (scrollTimerRef.current !== null) {
          window.clearTimeout(scrollTimerRef.current);
        }
        scrollTimerRef.current = window.setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 650);
      }
    }
  }, []);

  return (
    <section
      id="how-it-works"
      className="border-t border-[#0B1F3A]/10 bg-white py-16 sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#0B1F3A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl dark:text-[#FAF7F2]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75 sm:text-lg dark:text-[#FAF7F2]/75">
            {t.howItWorks.intro}
          </p>
        </div>

        {/* Two-column desktop layout (steps left, sticky phone right) & mobile-first phone showcase on top */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Interactive Smartphone Demonstration (top on mobile, sticky right column on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24">
            <InteractivePhone
              activeStep={activeStep}
              totalSteps={t.howItWorks.steps.length}
              onSelectStep={(idx) =>
                handleSelectStep(
                  idx,
                  typeof window !== 'undefined' && window.innerWidth >= 1024
                )
              }
              onJoinWaitlist={onOpenWaitlist}
            />
          </div>

          {/* Vertically stacked 5 stages */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <JourneySteps
              steps={t.howItWorks.steps}
              activeStep={activeStep}
              stepRefs={stepRefs}
              onSelectStep={(idx) => handleSelectStep(idx, false)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
