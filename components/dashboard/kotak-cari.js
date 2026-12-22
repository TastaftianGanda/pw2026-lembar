import Link from "next/link";

// Form GET biasa: submit membuka URL baru dengan ?q=kata
// aksi = alamat halaman tujuan, misalnya "/dashboard/buku"
export default function KotakCari({ aksi, q = "", placeholder = "Cari..." }) {
  return (
    <form action={aksi} role="search" className="flex flex-wrap items-center gap-2">
      <label htmlFor="q" className="sr-only">
        Cari
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={q}
        placeholder={placeholder}
        maxLength={100}
        className="h-10 min-w-0 flex-1 rounded-full border border-garis bg-kertas px-4 text-sm sm:max-w-md"
      />
      <button
        type="submit"
        className="h-10 rounded-full bg-ungu px-5 text-sm font-medium text-kertas hover:bg-ungu-tua"
      >
        Cari
      </button>
      {q && (
        <Link
          href={aksi}
          className="rounded-full px-3 py-2 text-sm font-medium text-redup hover:text-ungu-tua"
        >
          Reset
        </Link>
      )}
    </form>
  );
}