// Pengambil data dari Open Library


const BASE = "https://openlibrary.org";

// Daftar topik yang boleh dipilih. Input dari URL dicocokkan ke sini (whitelist).
export const TOPIK = [
  { kunci: "programming", label: "Pemrograman" },
  { kunci: "indonesia", label: "Indonesia" },
  { kunci: "philosophy", label: "Filsafat" },
  { kunci: "science", label: "Sains" },
  { kunci: "history", label: "Sejarah" },
  { kunci: "fiction", label: "Fiksi" },
];

export function urlSampul(coverId, ukuran = "M") {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${ukuran}.jpg`
    : null;
}

// Mengambil buku berdasarkan topik. Melempar Error kalau gagal,
// supaya error.js yang menanganinya.
export async function ambilBukuTopik(kunci, batas = 12) {
  const res = await fetch(
    `${BASE}/subjects/${encodeURIComponent(kunci)}.json?limit=${batas}`,
    {
      headers: {
        Accept: "application/json",
        // Open Library meminta aplikasi memperkenalkan diri
        "User-Agent": "Lembar-Perpustakaan (tugas kuliah Unpas)",
      },
      // Batalkan kalau lebih dari 8 detik
      signal: AbortSignal.timeout(8000),
      // Simpan hasil 1 jam supaya cepat dan tidak membebani layanan luar
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`Open Library membalas status ${res.status}`);
  }

  const json = await res.json();

  return (json.works ?? []).map((w) => ({
    kunci: w.key,
    judul: w.title,
    penulis:
      (w.authors ?? []).map((a) => a.name).join(", ") ||
      "Penulis tidak diketahui",
    tahun: w.first_publish_year ?? null,
    sampul: urlSampul(w.cover_id),
    url: `${BASE}${w.key}`,
  }));
}