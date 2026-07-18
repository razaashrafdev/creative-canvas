import type { ReactNode } from "react";

export function SummaryCard({
  icon,
  label,
  value,
  trend,
}: {
  icon: ReactNode;
  label: string;
  value: string | number;
  trend?: { label: string; positive: boolean };
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:border-primary/60 hover:[box-shadow:var(--shadow-glow-soft)]">
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-border-strong bg-background text-primary">
          {icon}
        </div>
        {trend && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${
              trend.positive
                ? "bg-primary/15 text-primary"
                : "bg-destructive/15 text-destructive"
            }`}
          >
            {trend.label}
          </span>
        )}
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
