export default function Loading() {
    return (
        <section className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10"
        aria-busy="true"
        arial-label="Memuat katalog"
        >
            <div className="mb-6 space-y-3 lg:mb-8">
        <div className="h-3 w-16 animate-pulse rounded bg-lavender-tua" />
        <div className="h-9 w-64 animate-pulse rounded-lg bg-lavender-tua lg:h-12" />
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }, (_, i) => (
          <li
            key={i}
            className="rounded-2xl border border-garis bg-kertas p-2.5 sm:p-3"
          >
            <div className="aspect-[3/4] animate-pulse rounded-xl bg-lavender" />
            <div className="mt-3 space-y-2">
              <div className="h-5 w-20 animate-pulse rounded-full bg-lavender-tua" />
              <div className="h-3 w-24 animate-pulse rounded bg-lavender" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}