"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import { buatSlug } from "@/lib/slug";

// Membaca dan memeriksa isi form. Pemeriksaan ini terjadi di SERVER.
function bacaForm(formData) {
  const judul = String(formData.get("judul") ?? "").trim();
  const slugMentah = String(formData.get("slug") ?? "").trim();
  const slug = buatSlug(slugMentah || judul);
  const isbnMentah = String(formData.get("isbn") ?? "").trim();
  const isbn = isbnMentah.replace(/[\s-]/g, "").toUpperCase();
  const sinopsis = String(formData.get("sinopsis") ?? "").trim();
  const stokMentah = String(formData.get("stok") ?? "").trim();
  const kategoriMentah = String(formData.get("kategoriId") ?? "").trim();
  const penulisMentah = formData.getAll("penulisId").map((v) => String(v));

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
async function cekDatabase({ slug, kategoriId, penulisIds }, kecualiId) {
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

function segarkan() {
  revalidatePath("/dashboard/buku");
  revalidatePath("/dashboard");
  revalidatePath("/katalog");
}

export async function tambahBuku(_stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const data = bacaForm(formData);
  if (Object.keys(data.galat).length > 0) {
    return { galat: data.galat, nilai: data.nilai };
  }

  const kembar = await cekDatabase(data);
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai: data.nilai };

  try {
    await prisma.buku.create({
      data: {
        judul: data.judul,
        slug: data.slug,
        isbn: data.isbn || null,
        sinopsis: data.sinopsis,
        stok: data.stok,
        kategoriId: data.kategoriId,
        penulis: { connect: data.penulisIds.map((id) => ({ id })) },
      },
    });
  } catch (e) {
    if (e.code === "P2002") {
      return { galat: { slug: "Slug sudah dipakai buku lain." }, nilai: data.nilai };
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/buku?ok=dibuat");
}

export async function ubahBuku(id, _stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  const data = bacaForm(formData);
  if (Object.keys(data.galat).length > 0) {
    return { galat: data.galat, nilai: data.nilai };
  }

  const kembar = await cekDatabase(data, nomor);
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai: data.nilai };

  try {
    await prisma.buku.update({
      where: { id: nomor },
      data: {
        judul: data.judul,
        slug: data.slug,
        isbn: data.isbn || null,
        sinopsis: data.sinopsis,
        stok: data.stok,
        kategoriId: data.kategoriId,
        // set = ganti seluruh daftar penulis dengan yang baru
        penulis: { set: data.penulisIds.map((id) => ({ id })) },
      },
    });
  } catch (e) {
    if (e.code === "P2025") {
      return { galat: { umum: "Buku tidak ditemukan." }, nilai: data.nilai };
    }
    if (e.code === "P2002") {
      return { galat: { slug: "Slug sudah dipakai buku lain." }, nilai: data.nilai };
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/buku?ok=diubah");
}

export async function hapusBuku(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  if (!Number.isInteger(nomor)) {
    redirect("/dashboard/buku?galat=tidak-ditemukan");
  }

  // Buku yang punya riwayat peminjaman atau ulasan tidak boleh dihapus
  const [peminjaman, ulasan] = await Promise.all([
    prisma.peminjaman.count({ where: { bukuId: nomor } }),
    prisma.ulasan.count({ where: { bukuId: nomor } }),
  ]);
  if (peminjaman + ulasan > 0) redirect("/dashboard/buku?galat=masih-dipakai");

  try {
    await prisma.buku.delete({ where: { id: nomor } });
  } catch (e) {
    if (e.code === "P2025") {
      redirect("/dashboard/buku?galat=tidak-ditemukan");
    }
    if (e.code === "P2003") {
      redirect("/dashboard/buku?galat=masih-dipakai");
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/buku?ok=dihapus");
}