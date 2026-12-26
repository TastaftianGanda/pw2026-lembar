import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cekLoginApi } from "@/lib/otorisasi";
import { periksaUlasan } from "@/lib/validasi-ulasan";
import { pernahPinjam } from "@/lib/ulasan";
import {
  PILIH_ULASAN_API,
  jawabGalat,
  bacaBody,
  angkaPositif,
  angkaQuery,
} from "@/lib/api-ulasan";

// Ambil daftar ulasan buku tertentu (bisa diakses tanpa login)
// Contoh: buku ID 8, halaman ke-1, maksimal 10 ulasan per halaman
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const halaman = angkaQuery(searchParams, "halaman", 1);
  const perHalaman = angkaQuery(searchParams, "perHalaman", 10, 50);
  if (halaman === null) {
    return jawabGalat("Parameter halaman harus bilangan bulat positif.", 400);
  }
  if (perHalaman === null) {
    return jawabGalat("Parameter perHalaman harus bilangan bulat 1 sampai 50.", 400);
  }

  const where = {};
  const bukuIdTeks = searchParams.get("bukuId");
  if (bukuIdTeks !== null) {
    const bukuId = angkaPositif(bukuIdTeks);
    if (!bukuId) {
      return jawabGalat("Parameter bukuId harus bilangan bulat positif.", 400);
    }
    const buku = await prisma.buku.findUnique({
      where: { id: bukuId },
      select: { id: true },
    });
    if (!buku) return jawabGalat("Buku tidak ditemukan.", 404);
    where.bukuId = bukuId;
  }

  const [total, data] = await Promise.all([
    prisma.ulasan.count({ where }),
    prisma.ulasan.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (halaman - 1) * perHalaman,
      take: perHalaman,
      select: PILIH_ULASAN_API,
    }),
  ]);

  const meta = {
    halaman,
    perHalaman,
    total,
    totalHalaman: Math.max(1, Math.ceil(total / perHalaman)),
  };

  // Rata-rata rating hanya masuk akal kalau difilter per buku
  if (where.bukuId) {
    const agregat = await prisma.ulasan.aggregate({
      where,
      _avg: { rating: true },
    });
    meta.rataRata =
      agregat._avg.rating === null
        ? null
        : Math.round(agregat._avg.rating * 10) / 10;
  }

  return NextResponse.json({ data, meta });
}
// POST /api/ulasan  body: { "bukuId": 8, "rating": 5, "komentar": "..." }
export async function POST(request) {
  const { galat: tolak, sesi } = await cekLoginApi();
  if (tolak) return tolak; // 401 kalau belum login

  if (sesi.user.role === "admin") {
    return jawabGalat("Petugas tidak menulis ulasan.", 403);
  }

  const body = await bacaBody(request);
  if (!body) return jawabGalat("Isi permintaan harus berupa JSON objek.", 400);

  const bukuId = body.bukuId;
  if (!Number.isInteger(bukuId) || bukuId < 1 || bukuId > 999999999) {
    return jawabGalat("bukuId harus bilangan bulat positif.", 400);
  }

  const { galat, data } = periksaUlasan(body);
  if (galat) return jawabGalat("Data tidak valid.", 400, galat);

  const buku = await prisma.buku.findUnique({
    where: { id: bukuId },
    select: { id: true },
  });
  if (!buku) return jawabGalat("Buku tidak ditemukan.", 404);

  // userId dari SESI, bukan dari body [ATURAN 5]
  const userId = sesi.user.id;

  const sudah = await prisma.ulasan.findFirst({
    where: { userId, bukuId },
    select: { id: true },
  });
  if (sudah) {
    return jawabGalat(
      "Kamu sudah punya ulasan untuk buku ini. Gunakan PUT untuk memperbaruinya.",
      409
    );
  }

  if (!(await pernahPinjam(userId, bukuId))) {
    return jawabGalat(
      "Ulasan hanya untuk anggota yang pernah meminjam buku ini.",
      403
    );
  }

  let baru;
  try {
    baru = await prisma.ulasan.create({
      data: { ...data, userId, bukuId },
      select: PILIH_ULASAN_API,
    });
  } catch (e) {
    // Jaga-jaga kalau database punya batasan unik dan dua permintaan bersamaan
    if (e.code === "P2002") {
      return jawabGalat("Kamu sudah punya ulasan untuk buku ini.", 409);
    }
    throw e;
  }

  return NextResponse.json(
    { data: baru },
    { status: 201, headers: { Location: `/api/ulasan/${baru.id}` } }
  );
}