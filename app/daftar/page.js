import { redirect } from "next/navigation";
import { ambilSesi } from "@/lib/session";
import PanelAuth from "@/components/panel-auth";
import FormDaftar from "@/components/form-daftar";

export const metadata = { title: "Daftar" };

export default async function DaftarPage() {
  const sesi = await ambilSesi();
  if (sesi) redirect("/");

  return (
    <PanelAuth
      label="Perpustakaan kampus"
      judul="Bacaan berikutnya menunggumu."
      teks="Ajukan pinjaman, pantau statusnya, dan bagikan ulasan buku yang sudah kamu baca."
    >
      <FormDaftar />
    </PanelAuth>
  );
}