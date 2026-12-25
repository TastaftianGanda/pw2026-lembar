# API Buku

Alamat dasar: `http://localhost:3000` (lokal) atau URL produksi Vercel.

Semua jawaban berbentuk JSON. Galat selalu berbentuk:

```json
{ "pesan": "Data tidak valid.", "galat": { "judul": "Judul minimal 2 karakter." } }
```

Bagian `galat` hanya ada untuk kesalahan isian (400 dan 409). Endpoint yang mengubah data memakai cookie sesi Better Auth, jadi login dulu lewat `POST /api/auth/sign-in/email`.

## Ringkasan

| Metode | Alamat | Akses | Berhasil | Galat |
| --- | --- | --- | --- | --- |
| GET | `/api/buku` | Publik | 200 | 400 |
| GET | `/api/buku/{id}` | Publik | 200 | 400, 404 |
| POST | `/api/buku` | Admin | 201 | 400, 401, 403, 409 |
| PUT | `/api/buku/{id}` | Admin | 200 | 400, 401, 403, 404, 409 |
| DELETE | `/api/buku/{id}` | Admin | 200 | 400, 401, 403, 404, 409 |

## GET /api/buku

Parameter (semua opsional):

| Nama | Arti | Bawaan |
| --- | --- | --- |
| `q` | Kata kunci (judul, nama penulis, nama kategori) | kosong |
| `kategori` | Slug kategori, misalnya `teknologi` | semua |
| `halaman` | Nomor halaman | 1 |
| `perHalaman` | Jumlah per halaman (1 sampai 50) | 10 |

Contoh: `GET /api/buku?q=atomic&perHalaman=5`

```json
{
  "data": [
    {
      "id": 7,
      "judul": "Atomic Habits",
      "slug": "atomic-habits",
      "isbn": "9780735211292",
      "sinopsis": "...",
      "stok": 8,
      "kategori": { "id": 4, "nama": "Pengembangan Diri", "slug": "pengembangan-diri" },
      "penulis": [{ "id": 7, "nama": "James Clear" }],
      "createdAt": "2026-12-18T13:33:09.759Z",
      "updatedAt": "2026-12-18T13:33:09.759Z"
    }
  ],
  "meta": { "halaman": 1, "perHalaman": 5, "total": 1, "totalHalaman": 1 }
}
```

## GET /api/buku/{id}

Mengembalikan `{ "data": { ...buku } }`. ID bukan bilangan bulat positif: 400. Tidak ada: 404.

## POST /api/buku (admin)

Isi:

```json
{
  "judul": "Buku Uji API",
  "slug": "buku-uji-api",
  "isbn": "978-0-13-235088-4",
  "sinopsis": "Sinopsis minimal 10 karakter.",
  "stok": 2,
  "kategoriId": 1,
  "penulisId": [1, 2]
}
```

`slug` dan `isbn` boleh dikosongkan (slug dibuat dari judul). Berhasil: **201**, header `Location: /api/buku/{id}`, isi `{ "pesan": "...", "data": { ...buku } }`.

| Status | Sebab |
| --- | --- |
| 400 | JSON rusak, isian tidak valid, kategori atau penulis tidak ada |
| 401 | Belum login |
| 403 | Login tapi bukan admin |
| 409 | Slug sudah dipakai buku lain |

## PUT /api/buku/{id} (admin)

Isi sama dengan POST (semua kolom wajib dikirim). Berhasil: **200** dengan data buku terbaru. Tidak ada: 404.

## DELETE /api/buku/{id} (admin)

Berhasil: **200** `{ "pesan": "Buku berhasil dihapus." }`. Buku yang punya riwayat peminjaman atau ulasan ditolak dengan **409**.