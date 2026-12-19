import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-1.5 sm:gap-2"
      aria-label="Lembar, ke beranda"
    >
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-ungu-tua font-judul text-base font-semibold leading-none text-lime sm:h-[30px] sm:w-[30px] sm:text-lg">
        L
      </span>
      <span className="font-judul text-xl font-semibold text-ungu-tua sm:text-2xl">
        lembar.
      </span>
    </Link>
  );
}