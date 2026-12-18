import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { deleteMovie, getErrorMessage, getMovies, updateMovie } from "../api/movies";
import MovieCard from "../components/MovieCard";
import MovieFilters from "../components/MovieFilters";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";

export default function MovieListPage({
  title,
  emptyMessage,
  filterFn = () => true,
  statusOptions = ["PLANNED", "WATCHING", "WATCHED"],
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") ?? "",
  );
  const [movies, setMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [optionsLoaded, setOptionsLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);
  const requestId = useRef(0);

  const filters = useMemo(
    () => ({
      search: searchParams.get("search") ?? "",
      genre: searchParams.get("genre") ?? "",
      year: searchParams.get("year") ?? "",
      status: searchParams.get("status") ?? "",
      rating: searchParams.get("rating") ?? "",
    }),
    [searchParams],
  );

  const requestParams = useMemo(() => {
    const params = {};
    ["search", "genre", "year", "status", "rating"].forEach((key) => {
      if (filters[key]) params[key] = filters[key];
    });
    return params;
  }, [filters]);

  const filtersActive = Object.values(filters).some(Boolean);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const nextParams = new URLSearchParams(searchParams);
      const search = searchInput.trim();

      if (search) nextParams.set("search", search);
      else nextParams.delete("search");

      if (nextParams.toString() !== searchParams.toString()) {
        setError(null);
        setSearchParams(nextParams);
      }
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [searchInput, searchParams, setSearchParams]);

  useEffect(() => {
    let active = true;
    const currentRequest = ++requestId.current;
    const requestingTimer = window.setTimeout(() => {
      if (active && currentRequest === requestId.current) {
        setRequesting(true);
      }
    }, 0);

    getMovies(requestParams)
      .then((data) => {
        if (active && currentRequest === requestId.current) setMovies(data);
      })
      .catch((err) => {
        if (active && currentRequest === requestId.current) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (active && currentRequest === requestId.current) {
          window.clearTimeout(requestingTimer);
          setLoading(false);
          setRequesting(false);
        }
      });

    return () => {
      active = false;
      window.clearTimeout(requestingTimer);
    };
  }, [requestParams, retryToken]);

  useEffect(() => {
    let active = true;

    getMovies()
      .then((data) => {
        if (active) setAllMovies(data);
      })
      .catch((err) => {
        if (active) setActionError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setOptionsLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const genreOptions = useMemo(
    () =>
      [...new Set(allMovies.map((movie) => movie.genre).filter(Boolean))].sort(
        (a, b) => a.localeCompare(b),
      ),
    [allMovies],
  );

  const yearOptions = useMemo(
    () =>
      [...new Set(allMovies.map((movie) => movie.releaseYear).filter(Boolean))]
        .sort((a, b) => b - a),
    [allMovies],
  );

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

  const refreshOptions = async () => {
    try {
      const data = await getMovies();
      setAllMovies(data);
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const handleFiltersChange = (nextFilters) => {
    setSearchInput(nextFilters.search);
    setError(null);

    const nextParams = new URLSearchParams(searchParams);
    ["genre", "year", "status", "rating"].forEach((key) => {
      if (nextFilters[key]) nextParams.set(key, nextFilters[key]);
      else nextParams.delete(key);
    });
    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams);
    }
  };

  const handleClearFilters = () => {
    setSearchInput("");
    setError(null);
    setSearchParams({});
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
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

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;

    setActionError(null);
    try {
      await deleteMovie(movie.id);
      setMovies((current) => current.filter((item) => item.id !== movie.id));
      setAllMovies((current) =>
        current.filter((item) => item.id !== movie.id),
      );
      refreshOptions();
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

      <MovieFilters
        filters={{ ...filters, search: searchInput }}
        onChange={handleFiltersChange}
        genreOptions={genreOptions}
        yearOptions={yearOptions}
        statusOptions={statusOptions}
        onClear={handleClearFilters}
      />

      {loading || !optionsLoaded ? (
        <LoadingState />
      ) : error ? (
        <div className="mt-6">
          <ErrorState message={error} onRetry={handleRetry} />
        </div>
      ) : visibleMovies.length === 0 && filtersActive && allMovies.length > 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No movies match your filters"
            message="Try changing or clearing your filters."
            actionLabel="Clear filters"
            onAction={handleClearFilters}
          />
        </div>
      ) : visibleMovies.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No movies yet"
            message={emptyMessage}
            actionLabel="Add movie"
            actionTo="/movies/new"
          />
        </div>
      ) : (
        <div className="mt-6">
          <p aria-live="polite" className="mb-4 text-sm text-gray-400">
            {visibleMovies.length} {visibleMovies.length === 1 ? "movie" : "movies"}
          </p>
          <div
            aria-busy={requesting}
            className={`grid grid-cols-2 gap-4 transition-opacity sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ${
              requesting ? "opacity-50" : ""
            }`}
          >
            {visibleMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onToggleFavorite={handleToggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
