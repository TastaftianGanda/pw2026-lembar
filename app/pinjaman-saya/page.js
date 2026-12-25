import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/otorisasi";
import { hariTerlambat, formatTanggal } from "@/lib/tanggal";
import { LABEL_STATUS, KELAS_STATUS } from "@/lib/status-pinjam";
import TombolKonfirmasi from "@/components/tombol-konfirmasi";
import { batalkanPeminjaman } from "./actions";

export const metadata = { title: "Pinjaman saya" };

const PESAN_OK = { dibatalkan: "Permintaan pinjam dibatalkan." };
const PESAN_GALAT = {
  "tidak-bisa":
    "Permintaan ini tidak bisa dibatalkan karena sudah diproses atau bukan milikmu.",
  "tidak-ditemukan": "Permintaan tidak ditemukan.",
};

function KartuPinjam({ p }) {
  const telat = p.status === "DISETUJUI" ? hariTerlambat(p.tanggalKembali) : 0;

  return (
    <li className="rounded-2xl border border-garis bg-kertas p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/katalog/${p.buku.slug}`}
            className="break-words font-judul text-lg font-semibold text-ungu-tua hover:underline"
          >
            {p.buku.judul}
          </Link>
          <p className="mt-1 text-xs text-redup">
            Diajukan {formatTanggal(p.tanggalPinjam)} · Kembali paling lambat{" "}
            {formatTanggal(p.tanggalKembali)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {telat > 0 && (
            <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
              Terlambat {telat} hari
            </span>
          )}
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${KELAS_STATUS[p.status]}`}
          >
            {LABEL_STATUS[p.status]}
          </span>
        </div>
      </div>

      {p.status === "MENUNGGU" && (
        <div className="mt-3">
          <TombolKonfirmasi
            id={p.id}
            aksi={batalkanPeminjaman}
            label="Batalkan permintaan"
            judul="Batalkan permintaan pinjam?"
            deskripsi={`Permintaan untuk "${p.buku.judul}" akan dihapus. Kamu bisa mengajukan lagi nanti.`}
            labelKonfirmasi="Ya, batalkan"
            bahaya
          />
        </div>
      )}
    </li>
  );
}

export default async function PinjamanSayaPage({ searchParams }) {
  const sesi = await wajibLogin(); // [ATURAN 2]

  // Petugas tidak punya pinjaman. Arahkan ke halaman kelola peminjaman.
  if (sesi.user.role === "admin") redirect("/dashboard/peminjaman");

  const { ok, galat } = await searchParams;

  // Hanya milik pengguna yang login (id dari sesi)
  const daftar = await prisma.peminjaman.findMany({
    where: { userId: sesi.user.id },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { buku: { select: { judul: true, slug: true } } },
  });

  const berjalan = daftar.filter(
    (p) => p.status === "MENUNGGU" || p.status === "DISETUJUI"
  );
  const riwayat = daftar.filter(
    (p) => p.status === "DITOLAK" || p.status === "DIKEMBALIKAN"
  );

  return (
    <section className="mx-auto max-w-[900px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10">
      <header className="mb-6">
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Akun
        </p>
        <h1 className="mt-1 font-judul text-3xl font-bold leading-tight sm:text-4xl">
          Pinjaman saya
        </h1>
        <p className="mt-2 text-sm text-redup">
          Halo, {sesi.user.name}. Pantau permintaan dan buku yang sedang kamu pinjam.
        </p>
      </header>

      {ok && PESAN_OK[ok] && (
        <p role="status" className="mb-5 rounded-xl bg-lime/50 px-4 py-3 text-sm text-ungu-tua">
          {PESAN_OK[ok]}
        </p>
      )}
      {galat && PESAN_GALAT[galat] && (
        <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {PESAN_GALAT[galat]}
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">Belum ada peminjaman</p>
          <p className="mt-1 text-sm text-redup">
            Cari buku di katalog dan ajukan pinjam dari halaman detailnya.
          </p>
          <Link
            href="/katalog"
            className="mt-4 inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
          >
            Jelajahi katalog
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div>
            <h2 className="font-judul text-xl font-semibold">Sedang berjalan</h2>
            {berjalan.length === 0 ? (
              <p className="mt-2 text-sm text-redup">
                Tidak ada permintaan atau pinjaman yang sedang berjalan.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {berjalan.map((p) => (
                  <KartuPinjam key={p.id} p={p} />
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 className="font-judul text-xl font-semibold">Riwayat</h2>
            {riwayat.length === 0 ? (
              <p className="mt-2 text-sm text-redup">Belum ada riwayat.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {riwayat.map((p) => (
                  <KartuPinjam key={p.id} p={p} />
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}