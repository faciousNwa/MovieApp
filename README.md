# Movie App

A React + Vite movie discovery application powered by [The Movie Database (TMDB)](https://www.themoviedb.org/) API. Browse popular movies, search by title, and save your favorites locally in the browser.

## Features

- **Popular Movies Feed**: Loads trending/popular movies from TMDB on the Home page (`/`).
- **Movie Search**: Search TMDB by movie title with loading and error feedback.
- **Favorites Management**: Add or remove favorites using the heart (`♥`) button on any movie card and view them on the Favorite page (`/favorite`).
- **Persistent Storage**: Favorites are stored in browser `localStorage` (`"favorites"`) via React Context (`MovieProvider`), so saved movies persist across reloads.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **React Router 7** (`react-router-dom`) for client-side routing (`/` and `/favorite`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **ESLint 10** (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **TMDB API v3** (`https://api.themoviedb.org/3`) & TMDB image CDN (`https://image.tmdb.org/t/p/w500`)

## Project Structure

```text
reactFrontEnd/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── main.jsx                  # App entry point with BrowserRouter
    ├── App.jsx                   # Root layout, NavBar, and route definitions
    ├── components/
    │   ├── MovieCard.jsx         # Poster, title, release year, and favorite button
    │   └── NavBar.jsx            # Top navigation links (Home, Favorite)
    ├── contexts/
    │   └── MovieContexts.jsx     # Favorites context & localStorage sync
    ├── pages/
    │   ├── Home.jsx              # Popular movies list and search bar
    │   └── Favorite.jsx          # Saved favorites grid / empty state
    ├── services/
    │   └── api.js                # TMDB API helper (getPopularMovies, searchMovie)
    └── css/
        ├── App.css
        ├── Favorite.css
        ├── Home.css
        ├── MovieCard.css
        ├── Navbar.css
        └── index.css
```

## Getting Started

### Prerequisites

- Node.js and npm
- A TMDB API v3 key from your [TMDB account settings](https://www.themoviedb.org/settings/api)

### Installation & Setup

1. Install dependencies from the `reactFrontEnd` directory:

   ```bash
   npm install
   ```

2. Create a `.env` file in `reactFrontEnd/` and add your TMDB API key:

   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```

   > **Note:** `.env` is ignored by `.gitignore`, so your local file won't be committed to Git. However, Vite embeds `VITE_*` variables into the built frontend bundle and sends `api_key` in browser requests. If you deploy publicly and want to hide the key from users, proxy TMDB requests through a backend server instead.

3. Start the development server:

   ```bash
   npm run dev
   ```

   If you update `.env` while the dev server is running, restart `npm run dev` so Vite reloads the environment variables.

## Available Scripts

- `npm run dev` — Start the Vite development server with HMR.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run ESLint across the project.
