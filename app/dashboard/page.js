import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/otorisasi";
import { LABEL_STATUS, KELAS_STATUS } from "@/lib/status-pinjam";

export const metadata = { title: "Ringkasan" };

const tanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

// Kartu angka. Kalau ada href, seluruh kartu bisa diklik.
function Kartu({ label, nilai, href, catatan }) {
  const isi = (
    <>
      <p className="font-label text-xs uppercase tracking-widest text-redup">{label}</p>
      <p className="mt-2 font-judul text-4xl font-bold text-ungu-tua">{nilai}</p>
      {catatan && <p className="mt-1 text-xs text-redup">{catatan}</p>}
    </>
  );
  const kelas = "block rounded-2xl border border-garis bg-kertas p-5";

  return href ? (
    <Link href={href} className={`${kelas} transition-colors hover:bg-lavender`}>
      {isi}
    </Link>
  ) : (
    <div className={kelas}>{isi}</div>
  );
}

export default async function DashboardPage() {
  const sesi = await wajibAdmin(); // [ATURAN 1]

  const [
    jumlahBuku,
    jumlahKategori,
    jumlahPenulis,
    menunggu,
    jumlahAnggota,
    stokMenipis,
    terbaru,
  ] = await Promise.all([
    prisma.buku.count(),
    prisma.kategori.count(),
    prisma.penulis.count(),
    prisma.peminjaman.count({ where: { status: "MENUNGGU" } }),
    prisma.user.count({ where: { role: "user" } }),
    prisma.buku.findMany({
      where: { stok: { lte: 2 } },
      orderBy: [{ stok: "asc" }, { judul: "asc" }],
      take: 5,
      select: { id: true, judul: true, stok: true },
    }),
    prisma.peminjaman.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: {
        user: { select: { name: true } },
        buku: { select: { judul: true } },
      },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Dashboard
        </p>
        <h1 className="break-words font-judul text-3xl font-bold lg:text-4xl">
          Halo, {sesi.user.name}
        </h1>
        <p className="mt-1 text-sm text-redup">Ringkasan perpustakaan hari ini.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kartu label="Buku" nilai={jumlahBuku} href="/dashboard/buku" />
        <Kartu label="Kategori" nilai={jumlahKategori} href="/dashboard/kategori" />
        <Kartu label="Penulis" nilai={jumlahPenulis} href="/dashboard/penulis" />
        <Kartu label="Anggota" nilai={jumlahAnggota} />
        <Kartu
          label="Menunggu"
          nilai={menunggu}
          href="/dashboard/peminjaman?status=menunggu"
          catatan="Permintaan pinjam belum diproses"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-garis bg-kertas p-5">
          <h2 className="font-judul text-xl font-semibold">Stok menipis</h2>
          <p className="text-xs text-redup">Buku dengan stok 2 atau kurang.</p>

          {stokMenipis.length === 0 ? (
            <p className="mt-4 text-sm text-redup">Semua stok masih aman.</p>
          ) : (
            <ul className="mt-3 divide-y divide-garis">
              {stokMenipis.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 py-2.5">
                  <Link
                    href={`/dashboard/buku/${b.id}/ubah`}
                    className="min-w-0 truncate text-sm font-medium text-ungu hover:underline"
                  >
                    {b.judul}
                  </Link>
                  <span
                    className={`shrink-0 text-sm font-medium ${
                      b.stok === 0 ? "text-red-700" : "text-redup"
                    }`}
                  >
                    {b.stok === 0 ? "Habis" : `Sisa ${b.stok}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-garis bg-kertas p-5">
          <h2 className="font-judul text-xl font-semibold">Peminjaman terbaru</h2>
          <p className="text-xs text-redup">Lima permintaan terakhir.</p>

          {terbaru.length === 0 ? (
            <p className="mt-4 text-sm text-redup">Belum ada peminjaman.</p>
          ) : (
            <ul className="mt-3 divide-y divide-garis">
              {terbaru.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.buku.judul}</p>
                    <p className="truncate text-xs text-redup">
                      {p.user.name} · {tanggal.format(p.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${KELAS_STATUS[p.status]}`}
                  >
                    {LABEL_STATUS[p.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}