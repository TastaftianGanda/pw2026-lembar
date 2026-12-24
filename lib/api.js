import { NextResponse } from "next/server";

// Respons sukses. Contoh: balas({ data }, 201, { Location: "/api/buku/5" })
export function balas(isi, status = 200, headers = {}) {
  return NextResponse.json(isi, { status, headers });
}

// Respons galat dengan bentuk seragam: { pesan, galat? }
// "rinci" berisi pesan per kolom, misalnya { judul: "Judul minimal 2 karakter." }
export function galatApi(pesan, status, rinci) {
  return NextResponse.json(rinci ? { pesan, galat: rinci } : { pesan }, {
    status,
  });
}

// Membaca isi JSON dari permintaan. JSON rusak atau bukan objek menghasilkan 400.
// Cara pakai:
//   const { isi, galat } = await bacaJson(request);
//   if (galat) return galat;
export async function bacaJson(request) {
  let isi;
  try {
    isi = await request.json();
  } catch {
    return { galat: galatApi("Isi permintaan bukan JSON yang valid.", 400) };
  }
  if (!isi || typeof isi !== "object" || Array.isArray(isi)) {
    return { galat: galatApi("Isi permintaan harus berupa objek JSON.", 400) };
  }
  return { isi };
}

// Mengubah teks id dari alamat menjadi bilangan bulat positif.
// Hasilnya null kalau tidak valid (misalnya "abc", "-1", "1.5", atau terlalu besar).
export function bacaId(teks) {
  if (!/^\d+$/.test(String(teks))) return null;
  const angka = Number(teks);
  return angka > 0 && angka <= 2147483647 ? angka : null;
}