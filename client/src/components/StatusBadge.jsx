const statusStyles = {
  PLANNED: "bg-gray-600 text-white",
  WATCHING: "bg-blue-600 text-white",
  WATCHED: "bg-green-600 text-white",
};

const statusLabels = {
  PLANNED: "Planned",
  WATCHING: "Watching",
  WATCHED: "Watched",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status] ?? statusStyles.PLANNED}`}
    >
      {statusLabels[status] ?? status}
    </span>
  );
}
