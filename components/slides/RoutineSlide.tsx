'use client'

import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function RoutineSlide({ data }: { data: GitStoryData }) {
  const peak = Math.max(...data.weekdayStats);
  const leaders = weekdays.filter((_, i) => data.weekdayStats[i] === peak);
  return <SlideLayout gradientStart="#374151" gradientEnd="#111827">
    <section className="story-scene max-w-lg">
      <p className="scene-label">Your busiest weekday</p>
      <h1 className="scene-heading">{peak ? leaders[0] + 's.' : 'A quiet week.'}</h1>
      <p className="theme-text-secondary mt-2">{peak ? `${peak.toLocaleString()} contributions across ${data.year}${leaders.length > 1 ? ` · ${leaders.length}-way tie` : ''}` : 'No activity recorded.'}</p>
      <dl className="mt-6 space-y-2.5">
        {weekdays.map((name,i) => {
          const count = data.weekdayStats[i];
          const leading = count > 0 && count === peak;
          return <div className="grid grid-cols-[3ch_1fr_auto] items-center gap-3" key={name}>
            <dt className={`font-mono text-xs ${leading ? '' : 'theme-text-secondary'}`}>{name.slice(0,3)}</dt>
            <div aria-hidden="true" className="theme-bg-secondary rounded-sm h-2 sm:h-3 overflow-hidden">
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: i * .045 }}
                className={`h-full origin-left ${leading ? 'bg-current' : 'bg-neutral-500/60'}`} style={{ width: `${peak ? 100 * count / peak : 0}%` }} />
            </div>
            <dd className="font-mono text-sm text-right min-w-[4ch] tabular-nums">{count.toLocaleString()}</dd>
          </div>;
        })}
      </dl>
    </section>
  </SlideLayout>;
}
