"use client";

import { useActionState, useState } from "react";

// aksi = fungsi simpan ulasan yang sudah terhubung dengan ID buku tertentu (dari server)
// awal = ulasan lama (rating & komentar), atau kosong jika belum pernah mengulas
export default function FormUlasan({ aksi, awal = null }) {
  const [state, kirim, sedang] = useActionState(aksi, {});
  const [rating, setRating] = useState(Number(awal?.rating) || 0);

// Setelah submit, form di-reset otomatis oleh React.
// defaultValue dipasang dari state biar ketikan tidak hilang kalau gagal kirim (error).
  const komentarAwal = state.nilai?.komentar ?? awal?.komentar ?? "";

  return (
    <form action={kirim} className="space-y-3">
      <fieldset>
        <legend className="text-sm font-medium">Nilaimu</legend>
        <div className="mt-1 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className="cursor-pointer rounded-md px-0.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ungu"
            >
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="sr-only"
                aria-label={`${n} bintang`}
              />
              <span
                aria-hidden="true"
                className={`text-3xl leading-none ${
                  n <= rating ? "text-amber-500" : "text-garis"
                }`}
              >
                ★
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="komentar" className="text-sm font-medium">
          Ulasanmu
        </label>
        <textarea
          id="komentar"
          name="komentar"
          rows={4}
          maxLength={1000}
          required
          defaultValue={komentarAwal}
          placeholder="Ceritakan pendapatmu tentang buku ini (5 sampai 1000 karakter)"
          className="mt-1 w-full rounded-xl border border-garis bg-white px-3 py-2 text-sm outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/30"
        />
      </div>

      {state.galat && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.galat}
        </p>
      )}
      {state.ok && (
        <p role="status" className="rounded-xl bg-lime/50 px-4 py-3 text-sm text-ungu-tua">
          {state.ok}
        </p>
      )}

      <button
        type="submit"
        disabled={sedang}
        className="rounded-full bg-ungu px-4 py-2 text-sm font-medium text-kertas hover:bg-ungu-tua disabled:opacity-60"
      >
        {sedang ? "Menyimpan..." : awal ? "Perbarui ulasan" : "Kirim ulasan"}
      </button>
    </form>
  );
}