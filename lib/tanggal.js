const ZONA = "Asia/Jakarta";

// Tanggal hari ini di Jakarta, bentuk "2026-12-24".
// Server Vercel memakai UTC, jadi zona waktu harus ditulis eksplisit.
export function hariIni() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: ZONA });
}

// Menambah hari pada tanggal teks. tambahHari("2026-12-24", 7) menghasilkan "2026-12-31".
export function tambahHari(teks, jumlah) {
  const d = new Date(`${teks}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + jumlah);
  return d.toISOString().slice(0, 10);
}

// Memeriksa teks benar-benar tanggal yang ada. "2026-02-30" ditolak.
export function tanggalValid(teks) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(teks)) return false;
  const d = new Date(`${teks}T00:00:00.000Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === teks;
}

// Mengubah "2026-12-31" menjadi objek Date untuk kolom tanggal di database
export function keDate(teks) {
  return new Date(`${teks}T00:00:00.000Z`);
}

const formatPanjang = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Menampilkan tanggal dari database, misalnya "31 Desember 2026"
export function formatTanggal(date) {
  return formatPanjang.format(date);
}
export function hariTerlambat(tanggalKembali) {
  const batas = tanggalKembali.toISOString().slice(0, 10);
  const hari = hariIni();
  if (batas >= hari) return 0;
  return Math.round(
    (Date.parse(`${hari}T00:00:00Z`) - Date.parse(`${batas}T00:00:00Z`)) /
      86400000
  );
}