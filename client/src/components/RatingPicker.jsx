import { Star } from "lucide-react";

export default function RatingPicker({ value, onChange, disabled }) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
          <button
            key={rating}
            type="button"
            disabled={disabled}
            aria-label={`Rate ${rating} out of 10`}
            aria-pressed={value === rating}
            onClick={() => onChange(rating)}
            className={`grid min-h-10 place-items-center rounded-xl border p-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 ${
              value === rating
                ? "border-rating/40 bg-rating/15 text-rating shadow-lg shadow-rating/10"
                : "border-white/10 bg-background/70 text-gray-400 hover:border-rating/30 hover:text-rating"
            }`}
          >
            <Star
              size={22}
              fill={value === rating ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
      <button
        type="button"
        disabled={disabled || value === null}
        onClick={() => onChange(null)}
        className="mt-3 min-h-10 rounded-lg px-2 text-sm text-gray-400 underline underline-offset-4 hover:bg-white/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Clear rating
      </button>
    </div>
  );
}
