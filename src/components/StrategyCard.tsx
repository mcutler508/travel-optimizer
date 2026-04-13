import { Scenario } from "@/lib/types";

const BADGE_STYLES: Record<string, string> = {
  Baseline: "bg-slate-100 text-slate-600",
  Recommended: "bg-blue-100 text-blue-700",
  "Maximum Savings": "bg-amber-100 text-amber-700",
  "Potential Savings": "bg-green-100 text-green-700",
  "N/A": "bg-slate-100 text-slate-400",
};

const BORDER_STYLES: Record<string, string> = {
  Baseline: "border-slate-200",
  Recommended: "border-blue-500 ring-2 ring-blue-500/20",
  "Maximum Savings": "border-amber-400",
  "Potential Savings": "border-green-400",
  "N/A": "border-slate-200 opacity-60",
};

export default function StrategyCard({ scenario }: { scenario: Scenario }) {
  return (
    <div
      className={`rounded-xl border-2 bg-white p-6 flex flex-col ${
        BORDER_STYLES[scenario.badge] ?? "border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-slate-900">{scenario.label}</h3>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            BADGE_STYLES[scenario.badge] ?? "bg-slate-100 text-slate-600"
          }`}
        >
          {scenario.badge}
        </span>
      </div>

      <p className="text-sm text-slate-500 mb-4">{scenario.description}</p>

      <ul className="space-y-2 mb-6 flex-1">
        {scenario.strategies.map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
            <span className="text-blue-500 mt-0.5">&#8226;</span>
            {s}
          </li>
        ))}
      </ul>

      <div className="border-t border-slate-100 pt-4 mt-auto">
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-slate-500">Total cost</span>
          <span className="text-xl font-bold text-slate-900">
            ${scenario.totalCost.toLocaleString()}
          </span>
        </div>
        {scenario.savings > 0 && (
          <div className="flex justify-between items-baseline mt-1">
            <span className="text-sm text-green-600">Savings</span>
            <span className="text-lg font-bold text-green-600">
              -${scenario.savings.toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
