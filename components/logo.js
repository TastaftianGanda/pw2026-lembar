import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Lembar, ke beranda">
      <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-ungu-tua font-judul text-lg font-semibold leading-none text-lime">
        L
      </span>
      <span className="font-judul text-2xl font-semibold text-ungu-tua">
        lembar.
      </span>
    </Link>
  );
}