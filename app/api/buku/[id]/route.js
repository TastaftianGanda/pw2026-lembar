import { balas, galatApi, bacaId } from "@/lib/api";
import { ambilBukuApi } from "@/lib/api-buku";

// GET /api/buku/7
export async function GET(_request, { params }) {
  const { id } = await params;

  const nomor = bacaId(id);
  if (!nomor) return galatApi("ID harus bilangan bulat positif.", 400);

  const buku = await ambilBukuApi(nomor);
  if (!buku) return galatApi("Buku tidak ditemukan.", 404);

  return balas({ data: buku });
}