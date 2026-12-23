// But tombol pinjam
export default function AksiPinjam({ buku }) {
  const tersedia = buku.stok > 0;

  return (
    <div className="rounded-2xl border border-garis bg-lavender/50 p-4">
      <p className="text-sm font-medium">
        {tersedia ? "Buku ini bisa dipinjam." : "Buku ini sedang habis dipinjam."}
      </p>
      <p className="mt-1 text-xs text-redup">Fitur peminjaman segera hadir.</p>
    </div>
  );
}