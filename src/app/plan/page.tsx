import WizardShell from "@/components/WizardShell";
import TripForm from "@/components/TripForm";

export default function PlanPage() {
  return (
    <WizardShell currentStep={1}>
      <TripForm />
    </WizardShell>
  );
}
