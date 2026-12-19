export default function Footer() {
  return (
    <footer className="bg-ungu-tua text-lavender">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-[18px] py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-16">
        <span className="font-judul text-2xl font-semibold text-lime">
          lembar.
        </span>
        <p className="text-sm">
          Perpustakaan Kampus <span className="mx-1 opacity-60">/</span> Bacaan
          untuk semua.
        </p>
      </div>
    </footer>
  );
}