import Link from "next/link";
import { TOPIK, ambilBukuTopik } from "@/lib/open-library";
import KartuOpenLibrary from "@/components/jelajah/kartu-open-library";

export const metadata = {
  title: "Jelajah Open Library",
  description:
    "Temukan bacaan lain dari Open Library, perpustakaan terbuka di internet.",
};

export default async function JelajahPage({ searchParams }) {
  const { topik: diminta } = await searchParams;

  // Whitelist: topik yang tidak dikenal jatuh ke topik pertama
  const topik = TOPIK.find((t) => t.kunci === diminta) ?? TOPIK[0];

  // Dipanggil di SERVER. Kalau gagal, error.js yang tampil.
  const daftar = await ambilBukuTopik(topik.kunci);

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10">
      <header className="mb-6">
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Dari luar koleksi kita
        </p>
        <h1 className="mt-1 font-judul text-3xl font-bold leading-tight sm:text-4xl">
          Jelajah Open Library
        </h1>
        <p className="mt-2 max-w-[60ch] text-sm text-redup">
          Bacaan tambahan dari Open Library. Buku di halaman ini tidak ada di
          koleksi Lembar, tapi kamu bisa membuka detailnya di sana.
        </p>
      </header>

      <nav
        aria-label="Pilih topik"
        className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {TOPIK.map((t) => {
          const aktif = t.kunci === topik.kunci;
          return (
            <Link
              key={t.kunci}
              href={`/jelajah?topik=${t.kunci}`}
              aria-current={aktif ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                aktif
                  ? "bg-ungu text-kertas"
                  : "bg-lavender text-ungu hover:bg-lavender-tua"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>

      {daftar.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">
            Belum ada buku untuk topik ini
          </p>
          <p className="mt-1 text-sm text-redup">Coba pilih topik yang lain.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {daftar.map((b) => (
            <KartuOpenLibrary key={b.kunci} buku={b} />
          ))}
        </ul>
      )}

      <p className="mt-8 text-xs text-redup">
        Data dari{" "}
        <a
          href="https://openlibrary.org"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-ungu hover:underline"
        >
          Open Library
        </a>
        . Hasil disimpan sementara selama 1 jam.
      </p>
    </section>
  );
}