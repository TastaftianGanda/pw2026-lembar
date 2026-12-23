import KatalogInteraktif from "@/components/buku/katalog-interaktif";
import { ambilDaftarBuku, ambilDaftarKategori } from "@/lib/buku";

export const metadata = {
  title: "Katalog",
  description: "Jelajahi koleksi buku perpustakaan kampus Lembar.",
};

export default async function KatalogPage({ searchParams }) {
  const sp = await searchParams;

  const [daftar, kategori] = await Promise.all([
    ambilDaftarBuku(),
    ambilDaftarKategori(),
  ]);

  // Nilai awal diambil dari URL, tapi hanya diterima kalau valid
  const awalQ = String(sp.q ?? "").slice(0, 100);
  const awalKategori = kategori.some((k) => k.slug === sp.kategori)
    ? sp.kategori
    : "semua";

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10">
      <header className="mb-6 lg:mb-8">
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Katalog
        </p>
        <h1 className="mt-1 font-judul text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Jelajahi <em className="text-ungu">koleksi</em> kami
        </h1>
      </header>

      <KatalogInteraktif
        daftar={daftar}
        kategori={kategori}
        awalQ={awalQ}
        awalKategori={awalKategori}
      />
    </section>
  );
}