"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tautan = [
  { href: "/", label: "Beranda", hanyaDesktop: true },
  { href: "/katalog", label: "Katalog" },
  { href: "/tentang", label: "Tentang", sembunyiDiHpBilaAdmin: true },
];

function kelas(aktif, tambahan = "") {
  return `whitespace-nowrap rounded-full px-[7px] py-2 text-sm font-medium transition-colors sm:px-3 ${tambahan} ${
    aktif ? "bg-lavender-tua text-ungu-tua" : "text-redup hover:text-ungu-tua"
  }`;
}

  export default function TautanNav({ sudahMasuk, admin = false, anggota = false }) {  const pathname = usePathname();
  const sembunyikanMasuk = pathname === "/masuk" || pathname === "/daftar";

  return (
    <>
      {tautan.map((t) => {
        const aktif =
          t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
        const tambahan = t.hanyaDesktop
          ? "hidden sm:inline-flex"
          : t.sembunyiDiHpBilaAdmin && (admin || anggota)
          ? "max-sm:hidden"
          : "";
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={aktif ? "page" : undefined}
            className={kelas(aktif, tambahan)}
          >
            {t.label}
          </Link>
        );
      })}

      {admin && (
        <Link
          href="/dashboard"
          aria-current={pathname.startsWith("/dashboard") ? "page" : undefined}
          className={kelas(pathname.startsWith("/dashboard"))}
        >
          Dashboard
        </Link>
      )}

            {anggota && (
        <Link
          href="/pinjaman-saya"
          aria-current={pathname.startsWith("/pinjaman-saya") ? "page" : undefined}
          className={kelas(pathname.startsWith("/pinjaman-saya"))}
        >
          <span className="sm:hidden">Pinjaman</span>
          <span className="max-sm:hidden">Pinjaman saya</span>
        </Link>
      )}
      
      {!sudahMasuk && !sembunyikanMasuk && (
        <Link
          href="/masuk"
          className="ml-1 whitespace-nowrap rounded-full bg-ungu px-3 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua sm:px-4"
        >
          Masuk →
        </Link>
      )}
    </>
  );
}