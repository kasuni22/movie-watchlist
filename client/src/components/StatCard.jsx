export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  iconClassName = "text-primary",
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-surface/95 p-5 shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-2xl hover:shadow-black/20">
      <div className="flex items-center gap-3">
        <div
          className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-rating/10 ${iconClassName}`}
        >
          <Icon size={22} aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-gray-300">{label}</p>
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-foreground">{value}</p>
      {hint && <p className="mt-1 text-sm text-gray-400">{hint}</p>}
    </article>
  );
}
