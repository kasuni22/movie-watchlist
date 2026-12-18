import { Star } from "lucide-react";

export default function RatingPicker({ value, onChange, disabled }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
          <button
            key={rating}
            type="button"
            disabled={disabled}
            aria-label={`Rate ${rating} out of 10`}
            aria-pressed={value === rating}
            onClick={() => onChange(rating)}
            className={`rounded-lg p-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 ${
              value === rating
                ? "bg-primary/20 text-rating"
                : "bg-background text-gray-400 hover:text-rating"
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
        className="mt-3 text-sm text-gray-400 underline hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        Clear rating
      </button>
    </div>
  );
}
