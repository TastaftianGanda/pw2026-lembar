"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";

const ANTRIAN = "/dashboard/peminjaman?status=menunggu";
const DIPINJAM = "/dashboard/peminjaman?status=disetujui";

// Alasan bisnis yang dilempar dari dalam transaksi untuk membatalkannya
const GALAT_BISNIS = ["tidak-ditemukan", "sudah-diproses", "stok-habis"];

// Mengubah id dari form menjadi bilangan bulat positif, atau null kalau tidak valid
function angkaId(id) {
  const nomor = Number(id);
  return Number.isInteger(nomor) && nomor > 0 ? nomor : null;
}

function segarkan() {
  revalidatePath("/dashboard/peminjaman");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/buku");
  revalidatePath("/katalog");
  revalidatePath("/pinjaman-saya");
}

export async function setujuiPeminjaman(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = angkaId(id);
  if (!nomor) redirect(`${ANTRIAN}&galat=tidak-ditemukan`);

  let kode = "ok";
  try {
    await prisma.$transaction(async (tx) => {
      const p = await tx.peminjaman.findUnique({
        where: { id: nomor },
        select: { bukuId: true },
      });
      if (!p) throw new Error("tidak-ditemukan");

      // Langkah 1: MENUNGGU menjadi DISETUJUI. Hanya berhasil kalau statusnya
      // memang masih MENUNGGU (mencegah dua petugas memproses yang sama).
      const status = await tx.peminjaman.updateMany({
        where: { id: nomor, status: "MENUNGGU" },
        data: { status: "DISETUJUI" },
      });
      if (status.count === 0) throw new Error("sudah-diproses");

      // Langkah 2: kurangi stok HANYA kalau masih ada.
      const stok = await tx.buku.updateMany({
        where: { id: p.bukuId, stok: { gte: 1 } },
        data: { stok: { decrement: 1 } },
      });
      // Melempar galat membatalkan seluruh transaksi, termasuk langkah 1
      if (stok.count === 0) throw new Error("stok-habis");
    });
  } catch (e) {
    if (GALAT_BISNIS.includes(e.message)) kode = e.message;
    else throw e;
  }

  // redirect() tidak boleh berada di dalam try
  if (kode !== "ok") redirect(`${ANTRIAN}&galat=${kode}`);

  segarkan();
  redirect(`${ANTRIAN}&ok=disetujui`);
}
export async function tolakPeminjaman(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = angkaId(id);
  if (!nomor) redirect(`${ANTRIAN}&galat=tidak-ditemukan`);

  // Hanya permintaan yang masih MENUNGGU yang bisa ditolak. Stok tidak berubah.
  const hasil = await prisma.peminjaman.updateMany({
    where: { id: nomor, status: "MENUNGGU" },
    data: { status: "DITOLAK" },
  });
  if (hasil.count === 0) redirect(`${ANTRIAN}&galat=sudah-diproses`);

  segarkan();
  redirect(`${ANTRIAN}&ok=ditolak`);
}

export async function kembalikanPeminjaman(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = angkaId(id);
  if (!nomor) redirect(`${DIPINJAM}&galat=tidak-ditemukan`);

  let kode = "ok";
  try {
    await prisma.$transaction(async (tx) => {
      const p = await tx.peminjaman.findUnique({
        where: { id: nomor },
        select: { bukuId: true },
      });
      if (!p) throw new Error("tidak-ditemukan");

      // Hanya yang sedang dipinjam (DISETUJUI) yang bisa dikembalikan
      const status = await tx.peminjaman.updateMany({
        where: { id: nomor, status: "DISETUJUI" },
        data: { status: "DIKEMBALIKAN" },
      });
      if (status.count === 0) throw new Error("sudah-diproses");

      // Stok bertambah 1 pada transaksi yang sama
      await tx.buku.update({
        where: { id: p.bukuId },
        data: { stok: { increment: 1 } },
      });
    });
  } catch (e) {
    if (GALAT_BISNIS.includes(e.message)) kode = e.message;
    else throw e;
  }

  if (kode !== "ok") redirect(`${DIPINJAM}&galat=${kode}`);

  segarkan();
  redirect(`${DIPINJAM}&ok=dikembalikan`);
}