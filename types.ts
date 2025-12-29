export enum Route {
  // Core
  COMMAND_CENTER = 'COMMAND_CENTER',
  EVENT_CENTER = 'EVENT_CENTER',
  LIVE_CAMERAS = 'LIVE_CAMERAS',
  TRAJECTORY = 'TRAJECTORY',
  ANALYTICS = 'ANALYTICS',
  
  // Apps
  PARKING_VIOLATIONS = 'PARKING_VIOLATIONS',
  DISPATCH_WORK_ORDERS = 'DISPATCH_WORK_ORDERS',
  ACCESS_VISITOR = 'ACCESS_VISITOR',
  
  // Ops / Admin
  ASSETS = 'ASSETS',
  ZONES = 'ZONES',
  ALGORITHMS = 'ALGORITHMS',
  CHANNELS = 'CHANNELS',
  INTEGRATIONS = 'INTEGRATIONS',
  USERS = 'USERS',
  QUALITY_SLA = 'QUALITY_SLA',
  DEPLOYMENT = 'DEPLOYMENT',
  ONBOARDING = 'ONBOARDING',
  SETTINGS = 'SETTINGS'
}

export type Category = 'CORE' | 'APPS' | 'OPS/ADMIN';

export interface NavItem {
  id: Route;
  label: string;
  icon: string;
  category: Category;
}

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type Status = 'NEW' | 'ASSIGNED' | 'RESOLVED' | 'ACKNOWLEDGED';
export type EventGroup = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: Status;
  group: EventGroup;
  time: string;
  location: string;
  zone: string;
  description: string;
}

export interface Camera {
  id: string;
  name: string;
  status: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  streamUrl: string;
  resolution: string;
  fps: number;
}
