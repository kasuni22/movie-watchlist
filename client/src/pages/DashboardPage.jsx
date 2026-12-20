import { useEffect, useState } from "react";
import { Clock, Eye, Film, Plus, Star } from "lucide-react";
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
import { useToast } from "../components/ToastContext";
import usePageTitle from "../hooks/usePageTitle";

export default function DashboardPage() {
  usePageTitle("Dashboard");
  const { showToast } = useToast();
  const [statistics, setStatistics] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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
    try {
      const updatedMovie = await updateMovie(movie.id, {
        isFavorite: !movie.isFavorite,
      });
      setMovies((current) =>
        current.map((item) =>
          item.id === movie.id ? { ...item, ...updatedMovie } : item,
        ),
      );
      showToast(
        updatedMovie.isFavorite
          ? `${movie.title} added to favorites`
          : `${movie.title} removed from favorites`,
      );
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const refreshStatistics = async () => {
    try {
      setStatistics(await getStatistics());
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete ${movie.title}?`)) return;

    try {
      await deleteMovie(movie.id);
      setMovies((current) => current.filter((item) => item.id !== movie.id));
      refreshStatistics();
      showToast(`${movie.title} deleted`);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  if (loading) return <LoadingState />;

  if (error) {
    return <ErrorState message={error} onRetry={handleRetry} />;
  }

  if (movies.length === 0) {
    return (
      <div>
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-primary/25 via-surface to-background p-6 shadow-2xl shadow-black/20 md:p-8">
          <div className="absolute -right-12 -top-16 size-64 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-200">
              Personal cinema log
            </p>
            <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
              Your movie collection
            </h1>
            <p className="mt-3 max-w-xl text-gray-300">
              Add your first movie and start building a collection worth revisiting.
            </p>
            <Link
              to="/movies/new"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-red-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Plus size={18} aria-hidden="true" /> Add movie
            </Link>
          </div>
        </section>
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
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-primary/25 via-surface to-background p-6 shadow-2xl shadow-black/20 md:p-8">
        <div className="absolute -right-12 -top-16 size-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-200">
            Personal cinema log
          </p>
          <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Your movie collection
          </h1>
          <p className="mt-3 max-w-xl text-gray-300">
            Keep every watch, rating, and favorite in one cinematic dashboard.
          </p>
          <Link
            to="/movies/new"
            className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-red-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Plus size={18} aria-hidden="true" /> Add movie
          </Link>
        </div>
      </section>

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
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-primary" />
            <h2 className="text-xl font-semibold text-foreground">Recently added</h2>
          </div>
          <Link
            to="/movies"
            className="min-h-10 rounded-lg px-2 py-2 text-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
