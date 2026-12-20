import KartuBuku from "@/components/buku/kartu-buku";
import { ambilDaftarBuku } from "@/lib/buku";

export default async function KatalogPage() {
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

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {daftar.map((buku) => (
          <li key={buku.id}>
            <KartuBuku buku={buku} />
          </li>
        ))}
      </ul>
    </section>
  );
}