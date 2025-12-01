export enum AppStep {
  AGREEMENT = 0,
  IDENTITY = 1,
  BIOMETRICS = 2,
  TRACKING = 3,
  DASHBOARD = 4
}

export interface UserProfile {
  heroName: string;
  realName: string;
  origin: string;
  powers: string;
  residence: string;
}

export interface CrisisEvent {
  id: string;
  title: string;
  location: string;
  severity: 'HIGH' | 'EXTREME' | 'CATASTROPHIC';
  description: string;
}