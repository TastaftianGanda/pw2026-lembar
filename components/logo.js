import Link from "next/link";

export default function Logo({ terang = false }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-1.5 sm:gap-2"
      aria-label="Lembar, ke beranda"
    >
      <span
        className={`grid h-7 w-7 place-items-center rounded-lg font-judul text-base font-semibold leading-none sm:h-[30px] sm:w-[30px] sm:text-lg ${
          terang ? "bg-lime text-ungu-tua" : "bg-ungu-tua text-lime"
        }`}
      >
        L
      </span>
      <span
        className={`font-judul text-xl font-semibold sm:text-2xl ${
          terang ? "text-kertas" : "text-ungu-tua"
        }`}
      >
        lembar.
      </span>
    </Link>
  );
}