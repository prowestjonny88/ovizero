import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { devices, fleetSummary, getZoneById } from "../data/mockData";
import type { Device, NeutralizationStatus, SignalStatus } from "../data/types";
import { Card, Icon, MetricBar, SearchInput, StatusBadge } from "../components/ui/Primitives";

type SortKey = "riskScore" | "battery" | "lastSyncMinutes" | "eggCount" | "aedesConfidence";

const neutralizationOptions = ["All", "Completed", "Maintenance Needed", "Pending"];
const signalOptions = ["All", "Strong", "Medium", "Weak", "Offline"];
const sortOptions: { label: string; value: SortKey }[] = [
  { label: "Risk Score", value: "riskScore" },
  { label: "Battery", value: "battery" },
  { label: "Last Sync", value: "lastSyncMinutes" },
  { label: "Egg Count", value: "eggCount" },
  { label: "Aedes Confidence", value: "aedesConfidence" },
];

function OverviewCard({ label, value, icon, muted = false }: { label: string; value: number; icon: string; muted?: boolean }) {
  return (
    <Card className="premium-shadow flex min-h-32 flex-col justify-between p-4">
      <div className="mb-2 flex items-center justify-between text-on-surface-variant">
        <span className="font-label truncate">{label}</span>
        <Icon name={icon} className="text-lg" />
      </div>
      <div className={`text-3xl font-semibold ${muted ? "text-outline" : "text-primary"}`}>{value}</div>
      {label === "Active Nodes" && <MetricBar value={95} />}
    </Card>
  );
}

function DeviceDetailPanel({ device }: { device: Device }) {
  const zone = getZoneById(device.zoneId);
  const solarCopy = device.solarStatus === "Charging" ? "Solar charging active" : device.solarStatus === "Low Solar" ? "Solar input low" : "Solar stable";

  return (
    <aside className="flex h-[600px] w-full flex-shrink-0 flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest premium-shadow lg:sticky lg:top-24 lg:w-80">
      <div className="flex items-start justify-between border-b border-outline-variant bg-surface px-5 py-4">
        <div>
          <div className="mb-1 flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" /><h3 className="text-xl font-medium">{device.id}</h3></div>
          <Link to={`/zones/${device.zoneId}`} className="text-sm text-on-surface-variant hover:text-primary">{zone?.name ?? device.location}</Link>
        </div>
        <Icon name="more_vert" className="text-[20px] text-secondary" />
      </div>

      <div className="grid grid-cols-2 gap-px border-b border-outline-variant bg-outline-variant">
        <div className="bg-surface-container-lowest p-4 text-center"><Icon name="sync" className="mb-1 text-[20px] text-outline" /><p className="text-sm font-medium font-data">{device.lastSync}</p><p className="font-label mt-1 text-[10px] text-on-surface-variant">Last Sync</p></div>
        <div className="bg-surface-container-lowest p-4 text-center"><Icon name="signal_cellular_alt" className="mb-1 text-[20px] text-outline" /><p className="text-sm font-medium font-data">{device.loraSignal}</p><p className="font-label mt-1 text-[10px] text-on-surface-variant">LoRa Signal</p></div>
        <div className="bg-surface-container-lowest p-4 text-center"><Icon name="pest_control" className="mb-1 text-[20px] text-outline" /><p className="text-sm font-medium font-data">{device.eggCount}</p><p className="font-label mt-1 text-[10px] text-on-surface-variant">Egg Count</p></div>
        <div className="bg-surface-container-lowest p-4 text-center"><Icon name="biotech" className="mb-1 text-[20px] text-outline" /><p className="text-sm font-medium font-data">{device.aedesConfidence}%</p><p className="font-label mt-1 text-[10px] text-on-surface-variant">Aedes Conf.</p></div>
      </div>

      <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-5">
        <h4 className="font-label mb-2 text-on-surface-variant">Hardware Diagnostics</h4>
        {[
          ["battery_charging_full", "Battery", `${device.battery}% / ${device.solarStatus}`],
          ["solar_power", "Solar Cell", solarCopy],
          ["videocam", "Camera", device.cameraStatus],
          ["water_drop", "Moisture Bridge", device.moistureBridgeStatus],
          ["electrical_services", "Electrode Contact", device.electrodeContactStatus],
          ["grid_view", "Adult Escape Mesh", device.adultEscapeMeshStatus],
        ].map(([icon, label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3"><Icon name={icon} className="text-[18px] text-primary" /><span className="text-sm">{label}</span></div>
            <span className="rounded bg-surface-container-high px-2 py-0.5 text-xs font-data text-primary">{value}</span>
          </div>
        ))}
        <div className="border-t border-outline-variant pt-4">
          <div className="rounded-lg border border-outline-variant bg-surface p-3">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary"><Icon name="bolt" className="text-[18px]" />Egg Neutralization Cycle</div>
            <p className="text-xs text-on-surface-variant">{device.neutralizationStatus === "Completed" ? "Last cycle completed successfully 14 mins ago. Surface tension reset." : device.maintenanceAlert}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant bg-surface-container-lowest p-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-primary bg-surface px-4 py-2.5 font-label text-primary transition-colors hover:bg-primary hover:text-on-primary">
          <Icon name="terminal" className="text-[18px]" /> Remote Diagnostics
        </button>
      </div>
    </aside>
  );
}

export function DeviceFleet() {
  const [search, setSearch] = useState("");
  const [neutralization, setNeutralization] = useState("All");
  const [signal, setSignal] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [selectedId, setSelectedId] = useState("OZ-041");

  const filteredDevices = useMemo(() => {
    return devices
      .filter((device) => `${device.id} ${device.location}`.toLowerCase().includes(search.toLowerCase()))
      .filter((device) => neutralization === "All" || device.neutralizationStatus === (neutralization as NeutralizationStatus))
      .filter((device) => signal === "All" || device.loraSignal === (signal as SignalStatus))
      .slice()
      .sort((a, b) => (sortKey === "lastSyncMinutes" ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]));
  }, [search, neutralization, signal, sortKey]);

  const selected = devices.find((device) => device.id === selectedId) ?? filteredDevices[0] ?? devices[0];

  return (
    <div className="px-container-margin">
      <div className="mb-section-gap grid grid-cols-2 gap-4 md:grid-cols-5">
        <OverviewCard label="Active Nodes" value={fleetSummary.activeNodes} icon="hub" />
        <OverviewCard label="Low Battery" value={fleetSummary.lowBattery} icon="battery_alert" />
        <OverviewCard label="Offline Nodes" value={fleetSummary.offlineNodes} icon="wifi_off" muted />
        <OverviewCard label="Egg Surface Replacement Needed" value={fleetSummary.eggSurfaceReplacementNeeded} icon="cleaning_services" />
        <OverviewCard label="Neutralization Cycle Completed" value={fleetSummary.neutralizationCycleCompleted} icon="check_circle" />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Card className="flex-1 overflow-hidden premium-shadow">
          <div className="flex flex-col gap-3 border-b border-outline-variant bg-surface-bright px-6 py-4 xl:flex-row xl:items-center xl:justify-between">
            <h3 className="text-xl font-medium">Node Roster</h3>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
              <SearchInput value={search} onChange={setSearch} placeholder="Search nodes..." />
              <select value={neutralization} onChange={(event) => setNeutralization(event.target.value)} className="rounded-lg border border-outline-variant bg-surface px-3 py-2 text-sm outline-none focus:border-primary">
                {neutralizationOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <select value={signal} onChange={(event) => setSignal(event.target.value)} className="rounded-lg border border-outline-variant bg-surface px-3 py-2 text-sm outline-none focus:border-primary">
                {signalOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <select value={sortKey} onChange={(event) => setSortKey(event.target.value as SortKey)} className="rounded-lg border border-outline-variant bg-surface px-3 py-2 text-sm outline-none focus:border-primary">
                {sortOptions.map((option) => <option key={option.value} value={option.value}>Sort: {option.label}</option>)}
              </select>
            </div>
          </div>
          <div className="scrollbar-thin overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-lowest">
                  {['Node ID','Location','Risk Score','Battery','Solar Status','LoRa Signal','Last Sync','Egg Count','Aedes Confidence','Neutralization Status'].map((heading) => (
                    <th key={heading} className="whitespace-nowrap px-6 py-3 font-label text-on-surface-variant">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-on-surface font-data">
                {filteredDevices.map((device) => (
                  <tr key={device.id} tabIndex={0} onClick={() => setSelectedId(device.id)} onKeyDown={(event) => event.key === "Enter" && setSelectedId(device.id)} className={`cursor-pointer border-l-2 transition-colors hover:bg-surface-container-low ${selected.id === device.id ? "border-l-primary bg-surface" : "border-l-transparent"}`}>
                    <td className="whitespace-nowrap px-6 py-4 font-medium">{device.id}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-on-surface-variant font-sans"><Link to={`/zones/${device.zoneId}`} className="hover:text-primary">{device.location}</Link></td>
                    <td className="whitespace-nowrap px-6 py-4"><div className="flex items-center gap-2"><div className="h-1.5 w-8 overflow-hidden rounded-full bg-surface-variant"><div className="h-full rounded-full bg-primary" style={{ width: `${device.riskScore}%` }} /></div><span className="text-xs">{device.riskScore}</span></div></td>
                    <td className="whitespace-nowrap px-6 py-4"><div className="flex items-center gap-1.5"><Icon name={device.battery < 25 ? "battery_alert" : "battery_charging_full"} className="text-[16px] text-primary" /><span>{device.battery}%</span></div></td>
                    <td className="whitespace-nowrap px-6 py-4">{device.solarStatus}</td>
                    <td className="whitespace-nowrap px-6 py-4">{device.loraSignal}</td>
                    <td className="whitespace-nowrap px-6 py-4">{device.lastSync}</td>
                    <td className="whitespace-nowrap px-6 py-4">{device.eggCount}</td>
                    <td className="whitespace-nowrap px-6 py-4">{device.aedesConfidence}%</td>
                    <td className="whitespace-nowrap px-6 py-4"><StatusBadge status={device.neutralizationStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <DeviceDetailPanel device={selected} />
      </div>
    </div>
  );
}
