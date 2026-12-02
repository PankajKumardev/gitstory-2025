'use client'

import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';
import { ProjectArtwork } from './ProjectArtwork';

export function RepoSlide({ data }: { data: GitStoryData }) {
  const repo = data.topRepo;
  return <SlideLayout gradientStart="#1e293b" gradientEnd="#0f172a">
    <section className="story-scene solo-project">
      <p className="scene-label text-center">One project defined your year.</p>
      <motion.article initial={{ rotateY: -60, rotateZ: -4, y: 18, opacity: 0 }}
        animate={{ rotateY: 0, rotateZ: 0, y: 0, opacity: 1 }} transition={{ type:'spring', damping: 23, stiffness: 100 }}
        className="project-jacket">
        {repo.url && <div className="jacket-image"><ProjectArtwork name={repo.name} /></div>}
        <div className="jacket-copy">
          <p className="credit-meta">{data.year} / Featured project</p>
          <h1>{repo.name}</h1>
          {repo.url && <>
            <p className="jacket-desc">{repo.description}</p>
            <div className="jacket-footer"><span>{repo.language}</span><span><Star size={13}/>{repo.stars.toLocaleString()}</span>
              <a href={repo.url} target="_blank" rel="noopener noreferrer" data-story-inspect aria-label="View repository">View <ExternalLink size={13} /></a>
            </div>
          </>}
        </div>
      </motion.article>
    </section>
  </SlideLayout>;
}
