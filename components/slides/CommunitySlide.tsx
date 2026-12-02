'use client'

import { memo } from 'react';
import { motion } from 'framer-motion';
import { GitStoryData } from '../../types';
import { SlideLayout } from '../SlideLayout';

export const CommunitySlide = memo(function CommunitySlide({ data }: { data: GitStoryData }) {
  const { followers, totalStars, publicRepos } = data.community;
  const unit = Math.max(1, Math.ceil(totalStars / 400));
  const marks = Math.ceil(totalStars / unit);
  return <SlideLayout gradientStart="#be123c" gradientEnd="#881337">
    <section className="story-scene impact-sky">
      <p className="scene-label">The impact.</p>
      <div className="star-exposure">
        <svg viewBox="0 0 480 222" aria-hidden="true">
          {Array.from({length:marks},(_,i)=>{
            const angle = i * 2.39996;
            const radius = 16 + Math.sqrt((i+.5)/marks)*245;
            const tail = angle + .04 + (i%13) * .006;
            const x = 240+radius*Math.cos(angle), y=245+radius*Math.sin(angle);
            return <path key={i} d={`M${x} ${y} A${radius} ${radius} 0 0 1 ${240+radius*Math.cos(tail)} ${245+radius*Math.sin(tail)}`}
              fill="none" stroke={i%5 ? 'currentColor' : '#ddaf5c'} opacity={.27+(i%9)/15} strokeWidth={i%7 ? 1 : 1.8}/>;
          })}
        </svg>
        <div className="star-total"><motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>{totalStars.toLocaleString()}</motion.h1><p>stars across your projects</p></div>
      </div>
      <dl className="impact-pair"><div><dd>{followers.toLocaleString()}</dd><dt>Followers</dt></div><div><dd>{publicRepos.toLocaleString()}</dd><dt>Repositories</dt></div></dl>
      <p className="credit-meta mt-5">Current community totals</p>
    </section>
  </SlideLayout>;
});
