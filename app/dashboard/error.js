"use client";

import TampilanGalat from "@/components/tampilan-galat";

export default function Galat({ reset }) {
  return (
    <TampilanGalat
      reset={reset}
      judul="Dashboard gagal dimuat"
      pesan="Terjadi kesalahan saat mengambil data. Coba lagi, atau kembali ke ringkasan."
      tautan={{ href: "/dashboard", label: "Ke ringkasan" }}
    />
  );
}