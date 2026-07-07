import { Link } from "react-router-dom";
import { aiInsight, climateSummary, dashboardSummary, dashboardTrend, zones } from "../data/mockData";
import { LineChart } from "../components/charts/LineChart";
import { RiskMap } from "../components/map/RiskMap";
import { Card, Icon, MetricBar } from "../components/ui/Primitives";

function KpiCard({ label, value, suffix, helper, priority = false }: { label: string; value: string; suffix?: string; helper?: string; priority?: boolean }) {
  return (
    <Card className={`relative flex min-h-36 flex-col gap-2 overflow-hidden p-5 ${priority ? "border-primary" : ""}`}>
      {priority && <div className="absolute right-0 top-0 h-16 w-16 rounded-bl-full bg-primary opacity-5" />}
      <span className={`font-label ${priority ? "text-primary" : "text-on-surface-variant"}`}>{label}</span>
      <div className="mt-1 flex items-end gap-2">
        <span className="text-[32px] font-semibold leading-10 text-primary">{value}</span>
        {suffix && <span className="mb-1 text-sm text-on-surface-variant">{suffix}</span>}
      </div>
      {label === "Vector Risk Score" && <MetricBar value={dashboardSummary.vectorRiskScore} className="bg-primary" />}
      {helper && <span className="font-label mt-auto flex items-center gap-1 text-on-surface-variant">{priority && <Icon name="warning" className="text-[14px]" />}{helper}</span>}
    </Card>
  );
}

export function CommandCenter() {
  const priorityZones = zones.slice().sort((a, b) => b.riskScore - a.riskScore).slice(0, 3);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-section-gap px-container-margin">
      <section className="grid grid-cols-2 gap-gutter md:grid-cols-5">
        <KpiCard label="Vector Risk Score" value={`${dashboardSummary.vectorRiskScore}`} suffix="/ 100" />
        <KpiCard label="Egg Velocity" value={`+${dashboardSummary.eggVelocity}%`} helper="This week" />
        <KpiCard label="Prediction Lead Time" value={`${dashboardSummary.predictionLeadDays}`} helper="Days" />
        <KpiCard label="Active Nodes" value={`${dashboardSummary.activeNodes}`} suffix={`/ ${dashboardSummary.totalNodes}`} />
        <KpiCard label="High-Priority Blocks" value={`${dashboardSummary.highPriorityBlocks}`} helper="Action Required" priority />
      </section>

      <section className="grid grid-cols-1 gap-container-margin lg:grid-cols-3">
        <Card className="flex h-[600px] flex-col overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-outline-variant bg-surface-bright p-4">
            <h3 className="text-xl font-medium">Block-Level Risk Topography</h3>
            <div className="hidden items-center gap-4 font-label text-on-surface-variant sm:flex">
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full border border-outline-variant bg-surface-container-high" />Low</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-surface-tint" />High</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-primary" />Critical</span>
            </div>
          </div>
          <div className="flex-1 bg-surface-container-low p-4">
            <RiskMap zones={zones} />
          </div>
        </Card>

        <div className="flex flex-col gap-element-gap">
          <h3 className="mb-2 text-xl font-medium">Today's Priority Zones</h3>
          {priorityZones.map((zone, index) => (
            <Link
              to={`/zones/${zone.id}`}
              key={zone.id}
              className={`relative overflow-hidden rounded-xl border bg-surface-container-lowest p-4 transition-shadow hover:premium-shadow ${index === 0 ? "border-primary" : "border-outline-variant"}`}
            >
              {index === 0 && <div className="absolute bottom-0 left-0 top-0 w-1 bg-primary" />}
              <div className="pl-2">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h4 className="text-xl font-medium">{zone.name}</h4>
                  <span className="rounded-full bg-surface-container-high px-2 py-1 text-sm text-primary font-data">Risk {zone.riskScore}</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                    <span className="font-label text-on-surface-variant">{index === 0 ? "Velocity" : index === 1 ? "Aedes Confidence" : "Trigger"}</span>
                    <span className="text-right font-medium">{index === 0 ? `+${zone.eggVelocity}%` : index === 1 ? `${zone.aedesConfidence}%` : "Humidity spike + egg count"}</span>
                  </div>
                  <div>
                    <span className="font-label mb-1 block text-on-surface-variant">Action Required</span>
                    <p>{index === 0 ? "Source reduction within 48h" : index === 1 ? "Drain inspection" : "Community alert"}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-container-margin lg:grid-cols-2">
        <LineChart data={dashboardTrend} title="Egg Velocity Trend (7-Day)" />
        <div className="flex flex-col gap-element-gap">
          <Card className="grid grid-cols-2 gap-4 p-6">
            <div className="col-span-2 mb-2"><h3 className="text-xl font-medium">Climate Trigger Panel</h3></div>
            <div className="border-b border-outline-variant pb-2"><span className="font-label mb-1 block text-on-surface-variant">Temperature</span><span className="text-xl font-medium">{climateSummary.temperature.toFixed(1)}&deg;C</span></div>
            <div className="border-b border-outline-variant pb-2"><span className="font-label mb-1 block text-on-surface-variant">Humidity</span><span className="text-xl font-medium">{climateSummary.humidity}%</span></div>
            <div className="pt-2"><span className="font-label mb-1 block text-on-surface-variant">Rainfall</span><span className="text-xl font-medium">+{climateSummary.rainfall}%</span></div>
            <div className="pt-2"><span className="font-label mb-1 block text-on-surface-variant">Hatching Rate</span><span className="text-xl font-medium text-primary">{climateSummary.hatchingRate}</span></div>
            <p className="col-span-2 border-t border-outline-variant pt-4 text-on-surface-variant">{climateSummary.interpretation}</p>
          </Card>
          <Card className="relative bg-surface-bright p-6">
            <Icon name="psychology" className="absolute right-6 top-6 text-outline" />
            <h4 className="font-label mb-3 text-on-surface-variant">AI Intelligence Insight</h4>
            <p className="max-w-[90%] leading-relaxed">{aiInsight}</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
