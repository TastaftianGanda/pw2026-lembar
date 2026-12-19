import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { ambilSesi } from "@/lib/session";

// ===== Untuk halaman dan Server Action =====

// Harus sudah login. Kalau belum, dilempar ke /masuk.
export async function wajibLogin() {
  const sesi = await ambilSesi();
  if (!sesi) redirect("/masuk");
  return sesi;
}

// Harus admin. Belum login ke /masuk, bukan admin ke /akses-ditolak.
export async function wajibAdmin() {
  const sesi = await wajibLogin();
  if (sesi.user.role !== "admin") redirect("/akses-ditolak");
  return sesi;
}

// ===== Untuk REST API (Route Handler) =====
// Cara pakai:
//   const { galat, sesi } = await cekAdminApi();
//   if (galat) return galat;

// Harus login. Belum login: 401.
export async function cekLoginApi() {
  const sesi = await ambilSesi();
  if (!sesi) {
    return {
      galat: NextResponse.json({ pesan: "Belum masuk. Silakan login." }, { status: 401 }),
    };
  }
  return { sesi };
}

// Harus admin. Belum login: 401. Login tapi bukan admin: 403.
export async function cekAdminApi() {
  const { galat, sesi } = await cekLoginApi();
  if (galat) return { galat };
  if (sesi.user.role !== "admin") {
    return {
      galat: NextResponse.json({ pesan: "Kamu tidak punya akses." }, { status: 403 }),
    };
  }
  return { sesi };
}