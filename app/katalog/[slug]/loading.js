export default function Loading() {
  return (
    <section
      className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10"
      aria-busy="true"
      aria-label="Memuat detail buku"
    >
      <div className="h-4 w-32 animate-pulse rounded bg-lavender-tua" />
      <div className="mt-5 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <div className="mx-auto aspect-[3/4] w-full max-w-[220px] animate-pulse rounded-xl bg-lavender lg:mx-0 lg:max-w-none" />
        <div className="space-y-4">
          <div className="h-6 w-24 animate-pulse rounded-full bg-lavender-tua" />
          <div className="h-12 w-3/4 animate-pulse rounded-lg bg-lavender-tua" />
          <div className="h-4 w-48 animate-pulse rounded bg-lavender" />
          <div className="h-28 w-full max-w-prose animate-pulse rounded-lg bg-lavender" />
        </div>
      </div>
    </section>
  );
}