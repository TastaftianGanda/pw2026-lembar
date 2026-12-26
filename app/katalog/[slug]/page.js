import Link from "next/link";
import { notFound } from "next/navigation";
import SampulBuku from "@/components/buku/sampul-buku";
import Bintang from "@/components/buku/bintang";
import DaftarUlasan from "@/components/buku/daftar-ulasan";
import AksiPinjam from "@/components/buku/aksi-pinjam";
import KartuBuku from "@/components/buku/kartu-buku";
import { ambilBukuBySlug, ambilBukuSerupa, ambilUlasanBuku } from "@/lib/buku";
import { namaPenulis } from "@/lib/cari-buku";
import BagianUlasan from "@/components/buku/bagian-ulasan";

const formatRating = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const buku = await ambilBukuBySlug(slug);
  if (!buku) return { title: "Buku tidak ditemukan" };

  const ringkas =
    buku.sinopsis.length > 155
      ? `${buku.sinopsis.slice(0, 152)}...`
      : buku.sinopsis;

  return {
    title: buku.judul,
    description: ringkas,
  };
}

export default async function DetailBukuPage({ params }) {
  const { slug } = await params;

  const buku = await ambilBukuBySlug(slug);
  if (!buku) notFound();

   const [ulasan, serupa] = await Promise.all([
    ambilUlasanBuku(buku.id),
    ambilBukuSerupa(buku.kategori.id, buku.id),
  ]);
  const penulis = namaPenulis(buku.penulis);
  const tersedia = buku.stok > 0;

  return (
    <article className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10">
      <Link
        href="/katalog"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke katalog
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <div className="mx-auto w-full max-w-[220px] lg:mx-0 lg:max-w-none">
          <SampulBuku id={buku.id} judul={buku.judul} penulis={penulis} />
        </div>

        <div className="min-w-0 space-y-5">
          <div>
            <Link
              href={`/katalog?kategori=${buku.kategori.slug}`}
              className="inline-flex rounded-full bg-lavender px-3 py-1 text-xs font-medium text-ungu hover:bg-lavender-tua"
            >
              {buku.kategori.nama}
            </Link>
            <h1 className="mt-3 break-words font-judul text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {buku.judul}
            </h1>
            <p className="mt-2 text-redup">oleh {penulis}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            {ulasan.jumlah > 0 ? (
              <>
                <Bintang nilai={ulasan.rataRata} />
                <span className="font-medium">{formatRating.format(ulasan.rataRata)}</span>
                <span className="text-redup">({ulasan.jumlah} ulasan)</span>
              </>
            ) : (
              <span className="text-redup">Belum ada ulasan</span>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:max-w-md">
            <div className="rounded-xl border border-garis bg-kertas p-3">
              <dt className="font-label text-[11px] uppercase tracking-wide text-redup">
                ISBN
              </dt>
              <dd className="mt-1 break-all text-sm">{buku.isbn ?? "-"}</dd>
            </div>
            <div className="rounded-xl border border-garis bg-kertas p-3">
              <dt className="font-label text-[11px] uppercase tracking-wide text-redup">
                Ketersediaan
              </dt>
              <dd className="mt-1 text-sm">
                {tersedia ? `${buku.stok} eksemplar` : "Habis dipinjam"}
              </dd>
            </div>
          </dl>

          <div>
            <h2 className="font-judul text-xl font-semibold">Sinopsis</h2>
            <p className="mt-2 max-w-prose leading-relaxed">{buku.sinopsis}</p>
          </div>

          <AksiPinjam buku={buku} />
        </div>
      </div>

      <section className="mt-12" aria-labelledby="judul-ulasan">
        <h2 id="judul-ulasan" className="font-judul text-2xl font-bold">
          Ulasan pembaca
        </h2>
        <div className="mt-4">
          <BagianUlasan buku={buku} />
          <DaftarUlasan daftar={ulasan.daftar} />
        </div>
      </section>

            {serupa.length > 0 && (
        <section className="mt-12" aria-labelledby="judul-serupa">
          <h2 id="judul-serupa" className="font-judul text-2xl font-bold">
            Buku lain di kategori {buku.kategori.nama}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {serupa.map((b) => (
              <li key={b.id}>
                <KartuBuku buku={b} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}