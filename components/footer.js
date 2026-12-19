export default function Footer() {
  return (
    <footer className="bg-ungu-tua text-lavender">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-1.5 px-[18px] py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4 lg:px-16">
        <span className="font-judul text-xl font-semibold text-lime sm:text-2xl">
          lembar.
        </span>
        <p className="text-xs sm:text-sm">
          Perpustakaan Kampus <span className="mx-1 opacity-60">/</span> Bacaan
          untuk semua.
        </p>
      </div>
    </footer>
  );
}