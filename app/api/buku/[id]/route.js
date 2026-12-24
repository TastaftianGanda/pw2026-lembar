import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cekAdminApi } from "@/lib/otorisasi";
import { balas, galatApi, bacaId, bacaJson } from "@/lib/api";
import { ambilBukuApi, PILIH_BUKU_API } from "@/lib/api-buku";
import { periksaBuku, cekDatabaseBuku } from "@/lib/validasi-buku";

function segarkan() {
  revalidatePath("/katalog");
  revalidatePath("/dashboard/buku");
  revalidatePath("/dashboard");
}

// GET /api/buku/7
export async function GET(_request, { params }) {
  const { id } = await params;

  const nomor = bacaId(id);
  if (!nomor) return galatApi("ID harus bilangan bulat positif.", 400);

  const buku = await ambilBukuApi(nomor);
  if (!buku) return galatApi("Buku tidak ditemukan.", 404);

  return balas({ data: buku });
}

// PUT /api/buku/7  (khusus admin)
// Mengganti seluruh data buku, jadi semua kolom wajib dikirim.
export async function PUT(request, { params }) {
  const { galat } = await cekAdminApi(); // [ATURAN 3] 401 atau 403
  if (galat) return galat;

  const { id } = await params;
  const nomor = bacaId(id);
  if (!nomor) return galatApi("ID harus bilangan bulat positif.", 400);

  const ada = await prisma.buku.findUnique({
    where: { id: nomor },
    select: { id: true },
  });
  if (!ada) return galatApi("Buku tidak ditemukan.", 404);

  const { isi, galat: galatJson } = await bacaJson(request);
  if (galatJson) return galatJson;

  const hasil = periksaBuku(isi);
  if (Object.keys(hasil.galat).length > 0) {
    return galatApi("Data tidak valid.", 400, hasil.galat);
  }

  const kembar = await cekDatabaseBuku(hasil, nomor);
  if (Object.keys(kembar).length > 0) {
    const bentrok = !kembar.kategoriId && !kembar.penulisId;
    return galatApi(
      bentrok ? "Slug sudah dipakai buku lain." : "Data tidak valid.",
      bentrok ? 409 : 400,
      kembar
    );
  }

  let buku;
  try {
    buku = await prisma.buku.update({
      where: { id: nomor },
      data: {
        judul: hasil.judul,
        slug: hasil.slug,
        isbn: hasil.isbn || null,
        sinopsis: hasil.sinopsis,
        stok: hasil.stok,
        kategoriId: hasil.kategoriId,
        // set = ganti seluruh daftar penulis dengan yang baru
        penulis: { set: hasil.penulisIds.map((id) => ({ id })) },
      },
      select: PILIH_BUKU_API,
    });
  } catch (e) {
    if (e.code === "P2025") return galatApi("Buku tidak ditemukan.", 404);
    if (e.code === "P2002") {
      return galatApi("Slug sudah dipakai buku lain.", 409, {
        slug: "Slug sudah dipakai buku lain.",
      });
    }
    throw e;
  }

  segarkan();
  return balas({ pesan: "Buku berhasil diubah.", data: buku });
}

// DELETE /api/buku/7  (khusus admin)
export async function DELETE(_request, { params }) {
  const { galat } = await cekAdminApi(); // [ATURAN 3] 401 atau 403
  if (galat) return galat;

  const { id } = await params;
  const nomor = bacaId(id);
  if (!nomor) return galatApi("ID harus bilangan bulat positif.", 400);

  const ada = await prisma.buku.findUnique({
    where: { id: nomor },
    select: { id: true },
  });
  if (!ada) return galatApi("Buku tidak ditemukan.", 404);

  // Buku yang punya riwayat peminjaman atau ulasan tidak boleh dihapus
  const [peminjaman, ulasan] = await Promise.all([
    prisma.peminjaman.count({ where: { bukuId: nomor } }),
    prisma.ulasan.count({ where: { bukuId: nomor } }),
  ]);
  if (peminjaman + ulasan > 0) {
    return galatApi(
      "Buku tidak bisa dihapus karena punya riwayat peminjaman atau ulasan.",
      409
    );
  }

  try {
    await prisma.buku.delete({ where: { id: nomor } });
  } catch (e) {
    if (e.code === "P2025") return galatApi("Buku tidak ditemukan.", 404);
    if (e.code === "P2003") {
      return galatApi("Buku masih terhubung dengan data lain.", 409);
    }
    throw e;
  }

  segarkan();
  return balas({ pesan: "Buku berhasil dihapus." });
}