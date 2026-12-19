"use client";

import { useActionState, useRef } from "react";
import Link from "next/link";
import { buatSlug } from "@/lib/slug";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormKategori({
  aksi,
  awal = { nama: "", slug: "" },
  labelKirim = "Simpan",
}) {
  const [state, kirim, pending] = useActionState(aksi, {
    galat: {},
    nilai: awal,
  });

  // Slug terisi otomatis dari nama, sampai pengguna mengubah slug sendiri
  const slugRef = useRef(null);
  const slugDiubahSendiri = useRef(Boolean(awal.slug));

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
          onChange={(e) => {
            if (!slugDiubahSendiri.current && slugRef.current) {
              slugRef.current.value = buatSlug(e.target.value);
            }
          }}
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
        {state.galat.nama && (
          <p className="text-sm text-red-700">{state.galat.nama}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">Slug *</Label>
        <Input
          id="slug"
          name="slug"
          ref={slugRef}
          defaultValue={state.nilai.slug}
          aria-invalid={Boolean(state.galat.slug)}
          onChange={() => {
            slugDiubahSendiri.current = true;
          }}
          className="h-[46px] rounded-xl border-garis bg-lavender/40 font-label text-sm"
        />
        <p className="text-xs text-redup">
          Dipakai di alamat halaman. Hanya huruf kecil, angka, dan tanda hubung.
        </p>
        {state.galat.slug && (
          <p className="text-sm text-red-700">{state.galat.slug}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} className="rounded-full">
          {pending ? "Menyimpan..." : labelKirim}
        </Button>
        <Link
          href="/dashboard/kategori"
          className="rounded-full px-3.5 py-2 text-sm font-semibold text-redup hover:text-ungu-tua"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}