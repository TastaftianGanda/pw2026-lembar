import { wajibAdmin } from "@/lib/otorisasi";
import NavAdmin from "@/components/nav-admin";

export const metadata = { title: "Dashboard" };

export default async function DashboardLayout({ children }) {
    const sesi = await wajibAdmin();

    return (
        <div className="overflow-x-clip bg-krem">
            <NavAdmin nama={sesi.user.name} />
            <div className="mx-auto min-w-0 max-w-[1280px] px-5 py-6 sm:px-8 lg:px-16 lg:py-8">
                {children}
            </div>
        </div>
    );
}