import { AlertCircle, CheckCircle2, X } from "lucide-react";

export default function Toast({ toast, onDismiss }) {
  const isError = toast.type === "error";
  const Icon = isError ? AlertCircle : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-toast-in pointer-events-auto relative flex min-h-10 items-start gap-3 overflow-hidden rounded-2xl border px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl ${
        isError
          ? "border-primary/40 bg-surface/95 text-foreground"
          : "border-green-500/40 bg-surface/95 text-foreground"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${
          isError ? "bg-primary" : "bg-green-400"
        }`}
      />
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
        className="grid min-h-10 min-w-10 place-items-center rounded-xl text-gray-300 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
