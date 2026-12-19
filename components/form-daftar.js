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
    <form onSubmit={kirim} className="space-y-5">
      <div>
        <h1 className="font-judul text-4xl font-bold">Daftar akun</h1>
        <p className="mt-2 text-redup">Buat akun anggota perpustakaan.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="nama">Nama lengkap</Label>
        <Input
          id="nama"
          name="nama"
          required
          autoComplete="name"
          placeholder="Alya Putri"
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="alya@kampus.ac.id"
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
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
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
        <p className="text-xs text-redup">Minimal 8 karakter.</p>
      </div>

      {pesan && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {pesan}
        </p>
      )}

      <div className="flex flex-col items-start gap-3">
        <Button type="submit" disabled={loading} className="rounded-full">
          {loading ? "Memproses..." : "Buat akun →"}
        </Button>
        <Link
          href="/masuk"
          className="px-1 text-sm font-semibold text-redup hover:text-ungu-tua"
        >
          Sudah punya akun? Masuk
        </Link>
      </div>
    </form>
  );
}