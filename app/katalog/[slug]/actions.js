"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/otorisasi";
import { hariIni, tambahHari, tanggalValid, keDate } from "@/lib/tanggal";

const LAMA_MAKS = 14; // hari
const BATAS_AKTIF = 3; // maksimal permintaan menunggu + sedang dipinjam per anggota

// Dipasang di form pinjam. bukuId dikunci lewat .bind() di server.
export async function ajukanPeminjaman(bukuId, _stateSebelumnya, formData) {
  // Wajib login. Id pengguna dari sesi, TIDAK PERNAH dari form.
  const sesi = await wajibLogin();
  const userId = sesi.user.id;

  const tanggalKembali = String(formData.get("tanggalKembali") ?? "").trim();
  const nilai = { tanggalKembali };
  const gagal = (galat) => ({ galat, nilai });

  if (sesi.user.role === "admin") {
    return gagal({ umum: "Akun petugas tidak bisa meminjam buku." });
  }

  const nomor = Number(bukuId);
  const buku = Number.isInteger(nomor)
    ? await prisma.buku.findUnique({
        where: { id: nomor },
        select: { id: true, slug: true, stok: true },
      })
    : null;
  if (!buku) return gagal({ umum: "Buku tidak ditemukan." });

  // Tanggal kembali: format benar, paling cepat besok, paling lambat 14 hari lagi
  const hari = hariIni();
  if (!tanggalValid(tanggalKembali)) {
    return gagal({ tanggalKembali: "Tanggal kembali tidak valid." });
  }
  if (tanggalKembali < tambahHari(hari, 1)) {
    return gagal({ tanggalKembali: "Tanggal kembali paling cepat besok." });
  }
  if (tanggalKembali > tambahHari(hari, LAMA_MAKS)) {
    return gagal({ tanggalKembali: `Lama pinjam maksimal ${LAMA_MAKS} hari.` });
  }
  // Aturan perpustakaan
  if (buku.stok < 1) {
    return gagal({ umum: "Buku ini sedang habis dipinjam." });
  }

  const aktif = await prisma.peminjaman.findMany({
    where: { userId, status: { in: ["MENUNGGU", "DISETUJUI"] } },
    select: { bukuId: true },
  });
  if (aktif.some((p) => p.bukuId === buku.id)) {
    return gagal({
      umum: "Kamu sudah mengajukan atau sedang meminjam buku ini.",
    });
  }
  if (aktif.length >= BATAS_AKTIF) {
    return gagal({
      umum: `Kamu sudah mencapai batas ${BATAS_AKTIF} buku yang sedang diajukan atau dipinjam.`,
    });
  }
  await prisma.peminjaman.create({
    data: {
      userId,
      bukuId: buku.id,
      status: "MENUNGGU",
      tanggalPinjam: keDate(hari),
      tanggalKembali: keDate(tanggalKembali),
    },
  });

  revalidatePath(`/katalog/${buku.slug}`);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/peminjaman");

  return { galat: {}, nilai };
}