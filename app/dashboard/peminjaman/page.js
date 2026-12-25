import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import { hariTerlambat, formatTanggal } from "@/lib/tanggal";
import { LABEL_STATUS, KELAS_STATUS } from "@/lib/status-pinjam";
import TombolKonfirmasi from "@/components/tombol-konfirmasi";
import Paginasi from "@/components/dashboard/paginasi";
import {
  setujuiPeminjaman,
  tolakPeminjaman,
  kembalikanPeminjaman,
} from "./actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Peminjaman" };

const PER_HALAMAN = 10;

const TAB = [
  { kunci: "menunggu", label: "Menunggu", nilai: "MENUNGGU" },
  { kunci: "disetujui", label: "Disetujui", nilai: "DISETUJUI" },
  { kunci: "dikembalikan", label: "Dikembalikan", nilai: "DIKEMBALIKAN" },
  { kunci: "ditolak", label: "Ditolak", nilai: "DITOLAK" },
  { kunci: "semua", label: "Semua", nilai: null },
];

const PESAN_OK = {
  disetujui: "Peminjaman disetujui. Stok buku berkurang 1.",
  ditolak: "Permintaan ditolak.",
  dikembalikan: "Buku ditandai sudah dikembalikan. Stok buku bertambah 1.",
};
const PESAN_GALAT = {
  "stok-habis": "Tidak bisa disetujui karena stok buku habis.",
  "sudah-diproses": "Permintaan ini sudah diproses atau tidak ditemukan.",
  "tidak-ditemukan": "Permintaan tidak ditemukan.",
};

function Aksi({ p }) {
  if (p.status === "MENUNGGU") {
    return (
      <div className="flex flex-wrap items-center justify-end gap-1">
        {p.buku.stok < 1 ? (
          <span className="px-2 text-xs font-medium text-red-700">Stok habis</span>
        ) : (
          <form action={setujuiPeminjaman.bind(null, p.id)}>
            <button
              type="submit"
              className="rounded-full bg-ungu px-3 py-1.5 text-sm font-medium text-kertas hover:bg-ungu-tua"
            >
              Setujui
            </button>
          </form>
        )}
        <TombolKonfirmasi
          id={p.id}
          aksi={tolakPeminjaman}
          label="Tolak"
          judul="Tolak permintaan ini?"
          deskripsi={`Permintaan ${p.user.name} untuk "${p.buku.judul}" akan ditolak. Stok tidak berubah.`}
          labelKonfirmasi="Ya, tolak"
          bahaya
        />
      </div>
    );
  }

  if (p.status === "DISETUJUI") {
    return (
      <div className="flex justify-end">
        <TombolKonfirmasi
          id={p.id}
          aksi={kembalikanPeminjaman}
          label="Tandai dikembalikan"
          judul="Tandai buku sudah dikembalikan?"
          deskripsi={`"${p.buku.judul}" dari ${p.user.name} dicatat sudah kembali dan stok buku bertambah 1.`}
          labelKonfirmasi="Ya, sudah kembali"
        />
      </div>
    );
  }

  return <p className="text-right text-xs text-redup">Selesai</p>;
}

export default async function PeminjamanPage({ searchParams }) {
  await wajibAdmin(); // [ATURAN 1]

  const sp = await searchParams;
  const { ok, galat } = sp;
  const tabAktif = TAB.find((t) => t.kunci === sp.status) ?? TAB[0];
  const where = tabAktif.nilai ? { status: tabAktif.nilai } : {};

  const [hitung, total] = await Promise.all([
    prisma.peminjaman.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.peminjaman.count({ where }),
  ]);
  const jumlahPer = Object.fromEntries(
    hitung.map((h) => [h.status, h._count._all])
  );
  const jumlahSemua = hitung.reduce((a, h) => a + h._count._all, 0);

  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN));
  const halaman = Math.min(
    Math.max(1, Number.parseInt(sp.halaman, 10) || 1),
    totalHalaman
  );
  // Antrean menunggu: yang paling lama mengantre di atas
  const urut = tabAktif.kunci === "menunggu" ? "asc" : "desc";

  const daftar = await prisma.peminjaman.findMany({
    where,
    orderBy: [{ createdAt: urut }, { id: urut }],
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
    include: {
      user: { select: { name: true, email: true } },
      buku: { select: { judul: true, stok: true } },
    },
  });

  return (
    <div className="space-y-5">
      <div>
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Dashboard
        </p>
        <h1 className="font-judul text-3xl font-bold lg:text-4xl">Peminjaman</h1>
        <p className="mt-1 text-sm text-redup">
          Disetujui berarti bukunya sedang dipinjam.
        </p>
      </div>

      <nav
        aria-label="Filter status"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {TAB.map((t) => {
          const aktif = t.kunci === tabAktif.kunci;
          const jumlah = t.nilai ? (jumlahPer[t.nilai] ?? 0) : jumlahSemua;
          return (
            <Link
              key={t.kunci}
              href={`/dashboard/peminjaman?status=${t.kunci}`}
              aria-current={aktif ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                aktif
                  ? "bg-ungu text-kertas"
                  : "bg-lavender text-ungu hover:bg-lavender-tua"
              }`}
            >
              {t.label} <span className="opacity-70">({jumlah})</span>
            </Link>
          );
        })}
      </nav>

      {ok && PESAN_OK[ok] && (
        <p role="status" className="rounded-xl bg-lime/50 px-4 py-3 text-sm text-ungu-tua">
          {PESAN_OK[ok]}
        </p>
      )}
      {galat && PESAN_GALAT[galat] && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {PESAN_GALAT[galat]}
        </p>
      )}

      {total === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">
            Tidak ada data di tab {tabAktif.label.toLowerCase()}
          </p>
          <p className="mt-1 text-sm text-redup">
            Permintaan pinjam dari anggota akan muncul di sini.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-garis bg-kertas">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Peminjam</TableHead>
                  <TableHead>Buku</TableHead>
                  <TableHead className="hidden md:table-cell">Tanggal</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {daftar.map((p) => {
                  const telat =
                    p.status === "DISETUJUI" ? hariTerlambat(p.tanggalKembali) : 0;
                  return (
                    <TableRow key={p.id}>
                      <TableCell>
                        <p className="font-medium">{p.user.name}</p>
                        <p className="break-all text-xs text-redup">{p.user.email}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{p.buku.judul}</p>
                        {p.status === "MENUNGGU" && (
                          <p className="text-xs text-redup">Stok sekarang: {p.buku.stok}</p>
                        )}
                      </TableCell>
                      <TableCell className="hidden text-sm md:table-cell">
                        <p>Diajukan {formatTanggal(p.tanggalPinjam)}</p>
                        <p className="text-xs text-redup">
                          Kembali {formatTanggal(p.tanggalKembali)}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${KELAS_STATUS[p.status]}`}
                        >
                          {LABEL_STATUS[p.status]}
                        </span>
                        {telat > 0 && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            Terlambat {telat} hari
                          </p>
                        )}
                      </TableCell>
                      <TableCell>
                        <Aksi p={p} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <Paginasi
            halaman={halaman}
            totalHalaman={totalHalaman}
            total={total}
            perHalaman={PER_HALAMAN}
            basePath="/dashboard/peminjaman"
            params={{ status: tabAktif.kunci }}
            satuan="peminjaman"
          />
        </>
      )}
    </div>
  );
}