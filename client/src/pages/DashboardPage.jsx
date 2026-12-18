import { useEffect, useState } from "react";
import { Clock, Eye, Film, Star, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  deleteMovie,
  getErrorMessage,
  getMovies,
  getStatistics,
  updateMovie,
} from "../api/movies";
import MovieCard from "../components/MovieCard";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  const [statistics, setStatistics] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;

    Promise.all([getStatistics(), getMovies()])
      .then(([statisticsData, moviesData]) => {
        if (active) {
          setStatistics(statisticsData);
          setMovies(moviesData);
        }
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
  }, [retryToken]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryToken((current) => current + 1);
  };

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

  const refreshStatistics = async () => {
    try {
      setStatistics(await getStatistics());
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
      refreshStatistics();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  if (loading) return <LoadingState />;

  if (error) {
    return <ErrorState message={error} onRetry={handleRetry} />;
  }

  if (movies.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <div className="mt-6">
          <EmptyState
            title="No movies yet"
            message="Add your first movie to start your watchlist."
            actionLabel="Add movie"
            actionTo="/movies/new"
          />
        </div>
      </div>
    );
  }

  const recentMovies = [...movies]
    .sort(
      (a, b) =>
        new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime(),
    )
    .slice(0, 6);

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>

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

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Film}
          label="Total movies"
          value={statistics.totalMovies}
        />
        <StatCard
          icon={Eye}
          label="Watched"
          value={statistics.watchedCount}
        />
        <StatCard
          icon={Clock}
          label="Watchlist"
          value={statistics.watchlistCount}
        />
        <StatCard
          icon={Star}
          label="Average rating"
          value={statistics.averageRating ?? "N/A"}
          iconClassName="text-rating"
          hint={
            statistics.averageRating === null
              ? "No ratings yet"
              : "Out of 10"
          }
        />
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-foreground">Recently added</h2>
          <Link
            to="/movies"
            className="text-sm font-semibold text-primary hover:opacity-90"
          >
            View all
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {recentMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onToggleFavorite={handleToggleFavorite}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
