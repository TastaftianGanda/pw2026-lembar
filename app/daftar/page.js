import { redirect } from "next/navigation";
import { ambilSesi } from "@/lib/session";
import FormDaftar from "@/components/form-daftar";

export const metadata = { title: "Daftar" };

export default async function DaftarPage() {
  const sesi = await ambilSesi();
  if (sesi) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <FormDaftar />
    </main>
  );
}