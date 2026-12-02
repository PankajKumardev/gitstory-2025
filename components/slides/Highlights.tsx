'use client'

import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';
import { TextReveal } from '../TextReveal';

const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });

export function PeakMonthSlide({ data }: { data: GitStoryData }) {
  const totals = Array<number>(12).fill(0);
  for (const day of data.velocityData) {
    totals[new Date(day.isoDate).getUTCMonth()] += day.commits;
  }
  const peak = Math.max(...totals);
  const months = totals.map((_, i) => monthFormat.format(new Date(Date.UTC(data.year, i, 1))));
  const leaders = months.filter((_, i) => totals[i] === peak);

  return (
    <SlideLayout gradientStart="#475569" gradientEnd="#171717">
      <div className="flex-1 flex flex-col justify-center w-full max-w-xl mx-auto">
        <p className="theme-text-secondary font-mono uppercase tracking-widest mb-4">Your busiest month</p>
        <TextReveal text={peak ? leaders[0] : 'A quiet year.'} className="theme-text font-serif italic text-6xl mb-3" />
        <p className="theme-text-secondary text-lg">
          {peak ? `${peak.toLocaleString()} contributions${leaders.length > 1 ? ` · tied across ${leaders.length} months` : ''}` : `No contributions recorded for ${data.year}.`}
        </p>
        <div className="grid grid-cols-12 gap-0.5 sm:gap-3 mt-10" role="img" aria-label={months.map((month, i) => `${month}: ${totals[i]}`).join(', ')}>
          {months.map((month, i) => (
            <div key={month} className="text-center min-w-0" title={`${month}: ${totals[i]}`}>
              <div className="h-36 flex items-end border-b theme-border">
                <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * .035 }}
                  className={`origin-bottom w-full rounded-t-sm ${totals[i] === peak ? 'bg-current' : 'bg-neutral-500/60'}`}
                  style={{ height: `${peak ? totals[i] / peak * 100 : 0}%` }} />
              </div>
              <span className="theme-text-secondary text-xs font-mono">{month.slice(0, 3)}</span>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

export function PeakDaySlide({ data }: { data: GitStoryData }) {
  const highest = data.velocityData.reduce((best, day) => Math.max(best, day.commits), 0);
  const leaders = highest ? data.velocityData.filter(day => day.commits === highest) : [];
  const peak = leaders[0];

  const date = peak ? new Date(peak.isoDate) : undefined;
  const weekday = date?.toLocaleDateString('en', { weekday: 'long', timeZone: 'UTC' });
  return (
    <SlideLayout gradientStart="#3B82F6" gradientEnd="#000000">
      <section className="story-scene max-w-xl text-center">
        <p className="scene-label">Your biggest day</p>
        {date ? <>
          <motion.div initial={{ rotate: -4, y: 12, opacity: 0 }} animate={{ rotate: -2, y: 0, opacity: 1 }}
            className="peak-calendar">
            <p className="border-b theme-border py-2 font-mono tracking-widest text-sm uppercase">{monthFormat.format(date)} {data.year}</p>
            <div className="font-serif text-[clamp(5rem,13dvh,9rem)] leading-none pt-2">{date.getUTCDate()}</div>
            <p className="pb-3 theme-text-secondary">{weekday}</p>
          </motion.div>
          <h1 className="font-serif text-4xl sm:text-5xl">{highest.toLocaleString()} {highest === 1 ? 'contribution' : 'contributions'}.</h1>
          {leaders.length > 1 && <p className="theme-text-secondary mt-2">{leaders.length} days shared this high.</p>}
        </> : <h1 className="scene-heading">No activity recorded.</h1>}
      </section>
    </SlideLayout>
  );
}
