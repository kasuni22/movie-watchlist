import { AlertCircle, Clapperboard, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export function LoadingState() {
  return (
    <div
      role="status"
      aria-label="Loading movies"
      className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    >
      {Array.from({ length: 10 }, (_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-surface/95"
        >
          <div className="aspect-[2/3] bg-gradient-to-br from-white/10 to-background" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-4/5 rounded-full bg-white/10" />
            <div className="h-3 w-2/5 rounded-full bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, message, actionLabel, actionTo, onAction }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface/95 px-6 py-16 text-center shadow-xl shadow-black/10">
      <div className="mx-auto grid size-20 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-rating/10 text-primary">
        <Clapperboard size={38} aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-gray-400">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-10 items-center rounded-xl bg-gradient-to-r from-primary to-red-500 px-5 py-2 font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {actionLabel}
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex min-h-10 items-center rounded-xl bg-gradient-to-r from-primary to-red-500 px-5 py-2 font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-primary/20 bg-surface/95 px-6 py-16 text-center shadow-xl shadow-black/10">
      <div className="mx-auto grid size-20 place-items-center rounded-2xl bg-primary/10 text-primary">
        <AlertCircle size={38} aria-hidden="true" />
      </div>
      <p className="mt-6 text-foreground">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-5 py-2 font-semibold text-white transition hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <RefreshCw size={18} aria-hidden="true" /> Retry
      </button>
    </div>
  );
}
