import {
  CalendarDays,
  Clapperboard,
  Filter,
  ListFilter,
  Search,
  Star,
  X,
} from "lucide-react";

const selectClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-background/80 py-2.5 pl-10 pr-9 text-foreground outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary";

export default function MovieFilters({
  filters,
  onChange,
  genreOptions,
  yearOptions,
  statusOptions,
  onClear,
}) {
  const active =
    Boolean(filters.search) ||
    Boolean(filters.genre) ||
    Boolean(filters.year) ||
    Boolean(filters.status) ||
    Boolean(filters.rating);

  const updateFilter = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-surface/95 p-4 shadow-xl shadow-black/10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Filter size={16} className="text-primary" aria-hidden="true" />
          <span>{active ? "Filters active" : "Filter collection"}</span>
        </div>
        {active && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X size={16} aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
      <div className="min-w-[16rem] flex-1">
        <label htmlFor="movie-search" className="sr-only">
          Search movies
        </label>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="movie-search"
            type="search"
            value={filters.search}
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Search movies..."
            className="w-full min-h-11 rounded-xl border border-white/10 bg-background/80 py-2.5 pl-10 pr-10 text-foreground outline-none transition placeholder:text-gray-500 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => updateFilter("search", "")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 min-h-10 min-w-10 -translate-y-1/2 rounded-xl p-1 text-gray-400 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full sm:w-52">
        <label htmlFor="movie-genre" className="sr-only">
          Filter by genre
        </label>
        <Clapperboard
          size={17}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        />
        <select
          id="movie-genre"
          value={filters.genre}
          onChange={(event) => updateFilter("genre", event.target.value)}
          className={selectClass}
        >
          <option value="">All genres</option>
          {genreOptions.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="relative w-full sm:w-52">
        <label htmlFor="movie-year" className="sr-only">
          Filter by year
        </label>
        <CalendarDays
          size={17}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        />
        <select
          id="movie-year"
          value={filters.year}
          onChange={(event) => updateFilter("year", event.target.value)}
          className={selectClass}
        >
          <option value="">All years</option>
          {yearOptions.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {statusOptions.length > 0 && (
        <div className="relative w-full sm:w-52">
          <label htmlFor="movie-status" className="sr-only">
            Filter by status
          </label>
          <ListFilter
            size={17}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <select
            id="movie-status"
            value={filters.status}
            onChange={(event) => updateFilter("status", event.target.value)}
            className={selectClass}
          >
            <option value="">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status[0] + status.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="relative w-full sm:w-52">
        <label htmlFor="movie-rating" className="sr-only">
          Filter by rating
        </label>
        <Star
          size={17}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        />
        <select
          id="movie-rating"
          value={filters.rating}
          onChange={(event) => updateFilter("rating", event.target.value)}
          className={selectClass}
        >
          <option value="">Any rating</option>
          {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
            <option key={rating} value={rating}>
              {rating}
            </option>
          ))}
        </select>
      </div>

      </div>
    </div>
  );
}
