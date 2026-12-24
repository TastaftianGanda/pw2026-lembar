import { prisma } from "@/lib/prisma";
import { balas, galatApi } from "@/lib/api";
import { PILIH_BUKU_API } from "@/lib/api-buku";

const PER_HALAMAN_MAKS = 50;

// Membaca angka bulat dari query string.
// Kosong = pakai nilai bawaan. Tidak valid = null.
function bacaAngka(teks, bawaan) {
  if (teks === null || teks === "") return bawaan;
  return /^\d+$/.test(teks) ? Number(teks) : null;
}

// GET /api/buku?q=atomic&kategori=teknologi&halaman=1&perHalaman=10
export async function GET(request) {
  const sp = new URL(request.url).searchParams;

  const q = (sp.get("q") ?? "").trim().slice(0, 100);
  const kategori = (sp.get("kategori") ?? "").trim();
  const halaman = bacaAngka(sp.get("halaman"), 1);
  const perHalaman = bacaAngka(sp.get("perHalaman"), 10);

  const galat = {};
  if (halaman === null || halaman < 1 || halaman > 100000) {
    galat.halaman = "halaman harus bilangan bulat 1 atau lebih.";
  }
  if (perHalaman === null || perHalaman < 1 || perHalaman > PER_HALAMAN_MAKS) {
    galat.perHalaman = `perHalaman harus bilangan bulat 1 sampai ${PER_HALAMAN_MAKS}.`;
  }
  if (Object.keys(galat).length > 0) {
    return galatApi("Parameter tidak valid.", 400, galat);
  }

  const syarat = [];
  if (kategori) syarat.push({ kategori: { slug: kategori } });
  if (q) {
    syarat.push({
      OR: [
        { judul: { contains: q, mode: "insensitive" } },
        { penulis: { some: { nama: { contains: q, mode: "insensitive" } } } },
        { kategori: { nama: { contains: q, mode: "insensitive" } } },
      ],
    });
  }
  const where = syarat.length > 0 ? { AND: syarat } : {};

  const [total, data] = await Promise.all([
    prisma.buku.count({ where }),
    prisma.buku.findMany({
      where,
      orderBy: [{ judul: "asc" }, { id: "asc" }],
      skip: (halaman - 1) * perHalaman,
      take: perHalaman,
      select: PILIH_BUKU_API,
    }),
  ]);

  return balas({
    data,
    meta: {
      halaman,
      perHalaman,
      total,
      totalHalaman: Math.max(1, Math.ceil(total / perHalaman)),
    },
  });
}