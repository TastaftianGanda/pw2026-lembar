"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function TombolKeluar() {
  const router = useRouter();

  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <Button variant="outline" onClick={keluar} className="rounded-full">
      Keluar
    </Button>
  );
}