'use client'

import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

const weekdays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const compact = new Intl.NumberFormat('en', {notation:'compact', maximumFractionDigits:1});

export function RoutineSlide({ data }: { data: GitStoryData }) {
  const peak = Math.max(...data.weekdayStats);
  const leaders = weekdays.filter((_, i) => data.weekdayStats[i] === peak);
  return <SlideLayout gradientStart="#374151" gradientEnd="#111827">
    <section className="story-scene week-scene">
      <p className="scene-label">Your busiest weekday</p>
      <h1 className="scene-heading">{peak ? leaders[0] + 's.' : 'A quiet week.'}</h1>
      <div className="week-columns">{weekdays.map((name,i)=>{
        const value=data.weekdayStats[i];
        const leading=peak > 0 && value === peak;
        return <div key={name} className={leading ? 'week-column leading-day' : 'week-column'} aria-label={`${name}: ${value}`}>
          <div className="week-well"><motion.div className="week-bar" style={{height:`${peak ? 100*value/peak : 0}%`}}
            initial={{scaleY:0}} animate={{scaleY:1}} transition={{duration:.82, delay:.18+i*.12}} /></div>
          <span>{name.slice(0,3)}</span><small>{compact.format(value)}</small>
        </div>;
      })}</div>
      <p className="theme-text-secondary text-center mt-4">{peak ? `${peak.toLocaleString()} contributions on ${leaders[0]}s${leaders.length>1 ? ` · ${leaders.length}-way tie` : ''}` : 'No weekday activity recorded.'}</p>
    </section>
  </SlideLayout>;
}
