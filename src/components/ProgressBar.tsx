const STEPS = ["Trip Details", "How It Works", "Your Points", "Results"];

export default function ProgressBar({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-1 sm:gap-3 py-6 px-4">
      {STEPS.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <div key={label} className="flex items-center gap-1 sm:gap-3">
            {i > 0 && (
              <div
                className={`h-0.5 w-4 sm:w-8 ${
                  isCompleted ? "bg-blue-600" : "bg-slate-200"
                }`}
              />
            )}
            <div className="flex items-center gap-1.5">
              <div
                className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-xs sm:text-sm font-semibold ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : isCompleted
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-500"
                }`}
              >
                {isCompleted ? "\u2713" : stepNum}
              </div>
              <span
                className={`hidden md:inline text-xs sm:text-sm font-medium ${
                  isActive
                    ? "text-blue-600"
                    : isCompleted
                      ? "text-blue-600"
                      : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
