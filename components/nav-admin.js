"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/logo";
import TombolKeluar from "@/components/tombol-keluar";

// Halaman-halamannya dibuat bertahap: Kategori (#13), Penulis (#15),
// Buku (#16), Peminjaman (#21). Sebelum jadi, tautannya menampilkan 404.
const menu = [
  { href: "/dashboard", label: "Ringkasan", persis: true },
  { href: "/dashboard/buku", label: "Buku" },
  { href: "/dashboard/kategori", label: "Kategori" },
  { href: "/dashboard/penulis", label: "Penulis" },
  { href: "/dashboard/peminjaman", label: "Peminjaman" },
];

export default function NavAdmin({ nama }) {
  const pathname = usePathname();

  return (
    <header className="bg-ungu-tua text-kertas">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-4 gap-y-2 px-[18px] py-3 sm:px-8 lg:px-16">
        <div className="flex items-center gap-2">
          <Logo terang />
          <span className="rounded bg-lime px-1.5 py-0.5 font-label text-[10px] font-medium uppercase tracking-widest text-ungu-tua">
            Admin
          </span>
        </div>

        <nav
          aria-label="Menu admin"
          className="order-3 -mx-1 flex w-full gap-1 overflow-x-auto pb-1 lg:order-none lg:ml-6 lg:w-auto lg:pb-0"
        >
          {menu.map((m) => {
            const aktif = m.persis
              ? pathname === m.href
              : pathname.startsWith(m.href);
            return (
              <Link
                key={m.href}
                href={m.href}
                aria-current={aktif ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  aktif
                    ? "bg-lime text-ungu-tua"
                    : "text-lavender hover:bg-white/10"
                }`}
              >
                {m.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-sm text-lavender sm:inline">{nama}</span>
          <TombolKeluar className="border-white/30 bg-transparent text-kertas hover:bg-white/10 hover:text-kertas" />
        </div>
      </div>
    </header>
  );
}