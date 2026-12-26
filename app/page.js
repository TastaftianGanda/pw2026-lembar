import Link from "next/link";
import { ambilDaftarBuku, ambilDaftarKategori } from "@/lib/buku";
import KartuBuku from "@/components/buku/kartu-buku";
import Statistik from "@/components/beranda/statistik";
import KategoriCepat from "@/components/beranda/kategori-cepat";

// judul tidak ikut template di layout
export const metadata = {
  title: { absolute: "Lembar: perpustakaan digital" },
  description:
    "Lembar adalah perpustakaan digital. Cari buku, pinjam dengan mudah, dan baca ulasan dari anggota lain.",
};

// Datanya dari database dan berubah-ubah, jadi dirender saat diminta
export const dynamic = "force-dynamic";

export default async function Beranda() {
  const [semua, kategori] = await Promise.all([
    ambilDaftarBuku(),
    ambilDaftarKategori(),
  ]);
  const pilihan = semua.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1100px] space-y-12 px-5 py-8 sm:px-8 lg:space-y-16 lg:px-16 lg:py-14">
      <section aria-labelledby="judul-utama" className="max-w-[720px]">
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Perpustakaan digital
        </p>
        <h1
          id="judul-utama"
          className="mt-2 font-judul text-4xl font-bold leading-tight text-ungu-tua sm:text-5xl lg:text-6xl"
        >
          Temukan buku, pinjam dengan mudah.
        </h1>
        <p className="mt-4 max-w-[55ch] text-base text-redup">
          Lembar menyimpan koleksi buku yang bisa kamu cari, pinjam, dan beri
          ulasan. Semua dalam satu tempat, dari HP maupun laptop.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/katalog"
            className="rounded-full bg-ungu px-5 py-2.5 text-sm font-medium text-kertas hover:bg-ungu-tua"
          >
            Jelajahi katalog
          </Link>
          <Link
            href="/tentang"
            className="rounded-full bg-lavender px-5 py-2.5 text-sm font-medium text-ungu hover:bg-lavender-tua"
          >
            Tentang Lembar
          </Link>
        </div>
      </section>

      <Statistik />

      <section aria-labelledby="judul-kategori">
        <h2 id="judul-kategori" className="font-judul text-2xl font-semibold">
          Cari berdasarkan kategori
        </h2>
        <div className="mt-3">
          <KategoriCepat daftar={kategori} />
        </div>
      </section>

      <section aria-labelledby="judul-pilihan">
        <div className="flex items-end justify-between gap-3">
          <h2 id="judul-pilihan" className="font-judul text-2xl font-semibold">
            Koleksi pilihan
          </h2>
          <Link
            href="/katalog"
            className="text-sm font-medium text-ungu hover:underline"
          >
            Lihat semua →
          </Link>
        </div>
        {pilihan.length === 0 ? (
          <p className="mt-3 text-sm text-redup">Belum ada buku di koleksi.</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {pilihan.map((b) => (
              <li key={b.id}>
                <KartuBuku buku={b} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section
        aria-labelledby="judul-jelajah"
        className="rounded-2xl bg-lavender p-6 sm:p-8"
      >
        <h2 id="judul-jelajah" className="font-judul text-2xl font-semibold text-ungu-tua">
          Mau bacaan lain?
        </h2>
        <p className="mt-2 max-w-[55ch] text-sm text-redup">
          Jelajahi buku dari Open Library, perpustakaan terbuka di internet,
          berdasarkan topik yang kamu suka.
        </p>
        <Link
          href="/jelajah"
          className="mt-4 inline-flex rounded-full bg-ungu px-5 py-2.5 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          Jelajah Open Library
        </Link>
      </section>
    </div>
  );
}