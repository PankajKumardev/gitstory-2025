'use client'

import { SlideLayout } from '../SlideLayout';
import type { GitStoryData } from '../../types';

export function TitleSlide({ data }: { data: GitStoryData }) {
  return <SlideLayout gradientStart="#34445b" gradientEnd="#171717">
    <section className="opening-titles">
      <header className="opening-credits"><span>GitStory presents</span><span>Opening titles</span></header>
      <div className="opening-screen">
        <div className="opening-leader" aria-hidden="true"><i /></div>
        <div className="opening-type"><p>Your year in code</p><h1>{data.year}<em>.</em></h1></div>
      </div>
      <footer className="opening-byline"><span>Starring</span><strong>@{data.username}</strong></footer>
    </section>
  </SlideLayout>;
}
