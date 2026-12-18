export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  iconClassName = "text-primary",
}) {
  return (
    <article className="rounded-xl bg-surface p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`rounded-lg bg-background p-2 ${iconClassName}`}>
          <Icon size={22} aria-hidden="true" />
        </div>
        <p className="text-sm text-gray-400">{label}</p>
      </div>
      <p className="mt-4 text-3xl font-bold text-foreground">{value}</p>
      {hint && <p className="mt-1 text-sm text-gray-400">{hint}</p>}
    </article>
  );
}
