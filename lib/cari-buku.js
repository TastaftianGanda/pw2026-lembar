// ini untuk menggabungkan nama penulis jadi sata text, contohnya "Raja Saut, Gandul"
export function namapenulis(penulis) {
    if (!penulis || penulis.length === 0) return "Penulis tidak diketahui";
    return penulis.map((p) => p.nama).join(", ");
}

// ini untuk menghitung huruf besar dan akses supaya "filosofi" cocok dengan "filosofi"
export function normalisasi(teks) {
    return String(teks ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// ini untuk mencari buku berdasarkan judul, kategori, atau nama penulis
export function saringBuku(daftar, { q = "", kategori = "semua" } = {}) {
  const kataKunci = normalisasi(q).split(/\s+/).filter(Boolean);

  return daftar.filter((buku) => {
    if (kategori !== "semua" && buku.kategori.slug !== kategori) return false;
    if (kataKunci.length === 0) return true;

    const gudang = normalisasi(
      [buku.judul, buku.kategori.nama, ...buku.penulis.map((p) => p.nama)].join(" ")
    );
    return kataKunci.every((kata) => gudang.includes(kata));
  });
}