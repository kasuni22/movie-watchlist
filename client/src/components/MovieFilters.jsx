import { Search, X } from "lucide-react";

const selectClass =
  "w-full rounded-lg border border-gray-600 bg-background px-3 py-2 text-foreground outline-none focus:border-primary";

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
    <div className="mt-6 flex flex-col gap-3 rounded-xl bg-surface p-4 md:flex-row md:flex-wrap md:items-end">
      <div className="min-w-0 flex-1 md:min-w-48">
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
            className="w-full rounded-lg border border-gray-600 bg-background py-2 pl-10 pr-10 text-foreground outline-none focus:border-primary"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => updateFilter("search", "")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-foreground"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="md:w-40">
        <label htmlFor="movie-genre" className="sr-only">
          Filter by genre
        </label>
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

      <div className="md:w-36">
        <label htmlFor="movie-year" className="sr-only">
          Filter by year
        </label>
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
        <div className="md:w-40">
          <label htmlFor="movie-status" className="sr-only">
            Filter by status
          </label>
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

      <div className="md:w-36">
        <label htmlFor="movie-rating" className="sr-only">
          Filter by rating
        </label>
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

      {active && (
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-gray-600 px-4 py-2 text-sm font-semibold text-foreground hover:bg-background"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
