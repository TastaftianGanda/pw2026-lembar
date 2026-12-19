"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function TombolKeluar({ className = "" }) {
  const router = useRouter();

  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={keluar}
      className={`ml-1 rounded-full border-garis ${className}`}
    >
      Keluar
    </Button>
  );
}