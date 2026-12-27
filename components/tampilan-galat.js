"use client";

import Link from "next/link";

// Tampilan galat yang dipakai ulang oleh semua error.js.
// reset = fungsi dari Next untuk mencoba merender ulang.
export default function TampilanGalat({
  reset,
  judul = "Terjadi kesalahan",
  pesan = "Halaman ini tidak bisa dimuat. Coba lagi sebentar lagi.",
  tautan = { href: "/", label: "Ke beranda" },
}) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-[700px] px-5 py-16 text-center sm:px-8"
    >
      <p className="font-label text-xs uppercase tracking-widest text-redup">
        Ups
      </p>
      <h1 className="mt-2 font-judul text-3xl font-bold">{judul}</h1>
      <p className="mt-3 text-sm text-redup">{pesan}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {reset && (
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
          >
            Coba lagi
          </button>
        )}
        <Link
          href={tautan.href}
          className="rounded-full bg-lavender px-4 py-2 text-sm font-medium text-ungu hover:bg-lavender-tua"
        >
          {tautan.label}
        </Link>
      </div>
    </section>
  );
}