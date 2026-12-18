import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { deleteMovie, getErrorMessage, getMovies, updateMovie } from "../api/movies";
import MovieCard from "../components/MovieCard";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";

export default function MovieListPage({
  title,
  emptyMessage,
  filterFn = () => true,
}) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  const loadMovies = async () => {
    setLoading(true);
    setError(null);
    setActionError(null);

    try {
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    getMovies()
      .then((data) => {
        if (active) setMovies(data);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleMovies = useMemo(
    () =>
      movies
        .filter(filterFn)
        .sort(
          (a, b) =>
            new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime(),
        ),
    [movies, filterFn],
  );

  const handleToggleFavorite = async (movie) => {
    setActionError(null);

    try {
      const updatedMovie = await updateMovie(movie.id, {
        isFavorite: !movie.isFavorite,
      });
      setMovies((current) =>
        current.map((item) =>
          item.id === movie.id ? { ...item, ...updatedMovie } : item,
        ),
      );
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;

    setActionError(null);
    try {
      await deleteMovie(movie.id);
      setMovies((current) => current.filter((item) => item.id !== movie.id));
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>

      {actionError && (
        <div
          role="alert"
          className="mt-4 flex items-center justify-between gap-4 rounded-lg bg-primary/20 px-4 py-3 text-foreground"
        >
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError(null)}
            aria-label="Dismiss error"
            className="rounded p-1 hover:bg-primary/20"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {loading ? (
        <LoadingState />
      ) : error ? (
        <div className="mt-6">
          <ErrorState message={error} onRetry={loadMovies} />
        </div>
      ) : visibleMovies.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No movies found"
            message={emptyMessage}
            actionLabel="Add movie"
            actionTo="/movies/new"
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {visibleMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onToggleFavorite={handleToggleFavorite}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
