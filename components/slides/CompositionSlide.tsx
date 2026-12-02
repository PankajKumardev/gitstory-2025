'use client'

import { memo } from 'react';
import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export const CompositionSlide = memo(function CompositionSlide({ data }: { data: GitStoryData }) {
  const b = data.contributionBreakdown;
  const rows = [
    ...(!b.usesCalendarTotal ? [{ label: 'Commits', value: b.commits, color: '#578ee5' }] : []),
    { label: 'Pull requests', value: b.prs, color: '#ac90d2' },
    { label: 'Issues', value: b.issues, color: '#d6ae62' },
    { label: 'Reviews', value: b.reviews, color: '#cb859a' },
  ];
  const total = rows.reduce((sum,row) => sum + row.value, 0);
  let offset = 0;
  return <SlideLayout gradientStart="#1e1b4b" gradientEnd="#312e81">
    <section className="story-scene mix-scene">
      <h1 className="scene-heading text-center">How you built it.</h1>
      <div className="mix-body">
        <motion.div initial={{ opacity: 0, rotate: -12 }} animate={{ opacity: 1, rotate: 0 }} transition={{ duration: .85 }} className="mix-disc">
          <svg className="ring-reveal" viewBox="0 0 240 240" aria-hidden="true">
            <circle cx="120" cy="120" r="94" fill="none" stroke="var(--bg-tertiary)" strokeWidth="31" />
            {rows.map(row => {
              const start = offset;
              const length = total ? row.value / total * 100 : 0;
              offset += length;
              return length > 0 && <circle key={row.label} cx="120" cy="120" r="94" pathLength="100" fill="none" stroke={row.color}
                strokeWidth="31" strokeDasharray={`${length} ${100-length}`} strokeDashoffset={-start} transform="rotate(-90 120 120)" />;
            })}
            {[82,86,90,94,98,102,106].map(r=><circle key={r} cx="120" cy="120" r={r} fill="none" stroke="var(--bg-primary)" strokeWidth=".8" opacity=".65" />)}
          </svg>
          <div className="disc-caption"><b>{total.toLocaleString()}</b><span>{b.usesCalendarTotal ? 'PRs, issues & reviews' : 'tracked actions'}</span></div>
        </motion.div>
        <dl className="mix-legend">{rows.map((row,i)=><div key={row.label} style={{animationDelay: `${500 + i * 160}ms`}}><dt><i style={{ background:row.color }} />{row.label}</dt><dd>{row.value.toLocaleString()}</dd></div>)}</dl>
      </div>
      {b.usesCalendarTotal && <p className="theme-text-secondary text-sm text-center mt-3">{b.commits.toLocaleString()} calendar contributions overall</p>}
    </section>
  </SlideLayout>;
});
