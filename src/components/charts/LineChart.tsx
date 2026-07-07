import type { ChartPoint } from "../../data/types";

function pointsFor(data: ChartPoint[], key: "eggCount" | "average", width = 100, height = 100) {
  const values = data.map((point) => point[key]);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  return data
    .map((point, index) => {
      const x = data.length === 1 ? 0 : (index / (data.length - 1)) * width;
      const y = height - ((point[key] - min) / (max - min || 1)) * (height - 10) - 5;
      return `${x},${y}`;
    })
    .join(" ");
}

export function LineChart({ data, title, compact = false }: { data: ChartPoint[]; title: string; compact?: boolean }) {
  const max = Math.max(...data.map((point) => point.eggCount));
  const mid = Math.round(max / 2);

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-label text-secondary">{title}</h3>
        <div className="flex h-4 items-end gap-1" aria-hidden="true">
          <div className="w-1 bg-outline-variant" style={{ height: 8 }} />
          <div className="w-1 bg-outline-variant" style={{ height: 12 }} />
          <div className="w-1 bg-primary" style={{ height: 16 }} />
        </div>
      </div>
      <div className={compact ? "relative h-[140px]" : "relative h-48"}>
        <div className="absolute bottom-6 left-0 top-0 flex w-8 flex-col justify-between text-[10px] text-outline font-data">
          <span>{max}</span>
          <span>{mid}</span>
          <span>0</span>
        </div>
        <svg className="absolute bottom-6 left-8 right-0 top-0 h-[calc(100%-1.5rem)] w-[calc(100%-2rem)] overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100" role="img" aria-label={title}>
          <line x1="0" x2="100" y1="50" y2="50" stroke="#e2e2e2" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          <polyline points={pointsFor(data, "average")} fill="none" stroke="#7e7576" strokeDasharray="2 2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <polyline points={pointsFor(data, "eggCount")} fill="none" stroke="#000000" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="absolute bottom-0 left-8 right-0 flex justify-between text-[10px] text-outline font-data">
          {data.map((point) => (
            <span key={point.label}>{point.label}</span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-end gap-4 font-label text-on-surface-variant">
        <span className="flex items-center gap-2"><span className="h-0.5 w-3 bg-primary" />Daily Count</span>
        <span className="flex items-center gap-2"><span className="w-3 border-t border-dashed border-outline" />7-Day Avg</span>
      </div>
    </div>
  );
}
