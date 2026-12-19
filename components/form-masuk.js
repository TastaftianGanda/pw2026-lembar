"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { pesanAuth } from "@/lib/pesan-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormMasuk() {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    setLoading(true);
    const data = new FormData(e.currentTarget);

    const { error } = await authClient.signIn.email({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    setLoading(false);

    if (error) {
      setPesan(pesanAuth(error));
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form
      onSubmit={kirim}
      className="w-full max-w-md space-y-5 rounded-2xl border border-garis bg-kertas p-8"
    >
      <div>
        <p className="font-label text-xs uppercase tracking-widest text-redup">
          Selamat datang kembali
        </p>
        <h1 className="font-judul text-3xl">Masuk</h1>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Kata sandi</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
      </div>

      {pesan && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {pesan}
        </p>
      )}

      <Button type="submit" disabled={loading} className="w-full rounded-full">
        {loading ? "Memproses..." : "Masuk"}
      </Button>

      <p className="text-center text-sm text-redup">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-medium text-ungu underline">
          Daftar
        </Link>
      </p>
    </form>
  );
}