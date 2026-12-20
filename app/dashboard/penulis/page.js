import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import TombolHapus from "@/components/dashboard/tombol-hapus";
import { hapusPenulis } from "./actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Penulis" };

const PESAN_OK = {
  dibuat: "Penulis berhasil ditambahkan.",
  diubah: "Penulis berhasil diubah.",
  dihapus: "Penulis berhasil dihapus.",
};
const PESAN_GALAT = {
  "masih-dipakai": "Penulis tidak bisa dihapus karena masih punya buku.",
  "tidak-ditemukan": "Penulis tidak ditemukan.",
};

export default async function PenulisPage({ searchParams }) {
  await wajibAdmin(); // [ATURAN 1]

  const { ok, galat } = await searchParams;
  const daftar = await prisma.penulis.findMany({
    orderBy: { nama: "asc" },
    include: { _count: { select: { buku: true } } },
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-label text-xs uppercase tracking-widest text-redup">
            Dashboard
          </p>
          <h1 className="font-judul text-3xl font-bold lg:text-4xl">Penulis</h1>
          <p className="mt-1 text-sm text-redup">{daftar.length} penulis</p>
        </div>
        <Link
          href="/dashboard/penulis/baru"
          className="inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          + Tambah penulis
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
          <p className="font-judul text-xl font-semibold">Belum ada penulis</p>
          <p className="mt-1 text-sm text-redup">
            Tambahkan penulis pertama supaya bisa dipilih saat menambah buku.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-garis bg-kertas">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Buku</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {daftar.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.nama}</TableCell>
                  <TableCell>{p._count.buku}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/dashboard/penulis/${p.id}/ubah`}
                        className="rounded-md px-2.5 py-1.5 text-sm font-medium text-ungu hover:bg-lavender"
                      >
                        Ubah
                      </Link>
                      <TombolHapus
                        id={p.id}
                        nama={p.nama}
                        jenis="penulis"
                        aksi={hapusPenulis}
                        dipakai={p._count.buku}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}