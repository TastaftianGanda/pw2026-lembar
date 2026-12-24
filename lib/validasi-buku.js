import { prisma } from "@/lib/prisma";
import { buatSlug } from "@/lib/slug";

// Memeriksa data buku. Menerima nilai mentah (teks atau angka), baik dari
// form dashboard maupun dari JSON API.
export function periksaBuku(mentah) {
  const judul = String(mentah.judul ?? "").trim();
  const slugMentah = String(mentah.slug ?? "").trim();
  const slug = buatSlug(slugMentah || judul);
  const isbnMentah = String(mentah.isbn ?? "").trim();
  const isbn = isbnMentah.replace(/[\s-]/g, "").toUpperCase();
  const sinopsis = String(mentah.sinopsis ?? "").trim();
  const stokMentah = String(mentah.stok ?? "").trim();
  const kategoriMentah = String(mentah.kategoriId ?? "").trim();
  const penulisMentah = Array.isArray(mentah.penulisId)
    ? mentah.penulisId.map((v) => String(v))
    : [];

  const stok = Number(stokMentah);
  const kategoriId = Number(kategoriMentah);
  const penulisIds = [...new Set(penulisMentah.map(Number))];

  const galat = {};
  if (judul.length < 2) galat.judul = "Judul minimal 2 karakter.";
  else if (judul.length > 150) galat.judul = "Judul maksimal 150 karakter.";

  if (!slug) galat.slug = "Slug wajib diisi.";
  else if (slug.length > 160) galat.slug = "Slug maksimal 160 karakter.";

  if (isbn && !/^(\d{13}|\d{9}[\dX])$/.test(isbn)) {
    galat.isbn = "ISBN harus 10 atau 13 angka (boleh memakai tanda hubung).";
  }

  if (sinopsis.length < 10) galat.sinopsis = "Sinopsis minimal 10 karakter.";
  else if (sinopsis.length > 2000) galat.sinopsis = "Sinopsis maksimal 2000 karakter.";

  if (stokMentah === "" || !Number.isInteger(stok) || stok < 0 || stok > 999) {
    galat.stok = "Stok harus bilangan bulat 0 sampai 999.";
  }

  if (!kategoriMentah || !Number.isInteger(kategoriId)) {
    galat.kategoriId = "Pilih kategori.";
  }

  if (penulisIds.length === 0 || penulisIds.some((n) => !Number.isInteger(n))) {
    galat.penulisId = "Pilih minimal satu penulis.";
  }

  // Nilai mentah dikembalikan supaya form tidak kosong saat ada error
  const nilai = {
    judul,
    slug: slugMentah,
    isbn: isbnMentah,
    sinopsis,
    stok: stokMentah,
    kategoriId: kategoriMentah,
    penulisId: penulisMentah,
  };

  return { judul, slug, isbn, sinopsis, stok, kategoriId, penulisIds, galat, nilai };
}

// Memeriksa ke database: slug kembar, kategori ada, semua penulis ada
export async function cekDatabaseBuku({ slug, kategoriId, penulisIds }, kecualiId) {
  const galat = {};

  const slugAda = await prisma.buku.findFirst({
    where: { slug, ...(kecualiId ? { NOT: { id: kecualiId } } : {}) },
  });
  if (slugAda) galat.slug = "Slug sudah dipakai buku lain.";

  const kategori = await prisma.kategori.findUnique({ where: { id: kategoriId } });
  if (!kategori) galat.kategoriId = "Kategori tidak ditemukan.";

  const jumlahPenulis = await prisma.penulis.count({
    where: { id: { in: penulisIds } },
  });
  if (jumlahPenulis !== penulisIds.length) {
    galat.penulisId = "Ada penulis yang tidak ditemukan.";
  }

  return galat;
}