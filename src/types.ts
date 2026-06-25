export type VehicleStatus = 'Normal' | 'Stolen' | 'Violation';
export type VehicleType = 'Bike' | 'Car' | 'Truck';
export type ViewType = 'dashboard' | 'surveillance' | 'alerts' | 'intelligence' | 'analytics';

export interface Alert {
  id: string;
  type: 'Stolen' | 'Speed' | 'Accident';
  licensePlate: string;
  cameraId: string;
  location: string;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
}

export interface Vehicle {
  id: string;
  type: VehicleType;
  licensePlate: string;
  speed: number;
  location: string;
  status: VehicleStatus;
  lastDetected: string;
  coordinates: { x: number; y: number };
}

export interface Camera {
  id: string;
  location: string;
  coordinates: { x: number; y: number };
  status: 'active' | 'inactive';
}

export interface Stats {
  totalDetected: number;
  totalViolations: number;
  stolenDetected: number;
  accidentsDetected: number;
  hourlyData: { time: string; count: number }[];
}
