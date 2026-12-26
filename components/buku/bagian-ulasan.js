import Link from "next/link";
import { ambilSesi } from "@/lib/session";
import { ambilUlasanSaya, pernahPinjam } from "@/lib/ulasan";
import FormUlasan from "@/components/buku/form-ulasan";
import TombolKonfirmasi from "@/components/tombol-konfirmasi";
import { simpanUlasan, hapusUlasanSaya } from "@/app/katalog/[slug]/aksi-ulasan";

function Kotak({ judul, children }) {
  return (
    <div className="mb-6 rounded-2xl border border-garis bg-kertas p-4 sm:p-5">
      <h3 className="font-judul text-lg font-semibold">{judul}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default async function BagianUlasan({ buku }) {
  const sesi = await ambilSesi();

  if (!sesi) {
    return (
      <Kotak judul="Tulis ulasan">
        <p className="text-sm text-redup">
          Masuk dulu untuk menulis ulasan.{" "}
          <Link href="/masuk" className="font-medium text-ungu hover:underline">
            Masuk
          </Link>
        </p>
      </Kotak>
    );
  }

  if (sesi.user.role === "admin") {
    return (
      <Kotak judul="Tulis ulasan">
        <p className="text-sm text-redup">Petugas tidak menulis ulasan.</p>
      </Kotak>
    );
  }

  const userId = sesi.user.id;
  const ada = await ambilUlasanSaya(userId, buku.id);

  // Belum punya ulasan dan belum pernah meminjam: tidak bisa menulis
  if (!ada && !(await pernahPinjam(userId, buku.id))) {
    return (
      <Kotak judul="Tulis ulasan">
        <p className="text-sm text-redup">
          Ulasan hanya untuk anggota yang pernah meminjam buku ini. Setelah
          permintaan pinjammu disetujui, kamu bisa menulis ulasan di sini.
        </p>
      </Kotak>
    );
  }

  return (
    <Kotak judul={ada ? "Ulasanmu" : "Tulis ulasan"}>
      {/* key membuat form dimuat ulang bersih setelah ulasan pertama dibuat */}
      <FormUlasan
        key={ada?.id ?? "baru"}
        aksi={simpanUlasan.bind(null, buku.id)}
        awal={ada}
      />
      {ada && (
        <div className="mt-3 border-t border-garis pt-3">
          <TombolKonfirmasi
            id={ada.id}
            aksi={hapusUlasanSaya}
            label="Hapus ulasanku"
            judul="Hapus ulasanmu?"
            deskripsi={`Ulasanmu untuk "${buku.judul}" akan dihapus. Kamu bisa menulisnya lagi nanti.`}
            labelKonfirmasi="Ya, hapus"
            bahaya
          />
        </div>
      )}
    </Kotak>
  );
}