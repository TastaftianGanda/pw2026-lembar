"use client";

import TampilanGalat from "@/components/tampilan-galat";

export default function Galat({ reset }) {
  return (
    <TampilanGalat
      reset={reset}
      judul="Katalog gagal dimuat"
      pesan="Terjadi kesalahan saat mengambil daftar buku. Coba lagi, atau kembali ke beranda."
    />
  );
}