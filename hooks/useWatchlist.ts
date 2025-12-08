'use client';

import { useState, useEffect } from 'react';
import { WatchlistItem } from '@/types/movie';

const WATCHLIST_KEY = 'movie-stream-watchlist';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(WATCHLIST_KEY);
      if (stored) {
        try {
          setWatchlist(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse watchlist:', e);
        }
      }
    }
  }, []);

  const addToWatchlist = (movieId: string) => {
    if (typeof window === 'undefined') return;
    
    const newItem: WatchlistItem = {
      movieId,
      addedAt: Date.now(),
    };

    const updated = [...watchlist, newItem];
    setWatchlist(updated);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  };

  const removeFromWatchlist = (movieId: string) => {
    if (typeof window === 'undefined') return;
    
    const updated = watchlist.filter((item) => item.movieId !== movieId);
    setWatchlist(updated);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  };

  const isInWatchlist = (movieId: string) => {
    return watchlist.some((item) => item.movieId === movieId);
  };

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };
}

