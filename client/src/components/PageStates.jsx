import { LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";

export function LoadingState() {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-gray-400">
      <LoaderCircle className="animate-spin" aria-hidden="true" />
      <span>Loading movies...</span>
    </div>
  );
}

export function EmptyState({ title, message, actionLabel, actionTo, onAction }) {
  return (
    <div className="rounded-xl bg-surface px-6 py-16 text-center">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-gray-400">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-block rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link
          to={actionTo}
          className="mt-6 inline-block rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-xl bg-surface px-6 py-16 text-center">
      <p className="text-foreground">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
      >
        Retry
      </button>
    </div>
  );
}
