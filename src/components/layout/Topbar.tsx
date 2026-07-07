import type { ReactNode } from "react";
import { Button, Icon, Select } from "../ui/Primitives";

export function Topbar({
  title,
  location,
  locations,
  dateRange,
  dateRanges,
  onLocationChange,
  onDateRangeChange,
  onExport,
}: {
  title: string;
  location: string;
  locations: string[];
  dateRange: string;
  dateRanges: string[];
  onLocationChange: (value: string) => void;
  onDateRangeChange: (value: string) => void;
  onExport: () => void;
}) {
  return (
    <header className="fixed right-0 top-0 z-40 hidden h-16 w-full items-center justify-between border-b border-outline-variant bg-surface px-container-margin md:flex md:max-w-[calc(100%-16rem)]">
      <div className="flex min-w-0 items-center gap-4">
        <h2 className="truncate text-xl font-medium text-primary">{title}</h2>
        <div className="h-4 w-px bg-outline-variant" />
        <div className="flex items-center gap-1 text-on-surface-variant">
          <Icon name="location_on" className="text-sm" />
          <span className="font-label">{location}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Select label="Date range" value={dateRange} onChange={onDateRangeChange} options={dateRanges} />
        <Select label="Location" value={location} onChange={onLocationChange} options={locations} />
        <Button onClick={onExport} className="bg-primary text-on-primary hover:opacity-90">
          Export
        </Button>
      </div>
    </header>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen pb-section-gap pt-20 md:ml-64 md:pt-24">{children}</main>;
}

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 font-label text-primary premium-shadow">
      {message}
    </div>
  );
}
