'use client';

import { useState, useEffect } from 'react';
import { ResumeTime } from '@/types/movie';

const RESUME_TIME_KEY = 'movie-stream-resume-times';

export function useResumeTime() {
  const [resumeTimes, setResumeTimes] = useState<Record<string, ResumeTime>>({});

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(RESUME_TIME_KEY);
      if (stored) {
        try {
          setResumeTimes(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse resume times:', e);
        }
      }
    }
  }, []);

  const saveResumeTime = (movieId: string, time: number) => {
    if (typeof window === 'undefined') return;
    
    const updated = {
      ...resumeTimes,
      [movieId]: {
        movieId,
        time,
        updatedAt: Date.now(),
      },
    };
    
    setResumeTimes(updated);
    localStorage.setItem(RESUME_TIME_KEY, JSON.stringify(updated));
  };

  const getResumeTime = (movieId: string): number => {
    return resumeTimes[movieId]?.time || 0;
  };

  const clearResumeTime = (movieId: string) => {
    if (typeof window === 'undefined') return;
    
    const updated = { ...resumeTimes };
    delete updated[movieId];
    setResumeTimes(updated);
    localStorage.setItem(RESUME_TIME_KEY, JSON.stringify(updated));
  };

  return {
    saveResumeTime,
    getResumeTime,
    clearResumeTime,
  };
}

