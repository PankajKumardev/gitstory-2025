'use client'

import { motion } from 'framer-motion';
import { Star, Users, BookMarked } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export function CommunitySlide({ data }: { data: GitStoryData }) {
  const { followers, totalStars, publicRepos } = data.community;
  return <SlideLayout gradientStart="#be123c" gradientEnd="#881337">
    <section className="story-scene max-w-lg">
      <p className="scene-label">Community · current totals</p>
      <h1 className="scene-heading">The impact.</h1>
      <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="impact-lead">
        <div><p className="impact-number">{totalStars.toLocaleString()}</p><p className="theme-text-secondary">stars across your projects</p></div>
        <div className="impact-star" aria-hidden="true"><Star size={42} strokeWidth={1.2} /></div>
      </motion.div>
      <dl className="grid grid-cols-2 gap-5 pt-4 border-t theme-border">
        {[{ label: 'Followers', value: followers, Icon: Users }, { label: 'Repositories', value: publicRepos, Icon: BookMarked }].map(({ label, value, Icon }) =>
          <div key={label}><dt className="flex items-center gap-2 theme-text-secondary text-sm"><Icon size={15} />{label}</dt>
            <dd className="font-serif text-4xl mt-1">{value.toLocaleString()}</dd></div>)}
      </dl>
    </section>
  </SlideLayout>;
}
