export default function Loading() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Memuat kategori">
      <div className="h-10 w-48 animate-pulse rounded-lg bg-lavender-tua" />
      <div className="space-y-2 rounded-2xl border border-garis bg-kertas p-4">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-10 animate-pulse rounded-lg bg-lavender" />
        ))}
      </div>
    </div>
  );
}