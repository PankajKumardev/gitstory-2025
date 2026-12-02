export interface Language {
  name: string;
  color: string;
  percentage: number;
  count: number; // Used for calculation
}

export interface Repository {
  name: string;
  description: string;
  stars: number;
  language: string;
  topics: string[]; // Added topics for AI detection
  url: string;
}

export interface ProductivityData {
  hourlyEvents?: number[];
  timeOfDay: string; // "Morning", "Afternoon", "Evening", "Late Night"
  peakHour: number; // 0-23
}

export interface ContributionBreakdown {
  usesCalendarTotal?: boolean;
  commits: number;
  prs: number;
  issues: number;
  reviews: number;
}

export interface CommunityStats {
  followers: number;
  following: number;
  totalStars: number;
  publicRepos: number;
}

export interface GitStoryData {
  username: string;
  avatarUrl: string;
  year: number;
  totalCommits: number;
  longestStreak: number;
  busiestDay: string; // e.g., "Wednesdays"
  topLanguages: Language[];
  topRepo: Repository;
  topRepos: Repository[]; // Top 5 repos of the year
  velocityData: { isoDate: string; date: string; commits: number }[]; // For chart
  weekdayStats: number[]; // Array of 7 numbers (Sun-Sat)
  productivity: ProductivityData;
  roleNote?: string;
  archetype: string; // The calculated persona (e.g., "The Architect")
  contributionBreakdown: ContributionBreakdown;
  community: CommunityStats;
}

export enum SlideType {
  TITLE,
  VELOCITY,
  GRID,
  PEAK_MONTH,
  PEAK_DAY,
  COMPOSITION,
  ROUTINE,
  PRODUCTIVITY,
  COMMUNITY,
  LANGUAGES,
  TOP_REPOS,
  REPO,
  POSTER,
}
