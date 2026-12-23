import Bintang from "@/components/buku/bintang";

const tanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function DaftarUlasan({ daftar }) {
  if (daftar.length === 0) {
    return (
      <div className="rounded-2xl border border-garis bg-kertas p-6 text-center">
        <p className="font-judul text-lg font-semibold">Belum ada ulasan</p>
        <p className="mt-1 text-sm text-redup">
          Jadilah yang pertama memberi ulasan untuk buku ini.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {daftar.map((u) => (
        <li key={u.id} className="rounded-2xl border border-garis bg-kertas p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">{u.user.name}</span>
              <Bintang nilai={u.rating} ukuran="text-sm" />
            </div>
            <time dateTime={u.createdAt.toISOString()} className="text-xs text-redup">
              {tanggal.format(u.createdAt)}
            </time>
          </div>
          {u.komentar && (
            <p className="mt-2 break-words text-sm leading-relaxed">{u.komentar}</p>
          )}
        </li>
      ))}
    </ul>
  );
}