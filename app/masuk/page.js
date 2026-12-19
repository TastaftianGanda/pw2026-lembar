import { redirect } from "next/navigation";
import { ambilSesi } from "@/lib/session";
import PanelAuth from "@/components/panel-auth";
import FormMasuk from "@/components/form-masuk";

export const metadata = { title: "Masuk" };

export default async function MasukPage({ searchParams }) {
  const sesi = await ambilSesi();
  if (sesi) redirect(sesi.user.role === "admin" ? "/dashboard" : "/");

  const { sebagai } = await searchParams;
  const petugas = sebagai === "petugas";

  if (petugas) {
    return (
      <PanelAuth
        label="Ruang petugas"
        judul="Kelola koleksi dan peminjaman."
        teks="Akses ini khusus petugas perpustakaan."
      >
        <FormMasuk untukPetugas />
      </PanelAuth>
    );
  }

  return (
    <PanelAuth
      label="Perpustakaan kampus"
      judul="Bacaan berikutnya menunggumu."
      teks="Ajukan pinjaman, pantau statusnya, dan bagikan ulasan buku yang sudah kamu baca."
    >
      <FormMasuk />
    </PanelAuth>
  );
}