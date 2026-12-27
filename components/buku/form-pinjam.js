"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// aksi   = Server Action yang sudah dikunci ke satu buku (lewat .bind)
// min, maks, bawaan = batas dan nilai awal tanggal, dihitung di server
export default function FormPinjam({ aksi, min, maks, bawaan }) {
  const [state, kirim, pending] = useActionState(aksi, {
    galat: {},
    nilai: { tanggalKembali: bawaan },
  });

  return (
    <form action={kirim} className="mt-3 space-y-3" noValidate>
      {state.galat.umum && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.galat.umum}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="tanggalKembali">Kembalikan paling lambat</Label>
        <Input
          id="tanggalKembali"
          name="tanggalKembali"
          type="date"
          min={min}
          max={maks}
          defaultValue={state.nilai.tanggalKembali}
          aria-invalid={Boolean(state.galat.tanggalKembali)}
          className="h-[46px] max-w-[220px] rounded-xl border-garis bg-kertas"
        />
        <p className="text-xs text-redup">
          Lama pinjam maksimal 14 hari. Petugas akan memeriksa permintaanmu lebih dulu.
        </p>
        {state.galat.tanggalKembali && (
          <p role="alert" className="text-sm text-red-700">{state.galat.tanggalKembali}</p>
        )}
      </div>

      <Button type="submit" disabled={pending} className="rounded-full">
        {pending ? "Mengirim..." : "Ajukan pinjam"}
      </Button>
    </form>
  );
}