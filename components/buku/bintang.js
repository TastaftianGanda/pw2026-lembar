// Menampilkan rating 1 sampai 5 sebagai bintang
export default function Bintang({ nilai = 0, ukuran = "text-base" }) {
  const angka = Number(nilai) || 0;
  const bulat = Math.round(angka);

  return (
    <span
      role="img"
      aria-label={`Rating ${angka.toFixed(1)} dari 5`}
      className={`inline-flex tracking-tight text-ungu ${ukuran}`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" className={i < bulat ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </span>
  );
}