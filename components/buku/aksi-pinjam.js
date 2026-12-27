import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ambilSesi } from "@/lib/session";
import { hariIni, tambahHari, formatTanggal } from "@/lib/tanggal";
import FormPinjam from "@/components/buku/form-pinjam";
import { ajukanPeminjaman } from "@/app/katalog/[slug]/actions";

const kotak = "rounded-2xl border border-garis bg-lavender/50 p-4";

export default async function AksiPinjam({ buku }) {
  const sesi = await ambilSesi();

  // 1. Belum login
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

  // 2. Petugas tidak meminjam buku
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

  // 3. Sudah mengajukan atau sedang meminjam buku ini
  const aktif = await prisma.peminjaman.findFirst({
    where: {
      userId: sesi.user.id,
      bukuId: buku.id,
      status: { in: ["MENUNGGU", "DISETUJUI"] },
    },
    select: { status: true, tanggalKembali: true },
  });

  if (aktif?.status === "MENUNGGU") {
    return (
      <div className={kotak}>
        <p role="status" className="text-sm font-medium">Permintaan pinjammu sudah terkirim.</p>        
        <p className="mt-1 text-xs text-redup">
          Menunggu persetujuan petugas. Rencana kembali{" "}
          {formatTanggal(aktif.tanggalKembali)}.
        </p>
        <Link
          href="/pinjaman-saya"
          className="mt-2 inline-flex text-xs font-medium text-ungu hover:underline"
        >
          Lihat pinjaman saya →
        </Link>
      </div>
    );
  }

  if (aktif?.status === "DISETUJUI") {
    return (
      <div className={kotak}>
        <p className="text-sm font-medium">Kamu sedang meminjam buku ini.</p>
        <p className="mt-1 text-xs text-redup">
          Kembalikan paling lambat {formatTanggal(aktif.tanggalKembali)}.
        </p>
        <Link
          href="/pinjaman-saya"
          className="mt-2 inline-flex text-xs font-medium text-ungu hover:underline"
        >
          Lihat pinjaman saya →
        </Link>
      </div>
    );
  }

  // 4. Stok habis
  if (buku.stok < 1) {
    return (
      <div className={kotak}>
        <p className="text-sm font-medium">Buku ini sedang habis dipinjam.</p>
        <p className="mt-1 text-xs text-redup">Coba lagi nanti.</p>
      </div>
    );
  }

  // 5. Boleh mengajukan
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