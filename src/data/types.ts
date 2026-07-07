export type RiskLevel = "Low" | "Watch" | "Elevated" | "High" | "Critical";
export type NeutralizationStatus = "Completed" | "Maintenance Needed" | "Pending";
export type SignalStatus = "Strong" | "Medium" | "Weak" | "Offline";
export type SolarStatus = "Charging" | "Stable" | "Low Solar" | "Offline";

export interface ChartPoint {
  label: string;
  eggCount: number;
  average: number;
  riskScore?: number;
  climate?: number;
  neutralizationEvents?: number;
}

export interface Zone {
  id: string;
  name: string;
  area: string;
  riskScore: number;
  riskLevel: RiskLevel;
  eggVelocity: number;
  currentEggCount: number;
  aedesConfidence: number;
  wingbeatHz: number;
  temperature: number;
  humidity: number;
  rainfallAnomaly: number;
  hatchingAcceleration: string;
  predictionLeadDays: number;
  next3Days: RiskLevel;
  next7Days: RiskLevel;
  expectedAdultEmergence: string;
  recommendedAction: string;
  actionWindow: string;
  reasons: string[];
  linkedDeviceIds: string[];
  mapPosition: { x: number; y: number };
  historicalEggCounts: ChartPoint[];
}

export interface Device {
  id: string;
  location: string;
  zoneId: string;
  riskScore: number;
  battery: number;
  solarStatus: SolarStatus;
  loraSignal: SignalStatus;
  lastSync: string;
  lastSyncMinutes: number;
  eggCount: number;
  aedesConfidence: number;
  neutralizationStatus: NeutralizationStatus;
  cameraStatus: string;
  moistureBridgeStatus: string;
  electrodeContactStatus: string;
  adultEscapeMeshStatus: string;
  maintenanceAlert: string;
  coordinates: { x: number; y: number };
}

export interface DashboardSummary {
  vectorRiskScore: number;
  eggVelocity: number;
  predictionLeadDays: number;
  activeNodes: number;
  totalNodes: number;
  highPriorityBlocks: number;
}

export interface FleetSummary {
  activeNodes: number;
  lowBattery: number;
  offlineNodes: number;
  eggSurfaceReplacementNeeded: number;
  neutralizationCycleCompleted: number;
}
