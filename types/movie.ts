export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string[];
  year: number;
  rating: number;
  duration: number; // in minutes
  poster: string;
  backdrop: string;
  videoUrl: string; // HLS stream URL
  director: string;
  cast: string[];
}

export interface WatchlistItem {
  movieId: string;
  addedAt: number;
}

export interface ResumeTime {
  movieId: string;
  time: number; // seconds
  updatedAt: number;
}

