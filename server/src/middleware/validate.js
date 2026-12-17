const STATUSES = ["PLANNED", "WATCHING", "WATCHED"];
const isEmpty = (v) => v === undefined || v === null || v === "";

export function validateMovie(req, res, next) {
  const body = req.body ?? {};
  const isCreate = req.method === "POST";
  const errors = [];

  if ((isCreate || "title" in body) &&
      (typeof body.title !== "string" || !body.title.trim()))
    errors.push("Title is required");

  if ("status" in body && !STATUSES.includes(body.status))
    errors.push("Status must be PLANNED, WATCHING or WATCHED");

  const checkInt = (field, min, max) => {
    const v = body[field];
    if (!isEmpty(v) && (!Number.isInteger(v) || v < min || v > max))
      errors.push(`${field} must be a whole number from ${min} to ${max}`);
  };
  checkInt("rating", 1, 10);
  checkInt("releaseYear", 1888, new Date().getFullYear() + 5);
  checkInt("duration", 1, 1000);

  for (const f of ["genre", "director", "posterUrl", "description", "review"])
    if (!isEmpty(body[f]) && typeof body[f] !== "string")
      errors.push(`${f} must be text`);

  if ("isFavorite" in body && typeof body.isFavorite !== "boolean")
    errors.push("isFavorite must be true or false");

  if (!isEmpty(body.watchedDate) &&
      (typeof body.watchedDate !== "string" || isNaN(Date.parse(body.watchedDate))))
    errors.push("watchedDate must be a valid date");

  if (errors.length) return res.status(400).json({ errors });
  next();
}