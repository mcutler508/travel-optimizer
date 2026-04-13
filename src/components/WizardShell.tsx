import ProgressBar from "./ProgressBar";

export default function WizardShell({
  currentStep,
  children,
}: {
  currentStep: number;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <a href="/" className="text-xl font-bold text-blue-600">
              TravelOptimizer
            </a>
          </div>
          <ProgressBar currentStep={currentStep} />
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
