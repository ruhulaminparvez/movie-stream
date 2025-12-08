# 🎬 MovieStream

<div align="center">

**A modern, pure-frontend movie streaming application built with Next.js and TypeScript**

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.23-0055ff?style=for-the-badge)](https://www.framer.com/motion/)

</div>

---

## ✨ Features

### 🎥 Core Functionality
- **HLS Video Streaming** - Seamless playback using hls.js with native Safari support
- **Movie Catalog** - Browse through a curated collection of movies
- **Search & Filter** - Find movies by title, description, or genre
- **Watchlist** - Save your favorite movies for later viewing
- **Resume Watching** - Automatically resume from where you left off
- **Responsive Design** - Beautiful UI that works on all devices

### 🎨 Modern UI/UX
- **Smooth Animations** - Powered by Framer Motion for fluid transitions
- **Dark Theme** - Eye-friendly dark mode interface
- **Interactive Cards** - Hover effects and smooth transitions
- **Gradient Accents** - Modern gradient design elements
- **Loading States** - Smooth loading animations

### 💾 Data Management
- **LocalStorage** - All user data stored locally in the browser
- **No Backend Required** - Pure frontend application
- **JSON Metadata** - Simple JSON file for movie data
- **Persistent State** - Watchlist and resume times persist across sessions

---

## 🚀 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Animations** | Framer Motion |
| **Video Playback** | hls.js, Native HLS |
| **State Management** | React Hooks + LocalStorage |
| **Data Storage** | JSON + LocalStorage |

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/ruhulaminparvez/movie-stream.git
   cd movie-stream
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

---

## 🎯 Usage

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Adding Movies

Edit `data/movies.json` to add your own movies:

```json
{
  "id": "unique-id",
  "title": "Movie Title",
  "description": "Movie description...",
  "genre": ["Action", "Sci-Fi"],
  "year": 2024,
  "rating": 8.5,
  "duration": 120,
  "poster": "https://example.com/poster.jpg",
  "backdrop": "https://example.com/backdrop.jpg",
  "videoUrl": "https://example.com/stream.m3u8",
  "director": "Director Name",
  "cast": ["Actor 1", "Actor 2"]
}
```

### HLS Stream URLs

Replace the `videoUrl` in `data/movies.json` with your actual HLS stream URLs (`.m3u8` files). The app supports:
- Standard HLS streams
- Adaptive bitrate streaming
- Low-latency HLS (when available)

---

## 📁 Project Structure

```
movie-stream/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   ├── movie/
│   │   └── [id]/
│   │       └── page.tsx      # Movie detail page
│   └── watchlist/
│       └── page.tsx          # Watchlist page
├── components/               # React components
│   ├── MovieCard.tsx         # Movie card component
│   ├── Navigation.tsx        # Navigation bar
│   └── VideoPlayer.tsx       # HLS video player
├── hooks/                    # Custom React hooks
│   ├── useWatchlist.ts       # Watchlist management
│   └── useResumeTime.ts      # Resume time tracking
├── data/                     # Static data
│   └── movies.json           # Movie metadata
├── types/                    # TypeScript types
│   └── movie.ts              # Movie interfaces
└── public/                   # Static assets
```

---

## 🎨 Key Components

### VideoPlayer
- Supports HLS.js for Chrome/Firefox/Edge
- Native HLS for Safari
- Automatic resume time tracking
- Custom controls and poster images

### MovieCard
- Animated hover effects
- Quick watchlist toggle
- Responsive grid layout
- Smooth transitions

### Navigation
- Sticky header with backdrop blur
- Active route highlighting
- Smooth page transitions

---

## 🔧 Configuration

### Next.js Config
The app is configured to allow images from external domains. Update `next.config.ts` to add more image sources:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
    },
  ],
}
```

### LocalStorage Keys
- `movie-stream-watchlist` - Stores watchlist items
- `movie-stream-resume-times` - Stores resume times for each movie

---

## 🎭 Features in Detail

### Search & Filter
- Real-time search across titles and descriptions
- Genre-based filtering
- Combined search and filter support

### Watchlist
- Add/remove movies with one click
- Persistent across browser sessions
- Sorted by most recently added

### Resume Watching
- Automatically saves playback position
- Prompts to resume when returning to a movie
- Option to start over

### Video Playback
- Adaptive bitrate streaming
- Low-latency mode support
- Custom video controls
- Poster image support

---

## 🎨 Design Features

- **Gradient Backgrounds** - Modern gradient overlays
- **Glass Morphism** - Backdrop blur effects
- **Smooth Animations** - Framer Motion powered transitions
- **Responsive Grid** - Adaptive layout for all screen sizes
- **Dark Theme** - Optimized for extended viewing

---

## 🚧 Future Enhancements

Potential features for future versions:
- [ ] User authentication
- [ ] Multiple video quality options
- [ ] Subtitles support
- [ ] Playback speed control
- [ ] Movie ratings and reviews
- [ ] Recommendations engine
- [ ] Social sharing
- [ ] Playlists/Collections

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

<div align="center">

**Built by Ruhul Amin Parvez with ❤️**

⭐ Star this repo if you find it helpful!

</div>

