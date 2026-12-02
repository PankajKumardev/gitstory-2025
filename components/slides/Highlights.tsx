'use client'

import { memo } from 'react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });
const weekdayFormat = new Intl.DateTimeFormat('en', { weekday:'long', timeZone:'UTC' });

export const PeakMonthSlide = memo(function PeakMonthSlide({ data }: { data: GitStoryData }) {
  const totals = Array<number>(12).fill(0);
  const counts = new Map(data.velocityData.map(day => [day.isoDate,day.commits]));
  for (const day of data.velocityData) totals[new Date(day.isoDate).getUTCMonth()] += day.commits;
  const peak = Math.max(...totals);
  const month = totals.indexOf(peak);
  const first = new Date(Date.UTC(data.year,month,1));
  const days = new Date(Date.UTC(data.year,month+1,0)).getUTCDate();
  const tied = totals.filter(n=>n===peak).length;
  return <SlideLayout gradientStart="#475569" gradientEnd="#171717">
    <section className="story-scene month-scene">
      <div><p className="scene-label">Your busiest month</p><h1 className="scene-heading">{peak ? monthFormat.format(first)+'.' : 'A quiet year.'}</h1>
        <p className="month-tally">{peak.toLocaleString()} contributions{peak>0 && tied>1 ? ` · ${tied}-way tie` : ''}</p></div>
      {peak>0 && <div className="month-proof" aria-label="Contributions by date">
        {['S','M','T','W','T','F','S'].map((day,i)=><small key={i}>{day}</small>)}
        {Array.from({length:days},(_,i)=>{
          const date=new Date(Date.UTC(data.year,month,i+1)).toISOString().slice(0,10);
          const count=counts.get(date) ?? 0;
          return <span key={date} title={`${date} · ${count} contributions`} className={count ? 'worked' : ''}
            style={{animationDelay: `${140 + i * 42}ms`, gridColumnStart:i===0 ? first.getUTCDay()+1 : undefined}}>{i+1}</span>;
        })}
      </div>}
      {peak>0 && <p className="credit-meta month-key"><i/> Active day</p>}
    </section>
  </SlideLayout>;
});

export const PeakDaySlide = memo(function PeakDaySlide({ data }: { data: GitStoryData }) {
  const highest = data.velocityData.reduce((best, day) => Math.max(best, day.commits),0);
  const leaders = highest ? data.velocityData.filter(day => day.commits===highest) : [];
  const peak=leaders[0];
  const date=peak && new Date(peak.isoDate);
  const counts=new Map(data.velocityData.map(day=>[day.isoDate,day.commits]));
  const n=date ? new Date(Date.UTC(data.year,date.getUTCMonth()+1,0)).getUTCDate() : 0;
  return <SlideLayout gradientStart="#3B82F6" gradientEnd="#000000">
    <section className="story-scene peak-scene">
      <p className="scene-label">Your biggest day</p>
      {date ? <>
        <h1 className="peak-head">{monthFormat.format(date)} <em>{date.getUTCDate()}.</em></h1>
        <p className="theme-text-secondary">{weekdayFormat.format(date)} · {data.year}</p>
        <div className="peak-trace" role="img" aria-label={`${highest} contributions on ${peak.date}, the highest day of the year`}>
          {Array.from({length:n},(_,i)=>{
            const selected=i+1===date.getUTCDate();
            const count=counts.get(peak.isoDate.slice(0,8)+String(i+1).padStart(2,'0')) ?? 0;
            return <div key={i} className={selected ? 'trace-day trace-peak' : 'trace-day'} style={{height:`${100*count/highest}%`, animationDelay: `${150 + i * 28}ms`}}>
              {selected && <span>{highest.toLocaleString()}</span>}
            </div>;
          })}
        </div>
        <div className="trace-dates"><span>{monthFormat.format(date)} 1</span><span>{monthFormat.format(date)} {n}</span></div>
        <p className="peak-note">{highest.toLocaleString()} {highest===1 ? 'contribution' : 'contributions'} in one day.</p>
        {leaders.length>1 && <p className="theme-text-secondary text-sm">{leaders.length} dates shared this high.</p>}
      </> : <h1 className="scene-heading">No activity recorded.</h1>}
    </section>
  </SlideLayout>;
});
