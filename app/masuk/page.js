import { redirect } from "next/navigation";
import { ambilSesi } from "@/lib/session";
import FormMasuk from "@/components/form-masuk";

export const metadata = { title: "Masuk" };

export default async function MasukPage() {
  const sesi = await ambilSesi();
  if (sesi) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <FormMasuk />
    </main>
  );
}