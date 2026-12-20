import { useState } from "react";
import { Film } from "lucide-react";
import { useNavigate } from "react-router-dom";

const statuses = ["PLANNED", "WATCHING", "WATCHED"];
const currentYear = new Date().getFullYear();

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-background/80 px-4 py-2.5 text-foreground outline-none transition placeholder:text-gray-500 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary aria-[invalid=true]:border-primary";

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-1 text-primary">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

function PosterPreview({ posterUrl }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const showPoster = posterUrl && failedUrl !== posterUrl;

  return (
    <div className="mt-3 flex items-center gap-4">
      <div className="aspect-2/3 w-24 overflow-hidden rounded-xl border border-white/10 bg-background">
        {showPoster ? (
          <img
            src={posterUrl}
            alt="Movie poster preview"
            className="h-full w-full object-cover"
            onError={() => setFailedUrl(posterUrl)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            <Film size={28} aria-hidden="true" />
          </div>
        )}
      </div>
      <span className="text-sm text-gray-400">Poster preview</span>
    </div>
  );
}

function getInitialValues(initialValues) {
  return {
    title: initialValues?.title ?? "",
    releaseYear:
      initialValues?.releaseYear === null ||
      initialValues?.releaseYear === undefined
        ? ""
        : String(initialValues.releaseYear),
    genre: initialValues?.genre ?? "",
    duration:
      initialValues?.duration === null || initialValues?.duration === undefined
        ? ""
        : String(initialValues.duration),
    director: initialValues?.director ?? "",
    posterUrl: initialValues?.posterUrl ?? "",
    description: initialValues?.description ?? "",
    status: initialValues?.status ?? "PLANNED",
    rating:
      initialValues?.rating === null || initialValues?.rating === undefined
        ? ""
        : String(initialValues.rating),
    review: initialValues?.review ?? "",
    isFavorite: Boolean(initialValues?.isFavorite),
  };
}

function validate(values) {
  const errors = {};
  const releaseYear = values.releaseYear.trim();
  const duration = values.duration.trim();
  const rating = values.rating.trim();

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  }

  if (!statuses.includes(values.status)) {
    errors.status = "Choose a valid status.";
  }

  if (
    releaseYear &&
    (!Number.isInteger(Number(releaseYear)) ||
      Number(releaseYear) < 1888 ||
      Number(releaseYear) > currentYear + 5)
  ) {
    errors.releaseYear = `Release year must be a whole number from 1888 to ${currentYear + 5}.`;
  }

  if (
    duration &&
    (!Number.isInteger(Number(duration)) ||
      Number(duration) < 1 ||
      Number(duration) > 1000)
  ) {
    errors.duration = "Duration must be a whole number from 1 to 1000.";
  }

  if (
    rating &&
    (!Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 10)
  ) {
    errors.rating = "Rating must be a whole number from 1 to 10.";
  }

  return errors;
}

function prepareData(values) {
  const optionalText = (value) => (value.trim() ? value.trim() : null);

  return {
    title: values.title.trim(),
    status: values.status,
    releaseYear: values.releaseYear.trim()
      ? Number(values.releaseYear)
      : null,
    duration: values.duration.trim() ? Number(values.duration) : null,
    rating: values.rating.trim() ? Number(values.rating) : null,
    isFavorite: values.isFavorite,
    genre: optionalText(values.genre),
    director: optionalText(values.director),
    posterUrl: optionalText(values.posterUrl),
    description: optionalText(values.description),
    review: optionalText(values.review),
  };
}

export default function MovieForm({
  initialValues,
  onSubmit,
  submitLabel,
  saving,
}) {
  const navigate = useNavigate();
  const [values, setValues] = useState(() => getInitialValues(initialValues));
  const [errors, setErrors] = useState({});

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSubmit(prepareData(values));
    }
  };

  const describedBy = (field) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-white/10 bg-surface/95 p-4 shadow-xl shadow-black/10 md:p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="title" label="Title" required error={errors.title}>
          <input
            id="title"
            type="text"
            required
            value={values.title}
            onChange={(event) => updateValue("title", event.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={describedBy("title")}
            className={inputClass}
          />
        </Field>

        <Field id="releaseYear" label="Release year" error={errors.releaseYear}>
          <input
            id="releaseYear"
            type="number"
            min="1888"
            max={currentYear + 5}
            value={values.releaseYear}
            onChange={(event) => updateValue("releaseYear", event.target.value)}
            aria-invalid={Boolean(errors.releaseYear)}
            aria-describedby={describedBy("releaseYear")}
            className={inputClass}
          />
        </Field>

        <Field id="genre" label="Genre">
          <input
            id="genre"
            type="text"
            value={values.genre}
            onChange={(event) => updateValue("genre", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id="duration" label="Duration (minutes)" error={errors.duration}>
          <input
            id="duration"
            type="number"
            min="1"
            max="1000"
            value={values.duration}
            onChange={(event) => updateValue("duration", event.target.value)}
            aria-invalid={Boolean(errors.duration)}
            aria-describedby={describedBy("duration")}
            className={inputClass}
          />
        </Field>

        <Field id="director" label="Director">
          <input
            id="director"
            type="text"
            value={values.director}
            onChange={(event) => updateValue("director", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id="posterUrl" label="Poster URL">
          <input
            id="posterUrl"
            type="text"
            value={values.posterUrl}
            onChange={(event) => updateValue("posterUrl", event.target.value)}
            className={inputClass}
          />
          {values.posterUrl && <PosterPreview posterUrl={values.posterUrl} />}
        </Field>

        <Field id="status" label="Status" required error={errors.status}>
          <select
            id="status"
            required
            value={values.status}
            onChange={(event) => updateValue("status", event.target.value)}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={describedBy("status")}
            className={inputClass}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status[0] + status.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </Field>

        <Field id="rating" label="Rating" error={errors.rating}>
          <select
            id="rating"
            value={values.rating}
            onChange={(event) => updateValue("rating", event.target.value)}
            aria-invalid={Boolean(errors.rating)}
            aria-describedby={describedBy("rating")}
            className={inputClass}
          >
            <option value="">No rating</option>
            {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
              <option key={rating} value={rating}>
                {rating}
              </option>
            ))}
          </select>
        </Field>

        <div className="md:col-span-2">
          <Field id="description" label="Description">
            <textarea
              id="description"
              rows="4"
              value={values.description}
              onChange={(event) => updateValue("description", event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field id="review" label="Review">
            <textarea
              id="review"
              rows="4"
              value={values.review}
              onChange={(event) => updateValue("review", event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>

        <label htmlFor="isFavorite" className="flex min-h-10 items-center gap-3 text-foreground">
          <input
            id="isFavorite"
            type="checkbox"
            checked={values.isFavorite}
            onChange={(event) => updateValue("isFavorite", event.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          Add to favorites
        </label>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="min-h-10 rounded-xl border border-white/10 px-4 py-2 font-semibold text-foreground transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="min-h-10 rounded-xl bg-gradient-to-r from-primary to-red-500 px-4 py-2 font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-primary/35 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
