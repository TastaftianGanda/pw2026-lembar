import { prisma } from "@/lib/prisma";
// Nambahin isi Ulasan na
// Pernah meminjam = ada peminjaman DISETUJUI atau DIKEMBALIKAN untuk buku itu
export async function pernahPinjam(userId, bukuId) {
  const jumlah = await prisma.peminjaman.count({
    where: {
      userId,
      bukuId,
      status: { in: ["DISETUJUI", "DIKEMBALIKAN"] },
    },
  });
  return jumlah > 0;
}

// Untuk ulasan milik satu pengguna untuk satu buku 
export function ambilUlasanSaya(userId, bukuId) {
  return prisma.ulasan.findFirst({
    where: { userId, bukuId },
    select: { id: true, rating: true, komentar: true },
  });
}