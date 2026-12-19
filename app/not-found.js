import Link from "next/link";

export default function NotFound() {
    return (
        <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-16 lg:py-10">
            <div className="rounded-3xl border border-garis bg-kertas p-6 lg:p-8">
                <span className="inline-flex rounded-md bg-lime px-2 py-1 font-label text-xs text-ungu-tua">
                    404
                </span>
                <h1 className="mt-4 font-judul text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                    Halaman ini tidak ditemukan.
                </h1>
                <p className="mt-3 max-w-xl text-redup">
                    Tautannya mungkin berubah atau buku sudah tidak ada di katalog.
                </p>
                <Link
                    href="/"
                    className="mt-6 inline-flex rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua"
                >
                    Kembali ke beranda
                </Link>
            </div>
        </section>
    );
}