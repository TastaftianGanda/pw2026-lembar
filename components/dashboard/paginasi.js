import Link from "next/link";

// Membuat alamat halaman tujuan dengan mempertahankan parameter lain (misalnya q)
function buatHref(basePath, params, halaman) {
  const sp = new URLSearchParams();
  for (const [kunci, nilai] of Object.entries(params)) {
    if (nilai) sp.set(kunci, nilai);
  }
  if (halaman > 1) sp.set("halaman", String(halaman));
  const teks = sp.toString();
  return teks ? `${basePath}?${teks}` : basePath;
}

// Maksimal 5 nomor di sekitar halaman sekarang
function daftarNomor(sekarang, total) {
  const awal = Math.max(1, Math.min(sekarang - 2, total - 4));
  const akhir = Math.min(total, awal + 4);
  return Array.from({ length: akhir - awal + 1 }, (_, i) => awal + i);
}

const kelasDasar = "rounded-md px-3 py-1.5 text-sm font-medium";

export default function Paginasi({
  halaman,
  totalHalaman,
  total,
  perHalaman,
  basePath,
  params = {},
  satuan = "data",
}) {
  if (total === 0) return null;

  const dari = (halaman - 1) * perHalaman + 1;
  const sampai = Math.min(halaman * perHalaman, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-redup">
        Menampilkan {dari}–{sampai} dari {total} {satuan}
      </p>

      {totalHalaman > 1 && (
        <nav aria-label="Halaman" className="flex flex-wrap items-center gap-1">
          {halaman > 1 ? (
            <Link
              href={buatHref(basePath, params, halaman - 1)}
              className={`${kelasDasar} text-ungu hover:bg-lavender`}
            >
              ← Sebelumnya
            </Link>
          ) : (
            <span className={`${kelasDasar} text-redup/50`}>← Sebelumnya</span>
          )}

          {daftarNomor(halaman, totalHalaman).map((n) =>
            n === halaman ? (
              <span
                key={n}
                aria-current="page"
                className={`${kelasDasar} bg-ungu text-kertas`}
              >
                {n}
              </span>
            ) : (
              <Link
                key={n}
                href={buatHref(basePath, params, n)}
                className={`${kelasDasar} text-ungu hover:bg-lavender`}
              >
                {n}
              </Link>
            )
          )}

          {halaman < totalHalaman ? (
            <Link
              href={buatHref(basePath, params, halaman + 1)}
              className={`${kelasDasar} text-ungu hover:bg-lavender`}
            >
              Berikutnya →
            </Link>
          ) : (
            <span className={`${kelasDasar} text-redup/50`}>Berikutnya →</span>
          )}
        </nav>
      )}
    </div>
  );
}