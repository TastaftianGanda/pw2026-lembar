import { redirect } from "next/navigation";
import { ambilSesi } from "@/lib/session";
import TombolKeluar from "@/components/tombol-keluar";

export const metadata = { title: "Tes sesi" };

export default async function TesSesiPage() {
  const sesi = await ambilSesi();
  if (!sesi) redirect("/masuk");

  return (
    <main className="mx-auto max-w-md space-y-3 p-10">
      <p className="font-label text-xs uppercase tracking-widest text-redup">
        Halaman tes (hapus di #10)
      </p>
      <h1 className="font-judul text-3xl">Halo, {sesi.user.name}</h1>
      <p>Email: {sesi.user.email}</p>
      <p>Peran: {sesi.user.role}</p>
      <TombolKeluar />
    </main>
  );
}