import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CommandCenter } from "../pages/CommandCenter";
import { DeviceFleet } from "../pages/DeviceFleet";
import { ZoneDetail } from "../pages/ZoneDetail";
import { dashboardSummary, dateRanges, devices, locations, zones } from "../data/mockData";
import { Sidebar } from "../components/layout/Sidebar";
import { PageShell, Toast, Topbar } from "../components/layout/Topbar";
import { Icon } from "../components/ui/Primitives";

function titleForPath(pathname: string) {
  if (pathname.startsWith("/devices") || pathname.startsWith("/device-fleet")) return "Device Fleet Management";
  if (pathname.startsWith("/zones")) return "Priority Zone Intelligence";
  return "Vector Risk Command Center";
}

export default function App() {
  const routeLocation = useLocation();
  const [selectedLocation, setSelectedLocation] = useState("Klang Valley");
  const [dateRange, setDateRange] = useState("Last 7 days");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const topZones = useMemo(() => zones.slice().sort((a, b) => b.riskScore - a.riskScore).slice(0, 3), []);

  function exportReport() {
    const report = {
      title: "OviZero Vector Risk Report",
      generatedAt: new Date().toISOString(),
      location: selectedLocation,
      dateRange,
      overallVectorRiskScore: dashboardSummary.vectorRiskScore,
      highPriorityBlocks: dashboardSummary.highPriorityBlocks,
      topPriorityZones: topZones.map((zone) => ({
        name: zone.name,
        riskScore: zone.riskScore,
        riskLevel: zone.riskLevel,
        recommendedAction: zone.recommendedAction,
      })),
      recommendedActions: topZones.map((zone) => `${zone.name}: ${zone.actionWindow}`),
      deviceHealthSummary: {
        activeNodes: dashboardSummary.activeNodes,
        totalNodes: dashboardSummary.totalNodes,
        maintenanceNeeded: devices.filter((device) => device.neutralizationStatus === "Maintenance Needed").length,
        pendingNeutralization: devices.filter((device) => device.neutralizationStatus === "Pending").length,
      },
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ovizero-vector-risk-report-${selectedLocation.toLowerCase().replace(/\s+/g, "-")}.json`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setToast("Report exported");
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Sidebar onComingSoon={(label) => setToast(`${label} coming soon`)} />
      <Topbar
        title={titleForPath(routeLocation.pathname)}
        location={selectedLocation}
        locations={locations}
        dateRange={dateRange}
        dateRanges={dateRanges}
        onLocationChange={setSelectedLocation}
        onDateRangeChange={setDateRange}
        onExport={exportReport}
      />
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-outline-variant bg-surface-container-lowest px-4 md:hidden">
        <div>
          <h1 className="text-xl font-bold text-primary">OviZero</h1>
          <p className="font-label text-[10px] text-on-surface-variant">Risk Intelligence</p>
        </div>
        <button onClick={exportReport} className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 font-label text-on-primary">
          <Icon name="download" className="text-[16px]" /> Export
        </button>
      </div>
      <PageShell>
        <Routes>
          <Route path="/" element={<Navigate to="/command-center" replace />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/zones/:zoneId" element={<ZoneDetail />} />
          <Route path="/devices" element={<DeviceFleet />} />
          <Route path="/device-fleet" element={<DeviceFleet />} />
          <Route path="*" element={<Navigate to="/command-center" replace />} />
        </Routes>
      </PageShell>
      <Toast message={toast} />
    </div>
  );
}
