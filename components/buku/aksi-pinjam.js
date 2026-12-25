import Link from "next/link";
import { ambilSesi } from "@/lib/session";
import { hariIni, tambahHari } from "@/lib/tanggal";
import FormPinjam from "@/components/buku/form-pinjam";
import { ajukanPeminjaman } from "@/app/katalog/[slug]/actions";

const kotak = "rounded-2xl border border-garis bg-lavender/50 p-4";

export default async function AksiPinjam({ buku }) {
  const sesi = await ambilSesi();

  // Belum login
  if (!sesi) {
    return (
      <div className={kotak}>
        <p className="text-sm font-medium">Masuk dulu untuk meminjam buku ini.</p>
        <Link
          href="/masuk"
          className="mt-3 inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          Masuk →
        </Link>
      </div>
    );
  }

  // Petugas tidak meminjam buku
  if (sesi.user.role === "admin") {
    return (
      <div className={kotak}>
        <p className="text-sm font-medium">Akun petugas tidak meminjam buku.</p>
        <p className="mt-1 text-xs text-redup">
          Kelola buku dan peminjaman lewat dashboard.
        </p>
      </div>
    );
  }

  const hari = hariIni();

  return (
    <div className={kotak}>
      <p className="text-sm font-medium">Pinjam buku ini</p>
      <FormPinjam
        aksi={ajukanPeminjaman.bind(null, buku.id)}
        min={tambahHari(hari, 1)}
        maks={tambahHari(hari, 14)}
        bawaan={tambahHari(hari, 7)}
      />
    </div>
  );
}