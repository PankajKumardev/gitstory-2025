export const STORY_YEAR = 2026;
export const START_DATE = `${STORY_YEAR}-01-01`;
export const END_DATE = `${STORY_YEAR}-12-31`;
export const START_TIME = `${START_DATE}T00:00:00Z`;
export const END_TIME = `${END_DATE}T23:59:59Z`;

export function isInStoryYear(timestamp: string): boolean {
  return new Date(timestamp).getUTCFullYear() === STORY_YEAR;
}
