import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import FormBuku from "@/components/dashboard/form-buku";
import { tambahBuku } from "../actions";

export const metadata = { title: "Tambah buku" };

export default async function TambahBukuPage() {
  await wajibAdmin(); // [ATURAN 1]

  const [kategori, penulis] = await Promise.all([
    prisma.kategori.findMany({ orderBy: { nama: "asc" } }),
    prisma.penulis.findMany({ orderBy: { nama: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/dashboard/buku"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke buku
      </Link>
      <h1 className="font-judul text-3xl font-bold lg:text-4xl">Tambah buku</h1>

      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        {kategori.length === 0 || penulis.length === 0 ? (
          <p className="text-sm text-redup">
            Buat minimal satu kategori dan satu penulis dulu sebelum menambah buku.
          </p>
        ) : (
          <FormBuku
            aksi={tambahBuku}
            daftarKategori={kategori}
            daftarPenulis={penulis}
            labelKirim="Simpan buku"
          />
        )}
      </div>
    </div>
  );
}