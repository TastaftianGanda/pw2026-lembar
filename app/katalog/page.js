import KartuBuku from "@/components/buku/kartu-buku";
import { ambilDaftarBuku } from "@/lib/buku";

export const metadata ={
    title: "Katalog",
    description: "Jelajahi koleksi buku perpustakaan kampus Lembar.",
};

export default async function KatalogPage() {
    await new Promise((r) => setTimeout(r, 2000));
  const daftar = await ambilDaftarBuku();

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-10">
      <header className="mb-6 lg:mb-8">
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Katalog
        </p>
        <h1 className="mt-1 font-judul text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Jelajahi <em className="text-ungu">koleksi</em> kami
        </h1>
        <p className="mt-2 text-sm text-redup">{daftar.length} judul buku</p>
      </header>

            {daftar.length === 0 ? (
        <div className="rounded-2xl border border-garis bg-kertas p-8 text-center">
          <p className="font-judul text-xl font-semibold">Belum ada buku</p>
          <p className="mt-1 text-sm text-redup">
            Koleksi sedang disiapkan. Silakan kembali lagi nanti.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {daftar.map((buku) => (
            <li key={buku.id}>
              <KartuBuku buku={buku} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
