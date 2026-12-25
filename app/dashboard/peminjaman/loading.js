export default function Loading() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Memuat peminjaman">
      <div className="h-10 w-56 animate-pulse rounded-lg bg-lavender-tua" />
      <div className="flex gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-8 w-28 animate-pulse rounded-full bg-lavender" />
        ))}
      </div>
      <div className="space-y-2 rounded-2xl border border-garis bg-kertas p-4">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-14 animate-pulse rounded-lg bg-lavender" />
        ))}
      </div>
    </div>
  );
}