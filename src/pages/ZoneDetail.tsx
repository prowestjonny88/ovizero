import { Link, useParams } from "react-router-dom";
import { getLinkedDevices, getZoneById, zones } from "../data/mockData";
import { LineChart } from "../components/charts/LineChart";
import { RiskMap } from "../components/map/RiskMap";
import { Card, Button, Icon, MetricBar, RiskBadge, StatusBadge } from "../components/ui/Primitives";

export function ZoneDetail() {
  const { zoneId } = useParams();
  const zone = getZoneById(zoneId);

  if (!zone) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-container-margin">
        <p className="font-label mb-3 text-on-surface-variant">Zone not found</p>
        <h1 className="mb-4 text-3xl font-semibold text-primary">This risk zone is not in the current OviZero model.</h1>
        <Link to="/command-center">
          <Button className="bg-primary text-on-primary">Back to Command Center</Button>
        </Link>
      </div>
    );
  }

  const linkedDevices = getLinkedDevices(zone.id);

  return (
    <div className="mx-auto w-full max-w-[1600px] px-container-margin">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <Link to="/command-center" className="flex items-center gap-1 font-label text-secondary transition-colors hover:text-primary">
              <Icon name="arrow_back" className="text-[16px]" /> Back to Zones
            </Link>
            <span className="rounded-full border border-outline-variant bg-surface-container-high px-2.5 py-0.5 font-label text-on-surface">Target Zone</span>
          </div>
          <h2 className="text-[32px] font-semibold leading-10 text-primary">{zone.name} Detail</h2>
        </div>
        <div className="text-left md:text-right">
          <p className="font-label mb-1 text-secondary">Status</p>
          <div className="flex items-center gap-2 md:justify-end">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-xl font-semibold">{zone.riskLevel === "Critical" ? "Active Escalation" : "Under Watch"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-container-margin xl:grid-cols-12">
        <div className="flex flex-col gap-container-margin xl:col-span-8">
          <div className="grid grid-cols-1 gap-container-margin md:grid-cols-2">
            <Card className="flex flex-col justify-between p-6">
              <div>
                <div className="mb-6 flex items-start justify-between">
                  <h3 className="font-label text-secondary">Composite Risk Score</h3>
                  <Icon name="warning" className="text-primary" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-semibold leading-[56px] text-primary">{zone.riskScore}</span>
                  <span className="text-xl text-secondary">/ 100</span>
                </div>
                <p className="mt-2 font-medium">{zone.riskLevel} Risk Level</p>
              </div>
              <div className="mt-8">
                <MetricBar value={zone.riskScore} />
                <div className="mt-2 flex justify-between text-xs text-secondary font-data">
                  <span>Baseline</span><span>Threshold</span><span className="font-bold text-primary">Current</span>
                </div>
              </div>
            </Card>

            <Card className="relative h-[260px] overflow-hidden p-2">
              <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-lowest/90 px-3 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="font-label">{linkedDevices.length} Traps Active</span>
              </div>
              <RiskMap zones={[zone, ...zones.filter((candidate) => candidate.id !== zone.id).slice(0, 2)]} compact />
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-container-margin md:grid-cols-2">
            <LineChart data={zone.historicalEggCounts} title="Ovitrap Egg Count (7D)" compact />
            <Card className="relative flex flex-col justify-center overflow-hidden bg-surface-bright p-6">
              <Icon name="pest_control" className="pointer-events-none absolute -right-12 -top-12 text-[140px] text-primary opacity-5" />
              <h3 className="font-label mb-6 text-secondary">Aedes Confirmation</h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between border-b border-outline-variant/50 pb-2"><span>Wingbeat Match</span><span className="font-semibold font-data">{zone.wingbeatHz} Hz</span></li>
                <li className="flex items-center justify-between border-b border-outline-variant/50 pb-2"><span>AI Confidence</span><span className="flex items-center gap-1 font-semibold font-data">{zone.aedesConfidence}% <Icon name="check_circle" className="text-[14px]" /></span></li>
                <li className="flex items-center justify-between"><span>Image Egg Count</span><span className="font-semibold font-data">{zone.currentEggCount} eggs</span></li>
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-container-margin md:grid-cols-2">
            <Card className="p-6">
              <h3 className="font-label mb-6 text-secondary">Micro-Climate Data</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                <div><p className="mb-1 text-xs text-secondary font-data">Temp</p><p className="text-xl font-medium">{zone.temperature.toFixed(1)}&deg;C</p></div>
                <div><p className="mb-1 text-xs text-secondary font-data">Humidity</p><p className="text-xl font-medium">{zone.humidity}%</p></div>
                <div><p className="mb-1 text-xs text-secondary font-data">Rainfall (48h)</p><p className="flex items-center gap-1 text-xl font-medium">+{zone.rainfallAnomaly}% <Icon name="arrow_upward" className="text-[16px]" /></p></div>
                <div><p className="mb-1 text-xs text-secondary font-data">Hatching Cond.</p><p className="text-xl font-semibold text-primary">{zone.hatchingAcceleration}</p></div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-label mb-6 text-secondary">Risk Horizon</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1 rounded border border-outline-variant/30 bg-surface-container-low p-3 text-center"><p className="font-label mb-1 text-secondary">Next 3 Days</p><p className="font-semibold">{zone.next3Days}</p></div>
                  <div className="flex-1 rounded border border-outline-variant/50 bg-surface-container-high p-3 text-center"><p className="font-label mb-1 text-secondary">Next 7 Days</p><p className="font-bold text-primary">{zone.next7Days}</p></div>
                </div>
                <div className="flex items-center justify-between rounded border border-outline-variant/30 bg-surface-bright p-3"><span className="text-secondary">Adult Emergence:</span><span className="font-semibold font-data">{zone.expectedAdultEmergence}</span></div>
                <div className="flex items-center justify-between px-1"><span className="font-medium text-primary">Required Action Window:</span><span className="flex items-center gap-1 font-bold text-primary font-data"><Icon name="timer" className="text-[16px]" /> {zone.actionWindow.replace("within ", "")}</span></div>
              </div>
            </Card>
          </div>
        </div>

        <aside className="flex flex-col gap-container-margin xl:col-span-4">
          <Card className="p-6">
            <h3 className="mb-6 flex items-center gap-2 text-xl font-medium"><Icon name="insights" /> Why this zone is rising</h3>
            <div className="relative ml-2 space-y-8 border-l border-outline-variant pl-6">
              {zone.reasons.map((reason) => (
                <div key={reason} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-surface-container-lowest bg-primary" />
                  <h4 className="mb-1 font-semibold">{reason}</h4>
                  <p className="text-on-surface-variant">Sensor, acoustic, and micro-climate data are converging above the local baseline for this block.</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="relative overflow-hidden rounded-xl bg-primary p-6 text-on-primary premium-shadow">
            <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-surface-container-lowest opacity-10" />
            <div className="mb-4 flex items-center gap-2"><Icon name="task_alt" /><h3 className="font-label font-semibold">Recommended Intervention</h3></div>
            <p className="mb-6 leading-relaxed opacity-90">{zone.recommendedAction}</p>
            <button className="flex w-full items-center justify-center gap-2 rounded bg-surface-container-lowest px-4 py-3 font-label font-semibold text-primary transition-colors hover:bg-surface-container-low">
              Deploy Field Team <Icon name="arrow_forward" className="text-[18px]" />
            </button>
          </div>

          <Card className="p-6">
            <h3 className="mb-4 text-xl font-medium">Linked Devices</h3>
            <div className="space-y-3">
              {linkedDevices.map((device) => (
                <Link key={device.id} to="/devices" className="block rounded-lg border border-outline-variant p-3 transition-colors hover:bg-surface-container-low">
                  <div className="mb-2 flex items-center justify-between"><span className="font-semibold font-data">{device.id}</span><RiskBadge level={zone.riskLevel} /></div>
                  <div className="mb-2 flex items-center justify-between text-sm text-on-surface-variant"><span>Battery {device.battery}%</span><span>{device.loraSignal}</span></div>
                  <StatusBadge status={device.neutralizationStatus} />
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
