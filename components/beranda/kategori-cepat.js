import Link from "next/link";

export default function KategoriCepat({ daftar }) {
  if (daftar.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {daftar.map((k) => (
        <li key={k.slug}>
          <Link
            href={`/katalog?kategori=${k.slug}`}
            className="inline-flex rounded-full bg-lavender px-3.5 py-1.5 text-sm font-medium text-ungu transition-colors hover:bg-lavender-tua"
          >
            {k.nama}
          </Link>
        </li>
      ))}
    </ul>
  );
}