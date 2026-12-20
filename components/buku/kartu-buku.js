import Link from "next/link";
import SampulBuku from "@/components/buku/sampul-buku";
import { namaPenulis } from "@/lib/buku";

export default function kartuBuku({ buku }) {
    const penulis = namaPenulis(buku.penulis);
    const tersedia = buku.stok > 0;

   return (
    <Link
      href={`/katalog/${buku.slug}`}
      aria-label={`${buku.judul}, ${penulis}`}
      className="group block rounded-2xl border border-garis bg-kertas p-2.5 transition hover:-translate-y-0.5 hover:border-ungu sm:p-3"
    >
      <SampulBuku id={buku.id} judul={buku.judul} penulis={penulis} />

      <div className="mt-3 space-y-2 px-0.5 pb-0.5">
        <span className="inline-flex rounded-full bg-lavender px-2.5 py-0.5 text-xs font-medium text-ungu">
          {buku.kategori.nama}
        </span>
        <p className="flex items-center gap-1.5 font-label text-[11px] uppercase tracking-wide text-redup">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              tersedia ? "bg-lime ring-1 ring-ungu-tua/30" : "bg-redup"
            }`}
          />
          {tersedia ? `Tersedia · ${buku.stok}` : "Habis dipinjam"}
        </p>
      </div>
    </Link>
  );
}