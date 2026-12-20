import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Film,
  Heart,
  Pencil,
  Trash2,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteMovie, getErrorMessage, getMovie, updateMovie } from "../api/movies";
import { ErrorState, LoadingState } from "../components/PageStates";
import RatingPicker from "../components/RatingPicker";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../components/ToastContext";
import usePageTitle from "../hooks/usePageTitle";
import { formatDuration } from "../utils/formatters";

const statuses = ["PLANNED", "WATCHING", "WATCHED"];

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
    <div className="aspect-2/3 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-surface to-background shadow-2xl shadow-black/40">
      {showPoster ? (
        <img
          src={posterUrl}
          alt={`${title} poster`}
          className="h-full w-full object-cover"
          onError={() => setPosterFailed(true)}
        />
      ) : (
        <div className="relative flex h-full items-center justify-center overflow-hidden text-gray-600">
          <Film size={96} className="absolute opacity-20" aria-hidden="true" />
          <span className="relative text-3xl font-bold tracking-widest text-white/15">
            {title
              .split(/\s+/)
              .slice(0, 2)
              .map((word) => word[0])
              .join("")
              .toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}

function MovieBackdrop({ posterUrl }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const showPoster = Boolean(posterUrl) && !posterFailed;

  if (!showPoster) return null;

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <img
        src={posterUrl}
        alt=""
        className="h-full w-full scale-110 object-cover blur-2xl"
        onError={() => setPosterFailed(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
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
  const { showToast } = useToast();
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);
  const [requestRunning, setRequestRunning] = useState(false);
  const [reviewDraft, setReviewDraft] = useState("");
  usePageTitle(movie?.title ?? "Movie details");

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

    try {
      const updatedMovie = await updateMovie(id, data);
      setMovie(updatedMovie);

      if (options.syncReview) {
        setReviewDraft(updatedMovie.review ?? "");
      }
      showToast(options.successMessage ?? `${updatedMovie.title} updated`);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
      if (options.syncReview) {
        setReviewDraft(movie?.review ?? "");
      }
    } finally {
      setRequestRunning(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${movie.title}?`)) return;

    setRequestRunning(true);

    try {
      await deleteMovie(id);
      showToast(`${movie.title} deleted`);
      navigate("/movies");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
      setRequestRunning(false);
    }
  };

  const handleReviewChange = (event) => {
    setReviewDraft(event.target.value);
  };

  const handleReviewSave = () => {
    runUpdate(
      { review: reviewDraft.trim() ? reviewDraft.trim() : null },
      { syncReview: true, successMessage: "Review saved" },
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
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link
          to="/movies"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-foreground transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back
        </Link>
        <Link
          to={`/movies/${id}/edit`}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-surface/80 px-3 py-2 text-sm text-foreground transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Pencil size={16} aria-hidden="true" /> Edit
        </Link>
        <button
          type="button"
          disabled={requestRunning}
          onClick={handleDelete}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Trash2 size={16} aria-hidden="true" /> Delete
        </button>
        <button
          type="button"
          disabled={requestRunning}
          onClick={() =>
            runUpdate(
              { isFavorite: !movie.isFavorite },
              {
                successMessage: movie.isFavorite
                  ? `${movie.title} removed from favorites`
                  : `${movie.title} added to favorites`,
              },
            )
          }
          aria-label={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-surface/80 px-3 py-2 text-sm text-foreground transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-2xl shadow-black/25">
        <MovieBackdrop posterUrl={movie.posterUrl} />
        <div className="relative grid gap-6 p-5 sm:p-6 md:grid-cols-[minmax(220px,280px)_1fr] md:p-8">
          <div className="mx-auto w-52 sm:w-60 md:mx-0 md:w-full">
            <MoviePoster posterUrl={movie.posterUrl} title={movie.title} />
          </div>

          <div className="flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
                {movie.title}
              </h1>
              <StatusBadge status={movie.status} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {movie.releaseYear && (
                <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1.5 text-sm text-gray-200 backdrop-blur">
                  {movie.releaseYear}
                </span>
              )}
              {movie.genre && (
                <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1.5 text-sm text-gray-200 backdrop-blur">
                  {movie.genre}
                </span>
              )}
              {movie.duration && (
                <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1.5 text-sm text-gray-200 backdrop-blur">
                  {formatDuration(movie.duration)}
                </span>
              )}
              <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1.5 text-sm text-gray-200 backdrop-blur">
                {movie.status[0] + movie.status.slice(1).toLowerCase()}
              </span>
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
              <h2 className="text-sm font-medium text-gray-400">Description</h2>
              <p className="mt-2 whitespace-pre-wrap leading-7 text-gray-200">
                {movie.description || "Not provided"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-surface/95 p-5 shadow-xl shadow-black/10 md:p-6">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-primary" />
          <h2 className="text-xl font-semibold text-foreground">Quick actions</h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p id="movie-status-label" className="mb-2 text-sm text-gray-400">
              Status
            </p>
            <div
              id="movie-status"
              role="group"
              aria-labelledby="movie-status-label"
              className="grid grid-cols-3 overflow-hidden rounded-xl border border-white/10 bg-background/70 p-1"
            >
              {statuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  disabled={requestRunning}
                  aria-pressed={movie.status === status}
                  onClick={() =>
                    runUpdate(
                      { status },
                      {
                        successMessage: `Status changed to ${
                          status[0] + status.slice(1).toLowerCase()
                        }`,
                      },
                    )
                  }
                  className={`min-h-10 rounded-lg px-2 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${
                    movie.status === status
                      ? "bg-primary text-white shadow"
                      : "text-gray-300 hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  {status[0] + status.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
            {movie.status !== "WATCHED" && (
              <button
                type="button"
                disabled={requestRunning}
                onClick={() =>
                  runUpdate(
                    { status: "WATCHED" },
                    { successMessage: "Status changed to Watched" },
                  )
                }
                className="mt-3 min-h-10 rounded-xl bg-primary px-4 py-2 font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
              onChange={(rating) =>
                runUpdate(
                  { rating },
                  {
                    successMessage:
                      rating === null ? "Rating cleared" : `Rating set to ${rating}`,
                  },
                )
              }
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
              className="min-h-28 w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-foreground outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                disabled={requestRunning}
                onClick={handleReviewSave}
                className="min-h-10 rounded-xl bg-primary px-4 py-2 font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Save review
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
