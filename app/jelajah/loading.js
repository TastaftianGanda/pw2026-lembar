export default function Loading() {
  return (
    <section
      className="mx-auto max-w-[1100px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10"
      aria-busy="true"
      aria-label="Memuat buku dari Open Library"
    >
      <div className="mb-6 space-y-3">
        <div className="h-3 w-32 animate-pulse rounded bg-lavender-tua" />
        <div className="h-9 w-64 animate-pulse rounded-lg bg-lavender-tua" />
      </div>
      <div className="mb-6 flex gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-lavender" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="space-y-2">
            <div className="aspect-[2/3] animate-pulse rounded-2xl bg-lavender" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-lavender" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-lavender" />
          </div>
        ))}
      </div>
    </section>
  );
}