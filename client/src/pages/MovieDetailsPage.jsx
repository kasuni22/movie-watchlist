import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Film,
  Heart,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteMovie, getErrorMessage, getMovie, updateMovie } from "../api/movies";
import { ErrorState, LoadingState } from "../components/PageStates";
import RatingPicker from "../components/RatingPicker";
import StatusBadge from "../components/StatusBadge";

const statuses = ["PLANNED", "WATCHING", "WATCHED"];

function formatDuration(minutes) {
  if (!minutes) return "Not provided";
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (!hours) return `${remainingMinutes}m`;
  if (!remainingMinutes) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
}

function formatDate(value) {
  if (!value) return "Not provided";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function MoviePoster({ posterUrl, title }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const showPoster = Boolean(posterUrl) && !posterFailed;

  return (
    <div className="aspect-2/3 overflow-hidden rounded-xl border border-white/5 bg-white/5">
      {showPoster ? (
        <img
          src={posterUrl}
          alt={`${title} poster`}
          className="h-full w-full object-cover"
          onError={() => setPosterFailed(true)}
        />
      ) : (
        <div className="flex h-full items-center justify-center text-gray-500">
          <Film size={64} aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div>
      <dt className="text-sm text-gray-400">{label}</dt>
      <dd className="mt-1 text-foreground">{value || "Not provided"}</dd>
    </div>
  );
}

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);
  const [requestRunning, setRequestRunning] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [reviewDraft, setReviewDraft] = useState("");
  const [reviewSaved, setReviewSaved] = useState(false);

  useEffect(() => {
    let active = true;

    getMovie(id)
      .then((data) => {
        if (active) {
          setMovie(data);
          setReviewDraft(data.review ?? "");
        }
      })
      .catch((err) => {
        if (active) setLoadError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, retryToken]);

  const handleRetry = () => {
    setLoading(true);
    setLoadError(null);
    setMovie(null);
    setRetryToken((current) => current + 1);
  };

  const runUpdate = async (data, options = {}) => {
    setRequestRunning(true);
    setActionError(null);

    try {
      const updatedMovie = await updateMovie(id, data);
      setMovie(updatedMovie);

      if (options.syncReview) {
        setReviewDraft(updatedMovie.review ?? "");
        setReviewSaved(true);
      }
    } catch (err) {
      setActionError(getErrorMessage(err));
      if (options.syncReview) {
        setReviewDraft(movie?.review ?? "");
      }
    } finally {
      setRequestRunning(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;

    setRequestRunning(true);
    setActionError(null);

    try {
      await deleteMovie(id);
      navigate("/movies");
    } catch (err) {
      setActionError(getErrorMessage(err));
      setRequestRunning(false);
    }
  };

  const handleReviewChange = (event) => {
    setReviewDraft(event.target.value);
    setReviewSaved(false);
  };

  const handleReviewSave = () => {
    runUpdate(
      { review: reviewDraft.trim() ? reviewDraft.trim() : null },
      { syncReview: true },
    );
  };

  if (loading) return <LoadingState />;

  if (loadError) {
    return (
      <div>
        <ErrorState message={loadError} onRetry={handleRetry} />
        <Link
          to="/movies"
          className="mt-4 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to movies
        </Link>
      </div>
    );
  }

  return (
    <div>
      {actionError && (
        <div
          role="alert"
          className="mb-6 flex items-center justify-between gap-4 rounded-lg bg-primary/20 px-4 py-3 text-foreground"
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

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link
          to="/movies"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-600 px-3 py-2 text-sm text-foreground hover:bg-surface"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back
        </Link>
        <Link
          to={`/movies/${id}/edit`}
          className="inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm text-foreground hover:bg-background"
        >
          <Pencil size={16} aria-hidden="true" /> Edit
        </Link>
        <button
          type="button"
          disabled={requestRunning}
          onClick={handleDelete}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 size={16} aria-hidden="true" /> Delete
        </button>
        <button
          type="button"
          disabled={requestRunning}
          onClick={() => runUpdate({ isFavorite: !movie.isFavorite })}
          aria-label={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="ml-auto inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm text-foreground hover:bg-background disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Heart
            size={18}
            fill={movie.isFavorite ? "currentColor" : "none"}
            className={movie.isFavorite ? "text-primary" : ""}
            aria-hidden="true"
          />
          {movie.isFavorite ? "Favorited" : "Favorite"}
        </button>
      </div>

      <section className="grid gap-6 md:grid-cols-[minmax(240px,320px)_1fr]">
        <MoviePoster posterUrl={movie.posterUrl} title={movie.title} />

        <div className="rounded-xl bg-surface p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-foreground">{movie.title}</h1>
            <StatusBadge status={movie.status} />
          </div>

          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <DetailRow label="Release year" value={movie.releaseYear} />
            <DetailRow label="Genre" value={movie.genre} />
            <DetailRow label="Duration" value={formatDuration(movie.duration)} />
            <DetailRow label="Director" value={movie.director} />
            <DetailRow label="Added" value={formatDate(movie.addedDate)} />
            {movie.watchedDate && (
              <DetailRow label="Watched" value={formatDate(movie.watchedDate)} />
            )}
          </dl>

          <div className="mt-6">
            <h2 className="text-sm text-gray-400">Description</h2>
            <p className="mt-2 whitespace-pre-wrap text-foreground">
              {movie.description || "Not provided"}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-xl bg-surface p-5 md:p-6">
        <h2 className="text-xl font-semibold text-foreground">Quick actions</h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="movie-status" className="mb-2 block text-sm text-gray-400">
              Status
            </label>
            <select
              id="movie-status"
              value={movie.status}
              disabled={requestRunning}
              onChange={(event) => runUpdate({ status: event.target.value })}
              className="w-full rounded-lg border border-gray-600 bg-background px-3 py-2 text-foreground outline-none focus:border-primary"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status[0] + status.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
            {movie.status !== "WATCHED" && (
              <button
                type="button"
                disabled={requestRunning}
                onClick={() => runUpdate({ status: "WATCHED" })}
                className="mt-3 rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Mark as watched
              </button>
            )}
          </div>

          <div>
            <p className="mb-2 text-sm text-gray-400">Rating</p>
            <RatingPicker
              value={movie.rating}
              disabled={requestRunning}
              onChange={(rating) => runUpdate({ rating })}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="movie-review" className="mb-2 block text-sm text-gray-400">
              Review
            </label>
            <textarea
              id="movie-review"
              rows="4"
              disabled={requestRunning}
              value={reviewDraft}
              onChange={handleReviewChange}
              className="w-full rounded-lg border border-gray-600 bg-background px-3 py-2 text-foreground outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                disabled={requestRunning}
                onClick={handleReviewSave}
                className="rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Save review
              </button>
              {reviewSaved && (
                <span role="status" className="text-sm text-green-400">
                  Saved
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
