"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/otorisasi";

export async function batalkanPeminjaman(id) {
  const sesi = await wajibLogin(); // [ATURAN 2]

  const nomor = Number(id);
  if (!Number.isInteger(nomor) || nomor < 1) {
    redirect("/pinjaman-saya?galat=tidak-ditemukan");
  }

  // Syarat pemilik (userId dari SESI) dan status ada di dalam perintah hapus.
  // Anggota lain tidak mungkin menghapus permintaan milik orang lain.
  const hasil = await prisma.peminjaman.deleteMany({
    where: { id: nomor, userId: sesi.user.id, status: "MENUNGGU" }, // [ATURAN 5]
  });
  if (hasil.count === 0) redirect("/pinjaman-saya?galat=tidak-bisa");

  revalidatePath("/pinjaman-saya");
  revalidatePath("/dashboard/peminjaman");
  revalidatePath("/dashboard");
  redirect("/pinjaman-saya?ok=dibatalkan");
}