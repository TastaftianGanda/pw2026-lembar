import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import TombolHapus from "@/components/dashboard/tombol-hapus";
import { hapusBuku } from "./actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Buku" };

const PESAN_OK = {
  dibuat: "Buku berhasil ditambahkan.",
  diubah: "Buku berhasil diubah.",
  dihapus: "Buku berhasil dihapus.",
};
const PESAN_GALAT = {
  "masih-dipakai":
    "Buku tidak bisa dihapus karena punya riwayat peminjaman atau ulasan.",
  "tidak-ditemukan": "Buku tidak ditemukan.",
};

export default async function BukuPage({ searchParams }) {
  await wajibAdmin(); // [ATURAN 1]

  const { ok, galat } = await searchParams;

  const [daftar, pinjam, ulas] = await Promise.all([
    prisma.buku.findMany({
      orderBy: { judul: "asc" },
      include: {
        kategori: true,
        penulis: { orderBy: { nama: "asc" } },
      },
    }),
    prisma.peminjaman.groupBy({ by: ["bukuId"], _count: { _all: true } }),
    prisma.ulasan.groupBy({ by: ["bukuId"], _count: { _all: true } }),
  ]);

  // Jumlah peminjaman + ulasan per buku, untuk menentukan boleh dihapus atau tidak
  const dipakai = new Map();
  for (const r of [...pinjam, ...ulas]) {
    dipakai.set(r.bukuId, (dipakai.get(r.bukuId) ?? 0) + r._count._all);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-label text-xs uppercase tracking-widest text-redup">
            Dashboard
          </p>
          <h1 className="font-judul text-3xl font-bold lg:text-4xl">Buku</h1>
          <p className="mt-1 text-sm text-redup">{daftar.length} buku</p>
        </div>
        <Link
          href="/dashboard/buku/baru"
          className="inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          + Tambah buku
        </Link>
      </div>

      {ok && PESAN_OK[ok] && (
        <p role="status" className="rounded-xl bg-lime/50 px-4 py-3 text-sm text-ungu-tua">
          {PESAN_OK[ok]}
        </p>
      )}
      {galat && PESAN_GALAT[galat] && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {PESAN_GALAT[galat]}
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">Belum ada buku</p>
          <p className="mt-1 text-sm text-redup">
            Tambahkan buku pertama untuk mengisi katalog.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-garis bg-kertas">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul</TableHead>
                <TableHead className="hidden md:table-cell">Penulis</TableHead>
                <TableHead className="hidden sm:table-cell">Kategori</TableHead>
                <TableHead>Stok</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {daftar.map((b) => {
                const jumlahPakai = dipakai.get(b.id) ?? 0;
                return (
                  <TableRow key={b.id}>
                    <TableCell>
                      <p className="font-medium">{b.judul}</p>
                      <p className="font-label text-xs text-redup">{b.slug}</p>
                    </TableCell>
                    <TableCell className="hidden text-sm md:table-cell">
                      {b.penulis.map((p) => p.nama).join(", ")}
                    </TableCell>
                    <TableCell className="hidden text-sm sm:table-cell">
                      {b.kategori.nama}
                    </TableCell>
                    <TableCell>
                      {b.stok === 0 ? (
                        <span className="text-sm font-medium text-red-700">Habis</span>
                      ) : (
                        b.stok
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/dashboard/buku/${b.id}/ubah`}
                          className="rounded-md px-2.5 py-1.5 text-sm font-medium text-ungu hover:bg-lavender"
                        >
                          Ubah
                        </Link>
                        <TombolHapus
                          id={b.id}
                          nama={b.judul}
                          jenis="buku"
                          aksi={hapusBuku}
                          dipakai={jumlahPakai}
                          pesanDipakai={`Buku ini punya ${jumlahPakai} riwayat peminjaman atau ulasan, jadi tidak bisa dihapus.`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}