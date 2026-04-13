import { Suspense } from "react";
import WizardShell from "@/components/WizardShell";
import HowItWorks from "@/components/HowItWorks";

export default function HowItWorksPage() {
  return (
    <WizardShell currentStep={2}>
      <Suspense
        fallback={
          <div className="animate-pulse space-y-4">
            <div className="h-48 bg-slate-100 rounded-xl" />
            <div className="h-32 bg-slate-100 rounded-xl" />
          </div>
        }
      >
        <HowItWorks />
      </Suspense>
    </WizardShell>
  );
}
