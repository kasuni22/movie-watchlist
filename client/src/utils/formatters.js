export function formatDuration(minutes) {
  if (!minutes) return "Not provided";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (!hours) return `${remainingMinutes}m`;
  if (!remainingMinutes) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
}

export function formatWatchTime(minutes) {
  const duration = formatDuration(minutes);
  if (minutes <= 24 * 60) return duration;

  const days = Math.floor(minutes / (24 * 60));
  const remainingMinutes = minutes % (24 * 60);
  const hours = Math.floor(remainingMinutes / 60);
  const mins = remainingMinutes % 60;
  const parts = [];

  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (mins) parts.push(`${mins}m`);

  return `${duration} (${parts.join(" ")})`;
}

export function formatMonth(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  if (!year || !monthNumber) return month;

  return new Date(year, monthNumber - 1, 1).toLocaleDateString(undefined, {
    month: "short",
    year: "numeric",
  });
}
