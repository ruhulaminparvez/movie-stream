'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import moviesData from '@/data/movies.json';
import { Movie } from '@/types/movie';
import MovieCard from '@/components/MovieCard';
import Navigation from '@/components/Navigation';
import { useWatchlist } from '@/hooks/useWatchlist';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const watchlistMovieIds = watchlist.map((item) => item.movieId);
    const watchlistMovies = (moviesData as Movie[]).filter((movie) =>
      watchlistMovieIds.includes(movie.id)
    );
    // Sort by added date (most recent first)
    watchlistMovies.sort((a, b) => {
      const aDate = watchlist.find((item) => item.movieId === a.id)?.addedAt || 0;
      const bDate = watchlist.find((item) => item.movieId === b.id)?.addedAt || 0;
      return bDate - aDate;
    });
    setMovies(watchlistMovies);
  }, [watchlist]);

  if (movies.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-white mb-4">Your Watchlist</h1>
            <p className="text-gray-400 text-lg mb-8">
              Your watchlist is empty. Start adding movies to watch later!
            </p>
            <motion.a
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-6 py-3 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg text-white font-semibold"
            >
              Browse Movies
            </motion.a>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Watchlist
          </h1>
          <p className="text-gray-400 text-lg">
            {movies.length} {movies.length === 1 ? 'movie' : 'movies'} saved
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {movies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </motion.div>
      </main>
    </div>
  );
}

