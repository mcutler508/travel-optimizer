import { Suspense } from "react";
import WizardShell from "@/components/WizardShell";
import PointsForm from "@/components/PointsForm";

export default function ProfilePage() {
  return (
    <WizardShell currentStep={3}>
      <Suspense
        fallback={
          <div className="animate-pulse h-96 bg-slate-100 rounded-xl" />
        }
      >
        <PointsForm />
      </Suspense>
    </WizardShell>
  );
}
