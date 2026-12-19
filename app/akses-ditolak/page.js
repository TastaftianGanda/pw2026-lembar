import Link from "next/link";

export const metadata = { title: "Akses ditolak" };

export default function AksesDitolakPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-16 lg:py-10">
      <div className="rounded-3xl border border-garis bg-kertas p-6 lg:p-8">
        <span className="inline-flex rounded-md bg-lavender-tua px-2 py-1 font-label text-xs text-ungu">
          403
        </span>
        <h1 className="mt-4 font-judul text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Halaman ini khusus petugas.
        </h1>
        <p className="mt-3 max-w-xl text-redup">
          Akunmu tidak punya akses ke dashboard. Kalau kamu petugas perpustakaan,
          masuk dengan akun petugas.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
          >
            Kembali ke beranda
          </Link>
          <Link
            href="/masuk?sebagai=petugas"
            className="inline-flex rounded-full bg-lavender-tua px-4 py-2 text-sm font-semibold text-ungu"
          >
            Masuk sebagai petugas →
          </Link>
        </div>
      </div>
    </section>
  );
}