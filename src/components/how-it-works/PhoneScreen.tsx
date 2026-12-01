import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Stage1DiscoverScreen } from './screens/Stage1DiscoverScreen';
import { Stage2FindJourneyScreen } from './screens/Stage2FindJourneyScreen';
import { Stage3ConnectProviderScreen } from './screens/Stage3ConnectProviderScreen';
import { Stage4FollowJourneyScreen } from './screens/Stage4FollowJourneyScreen';
import { Stage5CommunityScreen } from './screens/Stage5CommunityScreen';

interface PhoneScreenProps {
  activeStep: number;
  onJoinWaitlist?: () => void;
}

export function PhoneScreen({ activeStep, onJoinWaitlist }: PhoneScreenProps) {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const stepMeta = t.howItWorks.steps[activeStep] ?? t.howItWorks.steps[0];

  const renderScreen = () => {
    switch (activeStep) {
      case 0:
        return <Stage1DiscoverScreen />;
      case 1:
        return <Stage2FindJourneyScreen />;
      case 2:
        return <Stage3ConnectProviderScreen />;
      case 3:
        return <Stage4FollowJourneyScreen />;
      case 4:
      default:
        return <Stage5CommunityScreen onJoinWaitlist={onJoinWaitlist} />;
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#FAF7F2] text-[#0B1F3A] dark:bg-[#0B1F3A] dark:text-[#FAF7F2]">
      {/* Mobile status bar + Dynamic Island / speaker */}
      <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-semibold text-[#0B1F3A]/75 dark:text-[#FAF7F2]/75">
        <span className="font-mono tabular-nums">07:05</span>
        <div
          aria-hidden="true"
          className="h-3.5 w-20 rounded-full bg-[#0B1F3A] dark:bg-[#050E1C]"
        />
        <span className="font-mono tabular-nums">
          {stepMeta.number}/05
        </span>
      </div>

      {/* Persistent SchoolRide app bar */}
      <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 px-4 py-2 dark:border-[#FAF7F2]/12">
        <span className="font-editorial text-sm font-bold tracking-tight text-[#0B1F3A] dark:text-[#FAF7F2]">
          SchoolRide
        </span>
        <span className="text-[10px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
          {t.howItWorks.progressLabel} {stepMeta.number}
        </span>
      </div>

      {/* Animated stage screen viewport */}
      <div className="relative flex-1 overflow-y-auto px-3.5 py-3.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={stepMeta.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
            }
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Home indicator bar */}
      <div className="flex justify-center pt-1 pb-2.5">
        <div
          aria-hidden="true"
          className="h-1 w-24 rounded-full bg-[#0B1F3A]/20 dark:bg-[#FAF7F2]/25"
        />
      </div>
    </div>
  );
}
