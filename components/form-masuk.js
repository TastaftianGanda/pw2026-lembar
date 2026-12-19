"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { pesanAuth } from "@/lib/pesan-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormMasuk({ untukPetugas = false }) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    setLoading(true);
    const isian = new FormData(e.currentTarget);

    const { data, error } = await authClient.signIn.email({
      email: String(isian.get("email")),
      password: String(isian.get("password")),
    });
    setLoading(false);

    if (error) {
      setPesan(pesanAuth(error));
      return;
    }
    // Admin langsung ke dashboard, anggota biasa ke beranda
    router.push(data?.user?.role === "admin" ? "/dashboard" : "/");
    router.refresh();
  }

  return (
    <form onSubmit={kirim} className="space-y-5">
      <div>
        <h1 className="font-judul text-3xl font-bold lg:text-4xl">
          {untukPetugas ? "Masuk sebagai admin" : "Masuk ke Lembar"}
        </h1>
        <p className="mt-2 text-redup">
          {untukPetugas
            ? "Gunakan akun petugas yang sudah terdaftar."
            : "Gunakan email akun perpustakaanmu."}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={untukPetugas ? "petugas@kampus.ac.id" : "alya@kampus.ac.id"}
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
          autoComplete="current-password"
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
      </div>

      {pesan && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {pesan}
        </p>
      )}

      <div className="flex flex-col items-start gap-3">
        <Button type="submit" disabled={loading} className="rounded-full">
          {loading ? "Memproses..." : "Masuk →"}
        </Button>

        {!untukPetugas && (
          <>
            <Link
              href="/daftar"
              className="px-1 text-sm font-semibold text-redup hover:text-ungu-tua"
            >
              Belum punya akun? Daftar
            </Link>
            <Link
              href="/masuk?sebagai=petugas"
              className="rounded-full bg-lavender-tua px-3.5 py-2 text-sm font-semibold text-ungu"
            >
              Demo petugas →
            </Link>
          </>
        )}
      </div>
    </form>
  );
}