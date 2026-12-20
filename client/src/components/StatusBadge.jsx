const statusStyles = {
  PLANNED: "border-white/15 bg-background/80 text-gray-200",
  WATCHING: "border-rating/40 bg-rating/15 text-rating",
  WATCHED: "border-green-400/40 bg-green-500/15 text-green-300",
};

const statusLabels = {
  PLANNED: "Planned",
  WATCHING: "Watching",
  WATCHED: "Watched",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur ${statusStyles[status] ?? statusStyles.PLANNED}`}
    >
      {statusLabels[status] ?? status}
    </span>
  );
}
