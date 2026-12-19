import Link from "next/link";
import { wajibAdmin } from "@/lib/otorisasi";
import FormKategori from "@/components/dashboard/form-kategori";
import { tambahKategori } from "../actions";

export const metadata = { title: "Tambah kategori" };

export default async function TambahKategoriPage() {
  await wajibAdmin(); // [ATURAN 1]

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
          Tambah kategori
        </h1>
      </div>
      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        <FormKategori aksi={tambahKategori} labelKirim="Simpan kategori" />
      </div>
    </div>
  );
}