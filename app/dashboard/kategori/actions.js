"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import { buatSlug } from "@/lib/slug";

// Membaca dan memeriksa isi form. Pemeriksaan ini terjadi di SERVER.
function bacaForm(formData) {
  const nama = String(formData.get("nama") ?? "").trim();
  const slugMentah = String(formData.get("slug") ?? "").trim();
  const slug = buatSlug(slugMentah || nama);

  const galat = {};
  if (nama.length < 2) galat.nama = "Nama minimal 2 karakter.";
  else if (nama.length > 50) galat.nama = "Nama maksimal 50 karakter.";
  if (!slug) galat.slug = "Slug wajib diisi.";
  else if (slug.length > 60) galat.slug = "Slug maksimal 60 karakter.";

  return { nama, slug, galat, nilai: { nama, slug: slugMentah } };
}

// Mengecek nama dan slug yang sudah dipakai kategori lain
async function cekKembar({ nama, slug }, kecualiId) {
  const galat = {};
  const kecuali = kecualiId ? { NOT: { id: kecualiId } } : {};

  const slugAda = await prisma.kategori.findFirst({
    where: { slug, ...kecuali },
  });
  if (slugAda) galat.slug = "Slug sudah dipakai kategori lain.";

  const namaAda = await prisma.kategori.findFirst({
    where: { nama: { equals: nama, mode: "insensitive" }, ...kecuali },
  });
  if (namaAda) galat.nama = "Kategori dengan nama ini sudah ada.";

  return galat;
}

function segarkan() {
  revalidatePath("/dashboard/kategori");
  revalidatePath("/dashboard");
  revalidatePath("/katalog");
}

export async function tambahKategori(_stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const { nama, slug, galat, nilai } = bacaForm(formData);
  if (Object.keys(galat).length > 0) return { galat, nilai };

  const kembar = await cekKembar({ nama, slug });
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai };

  try {
    await prisma.kategori.create({ data: { nama, slug } });
  } catch (e) {
    if (e.code === "P2002") {
      return { galat: { slug: "Slug sudah dipakai kategori lain." }, nilai };
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/kategori?ok=dibuat");
}

export async function ubahKategori(id, _stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  const { nama, slug, galat, nilai } = bacaForm(formData);
  if (Object.keys(galat).length > 0) return { galat, nilai };

  const kembar = await cekKembar({ nama, slug }, nomor);
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai };

  try {
    await prisma.kategori.update({ where: { id: nomor }, data: { nama, slug } });
  } catch (e) {
    if (e.code === "P2025") {
      return { galat: { umum: "Kategori tidak ditemukan." }, nilai };
    }
    if (e.code === "P2002") {
      return { galat: { slug: "Slug sudah dipakai kategori lain." }, nilai };
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/kategori?ok=diubah");
}

export async function hapusKategori(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  if (!Number.isInteger(nomor)) {
    redirect("/dashboard/kategori?galat=tidak-ditemukan");
  }

  // Kategori yang masih dipakai buku tidak boleh dihapus
  const dipakai = await prisma.buku.count({ where: { kategoriId: nomor } });
  if (dipakai > 0) redirect("/dashboard/kategori?galat=masih-dipakai");

  try {
    await prisma.kategori.delete({ where: { id: nomor } });
  } catch (e) {
    if (e.code === "P2025") {
      redirect("/dashboard/kategori?galat=tidak-ditemukan");
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/kategori?ok=dihapus");
}