import { wajibAdmin } from "@/lib/otorisasi";

export const metadata = { title: "Ringkasan" };

export default async function RingkasanPage() {
    // Wajib dipanggil juga di sini, jangan hanya mengandalkan layout
    const sesi = await wajibAdmin();

    return (
        <div className="space-y-2">
            <p className="font-label text-xs uppercase tracking-widest text-redup">
                Dashboard
            </p>
            <h1 className="break-words font-judul text-3xl font-bold lg:text-4xl">
                Halo, {sesi.user.name}
            </h1>
            <p className="text-redup">
                Ringkasan akan diisi di #17. Halaman ini hanya bisa dibuka admin.
            </p>
        </div>
    );
}