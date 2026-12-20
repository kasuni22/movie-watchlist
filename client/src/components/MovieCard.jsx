import { useState } from "react";
import { Film, Heart, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function MovieCard({ movie, onToggleFavorite, onDelete }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const hasPoster = Boolean(movie.posterUrl) && !posterFailed;

  return (
    <article className="group relative overflow-hidden rounded-xl bg-surface shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/movies/${movie.id}`}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="aspect-[2/3] w-full overflow-hidden bg-background">
          {hasPoster ? (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
              onError={() => setPosterFailed(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center border border-white/5 bg-white/5 text-gray-500">
              <Film size={48} aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="space-y-3 p-4">
          <h2 className="line-clamp-2 text-lg font-semibold text-foreground">
            {movie.title}
          </h2>
          <p className="text-sm text-gray-400">
            {[movie.releaseYear, movie.genre].filter(Boolean).join(" · ")}
          </p>
          <div className="flex items-center justify-between gap-2">
            <StatusBadge status={movie.status} />
            <span className="flex items-center gap-1 text-sm text-rating">
              <Star size={16} fill="currentColor" aria-hidden="true" />
              {movie.rating ?? "Not rated"}
            </span>
          </div>
        </div>
      </Link>

      <div className="absolute right-2 top-2 flex gap-2">
        <button
          type="button"
          onClick={() => onToggleFavorite(movie)}
          aria-label={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="min-h-10 min-w-10 rounded-full bg-background/90 p-2 text-gray-300 shadow transition hover:bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
          className="min-h-10 min-w-10 rounded-full bg-background/90 p-2 text-gray-300 shadow transition hover:bg-background hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Trash2 size={18} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
