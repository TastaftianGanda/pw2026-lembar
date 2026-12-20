import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import FormPenulis from "@/components/dashboard/form-penulis";
import { ubahPenulis } from "../../actions";

export const metadata = { title: "Ubah penulis" };

export default async function UbahPenulisPage({ params }) {
  await wajibAdmin(); // [ATURAN 1]

  const { id } = await params;
  const nomor = Number(id);
  if (!Number.isInteger(nomor)) notFound();

  const penulis = await prisma.penulis.findUnique({ where: { id: nomor } });
  if (!penulis) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        href="/dashboard/penulis"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke penulis
      </Link>
      <h1 className="font-judul text-3xl font-bold lg:text-4xl">
        Ubah penulis
      </h1>
      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        <FormPenulis
          aksi={ubahPenulis.bind(null, penulis.id)}
          awal={{ nama: penulis.nama }}
          labelKirim="Simpan perubahan"
        />
      </div>
    </div>
  );
}