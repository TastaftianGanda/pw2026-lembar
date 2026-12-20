"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormPenulis({
  aksi,
  awal = { nama: "" },
  labelKirim = "Simpan",
}) {
  const [state, kirim, pending] = useActionState(aksi, {
    galat: {},
    nilai: awal,
  });

  return (
    <form action={kirim} className="space-y-5" noValidate>
      {state.galat.umum && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.galat.umum}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="nama">Nama *</Label>
        <Input
          id="nama"
          name="nama"
          defaultValue={state.nilai.nama}
          aria-invalid={Boolean(state.galat.nama)}
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
        {state.galat.nama && (
          <p className="text-sm text-red-700">{state.galat.nama}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} className="rounded-full">
          {pending ? "Menyimpan..." : labelKirim}
        </Button>
        <Link
          href="/dashboard/penulis"
          className="rounded-full px-3.5 py-2 text-sm font-semibold text-redup hover:text-ungu-tua"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}