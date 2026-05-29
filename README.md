# CineVerse Fullstack Fixed Final

## Run

1. Open terminal in project root.
2. Install packages:
   npm run install:all
3. Start frontend + backend:
   npm run dev

Backend: http://localhost:3000/api/movies
Frontend: http://localhost:5173

## Optional TMDB token
Copy backend/.env.example to backend/.env and add your TMDB bearer token.
If token/API fails, fallback movies still show with images.

## Added fixes
- Movie detail page background image no longer covers/overlaps the full page.
- Profile page working.
- Grid/list view working.
- Genres dropdown working with theme colors.
- View All page with load more/endless-style browsing.
- Skeleton loaders while movies/images load.
- All sliders working.
- Wishlist heart turns red and saves to localStorage.
- Light/dark contrast improved.
- Mobile header and mobile app style responsive layout improved.
