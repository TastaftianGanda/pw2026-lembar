import Logo from "@/components/logo";
import TautanNav from "@/components/tautan-nav";
import TombolKeluar from "@/components/tombol-keluar";
import { ambilSesi } from "@/lib/session";

export default async function Navbar() {
  const sesi = await ambilSesi();

  return (
    <header className="border-b border-garis bg-krem">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-[18px] sm:px-8 lg:px-16"
      >
        <Logo />
        <div className="flex items-center gap-1">
          <TautanNav sudahMasuk={Boolean(sesi)} />
          {sesi && <TombolKeluar />}
        </div>
      </nav>
    </header>
  );
}