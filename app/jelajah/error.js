"use client";

import Link from "next/link";

// reset() meminta Next mencoba merender ulang halaman
export default function Galat({ reset }) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-[700px] px-5 py-16 text-center sm:px-8"
    >
      <p className="font-label text-xs uppercase tracking-widest text-redup">
        Layanan luar bermasalah
      </p>
      <h1 className="mt-2 font-judul text-3xl font-bold">
        Gagal memuat data dari Open Library
      </h1>
      <p className="mt-3 text-sm text-redup">
        Layanan Open Library sedang tidak bisa dihubungi atau terlalu lama
        merespons. Koleksi Lembar tetap bisa dipakai seperti biasa.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          Coba lagi
        </button>
        <Link
          href="/katalog"
          className="rounded-full bg-lavender px-4 py-2 text-sm font-medium text-ungu hover:bg-lavender-tua"
        >
          Ke katalog Lembar
        </Link>
      </div>
    </section>
  );
}