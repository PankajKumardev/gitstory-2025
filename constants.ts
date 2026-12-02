import { STORY_YEAR, START_DATE } from "./lib/storyYear";
import { castDeveloper } from "./services/scoringAlgorithms";
import { GitStoryData } from "./types";

export const SLIDE_DURATION_MS = 6000; // 6 seconds per slide

const generateYearlyData = () => {
  const data = [];
  const startDate = new Date(START_DATE);
  
  for (let i = 0; i < 365; i++) {
    const currentDate = new Date(startDate);
    currentDate.setUTCDate(startDate.getUTCDate() + i);
    
    const dayOfWeek = currentDate.getUTCDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    let commitCount = 0;
    
    // Simulate realistic commit patterns
    if (isWeekend) {
       // Lower chance of commits on weekends
       commitCount = Math.random() > 0.8 ? Math.floor(Math.random() * 8) + 1 : 0;
    } else {
       // Regular weekday activity
       if (Math.random() > 0.15) {
         commitCount = Math.floor(Math.random() * 15) + 3; 
       }
       // Occasional "crunch time" spikes
       if (Math.random() > 0.96) {
         commitCount += Math.floor(Math.random() * 40) + 15;
       }
    }

    data.push({
      isoDate: currentDate.toISOString().slice(0, 10),
      date: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      commits: commitCount,
    });
  }
  return data;
};

const velocityData = generateYearlyData();
const totalCommits = velocityData.reduce((acc, curr) => acc + curr.commits, 0);

// Calculate realistic streak and weekday stats
let currentStreak = 0;
let maxStreak = 0;
const weekdayStats = [0, 0, 0, 0, 0, 0, 0];

velocityData.forEach((day, index) => {
    // Reconstruct date roughly for mock
    const date = new Date(START_DATE);
    date.setUTCDate(date.getUTCDate() + index);
    
    if (day.commits > 0) {
        weekdayStats[date.getUTCDay()] += day.commits;
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else {
        currentStreak = 0;
    }
});

const demo = {
  username: "creative-dev",
  avatarUrl: "https://picsum.photos/200/200",
  year: STORY_YEAR,
  totalCommits: totalCommits,
  longestStreak: maxStreak || 12,
  busiestDay: "Thursdays",
  topLanguages: [
    { name: "Python", color: "#3572A5", percentage: 55, count: 55 },
    { name: "Jupyter Notebook", color: "#DA5B0B", percentage: 25, count: 25 },
    { name: "Rust", color: "#DEA584", percentage: 20, count: 20 },
  ],
  topRepo: {
    name: "neuro-net-v2",
    description: "Distributed inference engine for LLMs on consumer hardware.",
    stars: 3420,
    language: "Python",
    topics: ["ai", "machine-learning", "inference"],
    url: "https://github.com/creative-dev/neuro-net-v2",
  },
  topRepos: [
    {
      name: "neuro-net-v2",
      description: "Distributed inference engine for LLMs on consumer hardware.",
      stars: 3420,
      language: "Python",
      topics: ["ai", "machine-learning", "inference"],
      url: "https://github.com/creative-dev/neuro-net-v2",
    },
    {
      name: "rust-gpu-compute",
      description: "High-performance GPU computing library written in Rust.",
      stars: 1850,
      language: "Rust",
      topics: ["rust", "gpu", "cuda"],
      url: "https://github.com/creative-dev/rust-gpu-compute",
    },
    {
      name: "ai-code-reviewer",
      description: "AI-powered code review assistant for GitHub PRs.",
      stars: 920,
      language: "TypeScript",
      topics: ["ai", "code-review", "github-action"],
      url: "https://github.com/creative-dev/ai-code-reviewer",
    },
    {
      name: "ml-notebooks",
      description: "Collection of machine learning experiments and tutorials.",
      stars: 540,
      language: "Jupyter Notebook",
      topics: ["machine-learning", "tutorials"],
      url: "https://github.com/creative-dev/ml-notebooks",
    },
    {
      name: "dotfiles",
      description: "Personal development environment configuration.",
      stars: 180,
      language: "Shell",
      topics: ["dotfiles", "config"],
      url: "https://github.com/creative-dev/dotfiles",
    },
  ],
  velocityData: velocityData,
  weekdayStats: weekdayStats,
  productivity: {
    timeOfDay: "Late Night",
    peakHour: 23,
    hourlyEvents: [16, 9, 5, 2, 0, 0, 1, 2, 3, 6, 8, 7, 4, 3, 6, 8, 5, 4, 7, 12, 16, 21, 26, 32],
  },
  contributionBreakdown: {
    commits: totalCommits,
    prs: 45,
    issues: 12,
    reviews: 8
  },
  community: {
    followers: 1204,
    following: 85,
    totalStars: 4500,
    publicRepos: 42
  }
};

export const MOCK_DATA: GitStoryData = { ...demo, ...castDeveloper(demo) };
