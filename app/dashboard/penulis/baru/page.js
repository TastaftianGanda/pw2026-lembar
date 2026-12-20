import Link from "next/link";
import { wajibAdmin } from "@/lib/otorisasi";
import FormPenulis from "@/components/dashboard/form-penulis";
import { tambahPenulis } from "../actions";

export const metadata = { title: "Tambah penulis" };

export default async function TambahPenulisPage() {
  await wajibAdmin(); // [ATURAN 1]

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        href="/dashboard/penulis"
        className="text-sm font-medium text-redup hover:text-ungu-tua"
      >
        ← Kembali ke penulis
      </Link>
      <h1 className="font-judul text-3xl font-bold lg:text-4xl">
        Tambah penulis
      </h1>
      <div className="rounded-2xl border border-garis bg-kertas p-5 lg:p-6">
        <FormPenulis aksi={tambahPenulis} labelKirim="Simpan penulis" />
      </div>
    </div>
  );
}