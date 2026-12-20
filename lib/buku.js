import { prisma} from "@/lib/prisma";

export async function ambilDaftarBuku() {
  return prisma.buku.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: {
      id: true,
      judul: true,
      slug: true,
      stok: true,
      kategori: { select: { nama: true, slug: true } },
      penulis: { select: { id: true, nama: true } },
    },
  });
}

export function namaPenulis(penulis) {
  if (!penulis || penulis.length === 0) return "Penulis tidak diketahui";
  return penulis.map((p) => p.nama).join(", ");
}