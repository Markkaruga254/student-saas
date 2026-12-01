import type { MutableRefObject } from 'react';
import { JourneyStep, type JourneyStepData } from './JourneyStep';

interface JourneyStepsProps {
  steps: JourneyStepData[];
  activeStep: number;
  stepRefs: MutableRefObject<(HTMLElement | null)[]>;
  onSelectStep: (index: number) => void;
}

export function JourneySteps({
  steps,
  activeStep,
  stepRefs,
  onSelectStep,
}: JourneyStepsProps) {
  return (
    <div className="space-y-4 lg:space-y-2">
      {steps.map((step, index) => (
        <JourneyStep
          key={step.id}
          ref={(el) => {
            stepRefs.current[index] = el;
          }}
          step={step}
          index={index}
          isActive={activeStep === index}
          onActivate={onSelectStep}
        />
      ))}
    </div>
  );
}
