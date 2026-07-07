import type { ChartPoint, DashboardSummary, Device, FleetSummary, Zone } from "./types";

const eggTrend: ChartPoint[] = [
  { label: "Mon", eggCount: 188, average: 170, riskScore: 72, climate: 68, neutralizationEvents: 16 },
  { label: "Tue", eggCount: 205, average: 181, riskScore: 75, climate: 70, neutralizationEvents: 18 },
  { label: "Wed", eggCount: 246, average: 193, riskScore: 78, climate: 76, neutralizationEvents: 20 },
  { label: "Thu", eggCount: 232, average: 204, riskScore: 79, climate: 74, neutralizationEvents: 19 },
  { label: "Fri", eggCount: 294, average: 221, riskScore: 82, climate: 80, neutralizationEvents: 24 },
  { label: "Sat", eggCount: 352, average: 248, riskScore: 85, climate: 84, neutralizationEvents: 27 },
  { label: "Sun", eggCount: 386, average: 276, riskScore: 86, climate: 88, neutralizationEvents: 31 },
];

const makeHistory = (base: number, rise: number): ChartPoint[] =>
  eggTrend.map((point, index) => ({
    ...point,
    eggCount: Math.round(base + index * rise + (index % 2 === 0 ? 4 : -3)),
    average: Math.round(base + index * (rise * 0.58)),
  }));

export const zones: Zone[] = [
  {
    id: "ppr-seri-anggerik",
    name: "PPR Seri Anggerik",
    area: "Kuala Lumpur",
    riskScore: 91,
    riskLevel: "Critical",
    eggVelocity: 48,
    currentEggCount: 127,
    aedesConfidence: 94,
    wingbeatHz: 497,
    temperature: 32.1,
    humidity: 84,
    rainfallAnomaly: 28,
    hatchingAcceleration: "High",
    predictionLeadDays: 18,
    next3Days: "Elevated",
    next7Days: "High",
    expectedAdultEmergence: "6-9 days",
    recommendedAction: "Inspect drains, remove stagnant containers, check waste collection points, and prioritize larval source reduction before the adult emergence window.",
    actionWindow: "within 48 hours",
    reasons: ["Egg count increased 48%", "Confirmed Aedes activity", "High humidity after rainfall"],
    linkedDeviceIds: ["OZ-041", "OZ-044", "OZ-061"],
    mapPosition: { x: 30, y: 20 },
    historicalEggCounts: makeHistory(66, 10),
  },
  {
    id: "block-c-taman-muda",
    name: "Block C, Taman Muda",
    area: "Taman Muda",
    riskScore: 87,
    riskLevel: "High",
    eggVelocity: 42,
    currentEggCount: 102,
    aedesConfidence: 96,
    wingbeatHz: 503,
    temperature: 31.7,
    humidity: 83,
    rainfallAnomaly: 24,
    hatchingAcceleration: "High",
    predictionLeadDays: 16,
    next3Days: "Elevated",
    next7Days: "High",
    expectedAdultEmergence: "7-10 days",
    recommendedAction: "Prioritize drain inspection, blocked culvert checks, and container removal across Block C service corridors.",
    actionWindow: "within 48 hours",
    reasons: ["Aedes confidence reached 96%", "Drain humidity remains elevated", "Egg counts are above seasonal baseline"],
    linkedDeviceIds: ["OZ-052", "OZ-056"],
    mapPosition: { x: 61, y: 45 },
    historicalEggCounts: makeHistory(54, 8),
  },
  {
    id: "market-zone-4",
    name: "Market Zone 4",
    area: "Petaling Jaya",
    riskScore: 82,
    riskLevel: "High",
    eggVelocity: 34,
    currentEggCount: 88,
    aedesConfidence: 91,
    wingbeatHz: 492,
    temperature: 31.3,
    humidity: 82,
    rainfallAnomaly: 22,
    hatchingAcceleration: "Elevated",
    predictionLeadDays: 15,
    next3Days: "Watch",
    next7Days: "High",
    expectedAdultEmergence: "8-11 days",
    recommendedAction: "Issue community alert, inspect wet-market waste points, and clear stagnant water around rear service lanes.",
    actionWindow: "within 72 hours",
    reasons: ["Humidity spike plus egg count rise", "Wet-market water retention points", "Recent rainfall pushed hatching rate upward"],
    linkedDeviceIds: ["OZ-018", "OZ-023"],
    mapPosition: { x: 20, y: 65 },
    historicalEggCounts: makeHistory(48, 7),
  },
  {
    id: "flat-sri-murni",
    name: "Flat Sri Murni",
    area: "Shah Alam",
    riskScore: 74,
    riskLevel: "Elevated",
    eggVelocity: 27,
    currentEggCount: 69,
    aedesConfidence: 89,
    wingbeatHz: 488,
    temperature: 30.9,
    humidity: 79,
    rainfallAnomaly: 18,
    hatchingAcceleration: "Elevated",
    predictionLeadDays: 14,
    next3Days: "Watch",
    next7Days: "Elevated",
    expectedAdultEmergence: "9-12 days",
    recommendedAction: "Service low-solar node, inspect ground-floor bins, and confirm moisture bridge readings.",
    actionWindow: "within 72 hours",
    reasons: ["Node battery is limiting sync frequency", "Egg count remains above baseline", "Weak LoRa signal delays confirmation"],
    linkedDeviceIds: ["OZ-077", "OZ-081"],
    mapPosition: { x: 75, y: 80 },
    historicalEggCounts: makeHistory(38, 5),
  },
  {
    id: "taman-melati-block-b",
    name: "Taman Melati Block B",
    area: "Kuala Lumpur",
    riskScore: 68,
    riskLevel: "Elevated",
    eggVelocity: 21,
    currentEggCount: 58,
    aedesConfidence: 86,
    wingbeatHz: 493,
    temperature: 30.8,
    humidity: 76,
    rainfallAnomaly: 14,
    hatchingAcceleration: "Moderate",
    predictionLeadDays: 13,
    next3Days: "Watch",
    next7Days: "Elevated",
    expectedAdultEmergence: "10-13 days",
    recommendedAction: "Continue egg surface replacement cycle and monitor the central courtyard drainage line.",
    actionWindow: "within 5 days",
    reasons: ["Moderate egg velocity", "Surface replacement due", "Humidity remains persistent"],
    linkedDeviceIds: ["OZ-066", "OZ-069"],
    mapPosition: { x: 82, y: 35 },
    historicalEggCounts: makeHistory(32, 4),
  },
  {
    id: "kampung-baru-selatan",
    name: "Kampung Baru Selatan",
    area: "Klang Valley",
    riskScore: 52,
    riskLevel: "Watch",
    eggVelocity: 12,
    currentEggCount: 36,
    aedesConfidence: 78,
    wingbeatHz: 486,
    temperature: 30.1,
    humidity: 72,
    rainfallAnomaly: 8,
    hatchingAcceleration: "Low",
    predictionLeadDays: 11,
    next3Days: "Low",
    next7Days: "Watch",
    expectedAdultEmergence: "12-15 days",
    recommendedAction: "Maintain surveillance cadence and check rain barrels after the next rainfall cycle.",
    actionWindow: "routine watch",
    reasons: ["Risk remains below high threshold", "Aedes confidence is moderate", "Climate trigger is stable"],
    linkedDeviceIds: ["OZ-093", "OZ-097"],
    mapPosition: { x: 46, y: 72 },
    historicalEggCounts: makeHistory(24, 2),
  },
];

export const devices: Device[] = [
  { id: "OZ-041", location: "PPR Seri Anggerik", zoneId: "ppr-seri-anggerik", riskScore: 91, battery: 86, solarStatus: "Charging", loraSignal: "Strong", lastSync: "4 min ago", lastSyncMinutes: 4, eggCount: 127, aedesConfidence: 94, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 30, y: 20 } },
  { id: "OZ-052", location: "Taman Muda Block C", zoneId: "block-c-taman-muda", riskScore: 87, battery: 73, solarStatus: "Charging", loraSignal: "Strong", lastSync: "8 min ago", lastSyncMinutes: 8, eggCount: 102, aedesConfidence: 96, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 61, y: 45 } },
  { id: "OZ-018", location: "Market Zone 4", zoneId: "market-zone-4", riskScore: 82, battery: 61, solarStatus: "Stable", loraSignal: "Medium", lastSync: "12 min ago", lastSyncMinutes: 12, eggCount: 88, aedesConfidence: 91, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 20, y: 65 } },
  { id: "OZ-077", location: "Flat Sri Murni", zoneId: "flat-sri-murni", riskScore: 74, battery: 22, solarStatus: "Low Solar", loraSignal: "Weak", lastSync: "31 min ago", lastSyncMinutes: 31, eggCount: 69, aedesConfidence: 89, neutralizationStatus: "Maintenance Needed", cameraStatus: "Active", moistureBridgeStatus: "Review", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "Solar check and moisture bridge review", coordinates: { x: 75, y: 80 } },
  { id: "OZ-044", location: "PPR Seri Anggerik East", zoneId: "ppr-seri-anggerik", riskScore: 88, battery: 79, solarStatus: "Charging", loraSignal: "Strong", lastSync: "6 min ago", lastSyncMinutes: 6, eggCount: 116, aedesConfidence: 92, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 36, y: 28 } },
  { id: "OZ-061", location: "PPR Seri Anggerik Drain Line", zoneId: "ppr-seri-anggerik", riskScore: 84, battery: 68, solarStatus: "Stable", loraSignal: "Medium", lastSync: "16 min ago", lastSyncMinutes: 16, eggCount: 97, aedesConfidence: 90, neutralizationStatus: "Pending", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "Cycle pending", coordinates: { x: 25, y: 34 } },
  { id: "OZ-056", location: "Taman Muda Service Lane", zoneId: "block-c-taman-muda", riskScore: 79, battery: 64, solarStatus: "Stable", loraSignal: "Medium", lastSync: "18 min ago", lastSyncMinutes: 18, eggCount: 78, aedesConfidence: 87, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 66, y: 52 } },
  { id: "OZ-023", location: "Market Zone 4 Rear Lane", zoneId: "market-zone-4", riskScore: 77, battery: 58, solarStatus: "Stable", loraSignal: "Medium", lastSync: "22 min ago", lastSyncMinutes: 22, eggCount: 73, aedesConfidence: 88, neutralizationStatus: "Pending", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "Review", adultEscapeMeshStatus: "Intact", maintenanceAlert: "Electrode contact review", coordinates: { x: 27, y: 70 } },
  { id: "OZ-081", location: "Flat Sri Murni Courtyard", zoneId: "flat-sri-murni", riskScore: 64, battery: 44, solarStatus: "Stable", loraSignal: "Weak", lastSync: "38 min ago", lastSyncMinutes: 38, eggCount: 52, aedesConfidence: 81, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "Signal watch", coordinates: { x: 80, y: 75 } },
  { id: "OZ-066", location: "Taman Melati Block B", zoneId: "taman-melati-block-b", riskScore: 68, battery: 57, solarStatus: "Stable", loraSignal: "Strong", lastSync: "14 min ago", lastSyncMinutes: 14, eggCount: 58, aedesConfidence: 86, neutralizationStatus: "Maintenance Needed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "Egg surface replacement needed", coordinates: { x: 82, y: 35 } },
  { id: "OZ-069", location: "Taman Melati Drainage B", zoneId: "taman-melati-block-b", riskScore: 62, battery: 49, solarStatus: "Stable", loraSignal: "Medium", lastSync: "26 min ago", lastSyncMinutes: 26, eggCount: 46, aedesConfidence: 82, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 88, y: 42 } },
  { id: "OZ-093", location: "Kampung Baru Selatan", zoneId: "kampung-baru-selatan", riskScore: 52, battery: 92, solarStatus: "Charging", loraSignal: "Strong", lastSync: "10 min ago", lastSyncMinutes: 10, eggCount: 36, aedesConfidence: 78, neutralizationStatus: "Completed", cameraStatus: "Active", moistureBridgeStatus: "OK", electrodeContactStatus: "OK", adultEscapeMeshStatus: "Intact", maintenanceAlert: "None", coordinates: { x: 46, y: 72 } },
  { id: "OZ-097", location: "Kampung Baru Rain Barrel", zoneId: "kampung-baru-selatan", riskScore: 47, battery: 18, solarStatus: "Low Solar", loraSignal: "Offline", lastSync: "3 hr ago", lastSyncMinutes: 180, eggCount: 29, aedesConfidence: 74, neutralizationStatus: "Maintenance Needed", cameraStatus: "Offline", moistureBridgeStatus: "Unknown", electrodeContactStatus: "Unknown", adultEscapeMeshStatus: "Review", maintenanceAlert: "Offline node and low battery", coordinates: { x: 52, y: 78 } },
];

export const dashboardSummary: DashboardSummary = {
  vectorRiskScore: 86,
  eggVelocity: 37,
  predictionLeadDays: 18,
  activeNodes: 142,
  totalNodes: 150,
  highPriorityBlocks: 12,
};

export const fleetSummary: FleetSummary = {
  activeNodes: 142,
  lowBattery: 6,
  offlineNodes: 3,
  eggSurfaceReplacementNeeded: 9,
  neutralizationCycleCompleted: 138,
};

export const dashboardTrend = eggTrend;

export const locations = ["Klang Valley", "Petaling Jaya", "Kuala Lumpur", "Shah Alam"];
export const dateRanges = ["Last 7 days", "Last 14 days", "Last 30 days"];

export const climateSummary = {
  temperature: 31.8,
  humidity: 82,
  rainfall: 22,
  hatchingRate: "Elevated",
  interpretation: "High humidity and recent rainfall are increasing egg survival probability in priority blocks.",
};

export const aiInsight =
  "Egg-stage warning detected in 12 blocks. Rising egg density, confirmed Aedes wingbeat activity, and high humidity suggest intervention is recommended within 48 hours.";

export function getZoneById(id: string | undefined) {
  return zones.find((zone) => zone.id === id);
}

export function getLinkedDevices(zoneId: string) {
  return devices.filter((device) => device.zoneId === zoneId);
}
