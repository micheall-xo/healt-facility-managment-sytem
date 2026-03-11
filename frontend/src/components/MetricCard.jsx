export default function MetricCard({ label, value, accent }) {
  return (
    <article className="panel px-5 py-5">
      <div
        className={`inline-flex rounded-2xl px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${
          accent === "soft" ? "bg-violet-100 text-violet-700" : "bg-violet-50 text-violet-800"
        }`}
      >
        {label}
      </div>
      <p className="mt-4 font-display text-4xl text-slate-900">{value}</p>
    </article>
  );
}
