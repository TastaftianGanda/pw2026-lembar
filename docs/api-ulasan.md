# API Ulasan

Base URL lokal: `http://localhost:3000`

| Metode | Path | Akses | Isi (body) | Sukses | Galat |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/ulasan` | publik | query: `bukuId`, `halaman`, `perHalaman` (maks 50) | 200 `{ data, meta }` | 400, 404 |
| POST | `/api/ulasan` | anggota yang pernah meminjam | `{ bukuId, rating (1-5), komentar (5-1000) }` | 201 + header `Location` | 400, 401, 403, 404, 409 |
| GET | `/api/ulasan/{id}` | publik | - | 200 `{ data }` | 400, 404 |
| PUT | `/api/ulasan/{id}` | pemilik ulasan | `{ rating, komentar }` | 200 `{ data }` | 400, 401, 403, 404 |
| DELETE | `/api/ulasan/{id}` | pemilik atau petugas | - | 200 `{ pesan }` | 400, 401, 403, 404 |

## Aturan
- Satu anggota hanya punya satu ulasan per buku (409 kalau mengirim lagi).
- Pernah meminjam = ada peminjaman berstatus DISETUJUI atau DIKEMBALIKAN.
- Petugas tidak menulis ulasan, hanya boleh menghapus (moderasi).
- Jawaban tidak memuat email atau id pengguna, hanya nama.
- Galat berbentuk `{ "pesan": "..." }`, validasi: `{ "pesan": "...", "galat": { "rating": "..." } }`.