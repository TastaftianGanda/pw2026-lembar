const WARNA = [
  "bg-[#F5BA89] text-ungu-tua",
  "bg-[#153F53] text-kertas",
  "bg-[#E4F6F8] text-ungu-tua",
];

export default function SampulBuku({ id, judul, penulis }) {
  const warna = WARNA[id % WARNA.length];

  return (
    <div
      className={`flex aspect-[3/4] flex-col justify-between rounded-xl p-3 sm:p-4 ${warna}`}
    >
      <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
      <div>
        <p className="line-clamp-4 font-sampul text-lg font-semibold leading-tight sm:text-xl">
          {judul}
        </p>
        <p className="mt-2 line-clamp-1 text-xs opacity-80">{penulis}</p>
      </div>
    </div>
  );
}