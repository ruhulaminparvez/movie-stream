'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import moviesData from '@/data/movies.json';
import { Movie } from '@/types/movie';
import VideoPlayer from '@/components/VideoPlayer';
import Navigation from '@/components/Navigation';
import { useWatchlist } from '@/hooks/useWatchlist';
import { useResumeTime } from '@/hooks/useResumeTime';

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const { getResumeTime, saveResumeTime, clearResumeTime } = useResumeTime();
  
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const resumeTime = movie ? getResumeTime(movie.id) : 0;

  useEffect(() => {
    const foundMovie = moviesData.find((m) => m.id === params.id) as Movie | undefined;
    if (foundMovie) {
      setMovie(foundMovie);
      const savedResumeTime = getResumeTime(foundMovie.id);
      if (savedResumeTime > 10) {
        // Show resume prompt if more than 10 seconds watched
        setShowResumePrompt(true);
      }
    }
  }, [params.id, getResumeTime]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white text-xl"
        >
          Movie not found
        </motion.div>
      </div>
    );
  }

  const handleTimeUpdate = (time: number) => {
    if (movie) {
      saveResumeTime(movie.id, time);
    }
  };

  const handleResume = () => {
    setShowResumePrompt(false);
    setIsPlaying(true);
  };

  const handleStartOver = () => {
    clearResumeTime(movie.id);
    setShowResumePrompt(false);
    setIsPlaying(true);
  };

  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      {/* Hero Section with Backdrop */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={movie.backdrop}
            alt={movie.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {movie.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-4">
                <span className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {movie.rating}
                </span>
                <span>•</span>
                <span>{movie.year}</span>
                <span>•</span>
                <span>{Math.floor(movie.duration / 60)}h {movie.duration % 60}m</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white"
                  >
                    {g}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 max-w-3xl mb-6">{movie.description}</p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  onClick={() => setIsPlaying(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg text-white font-semibold flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                  Play
                </motion.button>
                <motion.button
                  onClick={() => {
                    if (inWatchlist) {
                      removeFromWatchlist(movie.id);
                    } else {
                      addToWatchlist(movie.id);
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg text-white font-semibold flex items-center gap-2 hover:bg-white/20 transition-colors"
                >
                  {inWatchlist ? (
                    <>
                      <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      In Watchlist
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add to Watchlist
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4"
        >
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsPlaying(false)}
            className="absolute top-4 right-4 z-10 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
          <div className="w-full max-w-6xl aspect-video">
            <VideoPlayer
              src={movie.videoUrl}
              poster={movie.poster}
              onTimeUpdate={handleTimeUpdate}
              initialTime={showResumePrompt ? resumeTime : 0}
              className="rounded-lg"
            />
          </div>
        </motion.div>
      )}

      {/* Resume Prompt */}
      {showResumePrompt && !isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 bg-gray-900/95 backdrop-blur-md rounded-lg p-6 border border-gray-700 max-w-md"
        >
          <p className="text-white mb-4">Continue watching from where you left off?</p>
          <div className="flex gap-4">
            <motion.button
              onClick={handleResume}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg text-white font-semibold"
            >
              Resume
            </motion.button>
            <motion.button
              onClick={handleStartOver}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 px-4 py-2 bg-gray-800 rounded-lg text-white font-semibold hover:bg-gray-700 transition-colors"
            >
              Start Over
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Movie Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">About</h2>
            <p className="text-gray-300 leading-relaxed mb-6">{movie.description}</p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Director</h3>
                <p className="text-gray-300">{movie.director}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor) => (
                    <span
                      key={actor}
                      className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300"
                    >
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

