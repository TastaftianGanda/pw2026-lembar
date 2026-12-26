export default function KartuOpenLibrary({ buku }) {
  return (
    <li>
      <a
        href={buku.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-garis bg-kertas transition-shadow hover:shadow-md"
      >
        <div className="aspect-[2/3] w-full bg-lavender">
          {buku.sampul ? (
            // Sampul dari server luar, memakai <img> biasa supaya tidak perlu konfigurasi next/image
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={buku.sampul}
              alt={`Sampul ${buku.judul}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-3 text-center font-judul text-lg text-ungu-tua">
              {buku.judul}
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-3">
          <h3 className="line-clamp-2 font-judul text-base font-semibold text-ungu-tua group-hover:underline">
            {buku.judul}
          </h3>
          <p className="line-clamp-1 text-xs text-redup">{buku.penulis}</p>
          {buku.tahun && (
            <p className="mt-auto pt-1 text-xs text-redup">
              Terbit pertama {buku.tahun}
            </p>
          )}
        </div>
      </a>
    </li>
  );
}