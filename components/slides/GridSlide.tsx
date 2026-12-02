'use client'

import { memo } from 'react';
import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';
import { TextReveal } from '../TextReveal';
import { useTheme } from '@/context/ThemeContext';

const shortMonth = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const green = ['bg-emerald-800', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400'];

export const GridSlide = memo(function GridSlide({ data }: { data: GitStoryData }) {
  const { theme } = useTheme();
  const counts = new Map(data.velocityData.map(day => [day.isoDate, day.commits]));
  const emptyColor = theme === 'dark' ? 'bg-neutral-800' : 'bg-neutral-200';
  const today = new Date().toISOString().slice(0, 10);

  return (
    <SlideLayout gradientStart="#10b981" gradientEnd="#064e3b">
      <div className="flex-1 flex flex-col items-center justify-center min-h-0">
        <div className="mb-4 sm:mb-7 text-center">
          <TextReveal text="Every commit counts." className="text-4xl font-serif mb-2 justify-center" />
          <p className="theme-text-secondary font-mono text-sm sm:text-base">
            {data.totalCommits.toLocaleString()} contributions in {data.year}
          </p>
        </div>
        <div className="theme-card theme-border w-full max-w-3xl rounded-2xl border p-4 sm:p-6">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-y-3 gap-x-4 sm:gap-y-6">
            {Array.from({ length: 12 }, (_, month) => {
              const first = new Date(Date.UTC(data.year, month, 1));
              const label = shortMonth.format(first);
              const monthEnd = new Date(Date.UTC(data.year, month + 1, 0)).getUTCDate();
              const prefix = first.toISOString().slice(0, 7);
              let total = 0;
              const squares = Array.from({ length: monthEnd }, (_, index) => {
                const date = `${prefix}-${String(index + 1).padStart(2, '0')}`;
                const count = counts.get(date) ?? 0;
                total += count;
                const level = Math.min(3, Math.floor(Math.log2(Math.max(count, 1))));
                return <span key={date} title={`${date} · ${count} contributions`}
                  className={`rounded-[2px] ${count ? green[level] : emptyColor}`}
                  style={{ gridColumnStart: index === 0 ? first.getUTCDay() + 1 : undefined, opacity: !count && date > today ? .35 : 1 }} />;
              });
              return <motion.div key={prefix} role="img" aria-label={`${label}: ${total} contributions`}
                initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: month * .035 }}>
                <div className="theme-text-secondary text-xs font-mono mb-1">{label}</div>
                <div className="grid grid-cols-7 gap-[2px] auto-rows-[clamp(4px,1.05dvh,10px)]">{squares}</div>
              </motion.div>;
            })}
          </div>
          <div className="mt-4 flex items-center justify-end gap-1.5 text-xs font-mono theme-text-secondary" aria-hidden="true">
            Less {[emptyColor, ...green].map(color => <span key={color} className={`h-2.5 w-2.5 rounded-[2px] ${color}`} />)} More
          </div>
        </div>
      </div>
    </SlideLayout>
  );
});
