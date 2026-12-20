"use client";

export default function Error({ reset }) {
    return (
     <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-16 lg:py-10">
      <div className="rounded-3xl border border-garis bg-kertas p-6 lg:p-8">
        <span className="inline-flex rounded-md bg-lavender-tua px-2 py-1 font-label text-xs text-ungu">
          Gagal memuat
        </span>
        <h1 className="mt-4 font-judul text-3xl font-bold leading-tight sm:text-4xl">
          Katalog belum bisa dibuka.
        </h1>
        <p className="mt-3 max-w-xl text-redup">
          Terjadi masalah saat mengambil data buku. Coba lagi sebentar lagi.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
        >
          Coba lagi
        </button>
      </div>
    </section>
  );
}