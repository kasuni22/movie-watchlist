import { useState } from "react";
import { Film, Heart, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function MovieCard({ movie, onToggleFavorite, onDelete }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const hasPoster = Boolean(movie.posterUrl) && !posterFailed;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-2xl hover:shadow-black/25">
      <Link
        to={`/movies/${movie.id}`}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-background">
          {hasPoster ? (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setPosterFailed(true)}
            />
          ) : (
            <div className="relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-background to-black text-gray-600">
              <Film
                size={96}
                className="absolute opacity-20"
                aria-hidden="true"
              />
              <span className="relative text-3xl font-bold tracking-widest text-white/15">
                {movie.title
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")
                  .toUpperCase()}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
          <div className="absolute bottom-3 left-3">
            <StatusBadge status={movie.status} />
          </div>
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full border border-rating/30 bg-background/80 px-2.5 py-1 text-xs font-bold text-rating shadow-lg backdrop-blur">
            <Star size={14} fill="currentColor" aria-hidden="true" />
            {movie.rating ?? "N/A"}
          </span>
        </div>

        <div className="p-4">
          <h2 className="line-clamp-2 text-base font-semibold leading-snug text-foreground sm:text-lg">
            {movie.title}
          </h2>
          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            {[movie.releaseYear, movie.genre].filter(Boolean).join(" · ")}
          </p>
        </div>
      </Link>

      <div className="absolute right-2 top-2 flex gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
        <button
          type="button"
          onClick={() => onToggleFavorite(movie)}
          aria-label={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="grid min-h-10 min-w-10 place-items-center rounded-full border border-white/15 bg-background/80 p-2 text-gray-200 shadow-lg backdrop-blur-md transition hover:bg-background hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Heart
            size={18}
            fill={movie.isFavorite ? "currentColor" : "none"}
            className={movie.isFavorite ? "text-primary" : ""}
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={() => onDelete(movie)}
          aria-label={`Delete ${movie.title}`}
          className="grid min-h-10 min-w-10 place-items-center rounded-full border border-white/15 bg-background/80 p-2 text-gray-200 shadow-lg backdrop-blur-md transition hover:bg-background hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Trash2 size={18} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
