"use client";

export default function CardSelect({
  selected,
  onToggle,
  title,
  subtitle,
  children,
}: {
  selected: boolean;
  onToggle: () => void;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border-2 p-4 transition-colors cursor-pointer ${
        selected
          ? "border-blue-500 bg-blue-50"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
      onClick={onToggle}
    >
      <div className="flex items-center gap-3">
        <div
          className={`h-5 w-5 shrink-0 rounded border-2 flex items-center justify-center ${
            selected ? "border-blue-600 bg-blue-600" : "border-slate-300"
          }`}
        >
          {selected && (
            <span className="text-white text-xs font-bold">&#10003;</span>
          )}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{title}</p>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
      </div>

      {selected && children && (
        <div className="mt-4 pl-8" onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      )}
    </div>
  );
}
