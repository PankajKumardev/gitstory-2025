'use client'

import { motion } from 'framer-motion';
import { BookMarked, ExternalLink, Star } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export function RepoSlide({ data }: { data: GitStoryData }) {
  const repo = data.topRepo;
  return <SlideLayout gradientStart="#1e293b" gradientEnd="#0f172a">
    <section className="story-scene max-w-lg">
      <p className="scene-label">Featured project · {data.year}</p>
      <motion.article initial={{ opacity: 0, rotateY: 12, y: 12 }} animate={{ opacity: 1, rotateY: 0, y: 0 }}
        className="feature-repo">
        <div className="flex items-center gap-2 text-sm font-mono theme-text-secondary"><BookMarked size={17} />@{data.username}</div>
        <h1 className="mt-4 mb-2 font-serif text-[clamp(2.2rem,6vw,4.1rem)] leading-none break-words">{repo.name}</h1>
        {repo.url && <>
          <p className="theme-text-secondary text-base leading-relaxed line-clamp-3">{repo.description}</p>
          {repo.topics.length > 0 && <p className="text-xs font-mono theme-text-secondary mt-3 truncate">{repo.topics.slice(0,3).map(topic => '#' + topic).join('  ')}</p>}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t theme-border mt-5 pt-4 text-sm">
            <span className="flex items-center gap-1"><Star size={15} className="credit-gold" />{repo.stars.toLocaleString()} stars</span>
            <span>{repo.language}</span>
          </div>
          <a href={repo.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4 mt-4 text-sm font-semibold">View repository <ExternalLink size={14} /></a>
        </>}
      </motion.article>
    </section>
  </SlideLayout>;
}
