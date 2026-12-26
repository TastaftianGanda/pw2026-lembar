import { NextResponse } from "next/server";

// Kolom yang boleh keluar lewat API. Tanpa email dan tanpa id pengguna.
export const PILIH_ULASAN_API = {
  id: true,
  bukuId: true,
  rating: true,
  komentar: true,
  createdAt: true,
  user: { select: { name: true } },
};

// Jawaban galat seragam: { pesan } atau { pesan, galat: { kolom: "..." } }
export function jawabGalat(pesan, status, rinci) {
  return NextResponse.json(rinci ? { pesan, galat: rinci } : { pesan }, {
    status,
  });
}

// Membaca isi JSON. null kalau bukan JSON atau bukan objek.
export async function bacaBody(request) {
  try {
    const isi = await request.json();
    return isi && typeof isi === "object" && !Array.isArray(isi) ? isi : null;
  } catch {
    return null;
  }
}

// "12" menjadi 12. Yang bukan bilangan bulat positif menjadi null.
export function angkaPositif(teks) {
  if (typeof teks !== "string" || !/^\d{1,9}$/.test(teks)) return null;
  const nomor = Number(teks);
  return nomor > 0 ? nomor : null;
}

// Membaca parameter angka di query (?halaman=2).
// Tidak diisi: pakai nilai bawaan. Diisi tapi salah atau melebihi maks: null.
export function angkaQuery(searchParams, nama, bawaan, maks = 999999999) {
  const teks = searchParams.get(nama);
  if (teks === null) return bawaan;
  const nomor = angkaPositif(teks);
  return nomor && nomor <= maks ? nomor : null;
}