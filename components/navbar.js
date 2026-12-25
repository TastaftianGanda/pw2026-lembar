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
                className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-[18px] sm:h-16 sm:px-8 lg:px-16"
            >
                <Logo />
                <div className="flex items-center sm:gap-1">
                    <TautanNav
                        sudahMasuk={Boolean(sesi)}
                        admin={sesi?.user.role === "admin"}
                        anggota={Boolean(sesi) && sesi.user.role !== "admin"}
                    />
                    {sesi && <TombolKeluar />}
                </div>
            </nav>
        </header>
    );
}