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

  const daftarMenu = menu.map((m) => {
    const aktif = m.persis
      ? pathname === m.href
      : pathname.startsWith(m.href);
    return (
      <Link
        key={m.href}
        href={m.href}
        aria-current={aktif ? "page" : undefined}
        className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
          aktif ? "bg-lime text-ungu-tua" : "text-lavender hover:bg-white/10"
        }`}
      >
        {m.label}
      </Link>
    );
  });

  return (
    <header className="bg-ungu-tua text-kertas">
      <div className="mx-auto max-w-[1280px] px-[18px] sm:px-8 lg:px-16">
        {/* Baris atas: logo, lencana, (menu di desktop), keluar */}
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-2 lg:gap-6">
            <div className="flex shrink-0 items-center gap-2">
              <Logo terang />
              <span className="rounded bg-lime px-1.5 py-0.5 font-label text-[10px] font-medium uppercase tracking-widest text-ungu-tua">
                Admin
              </span>
            </div>
            <nav
              aria-label="Menu admin"
              className="hidden items-center gap-1 lg:flex"
            >
              {daftarMenu}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden max-w-[12rem] truncate text-sm text-lavender sm:inline">
              {nama}
            </span>
            <TombolKeluar className="border-white/30 bg-transparent text-kertas hover:bg-white/10 hover:text-kertas" />
          </div>
        </div>

        {/* Baris menu untuk HP dan tablet: bisa digeser ke samping */}
        <nav
          aria-label="Menu admin"
          className="-mx-[18px] flex gap-1 overflow-x-auto px-[18px] pb-3 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {daftarMenu}
        </nav>
      </div>
    </header>
  );
}