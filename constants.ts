import { Badge, LeaderboardEntry, User, UserRole, BenchmarkData } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Sprinter',
  email: 'alex@sport.ai',
  role: UserRole.ATHLETE,
  avatarUrl: 'https://picsum.photos/id/64/200/200',
  level: 12,
  xp: 2450,
  badges: [
    { id: 'b1', name: 'Early Riser', icon: '🌅', description: 'Completed a workout before 6 AM', unlockedAt: '2023-10-01' },
    { id: 'b2', name: 'Speed Demon', icon: '⚡', description: 'Surpassed 9m/s sprint speed', unlockedAt: '2023-11-15' },
  ]
};

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, athleteName: 'Sarah Connor', score: 985, country: 'USA', avatarUrl: 'https://picsum.photos/id/65/100/100', trend: 'UP' },
  { rank: 2, athleteName: 'John Smith', score: 972, country: 'UK', avatarUrl: 'https://picsum.photos/id/91/100/100', trend: 'STABLE' },
  { rank: 3, athleteName: 'Takeshi Kovacs', score: 950, country: 'JPN', avatarUrl: 'https://picsum.photos/id/177/100/100', trend: 'UP' },
  { rank: 4, athleteName: 'Maria Garcia', score: 930, country: 'ESP', avatarUrl: 'https://picsum.photos/id/338/100/100', trend: 'DOWN' },
  { rank: 5, athleteName: 'Alex Sprinter', score: 890, country: 'CAN', avatarUrl: 'https://picsum.photos/id/64/100/100', trend: 'UP' },
];

export const MOCK_BENCHMARKS: BenchmarkData[] = [
  { ageGroup: '18-21', gender: 'M', percentile90: 9.5, percentile50: 7.2, percentile10: 5.5, metric: 'Speed (m/s)' },
  { ageGroup: '18-21', gender: 'F', percentile90: 8.8, percentile50: 6.5, percentile10: 4.8, metric: 'Speed (m/s)' },
];

export const AVAILABLE_BADGES: Badge[] = [
  { id: 'b3', name: 'Form Perfect', icon: '🧘', description: '100% Clean reps in a session' },
  { id: 'b4', name: 'Marathoner', icon: '🏃', description: 'Logged 50km total distance' },
];