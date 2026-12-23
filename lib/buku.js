import { cache } from "react";
import { prisma } from "@/lib/prisma";

// Fungsi namaPenulis tetap bisa diimpor dari sini, tapi aslinya ada di file murni
export { namaPenulis } from "@/lib/cari-buku";

// Kolom yang dibutuhkan kartu buku, sama daftar buku untuk katalog publik.
const PILIH_KARTU = {
  id: true,
  judul: true,
  slug: true,
  stok: true,
  kategori: { select: { nama: true, slug: true } },
  penulis: { select: { id: true, nama: true } },
};


export async function ambilDaftarBuku() {
  return prisma.buku.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: PILIH_KARTU,
  });
}

// Semua kategori, untuk chip filter. Kategori tanpa buku tetap ikut.
export async function ambilDaftarKategori() {
  return prisma.kategori.findMany({
    orderBy: { nama: "asc" },
    select: { id: true, nama: true, slug: true },
  });
}

// Untuk satu buku lengkap berdasarkan slug. Hasilnya null kalau tidak ada.
// untuk cache() membuat fungsi ini hanya mengambil data sekali per permintaan, walau dipanggil oleh generateMetadata dan halaman sekaligus.
export const ambilBukuBySlug = cache(async (slug) => {
  return prisma.buku.findUnique({
    where: { slug },
    select: {
      id: true,
      judul: true,
      slug: true,
      isbn: true,
      sinopsis: true,
      stok: true,
      kategori: { select: { id: true, nama: true, slug: true } },
      penulis: { select: { id: true, nama: true }, orderBy: { nama: "asc" } },
    },
  });
});

// Buku lain di kategori yang sama (maksimal 4), tidak termasuk buku yang sedang dibuka
export async function ambilBukuSerupa(kategoriId, idKecuali) {
  return prisma.buku.findMany({
    where: { kategoriId, NOT: { id: idKecuali } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: 4,
    select: PILIH_KARTU,
  });
}

// Hanya NAMA pengguna yang diambil, bukan email.
export async function ambilUlasanBuku(bukuId) {
  const [daftar, ringkasan] = await Promise.all([
    prisma.ulasan.findMany({
      where: { bukuId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: {
        id: true,
        rating: true,
        komentar: true,
        createdAt: true,
        user: { select: { name: true } },
      },
    }),
    prisma.ulasan.aggregate({
      where: { bukuId },
      _avg: { rating: true },
      _count: { _all: true },
    }),
  ]);

  return {
    daftar,
    rataRata: ringkasan._avg.rating,
    jumlah: ringkasan._count._all,
  };
}