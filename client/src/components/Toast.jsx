import { AlertCircle, CheckCircle2, X } from "lucide-react";

export default function Toast({ toast, onDismiss }) {
  const isError = toast.type === "error";
  const Icon = isError ? AlertCircle : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-auto flex min-h-10 items-start gap-3 rounded-lg border px-4 py-3 shadow-xl ${
        isError
          ? "border-primary/60 bg-surface text-foreground"
          : "border-green-500/50 bg-surface text-foreground"
      }`}
    >
      <Icon
        size={20}
        className={isError ? "mt-0.5 text-primary" : "mt-0.5 text-green-400"}
        aria-hidden="true"
      />
      <p className="flex-1 text-sm">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded p-1 text-gray-300 hover:bg-background hover:text-foreground"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
