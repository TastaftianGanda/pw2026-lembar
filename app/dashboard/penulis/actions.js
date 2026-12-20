"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";

// Membaca dan memeriksa isi form. Pemeriksaan ini terjadi di SERVER.
function bacaForm(formData) {
  const nama = String(formData.get("nama") ?? "")
    .trim()
    .replace(/\s+/g, " "); // spasi ganda jadi satu

  const galat = {};
  if (nama.length < 2) galat.nama = "Nama minimal 2 karakter.";
  else if (nama.length > 100) galat.nama = "Nama maksimal 100 karakter.";

  return { nama, galat, nilai: { nama } };
}

// Mengecek apakah nama sudah dipakai penulis lain
async function cekKembar(nama, kecualiId) {
  const ada = await prisma.penulis.findFirst({
    where: {
      nama: { equals: nama, mode: "insensitive" },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
  });
  return ada ? { nama: "Penulis dengan nama ini sudah ada." } : {};
}

function segarkan() {
  revalidatePath("/dashboard/penulis");
  revalidatePath("/dashboard/buku");
  revalidatePath("/katalog");
}

export async function tambahPenulis(_stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const { nama, galat, nilai } = bacaForm(formData);
  if (Object.keys(galat).length > 0) return { galat, nilai };

  const kembar = await cekKembar(nama);
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai };

  await prisma.penulis.create({ data: { nama } });

  segarkan();
  redirect("/dashboard/penulis?ok=dibuat");
}

export async function ubahPenulis(id, _stateSebelumnya, formData) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  const { nama, galat, nilai } = bacaForm(formData);
  if (Object.keys(galat).length > 0) return { galat, nilai };

  const kembar = await cekKembar(nama, nomor);
  if (Object.keys(kembar).length > 0) return { galat: kembar, nilai };

  try {
    await prisma.penulis.update({ where: { id: nomor }, data: { nama } });
  } catch (e) {
    if (e.code === "P2025") {
      return { galat: { umum: "Penulis tidak ditemukan." }, nilai };
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/penulis?ok=diubah");
}

export async function hapusPenulis(id) {
  await wajibAdmin(); // [ATURAN 2]

  const nomor = Number(id);
  if (!Number.isInteger(nomor)) {
    redirect("/dashboard/penulis?galat=tidak-ditemukan");
  }

  // Penulis yang masih punya buku tidak boleh dihapus
  const dipakai = await prisma.buku.count({
    where: { penulis: { some: { id: nomor } } },
  });
  if (dipakai > 0) redirect("/dashboard/penulis?galat=masih-dipakai");

  try {
    await prisma.penulis.delete({ where: { id: nomor } });
  } catch (e) {
    if (e.code === "P2025") {
      redirect("/dashboard/penulis?galat=tidak-ditemukan");
    }
    throw e;
  }

  segarkan();
  redirect("/dashboard/penulis?ok=dihapus");
}