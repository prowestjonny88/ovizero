import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { RiskLevel, NeutralizationStatus } from "../../data/types";

export function Icon({ name, filled = false, className = "" }: { name: string; filled?: boolean; className?: string }) {
  return <span className={`material-symbols-outlined ${filled ? "icon-fill" : ""} ${className}`}>{name}</span>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-outline-variant bg-surface-container-lowest ${className}`}>{children}</div>;
}

export function Button({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-lg px-4 py-2 font-label transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="flex items-center gap-2 text-on-surface-variant">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 font-label text-primary outline-none transition-colors hover:bg-surface-container-low focus:border-primary"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <Icon name="search" className="absolute left-3 top-1/2 text-sm text-on-surface-variant -translate-y-1/2" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-outline-variant bg-surface px-9 py-2 text-sm text-on-surface outline-none transition-colors focus:border-primary"
      />
    </div>
  );
}

const riskClasses: Record<RiskLevel, string> = {
  Critical: "bg-primary text-on-primary border-primary",
  High: "bg-inverse-surface text-inverse-on-surface border-inverse-surface",
  Elevated: "bg-surface-tint text-on-primary border-surface-tint",
  Watch: "bg-surface-container-high text-primary border-outline-variant",
  Low: "bg-surface-container-low text-on-surface-variant border-outline-variant",
};

const neutralizationClasses: Record<NeutralizationStatus, string> = {
  Completed: "bg-secondary-container text-on-secondary-container border-secondary-container",
  "Maintenance Needed": "bg-surface-container-lowest text-primary border-outline",
  Pending: "bg-surface-container-high text-primary border-outline-variant",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 font-label text-[11px] ${riskClasses[level]}`}>{level}</span>;
}

export function StatusBadge({ status }: { status: NeutralizationStatus }) {
  return <span className={`inline-flex rounded px-2 py-1 font-label text-[11px] ${neutralizationClasses[status]}`}>{status}</span>;
}

export function MetricBar({ value, className = "bg-primary" }: { value: number; className?: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
      <div className={`h-full rounded-full ${className}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
