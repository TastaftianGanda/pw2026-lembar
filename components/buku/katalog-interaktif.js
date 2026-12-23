"use client";

import { useState } from "react";
import KartuBuku from "@/components/buku/kartu-buku";
import { saringBuku } from "@/lib/cari-buku";

// Untuk daftar    = semua buku (dikirim dari server)
// kUntuk ategori  = semua kategori (dikirim dari server)
// Untuk awalQ, awalKategori = nilai awal dari alamat URL
export default function KatalogInteraktif({
  daftar,
  kategori,
  awalQ = "",
  awalKategori = "semua",
}) {
  const [q, setQ] = useState(awalQ);
  const [pilihan, setPilihan] = useState(awalKategori);

  const hasil = saringBuku(daftar, { q, kategori: pilihan });

  // Untuk menyimpan pilihan ke alamat URL tanpa memuat ulang halaman
  function simpanKeUrl(qBaru, pilihanBaru) {
    const sp = new URLSearchParams();
    if (qBaru.trim()) sp.set("q", qBaru.trim());
    if (pilihanBaru !== "semua") sp.set("kategori", pilihanBaru);
    const teks = sp.toString();
    window.history.replaceState(
      null,
      "",
      teks ? `?${teks}` : window.location.pathname
    );
  }

  function ubahQ(nilai) {
    setQ(nilai);
    simpanKeUrl(nilai, pilihan);
  }

  function ubahKategori(slug) {
    setPilihan(slug);
    simpanKeUrl(q, slug);
  }

  function reset() {
    setQ("");
    setPilihan("semua");
    simpanKeUrl("", "semua");
  }

  const chip = [
    { slug: "semua", nama: "Semua", jumlah: daftar.length },
    ...kategori.map((k) => ({
      slug: k.slug,
      nama: k.nama,
      jumlah: daftar.filter((b) => b.kategori.slug === k.slug).length,
    })),
  ];

  return (
    <div className="space-y-5">
      <div className="space-y-4">
        <div>
          <label htmlFor="cari-buku" className="sr-only">
            Cari buku
          </label>
          <input
            id="cari-buku"
            type="search"
            value={q}
            onChange={(e) => ubahQ(e.target.value)}
            placeholder="Cari judul, penulis, atau kategori"
            autoComplete="off"
            maxLength={100}
            className="h-12 w-full rounded-full border border-garis bg-kertas px-5 text-sm focus:outline-none focus:ring-2 focus:ring-ungu/40 sm:max-w-lg"
          />
        </div>

        <div
          role="group"
          aria-label="Filter kategori"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {chip.map((c) => {
            const aktif = pilihan === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={aktif}
                onClick={() => ubahKategori(c.slug)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  aktif
                    ? "bg-ungu text-kertas"
                    : "bg-lavender text-ungu hover:bg-lavender-tua"
                }`}
              >
                {c.nama} <span className="opacity-70">({c.jumlah})</span>
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="text-sm text-redup">
        {hasil.length} dari {daftar.length} judul buku
      </p>

      {daftar.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">Belum ada buku</p>
          <p className="mt-1 text-sm text-redup">
            Koleksi sedang disiapkan. Silakan kembali lagi nanti.
          </p>
        </div>
      ) : hasil.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">Tidak ada buku yang cocok</p>
          <p className="mt-1 text-sm text-redup">
            Coba kata kunci lain atau pilih kategori yang berbeda.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
          >
            Hapus filter
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {hasil.map((buku) => (
            <li key={buku.id}>
              <KartuBuku buku={buku} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}