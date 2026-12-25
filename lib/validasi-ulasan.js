// Membuat fitur memeriksa isi ulasan. Dipakai oleh form (Server Action) dan API.
export function periksaUlasan(masukan) {
  const galat = {};

  const mentah = masukan?.rating;
  const bentukBenar =
    typeof mentah === "number" ||
    (typeof mentah === "string" && mentah.trim() !== "");
  const rating = bentukBenar ? Number(mentah) : NaN;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    galat.rating = "Pilih nilai bilangan bulat 1 sampai 5.";
  }

  const komentar =
    typeof masukan?.komentar === "string" ? masukan.komentar.trim() : "";
  if (komentar.length < 5 || komentar.length > 1000) {
    galat.komentar = "Komentar harus 5 sampai 1000 karakter.";
  }

  return {
    galat: Object.keys(galat).length > 0 ? galat : null,
    data: { rating, komentar },
  };
}