import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PILIH_ULASAN_API, jawabGalat, angkaPositif } from "@/lib/api-ulasan";

// GET /api/ulasan/5  (publik)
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