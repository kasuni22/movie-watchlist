import { Router } from "express";
import { randomUUID } from "node:crypto";
import { getAll, update } from "../services/movieStore.js";
import { validateMovie } from "../middleware/validate.js";

const router = Router();

const FIELDS = ["title", "releaseYear", "genre", "duration", "director", "posterUrl",
  "description", "status", "rating", "review", "isFavorite", "watchedDate"];

function pick(body) {
  const data = {};
  for (const f of FIELDS) {
    if (!(f in body)) continue;
    const v = typeof body[f] === "string" ? body[f].trim() : body[f];
    data[f] = v === "" ? null : v;
  }
  return data;
}

function syncWatchedDate(movie) {
  if (movie.status !== "WATCHED") movie.watchedDate = null;
  else movie.watchedDate ||= new Date().toLocaleDateString("en-CA");
  return movie;
}

const notFound = (res) => res.status(404).json({ errors: ["Movie not found"] });

router.get("/", async (req, res) => {
  const { search, genre, year, status, rating, favorite } = req.query;
  let movies = await getAll();

  if (search) movies = movies.filter(m => m.title.toLowerCase().includes(String(search).toLowerCase()));
  if (genre) movies = movies.filter(m => m.genre?.toLowerCase() === String(genre).toLowerCase());
  if (year) movies = movies.filter(m => m.releaseYear === Number(year));
  if (status) movies = movies.filter(m => m.status === status);
  if (rating) movies = movies.filter(m => m.rating === Number(rating));
  if (favorite) movies = movies.filter(m => m.isFavorite === (favorite === "true"));

  res.json(movies);
});

router.get("/:id", async (req, res) => {
  const movie = (await getAll()).find(m => m.id === req.params.id);
  movie ? res.json(movie) : notFound(res);
});

router.post("/", validateMovie, async (req, res) => {
  const movie = syncWatchedDate({
    id: randomUUID(),
    releaseYear: null, genre: null, duration: null, director: null,
    posterUrl: null, description: null, rating: null, review: null,
    status: "PLANNED", isFavorite: false, watchedDate: null,
    ...pick(req.body),
    addedDate: new Date().toISOString(),
  });
  await update(movies => { movies.push(movie); });
  res.status(201).json(movie);
});

router.put("/:id", validateMovie, async (req, res) => {
  const updated = await update(movies => {
    const movie = movies.find(m => m.id === req.params.id);
    if (!movie) return null;
    return syncWatchedDate(Object.assign(movie, pick(req.body)));
  });
  updated ? res.json(updated) : notFound(res);
});

router.delete("/:id", async (req, res) => {
  const deleted = await update(movies => {
    const i = movies.findIndex(m => m.id === req.params.id);
    return i === -1 ? null : movies.splice(i, 1)[0];
  });
  deleted ? res.json({ message: "Movie deleted" }) : notFound(res);
});

export default router;