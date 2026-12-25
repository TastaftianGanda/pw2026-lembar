import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import FormBuku from "@/components/dashboard/form-buku";
import { ubahBuku } from "../../actions";

export const metadata = { title: "Ubah buku" };

export default async function UbahBukuPage({ params }) {
  await wajibAdmin(); // [ATURAN 1]

  const { id } = await params;
  const nomor = Number(id);
  if (!Number.isInteger(nomor)) notFound();

  const [buku, kategori, penulis] = await Promise.all([
    prisma.buku.findUnique({
      where: { id: nomor },
      include: { penulis: true },
    }),
    prisma.kategori.findMany({ orderBy: { nama: "asc" } }),
    prisma.penulis.findMany({ orderBy: { nama: "asc" } }),
  ]);
  if (!buku) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/dashboard/buku"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke buku
      </Link>
      <h1 className="font-judul text-3xl font-bold lg:text-4xl">Ubah buku</h1>

      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        <FormBuku
          aksi={ubahBuku.bind(null, buku.id)}
          daftarKategori={kategori}
          daftarPenulis={penulis}
          awal={{
            judul: buku.judul,
            slug: buku.slug,
            isbn: buku.isbn ?? "",
            sinopsis: buku.sinopsis,
            stok: String(buku.stok),
            kategoriId: String(buku.kategoriId),
            penulisId: buku.penulis.map((p) => String(p.id)),
          }}
          labelKirim="Simpan perubahan"
        />
      </div>
    </div>
  );
}