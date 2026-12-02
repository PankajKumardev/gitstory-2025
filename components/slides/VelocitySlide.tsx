'use client'

import { memo } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';
import { TextReveal } from '../TextReveal';
import { useTheme } from '@/context/ThemeContext';

const DAY = 86_400_000;
const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });

export const VelocitySlide = memo(function VelocitySlide({ data }: { data: GitStoryData }) {
  const { theme } = useTheme();
  const start = Date.UTC(data.year, 0, 1);
  const end = Date.UTC(data.year + 1, 0, 1) - DAY;
  const weekStart = start - new Date(start).getUTCDay() * DAY;
  const activeDays = data.velocityData.filter(day => day.commits > 0);
  const lastReported = activeDays.reduce((latest, day) => Math.max(latest, Date.parse(day.isoDate)), Date.now());
  const weeks: { date: number; contributions: number | null }[] = Array.from({ length: Math.floor((end - weekStart) / (7 * DAY)) + 1 }, (_, i) => {
    const date = Math.max(start, weekStart + i * 7 * DAY);
    return { date, contributions: date <= lastReported ? 0 : null };
  });
  for (const day of activeDays) {
    const index = Math.floor((Date.parse(day.isoDate) - weekStart) / (7 * DAY));
    if (weeks[index]) weeks[index].contributions = (weeks[index].contributions ?? 0) + day.commits;
  }
  const ticks = [0, 3, 6, 9].map(month => Date.UTC(data.year, month, 1));
  const muted = theme === 'dark' ? '#a3a3a3' : '#525252';

  return (
    <SlideLayout gradientStart="#8B5CF6" gradientEnd="#EAB308">
      <div className="flex-1 flex flex-col justify-center w-full max-w-3xl mx-auto min-h-0">
        <TextReveal text="Your rhythm." className="text-5xl font-serif italic mb-2" />
        <TextReveal text={`You contributed on ${activeDays.length} ${activeDays.length === 1 ? 'day' : 'days'}.`}
          className="text-xl theme-text-secondary" highlight={String(activeDays.length)} delay={0.3} />

        <figure className="my-6 sm:my-8">
          <figcaption className="text-xs font-mono uppercase tracking-widest theme-text-secondary mb-3">Contributions per week</figcaption>
          <div className="h-[clamp(7rem,26dvh,15rem)]" role="img" aria-label={`Weekly contributions in ${data.year}, peaking at ${Math.max(...weeks.map(w => w.contributions ?? 0))}.`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeks} margin={{ top: 6, left: 0, right: 8, bottom: 0 }}>
                <defs><linearGradient id="rhythm-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={.35} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={.02} />
                </linearGradient></defs>
                <CartesianGrid vertical={false} stroke={muted} strokeOpacity={.18} strokeDasharray="3 5" />
                <XAxis dataKey="date" type="number" domain={[start, end]} ticks={ticks} interval={0}
                  tickFormatter={date => monthLabel.format(date)} tick={{ fill: muted, fontSize: 12 }} tickLine={false} axisLine={false} tickMargin={7} />
                <YAxis width={38} allowDecimals={false} tickCount={4} domain={[0, (max: number) => Math.max(1, max)]}
                  tick={{ fill: muted, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Area type="linear" dataKey="contributions" stroke="#8B5CF6" strokeWidth={2}
                  fill="url(#rhythm-fill)" animationDuration={850} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </figure>
        <div className="border-t theme-border pt-4">
          <p className="font-mono text-sm theme-text-secondary mb-1">Your longest streak</p>
          <TextReveal text={`${data.longestStreak} ${data.longestStreak === 1 ? 'day' : 'days'}.`} className="text-4xl font-serif" />
        </div>
      </div>
    </SlideLayout>
  );
});
