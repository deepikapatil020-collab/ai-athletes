export enum UserRole {
  ATHLETE = 'ATHLETE',
  COACH = 'COACH',
  SCOUT = 'SCOUT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  level: number;
  xp: number;
  badges: Badge[];
  // Demographics for benchmarking
  age?: number;
  gender?: 'M' | 'F' | 'O';
  sport?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
}

export interface TimelineSegment {
  id: string;
  startTime: number; // relative seconds
  endTime: number;
  type: 'REP' | 'JUMP' | 'SPRINT' | 'REST' | 'CHEAT';
  label: string;
  confidence: number;
}

export interface Assessment {
  id: string;
  date: string;
  type: 'SPRINT' | 'JUMP' | 'LIFT';
  status: 'PROCESSING' | 'COMPLETED';
  thumbnailUrl: string;
  score: number;
  reps?: number;
  speed?: number; // m/s
  height?: number; // cm
  cheatDetected: boolean;
  cheatConfidence?: number;
  issues?: string[];
  segments: TimelineSegment[]; // Auto-segmentation data
}

export interface BenchmarkData {
  ageGroup: string;
  gender: 'M' | 'F';
  percentile90: number;
  percentile50: number;
  percentile10: number;
  metric: string;
}

export interface LeaderboardEntry {
  rank: number;
  athleteName: string;
  score: number;
  country: string;
  avatarUrl: string;
  trend: 'UP' | 'DOWN' | 'STABLE';
}