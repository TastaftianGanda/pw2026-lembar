import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cekAdminApi } from "@/lib/otorisasi";
import { balas, galatApi, bacaJson } from "@/lib/api";
import { PILIH_BUKU_API } from "@/lib/api-buku";
import { periksaBuku, cekDatabaseBuku } from "@/lib/validasi-buku";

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

// POST /api/buku  (khusus admin)
// Isi: { judul, slug?, isbn?, sinopsis, stok, kategoriId, penulisId: [1, 2] }
export async function POST(request) {
  const { galat } = await cekAdminApi(); // [ATURAN 3] 401 atau 403
  if (galat) return galat;

  const { isi, galat: galatJson } = await bacaJson(request);
  if (galatJson) return galatJson;

  const hasil = periksaBuku(isi);
  if (Object.keys(hasil.galat).length > 0) {
    return galatApi("Data tidak valid.", 400, hasil.galat);
  }

  const kembar = await cekDatabaseBuku(hasil);
  if (Object.keys(kembar).length > 0) {
    // Hanya slug yang kembar = bentrok (409). Kategori atau penulis tidak ada = 400.
    const bentrok = !kembar.kategoriId && !kembar.penulisId;
    return galatApi(
      bentrok ? "Slug sudah dipakai buku lain." : "Data tidak valid.",
      bentrok ? 409 : 400,
      kembar
    );
  }

  let buku;
  try {
    buku = await prisma.buku.create({
      data: {
        judul: hasil.judul,
        slug: hasil.slug,
        isbn: hasil.isbn || null,
        sinopsis: hasil.sinopsis,
        stok: hasil.stok,
        kategoriId: hasil.kategoriId,
        penulis: { connect: hasil.penulisIds.map((id) => ({ id })) },
      },
      select: PILIH_BUKU_API,
    });
  } catch (e) {
    if (e.code === "P2002") {
      return galatApi("Slug sudah dipakai buku lain.", 409, {
        slug: "Slug sudah dipakai buku lain.",
      });
    }
    throw e;
  }

  revalidatePath("/katalog");
  revalidatePath("/dashboard/buku");
  revalidatePath("/dashboard");

  return balas({ pesan: "Buku berhasil ditambahkan.", data: buku }, 201, {
    Location: `/api/buku/${buku.id}`,
  });
}