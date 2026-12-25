export default function Loading() {
  return (
    <section
      className="mx-auto max-w-[900px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10"
      aria-busy="true"
      aria-label="Memuat pinjaman"
    >
      <div className="mb-6 space-y-3">
        <div className="h-3 w-16 animate-pulse rounded bg-lavender-tua" />
        <div className="h-9 w-56 animate-pulse rounded-lg bg-lavender-tua" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-lavender" />
        ))}
      </div>
    </section>
  );
}