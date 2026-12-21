"use client";

import { useActionState, useRef } from "react";
import Link from "next/link";
import { buatSlug } from "@/lib/slug";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AWAL_KOSONG = {
  judul: "",
  slug: "",
  isbn: "",
  sinopsis: "",
  stok: "1",
  kategoriId: "",
  penulisId: [],
};

const kelasKolom =
  "w-full rounded-xl border border-garis bg-lavender/40 px-3 text-sm";

function Galat({ pesan }) {
  if (!pesan) return null;
  return <p className="text-sm text-red-700">{pesan}</p>;
}

export default function FormBuku({
  aksi,
  daftarKategori,
  daftarPenulis,
  awal = AWAL_KOSONG,
  labelKirim = "Simpan",
}) {
  const [state, kirim, pending] = useActionState(aksi, {
    galat: {},
    nilai: awal,
  });

  // Slug terisi otomatis dari judul, sampai pengguna mengubah slug sendiri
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
        <Label htmlFor="judul">Judul *</Label>
        <Input
          id="judul"
          name="judul"
          defaultValue={state.nilai.judul}
          aria-invalid={Boolean(state.galat.judul)}
          onChange={(e) => {
            if (!slugDiubahSendiri.current && slugRef.current) {
              slugRef.current.value = buatSlug(e.target.value);
            }
          }}
          className="h-[46px] rounded-xl border-garis bg-lavender/40"
        />
        <Galat pesan={state.galat.judul} />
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
          Dipakai di alamat halaman buku (/katalog/slug). Mengubahnya mengubah
          alamat halaman itu.
        </p>
        <Galat pesan={state.galat.slug} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="isbn">ISBN</Label>
          <Input
            id="isbn"
            name="isbn"
            inputMode="numeric"
            defaultValue={state.nilai.isbn}
            aria-invalid={Boolean(state.galat.isbn)}
            className="h-[46px] rounded-xl border-garis bg-lavender/40 font-label text-sm"
          />
          <p className="text-xs text-redup">Boleh dikosongkan.</p>
          <Galat pesan={state.galat.isbn} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="stok">Stok *</Label>
          <Input
            id="stok"
            name="stok"
            type="number"
            inputMode="numeric"
            defaultValue={state.nilai.stok}
            aria-invalid={Boolean(state.galat.stok)}
            className="h-[46px] rounded-xl border-garis bg-lavender/40"
          />
          <Galat pesan={state.galat.stok} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="kategoriId">Kategori *</Label>
        <select
          id="kategoriId"
          name="kategoriId"
          defaultValue={state.nilai.kategoriId}
          aria-invalid={Boolean(state.galat.kategoriId)}
          className={`${kelasKolom} h-[46px]`}
        >
          <option value="">Pilih kategori</option>
          {daftarKategori.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama}
            </option>
          ))}
        </select>
        <Galat pesan={state.galat.kategoriId} />
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium leading-none">Penulis *</legend>
        <div
          className={`${kelasKolom} grid max-h-56 gap-1 overflow-y-auto p-3 sm:grid-cols-2`}
        >
          {daftarPenulis.map((p) => (
            <label
              key={p.id}
              className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-lavender"
            >
              <input
                type="checkbox"
                name="penulisId"
                value={p.id}
                defaultChecked={state.nilai.penulisId.includes(String(p.id))}
                className="size-4 accent-ungu"
              />
              {p.nama}
            </label>
          ))}
        </div>
        <p className="text-xs text-redup">
          Pilih satu atau lebih. Penulis belum ada?{" "}
          <Link href="/dashboard/penulis/baru" className="font-medium text-ungu underline">
            Tambah penulis
          </Link>
        </p>
        <Galat pesan={state.galat.penulisId} />
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="sinopsis">Sinopsis *</Label>
        <textarea
          id="sinopsis"
          name="sinopsis"
          rows={5}
          defaultValue={state.nilai.sinopsis}
          aria-invalid={Boolean(state.galat.sinopsis)}
          className={`${kelasKolom} min-h-32 py-2`}
        />
        <Galat pesan={state.galat.sinopsis} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} className="rounded-full">
          {pending ? "Menyimpan..." : labelKirim}
        </Button>
        <Link
          href="/dashboard/buku"
          className="rounded-full px-3.5 py-2 text-sm font-semibold text-redup hover:text-ungu-tua"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}