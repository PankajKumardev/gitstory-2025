'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react';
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
import { X, Sun, Moon, Play, Pause, Share2 } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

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
  const progressIntervalRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  
  const isLastSlide = currentSlide === SlideType.POSTER;

  const handleNext = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
      setProgress(0);
    } else {
      onComplete();
    }
  }, [currentSlide, onComplete]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
      setProgress(0);
    }
  }, [currentSlide]);

  useEffect(() => {
    if (isPaused || isHolding || isLastSlide) return;

    const startTime = Date.now();
    const startProgress = progress;

    const animateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(100, startProgress + (elapsed / SLIDE_DURATION_MS) * 100);
      
      setProgress(newProgress);

      if (newProgress < 100) {
        progressIntervalRef.current = requestAnimationFrame(animateProgress);
      } else {
        handleNext();
      }
    };

    progressIntervalRef.current = requestAnimationFrame(animateProgress);

    return () => {
      if (progressIntervalRef.current) cancelAnimationFrame(progressIntervalRef.current);
    };
  }, [currentSlide, isPaused, isHolding, handleNext, isLastSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
    if (e.button !== 0 || (e.target as HTMLElement).closest('button, a, input')) return;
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
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={cancelPress}
      onPointerCancel={cancelPress}
    >
      <div className="absolute top-4 left-2 right-2 flex gap-1 z-50">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <div key={idx} className={`h-1 flex-1 rounded-full overflow-hidden ${isDark ? 'bg-neutral-800' : 'bg-neutral-300'}`}>
            <div 
              className={`h-full transition-all duration-100 ease-linear ${isDark ? 'bg-white' : 'bg-neutral-800'}`}
              style={{ 
                width: idx < currentSlide ? '100%' : idx === currentSlide ? (isLastSlide ? '100%' : `${progress}%`) : '0%' 
              }}
            />
          </div>
        ))}
      </div>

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