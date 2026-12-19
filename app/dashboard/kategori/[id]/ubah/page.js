import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import FormKategori from "@/components/dashboard/form-kategori";
import { ubahKategori } from "../../actions";

export const metadata = { title: "Ubah kategori" };

export default async function UbahKategoriPage({ params }) {
  await wajibAdmin(); // [ATURAN 1]

  const { id } = await params;
  const nomor = Number(id);
  if (!Number.isInteger(nomor)) notFound();

  const kategori = await prisma.kategori.findUnique({ where: { id: nomor } });
  if (!kategori) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        href="/dashboard/kategori"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke kategori
      </Link>
      <div>
        <h1 className="font-judul text-3xl font-bold lg:text-4xl">
          Ubah kategori
        </h1>
      </div>
      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        <FormKategori
          aksi={ubahKategori.bind(null, kategori.id)}
          awal={{ nama: kategori.nama, slug: kategori.slug }}
          labelKirim="Simpan perubahan"
        />
      </div>
    </div>
  );
}