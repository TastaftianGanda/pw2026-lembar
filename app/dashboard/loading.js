export default function Loading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Memuat ringkasan">
      <div className="h-12 w-64 animate-pulse rounded-lg bg-lavender-tua" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-lavender" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 animate-pulse rounded-2xl bg-lavender" />
        <div className="h-64 animate-pulse rounded-2xl bg-lavender" />
      </div>
    </div>
  );
}