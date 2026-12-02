'use client'

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';
import { ProjectArtwork } from './ProjectArtwork';

export function TopReposSlide({ data }: { data: GitStoryData }) {
  const repos = data.topRepos.slice(0, 5);
  return <SlideLayout gradientStart="#7c3aed" gradientEnd="#1e1b4b">
    <section className="story-scene shortlist">
      <p className="scene-label">The projects of {data.year}</p>
      <h1 className="scene-heading">{repos.length === 5 ? 'Your top five.' : 'Your top projects.'}</h1>
      <ol className="shortlist-rows">
        {repos.map((repo,i) => <motion.li key={repo.url || repo.name} initial={{ opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 + i * .20, duration: .50 }}>
          <a data-story-inspect className="credit-entry" href={repo.url} target="_blank" rel="noopener noreferrer">
            <span className="rank-art"><ProjectArtwork name={repo.name} /></span>
            <span className="min-w-0"><span className="credit-meta">{String(i+1).padStart(2,'0')} / {repo.language}</span>
              <strong className="credit-name">{repo.name}</strong></span>
            <span className="credit-stars"><Star size={12} />{repo.stars.toLocaleString()}</span>
          </a>
        </motion.li>)}
      </ol>
      {!repos.length && <p className="theme-text-secondary mt-4">No active projects found for {data.year}.</p>}
    </section>
  </SlideLayout>;
}
