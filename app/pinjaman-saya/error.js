"use client";

import TampilanGalat from "@/components/tampilan-galat";

export default function Galat({ reset }) {
  return (
    <TampilanGalat
      reset={reset}
      judul="Pinjaman gagal dimuat"
      pesan="Terjadi kesalahan saat mengambil data pinjamanmu. Coba lagi sebentar."
      tautan={{ href: "/katalog", label: "Ke katalog" }}
    />
  );
}