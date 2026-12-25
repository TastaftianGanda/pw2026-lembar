"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/otorisasi";
import { periksaUlasan } from "@/lib/validasi-ulasan";
import { pernahPinjam } from "@/lib/ulasan";

function segarkan() {
  revalidatePath("/katalog/[slug]", "page");
  revalidatePath("/katalog");
}

export async function simpanUlasan(bukuId, state, formData) {
  const sesi = await wajibLogin(); // [ATURAN 2]

  // Fitur Untuk membalikan ke form supaya yang sudah diketik tidak hilang saat galat
  const nilai = {
    rating: formData.get("rating") ?? "",
    komentar: String(formData.get("komentar") ?? ""),
  };

  if (sesi.user.role === "admin") {
    return { galat: "Petugas tidak menulis ulasan.", nilai };
  }

  const id = Number(bukuId);
  if (!Number.isInteger(id) || id < 1) {
    return { galat: "Buku tidak ditemukan.", nilai };
  }
  const buku = await prisma.buku.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!buku) return { galat: "Buku tidak ditemukan.", nilai };

  const { galat, data } = periksaUlasan(nilai);
  if (galat) return { galat: Object.values(galat).join(" "), nilai };

  // userId SELALU dari sesi, bukan dari form 
  const userId = sesi.user.id;
  const sudah = await prisma.ulasan.findFirst({
    where: { userId, bukuId: id },
    select: { id: true },
  });

  // Untuk membuat ulasan baru wajib punya riwayat pinjam. Memperbarui yang lama 
  if (!sudah && !(await pernahPinjam(userId, id))) {
    return {
      galat: "Ulasan hanya untuk anggota yang pernah meminjam buku ini.",
      nilai,
    };
  }

  if (sudah) {
    await prisma.ulasan.update({ where: { id: sudah.id }, data });
  } else {
    await prisma.ulasan.create({ data: { ...data, userId, bukuId: id } });
  }

  segarkan();
  return {
    ok: sudah ? "Ulasanmu diperbarui." : "Terima kasih, ulasanmu tersimpan.",
    nilai: data,
  };
}

export async function hapusUlasanSaya(id) {
  const sesi = await wajibLogin(); // [ATURAN 2]

  const nomor = Number(id);
  if (!Number.isInteger(nomor) || nomor < 1) return;

  // Syarat pemilik (dari SESI) ada di dalam perintah hapus.
  await prisma.ulasan.deleteMany({
    where: { id: nomor, userId: sesi.user.id },
  });

  segarkan();
}