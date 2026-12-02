import type { GitStoryData, ProductivityData } from '../types';
import { isInStoryYear } from "../lib/storyYear";
export const SCORING_CONFIG = {
  language: {
    baseWeight: 1,           
    recentActivityBonus: 1,  
    diversityThreshold: 3,   
    diversityBonus: 0.5,     
  },
  
  repo: {
    stars: {
      maxPoints: 35,      
      logMultiplier: 12,
    },
    forks: {
      maxPoints: 20,      
      logMultiplier: 6,
    },
    recency: {
      maxPoints: 0,      
    },
    originalWork: 20,    
    hasDescription: 2,   
    hasTopics: 2,       
    hasLanguage: 3,
    watchersMultiplier: 0.5,
    watchersMax: 5,
    archivedPenalty: -20,
    sizeLogMultiplier: 3,
    sizeMaxPoints: 15,
    openIssuesLogMultiplier: 4,
    openIssuesMaxPoints: 8,
    createdInStoryYearBonus: 10,
  }
};

interface LanguageScore {
  name: string;
  weight: number;
  repoCount: number;
  recentCount: number;
}

export function calculateLanguageScores(repos: any[]): Map<string, LanguageScore> {
  const langMap = new Map<string, LanguageScore>();
  const { baseWeight, recentActivityBonus, diversityThreshold, diversityBonus } = SCORING_CONFIG.language;
  
  repos.forEach((repo) => {
    if (repo.fork) return;
    
    if (!repo.language) return;
    
    const lang = repo.language;
    const isActiveInStoryYear = isInStoryYear(repo.pushed_at);
    
    if (!langMap.has(lang)) {
      langMap.set(lang, {
        name: lang,
        weight: 0,
        repoCount: 0,
        recentCount: 0,
      });
    }
    
    const score = langMap.get(lang)!;
    score.repoCount++;
    
    if (isActiveInStoryYear) {
      score.recentCount++;
    }
    
    score.weight += baseWeight + (isActiveInStoryYear ? recentActivityBonus : 0);
  });
  
  langMap.forEach((score) => {
    if (score.repoCount >= diversityThreshold) {
      const extraRepos = score.repoCount - diversityThreshold;
      score.weight += extraRepos * diversityBonus;
    }
  });
  
  return langMap;
}

export function getTopLanguages(langMap: Map<string, LanguageScore>, topN: number = 3): LanguageScore[] {
  return Array.from(langMap.values())
    .sort((a, b) => b.weight - a.weight)
    .slice(0, topN);
}

export function calculateRepoScore(repo: any): number {
  let score = 0;
  const config = SCORING_CONFIG.repo;

  score += Math.min(
    Math.log10(repo.stargazers_count + 1) * config.stars.logMultiplier,
    config.stars.maxPoints
  );
  
  score += Math.min(
    Math.log10(repo.forks_count + 1) * config.forks.logMultiplier,
    config.forks.maxPoints
  );
  
  if (isInStoryYear(repo.pushed_at) && config.recency.maxPoints > 0) {
    score += config.recency.maxPoints;
  }
  
  if (!repo.fork) {
    score += config.originalWork;
  }
  
  if (repo.description && repo.description.trim().length > 10) {
    score += config.hasDescription;
  }
  
  if (repo.topics && repo.topics.length > 0) {
    score += config.hasTopics;
  }
  
  if (repo.language) {
    score += config.hasLanguage;
  }
  
  score += Math.min(repo.watchers_count * config.watchersMultiplier, config.watchersMax);
  
  if (repo.archived) {
    score += config.archivedPenalty;
  }
  
  if (repo.size > 0) {
    score += Math.min(
      Math.log10(repo.size) * config.sizeLogMultiplier,
      config.sizeMaxPoints
    );
  }
  
  if (repo.open_issues_count > 0) {
    score += Math.min(
      Math.log10(repo.open_issues_count + 1) * config.openIssuesLogMultiplier,
      config.openIssuesMaxPoints
    );
  }
  
  if (isInStoryYear(repo.created_at)) {
    score += config.createdInStoryYearBonus;
  }
  
  return score;
}

type CastingData = Pick<GitStoryData, 'contributionBreakdown' | 'community' | 'totalCommits' | 'productivity' | 'weekdayStats' | 'velocityData' | 'topLanguages'>;

export function castDeveloper(data: CastingData) {
  const { contributionBreakdown: b, community, totalCommits, productivity, weekdayStats } = data;
  const total = b.usesCalendarTotal ? b.commits : b.commits + b.prs + b.issues + b.reviews;
  const activeDays = data.velocityData.filter(day => day.commits > 0).length;
  const weekend = weekdayStats[0] + weekdayStats[6];
  const timed = productivity.hourlyEvents?.some(count => count > 0);
  const hour = productivity.peakHour;

  if (total > 0 && b.reviews / total > .1)
    return { archetype: 'Code Review Champion', roleNote: 'More than one in ten of your tracked contributions was a code review.' };
  if (total > 0 && b.prs / total > .2)
    return { archetype: 'Pull Request Pro', roleNote: 'Pull requests made up over a fifth of your tracked contributions.' };
  if (total > 0 && b.issues / total > .15)
    return { archetype: 'Issue Detective', roleNote: 'Opening issues accounted for over 15% of your tracked contributions.' };
  if (activeDays >= 180)
    return { archetype: 'Consistency Champion', roleNote: `You showed up on ${activeDays} different days this year.` };
  if (weekend > weekdayStats.reduce((sum, n) => sum + n, 0) * .35)
    return { archetype: 'Weekend Builder', roleNote: 'Over a third of your contributions landed on Saturdays and Sundays.' };
  if (data.topLanguages.filter(lang => lang.percentage >= 20).length >= 3)
    return { archetype: 'Multi-Language Coder', roleNote: 'Three languages each made up at least 20% of your top language mix.' };
  if (timed && (hour >= 22 || hour < 5))
    return { archetype: 'Late-Night Coder', roleNote: 'Your busiest sampled hour fell between 10 PM and 5 AM.' };
  if (timed && hour >= 5 && hour < 12)
    return { archetype: 'Early-Bird Coder', roleNote: 'Your busiest sampled hour fell between 5 AM and noon.' };
  if (totalCommits >= 1200)
    return { archetype: 'Contribution Powerhouse', roleNote: `You made ${totalCommits.toLocaleString('en-US')} contributions this year.` };
  if (totalCommits >= 400)
    return { archetype: 'Dedicated Contributor', roleNote: `You made ${totalCommits.toLocaleString('en-US')} contributions this year.` };
  if (community.followers >= 500 || community.totalStars >= 1000)
    return { archetype: 'Community Favorite', roleNote: community.followers >= 500 ? 'At least 500 people follow your work.' : 'Your projects have earned at least 1,000 stars.' };
  return { archetype: 'Builder', roleNote: totalCommits > 0 ? `You made ${totalCommits.toLocaleString('en-US')} ${totalCommits === 1 ? 'contribution' : 'contributions'} this year.` : 'Your year in code starts here.' };
}

export function calculateProductivity(hourCounts: Record<number, number>): ProductivityData {
  let peakHour = 14; 
  let maxCount = 0;
  
  for (const [hour, count] of Object.entries(hourCounts)) {
    if (count > maxCount) {
      maxCount = count;
      peakHour = parseInt(hour);
    }
  }
  
  let timeOfDay: string;
  if (peakHour >= 5 && peakHour < 12) {
    timeOfDay = "Morning";
  } else if (peakHour >= 12 && peakHour < 17) {
    timeOfDay = "Afternoon";
  } else if (peakHour >= 17 && peakHour < 21) {
    timeOfDay = "Evening";
  } else {
    timeOfDay = "Late Night";
  }
  
  const hourlyEvents = Array.from({ length: 24 }, (_, hour) => hourCounts[hour] ?? 0);
  return { timeOfDay, peakHour, hourlyEvents };
}
