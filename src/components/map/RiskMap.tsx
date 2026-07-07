import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Zone } from "../../data/types";

function riskShade(score: number) {
  if (score >= 88) return "bg-primary";
  if (score >= 80) return "bg-inverse-surface";
  if (score >= 70) return "bg-surface-tint";
  if (score >= 55) return "bg-outline-variant";
  return "bg-surface-container-high";
}

export function RiskMap({ zones, compact = false }: { zones: Zone[]; compact?: boolean }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<Zone | null>(null);

  return (
    <div className={`relative overflow-hidden rounded-lg border border-outline-variant map-grid ${compact ? "h-full min-h-[240px]" : "h-full min-h-[520px]"}`}>
      <div className="absolute left-[8%] top-[10%] h-[18%] w-[26%] rounded bg-white/70" />
      <div className="absolute left-[39%] top-[12%] h-[22%] w-[18%] rounded bg-white/60" />
      <div className="absolute left-[64%] top-[9%] h-[30%] w-[24%] rounded bg-white/70" />
      <div className="absolute left-[10%] top-[43%] h-[20%] w-[22%] rounded bg-white/65" />
      <div className="absolute left-[41%] top-[44%] h-[19%] w-[22%] rounded bg-white/70" />
      <div className="absolute left-[68%] top-[50%] h-[24%] w-[18%] rounded bg-white/55" />
      <div className="absolute left-[18%] top-[75%] h-[13%] w-[28%] rounded bg-white/65" />
      <div className="absolute left-[53%] top-[77%] h-[12%] w-[33%] rounded bg-white/60" />

      {zones.map((zone) => (
        <button
          key={zone.id}
          type="button"
          onClick={() => navigate(`/zones/${zone.id}`)}
          onMouseEnter={() => setHovered(zone)}
          onMouseLeave={() => setHovered(null)}
          className={`absolute z-20 rounded-full ${riskShade(zone.riskScore)} ${zone.riskScore >= 88 ? "h-4 w-4 ring-4 ring-primary/20" : "h-3 w-3"} transition-transform hover:scale-125 focus:outline-none focus:ring-4 focus:ring-primary/20`}
          style={{ left: `${zone.mapPosition.x}%`, top: `${zone.mapPosition.y}%` }}
          aria-label={`${zone.name}, Risk ${zone.riskScore}`}
        />
      ))}

      {hovered && (
        <div className="absolute z-30 w-64 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 premium-shadow" style={{ left: `min(${hovered.mapPosition.x + 3}%, calc(100% - 17rem))`, top: `min(${hovered.mapPosition.y + 4}%, calc(100% - 10rem))` }}>
          <p className="font-label text-on-surface-variant">{hovered.area}</p>
          <h4 className="mt-1 font-medium text-primary">{hovered.name}</h4>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <span className="text-on-surface-variant">Risk Score</span><span className="text-right font-data">{hovered.riskScore}</span>
            <span className="text-on-surface-variant">Egg Count</span><span className="text-right font-data">{hovered.currentEggCount}</span>
            <span className="text-on-surface-variant">Aedes Confidence</span><span className="text-right font-data">{hovered.aedesConfidence}%</span>
          </div>
          <p className="mt-3 text-sm text-on-surface-variant">{hovered.actionWindow}</p>
        </div>
      )}
    </div>
  );
}
