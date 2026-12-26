import Link from "next/link";

export const metadata = {
  title: "Tentang",
  description:
    "Tentang Lembar: perpustakaan digital hasil Tugas Besar Praktikum Web 2026/2027.",
};

// Samakan dengan tabel "Fitur yang dipegang" di README
const TIM = [
  { nama: "Tastaftian Ganda Permana", peran: "Ketua", fitur: "Autentikasi, hak akses, dan keamanan" },
  { nama: "Raja", peran: "Anggota", fitur: "Halaman publik, katalog, ulasan, dan beranda" },
  { nama: "Sholeh", peran: "Anggota", fitur: "Database, dashboard buku, dan REST API buku" },
  { nama: "Ega", peran: "Anggota", fitur: "Peminjaman dan persetujuan petugas" },
];

const FITUR = [
  "Katalog dengan pencarian langsung dan filter kategori",
  "Pinjam buku, dengan persetujuan petugas dan status peminjaman",
  "Ulasan dan bintang dari anggota yang pernah meminjam",
  "Dashboard petugas untuk mengelola buku, kategori, penulis, dan peminjaman",
  "REST API untuk buku dan ulasan",
  "Jelajah bacaan lain dari Open Library",
];

const TEKNOLOGI = [
  "Next.js (App Router)",
  "Tailwind CSS dan shadcn/ui",
  "PostgreSQL di Supabase dengan Prisma",
  "Better Auth",
  "Vercel",
];

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-[900px] space-y-10 px-5 py-8 sm:px-8 lg:px-16 lg:py-12">
      <header>
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Tentang
        </p>
        <h1 className="mt-1 font-judul text-3xl font-bold leading-tight sm:text-4xl">
          Apa itu Lembar?
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-redup">
          Lembar adalah aplikasi perpustakaan digital yang dibuat sebagai Tugas
          Besar Praktikum Web 2026/2027. Pengunjung bisa mencari dan membaca
          detail buku, anggota bisa meminjam dan menulis ulasan, dan petugas
          mengelola koleksi serta peminjaman lewat dashboard.
        </p>
      </header>

      <section aria-labelledby="judul-fitur">
        <h2 id="judul-fitur" className="font-judul text-2xl font-semibold">
          Yang bisa dilakukan
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          {FITUR.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-tim">
        <h2 id="judul-tim" className="font-judul text-2xl font-semibold">
          Tim
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {TIM.map((t) => (
            <li key={t.nama} className="rounded-2xl border border-garis bg-kertas p-4">
              <p className="font-judul text-lg font-semibold text-ungu-tua">{t.nama}</p>
              <p className="text-xs uppercase tracking-wider text-redup">{t.peran}</p>
              <p className="mt-2 text-sm">{t.fitur}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-teknologi">
        <h2 id="judul-teknologi" className="font-judul text-2xl font-semibold">
          Teknologi
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TEKNOLOGI.map((t) => (
            <li key={t} className="rounded-full bg-lavender px-3.5 py-1.5 text-sm font-medium text-ungu">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-sumber" className="rounded-2xl bg-lavender p-6">
        <h2 id="judul-sumber" className="font-judul text-xl font-semibold text-ungu-tua">
          Sumber data luar
        </h2>
        <p className="mt-2 text-sm text-redup">
          Halaman Jelajah memakai API publik Open Library. Buku di sana bukan
          bagian dari koleksi Lembar.
        </p>
        <Link
          href="/jelajah"
          className="mt-3 inline-flex text-sm font-medium text-ungu hover:underline"
        >
          Buka halaman Jelajah →
        </Link>
      </section>
    </div>
  );
}