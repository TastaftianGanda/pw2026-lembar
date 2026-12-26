import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cekLoginApi } from "@/lib/otorisasi";
import { periksaUlasan } from "@/lib/validasi-ulasan";
import {
  PILIH_ULASAN_API,
  jawabGalat,
  bacaBody,
  angkaPositif,
} from "@/lib/api-ulasan";

export async function GET(request, { params }) {
  const { id } = await params;
  const nomor = angkaPositif(id);
  if (!nomor) return jawabGalat("Id ulasan harus bilangan bulat positif.", 400);

  const data = await prisma.ulasan.findUnique({
    where: { id: nomor },
    select: PILIH_ULASAN_API,
  });
  if (!data) return jawabGalat("Ulasan tidak ditemukan.", 404);

  return NextResponse.json({ data });
  
}
// Edit ulasan tertentu (contoh: ulasan ID 5) dengan rating dan komentar baru
// Hanya pemilik ulasan yang boleh mengubahnya
export async function PUT(request, { params }) {
  const { galat: tolak, sesi } = await cekLoginApi();
  if (tolak) return tolak; // 401

  const { id } = await params;
  const nomor = angkaPositif(id);
  if (!nomor) return jawabGalat("Id ulasan harus bilangan bulat positif.", 400);

  const ada = await prisma.ulasan.findUnique({
    where: { id: nomor },
    select: { userId: true },
  });
  if (!ada) return jawabGalat("Ulasan tidak ditemukan.", 404);

  // Kepemilikan dicek dengan id dari SESI [ATURAN 5]
  if (ada.userId !== sesi.user.id) {
    return jawabGalat("Kamu hanya bisa mengubah ulasanmu sendiri.", 403);
  }

  const body = await bacaBody(request);
  if (!body) return jawabGalat("Isi permintaan harus berupa JSON objek.", 400);

  const { galat, data } = periksaUlasan(body);
  if (galat) return jawabGalat("Data tidak valid.", 400, galat);

  const diperbarui = await prisma.ulasan.update({
    where: { id: nomor },
    data,
    select: PILIH_ULASAN_API,
  });

  return NextResponse.json({ data: diperbarui });
}

// DELETE /api/ulasan/5
// Pemilik boleh menghapus ulasannya, petugas boleh menghapus ulasan siapa pun (moderasi).
export async function DELETE(request, { params }) {
  const { galat: tolak, sesi } = await cekLoginApi();
  if (tolak) return tolak; // 401

  const { id } = await params;
  const nomor = angkaPositif(id);
  if (!nomor) return jawabGalat("Id ulasan harus bilangan bulat positif.", 400);

  const ada = await prisma.ulasan.findUnique({
    where: { id: nomor },
    select: { userId: true },
  });
  if (!ada) return jawabGalat("Ulasan tidak ditemukan.", 404);

  const pemilik = ada.userId === sesi.user.id;
  const petugas = sesi.user.role === "admin";
  if (!pemilik && !petugas) {
    return jawabGalat("Kamu hanya bisa menghapus ulasanmu sendiri.", 403);
  }

  await prisma.ulasan.delete({ where: { id: nomor } });

  return NextResponse.json({ pesan: "Ulasan dihapus." });
}