'use client'

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GitStoryData, SlideType } from '../types';
import { SLIDE_DURATION_MS } from '../constants';
import { TitleSlide } from './slides/TitleSlide';
import { VelocitySlide } from './slides/VelocitySlide';
import { PeakMonthSlide, PeakDaySlide } from './slides/Highlights';
import { GridSlide } from './slides/GridSlide';
import { CompositionSlide } from './slides/CompositionSlide';
import { RoutineSlide } from './slides/RoutineSlide';
import { ProductivitySlide } from './slides/ProductivitySlide';
import { CommunitySlide } from './slides/CommunitySlide';
import { LanguagesSlide } from './slides/LanguagesSlide';
import { TopReposSlide } from './slides/TopReposSlide';
import { RepoSlide } from './slides/RepoSlide';
import { PosterSlide } from './slides/PosterSlide';
import { X, Sun, Moon, Play, Pause } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const chapterNames = [
  'Opening titles', 'Your rhythm', 'Contribution grid', 'Busiest month', 'Biggest day',
  'How you built it', 'Busiest weekday', 'The Zone', 'The impact', 'Languages',
  'Top projects', 'Featured project', 'Your poster',
];

interface StoryContainerProps {
  data: GitStoryData;
  onComplete: () => void;
}

export const StoryContainer: React.FC<StoryContainerProps> = ({ data, onComplete }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const totalSlides = SlideType.POSTER + 1;
  const activeFill = useRef<HTMLSpanElement>(null);
  const clock = useRef<Animation | null>(null);
  const [hidden, setHidden] = useState(() => document.hidden);
  const [inspecting, setInspecting] = useState(false);
  const [focusedDetail, setFocusedDetail] = useState(false);
  const stopped = isPaused || isHolding || hidden || inspecting || focusedDetail;

  useLayoutEffect(() => {
    setInspecting(false);
    setFocusedDetail(false);
  }, [currentSlide]);
  const isLastSlide = currentSlide === SlideType.POSTER;

  const handleNext = useCallback(() => {
    if (isLastSlide) onComplete();
    else setCurrentSlide(index => index === currentSlide ? index + 1 : index);
  }, [currentSlide, isLastSlide, onComplete]);

  const handlePrev = useCallback(() => {
    setCurrentSlide(index => Math.max(0, index - 1));
  }, []);

  // The visible segment is the clock. Its finish event advances exactly this slide.
  useLayoutEffect(() => {
    if (isLastSlide || !activeFill.current) return;
    const animation = activeFill.current.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: SLIDE_DURATION_MS, easing: 'linear', fill: 'both' }
    );
    clock.current = animation;
    animation.onfinish = () => {
      setCurrentSlide(index => index === currentSlide ? index + 1 : index);
    };
    return () => {
      animation.onfinish = null;
      animation.cancel();
      clock.current = null;
    };
  }, [currentSlide, isLastSlide]);

  useLayoutEffect(() => {
    if (stopped) clock.current?.pause();
    else clock.current?.play();
  }, [stopped, currentSlide]);

  useEffect(() => {
    const visibilityChanged = () => {
      setHidden(document.hidden);
      if (document.hidden) {
        clock.current?.pause();
        press.current = null;
        setIsHolding(false);
      }
    };
    document.addEventListener('visibilitychange', visibilityChanged);
    return () => document.removeEventListener('visibilitychange', visibilityChanged);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && (e.target as HTMLElement).closest('input, select, textarea')) {
        if ((e.target as HTMLElement).closest('[data-story-inspect]')) setFocusedDetail(true);
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).closest('button, a')) return;
      switch (e.key) {
        case 'ArrowRight':
        case 'd':
        case 'Enter':
          handleNext();
          break;
        case 'ArrowLeft':
        case 'a':
          handlePrev();
          break;
        case ' ':
          e.preventDefault();
          if (isLastSlide) {
            onComplete();
          } else {
            setIsPaused(prev => !prev);
          }
          break;
        case 'Escape':
          onComplete();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onComplete, isLastSlide]);

  const press = useRef<{ x: number; time: number } | null>(null);

  const cancelPress = () => {
    press.current = null;
    setIsHolding(false);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const target = e.target as Element;
    if (target.closest('[data-story-inspect]')) {
      setIsHolding(true);
      return;
    }
    if (target.closest('button, a, input')) return;
    press.current = { x: e.clientX, time: performance.now() };
    setIsHolding(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = press.current;
    cancelPress();
    if (!start || performance.now() - start.time >= 250 || Math.abs(e.clientX - start.x) >= 10) return;
    if (e.clientX < window.innerWidth / 3) handlePrev();
    else handleNext();
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case SlideType.TITLE: return <TitleSlide data={data} />;
      case SlideType.VELOCITY: return <VelocitySlide data={data} />;
      case SlideType.GRID: return <GridSlide data={data} />;
      case SlideType.PEAK_MONTH: return <PeakMonthSlide data={data} />;
      case SlideType.PEAK_DAY: return <PeakDaySlide data={data} />;
      case SlideType.COMPOSITION: return <CompositionSlide data={data} />;
      case SlideType.ROUTINE: return <RoutineSlide data={data} />;
      case SlideType.PRODUCTIVITY: return <ProductivitySlide data={data} />;
      case SlideType.COMMUNITY: return <CommunitySlide data={data} />;
      case SlideType.LANGUAGES: return <LanguagesSlide data={data} />;
      case SlideType.TOP_REPOS: return <TopReposSlide data={data} />;
      case SlideType.REPO: return <RepoSlide data={data} />;
      case SlideType.POSTER: return <PosterSlide data={data} />;
      default: return null;
    }
  };

  return (
    <div 
      className={`fixed inset-0 w-full h-[100dvh] select-none cursor-pointer transition-colors ${isDark ? 'bg-black' : 'bg-white'}`}
      data-playback={stopped ? 'paused' : 'playing'}
      onPointerMove={e => {
        if (e.pointerType === 'mouse') setInspecting(Boolean((e.target as Element).closest('[data-story-inspect]')));
      }}
      onFocusCapture={e => setFocusedDetail(Boolean(e.target.closest('[data-story-inspect]') && e.target.matches(':focus-visible')))}
      onBlurCapture={() => setFocusedDetail(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => { cancelPress(); setInspecting(false); }}
      onPointerCancel={cancelPress}
    >
      <nav className="chapter-nav" aria-label="Story chapters">
        {chapterNames.map((title, idx) => (
          <button key={title} type="button" className="chapter-jump" aria-current={idx === currentSlide ? 'step' : undefined}
            aria-label={`Slide ${idx + 1} of ${totalSlides}: ${title}`} onClick={() => setCurrentSlide(idx)}>
            <span className="chapter-track"><span ref={idx === currentSlide ? activeFill : undefined}
              className="chapter-fill" style={{ transform: idx < currentSlide || (idx === currentSlide && isLastSlide) ? 'scaleX(1)' : 'scaleX(0)' }} /></span>
            <span className="chapter-tooltip" aria-hidden="true">{title}</span>
          </button>
        ))}
      </nav>

      <div className="absolute top-8 right-4 z-50 flex items-center gap-1">
        {!isLastSlide && (
          <button
            onClick={(e) => { e.stopPropagation(); setIsPaused(prev => !prev); }}
            className={`p-2 rounded-lg transition-all active:scale-90 ${isDark ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-black/70 hover:text-black hover:bg-black/10'}`}
            aria-label={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
          </button>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
          className={`p-2 rounded-lg transition-all active:scale-90 ${isDark ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-black/70 hover:text-black hover:bg-black/10'}`}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onComplete(); }}
          className={`p-2 rounded-lg transition-all active:scale-90 ${isDark ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-black/70 hover:text-black hover:bg-black/10'}`}
          aria-label="Close"
        >
          <X size={20} />
        </button>
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        <div key={currentSlide} className="w-full h-full">
          {renderSlide()}
        </div>
      </AnimatePresence>
    </div>
  );
};