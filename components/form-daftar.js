"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { pesanAuth } from "@/lib/pesan-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormDaftar() {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password"));

    if (password.length < 8) {
      setPesan("Kata sandi minimal 8 karakter.");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: String(data.get("nama")),
      email: String(data.get("email")),
      password,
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
          Anggota baru
        </p>
        <h1 className="font-judul text-3xl">Daftar</h1>
      </div>

      <div className="space-y-2">
        <Label htmlFor="nama">Nama</Label>
        <Input id="nama" name="nama" required autoComplete="name" />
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
          minLength={8}
          autoComplete="new-password"
        />
        <p className="text-xs text-redup">Minimal 8 karakter.</p>
      </div>

      {pesan && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {pesan}
        </p>
      )}

      <Button type="submit" disabled={loading} className="w-full rounded-full">
        {loading ? "Memproses..." : "Buat akun"}
      </Button>

      <p className="text-center text-sm text-redup">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-medium text-ungu underline">
          Masuk
        </Link>
      </p>
    </form>
  );
}