"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import { periksaBuku, cekDatabaseBuku } from "@/lib/validasi-buku";

// Membaca isi form lalu memeriksanya dengan aturan bersama (sama dengan API)
function bacaForm(formData) {
  return periksaBuku({
    judul: formData.get("judul"),
    slug: formData.get("slug"),
    isbn: formData.get("isbn"),
    sinopsis: formData.get("sinopsis"),
    stok: formData.get("stok"),
    kategoriId: formData.get("kategoriId"),
    penulisId: formData.getAll("penulisId"),
  });
}

const cekDatabase = cekDatabaseBuku;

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