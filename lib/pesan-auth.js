export function pesanAuth(error) {
  const kode = error?.code ?? "";
  if (kode.startsWith("USER_ALREADY_EXISTS"))
    return "Email ini sudah terdaftar. Coba masuk.";
  if (kode === "INVALID_EMAIL_OR_PASSWORD")
    return "Email atau kata sandi salah.";
  if (kode === "INVALID_EMAIL") return "Format email tidak valid.";
  if (kode === "PASSWORD_TOO_SHORT") return "Kata sandi minimal 8 karakter.";
  return "Terjadi kesalahan. Coba lagi sebentar lagi.";
}