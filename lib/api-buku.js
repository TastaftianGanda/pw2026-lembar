import { prisma } from "@/lib/prisma";

// Kolom buku yang dikirim ke klien. Tidak ada data sensitif.
export const PILIH_BUKU_API = {
  id: true,
  judul: true,
  slug: true,
  isbn: true,
  sinopsis: true,
  stok: true,
  kategori: { select: { id: true, nama: true, slug: true } },
  penulis: { select: { id: true, nama: true }, orderBy: { nama: "asc" } },
  createdAt: true,
  updatedAt: true,
};

export function ambilBukuApi(id) {
  return prisma.buku.findUnique({ where: { id }, select: PILIH_BUKU_API });
}