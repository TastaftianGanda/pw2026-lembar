function MotifBuku({ className }) {
  return (
    <svg
      viewBox="0 0 147 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          opacity={0.25 + i * 0.08}
          transform={`translate(${i * 1.6} ${-i * 0.5})`}
          d="M2 24 Q36 6 72 32 Q108 6 134 24 L134 66 Q108 48 72 76 Q36 48 2 66 Z"
        />
      ))}
      <path d="M72 32 V76" />
    </svg>
  );
}

export default function PanelAuth({ label, judul, teks, children }) {
  return (
    <div className="mx-auto grid max-w-[1280px] gap-5 px-5 py-6 sm:px-8 lg:grid-cols-[472px_1fr] lg:gap-6 lg:px-16 lg:py-10">
      <aside className="relative flex flex-col overflow-hidden rounded-3xl bg-ungu-tua p-5 text-kertas lg:min-h-[449px] lg:p-8">
        <p className="font-label text-xs uppercase tracking-[0.25em] text-lime lg:tracking-[0.4em]">
          {label}
        </p>
        <h2 className="mt-4 max-w-[16rem] font-judul text-3xl font-bold leading-[1.1] sm:max-w-none sm:text-4xl lg:mt-5 lg:text-6xl lg:leading-[1.05]">
          {judul}
        </h2>
        <p className="mt-3 max-w-sm text-sm text-lavender lg:mt-4 lg:text-base">
          {teks}
        </p>
        <MotifBuku className="absolute right-4 top-4 w-20 text-lime opacity-70 lg:bottom-5 lg:right-5 lg:top-auto lg:w-36 lg:opacity-100" />
      </aside>

      <section className="rounded-3xl border border-garis bg-kertas p-5 lg:p-[25px]">
        {children}
      </section>
    </div>
  );
}