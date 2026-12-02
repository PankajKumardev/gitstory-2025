'use client'

import { motion } from 'framer-motion';
import { GitCommitHorizontal, GitPullRequest, CircleDot, MessageSquare } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export function CompositionSlide({ data }: { data: GitStoryData }) {
  const b = data.contributionBreakdown;
  const rows = [
    { label: b.usesCalendarTotal ? 'All contributions' : 'Commits', value: b.commits, Icon: GitCommitHorizontal, color: '#3B82F6' },
    { label: 'Pull requests', value: b.prs, Icon: GitPullRequest, color: '#8B5CF6' },
    { label: 'Issues', value: b.issues, Icon: CircleDot, color: '#EAB308' },
    { label: 'Reviews', value: b.reviews, Icon: MessageSquare, color: '#EC4899' },
  ];
  const largest = Math.max(1, ...rows.map(row => row.value));

  return <SlideLayout gradientStart="#1e1b4b" gradientEnd="#312e81">
    <section className="story-scene max-w-lg">
      <p className="scene-label">Contribution breakdown</p>
      <h1 className="scene-heading">How you built it.</h1>
      <dl className="mt-5 sm:mt-8">
        {rows.map(({ label, value, Icon, color }, i) => <div key={label} className="py-2 sm:py-3">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="flex items-center gap-2"><Icon size={17} style={{ color }} />{label}</dt>
            <dd className="font-mono tabular-nums">{value.toLocaleString()}</dd>
          </div>
          <div className="theme-bg-secondary h-1 rounded-full mt-2 overflow-hidden">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: i * .09, duration: .55 }}
              className="h-full origin-left rounded-full" style={{ backgroundColor: color, width: `${100 * value / largest}%` }} />
          </div>
        </div>)}
      </dl>
    </section>
  </SlideLayout>;
}
