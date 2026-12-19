export function buatSlug(teks) {
  return String(teks ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // buang aksen
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // selain huruf dan angka jadi tanda hubung
    .replace(/^-+|-+$/g, ""); // buang tanda hubung di awal dan akhir
}