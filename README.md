# Movie Watchlist & Review Management

A personal full-stack web application for organizing movies, recording ratings and reviews, and exploring viewing history. Built as an individual mini project for Gamage Recruiters Team 405.

## Features

- **Movie management**: create, view, edit and delete movie records
- **Watchlist**: organize movies as Planned, Watching or Watched
- **Ratings and reviews**: personal rating from 1 to 10 and a written review
- **Favorites**: mark and unmark favorite movies
- **Watch history**: the watched date is recorded automatically when a movie is marked as watched
- **Search and filters**: search by title; filter by genre, year, status and rating (filters are kept in the URL)
- **Dashboard**: collection size, watched count, watchlist count, average rating and recently added movies
- **Statistics**: genre distribution, monthly viewing activity and total watch time
- **Validation and error handling**: invalid input is rejected with clear messages; loading, empty and error states on every page
- **Responsive and accessible** interface with toast notifications

## Screenshots

### Dashboard

<img src="docs/screenshots/dashboard.png" alt="Dashboard" width="100%">

### All movies and Statistics

| All movies | Statistics |
|------------|------------|
| <img src="docs/screenshots/movies.png" alt="All movies" width="100%"> | <img src="docs/screenshots/statistics.png" alt="Statistics" width="100%"> |

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React + Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express.js |
| Communication | REST API, JSON, Axios |
| Data storage | Local JSON file managed by the backend (no database) |
| Visualization | Recharts, Lucide React |

## Prerequisites

- Node.js 22.12 or higher
- npm
- Git

## Getting started

```bash
git clone https://github.com/kasuni22/movie-watchlist.git
cd movie-watchlist
```

**1. Start the backend** (http://localhost:5000)

```bash
cd server
npm install
npm run dev
```

**2. Start the frontend** (in a second terminal, http://localhost:5173)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` requests to the backend, so the backend must be running.

Movies are stored in `server/data/movies.json`. The file is created automatically if it is missing, and data persists after restarting the backend.

## REST API

| Method and route | Purpose |
|------------------|---------|
| `GET /api/movies` | List movies. Optional query: `search`, `genre`, `year`, `status`, `rating`, `favorite` |
| `GET /api/movies/:id` | Retrieve a movie |
| `POST /api/movies` | Create a movie |
| `PUT /api/movies/:id` | Update movie details, status, rating, review or favorite |
| `DELETE /api/movies/:id` | Remove a movie |
| `GET /api/statistics` | Calculated viewing statistics |
| `GET /api/health` | Health check |

Errors are returned as `{ "errors": ["message"] }` with status 400 (validation), 404 (not found) or 500.

### Movie data model

| Field | Description |
|-------|-------------|
| `id`, `title` | Unique identifier and required title |
| `releaseYear`, `genre` | Release year and category |
| `duration`, `director` | Runtime in minutes and director (optional) |
| `posterUrl`, `description` | Optional poster URL and summary |
| `status` | `PLANNED`, `WATCHING` or `WATCHED` |
| `rating`, `review` | Optional rating (1-10) and personal review |
| `isFavorite` | Favorite flag |
| `addedDate`, `watchedDate` | Creation date and completion date (empty unless watched) |

### Validation rules

- `title` is required
- `status` must be `PLANNED`, `WATCHING` or `WATCHED`
- `rating` must be a whole number from 1 to 10
- `releaseYear` must be a whole number from 1888 up to five years ahead
- `duration` must be a whole number from 1 to 1000 minutes

Writes are serialized through a queue and saved atomically (temporary file, then rename) to reduce the risk of file corruption.

## Project structure

```
movie-watchlist/
├── client/                 React frontend
│   └── src/
│       ├── api/            Axios API layer
│       ├── components/     Reusable UI components
│       ├── hooks/          Custom hooks
│       ├── pages/          Route pages
│       └── utils/          Formatting helpers
├── server/                 Express backend
│   ├── data/movies.json    JSON file storage
│   └── src/
│       ├── middleware/     Validation
│       ├── routes/         Movies and statistics routes
│       └── services/       File storage and statistics logic
└── docs/                   Test results and screenshots
```

## Testing

API tests (Postman) and functional UI tests are documented in [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md).

## Author

K.H. Kasuni Madeesha