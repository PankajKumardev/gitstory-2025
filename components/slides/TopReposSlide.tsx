'use client'

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export function TopReposSlide({ data }: { data: GitStoryData }) {
  const repos = data.topRepos.slice(0, 5);
  return <SlideLayout gradientStart="#7c3aed" gradientEnd="#1e1b4b">
    <section className="story-scene max-w-xl">
      <p className="scene-label">Project credits · {data.year}</p>
      <h1 className="scene-heading">{repos.length === 5 ? 'Your top five.' : 'Your top projects.'}</h1>
      <ol className="mt-4 sm:mt-7">
        {repos.map((repo,i) => <motion.li key={repo.url || repo.name} initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .07 }} className="project-credit">
          <span className={`font-serif italic text-2xl sm:text-3xl ${i === 0 ? 'credit-gold' : 'theme-text-secondary'}`}>{String(i + 1).padStart(2,'0')}</span>
          <div className="min-w-0">
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="block truncate font-semibold underline-offset-4 hover:underline">{repo.name}</a>
            <p className="theme-text-secondary text-xs sm:text-sm truncate">{repo.language} · {repo.description}</p>
          </div>
          <span className="flex items-center gap-1 font-mono text-xs" aria-label={`${repo.stars} total stars`}>
            <Star size={13} className="credit-gold" />{repo.stars.toLocaleString()}
          </span>
        </motion.li>)}
      </ol>
      {!repos.length && <p className="theme-text-secondary">No active projects found for {data.year}.</p>}
    </section>
  </SlideLayout>;
}
