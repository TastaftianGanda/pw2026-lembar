# Koleksi Postman Lembar

## Isi folder
- `lembar-lokal.postman_environment.json`: environment (alamat dan akun demo)
- `lembar-api-buku.postman_collection.json`: API buku
- `lembar-api-ulasan.postman_collection.json`: API ulasan

## Cara memakai
1. Jalankan aplikasi: `npm run dev` (alamat `http://localhost:3000`).
2. Di Postman Desktop: **Import**, pilih ketiga file di atas.
3. Pilih environment **Lembar lokal** di pojok kanan atas.
4. Klik kanan collection, **Run collection**, jalankan **berurutan** (jangan acak).
5. Semua tes harus hijau.

## Catatan
- Login memakai cookie sesi. Folder disusun berurutan: tamu, anggota, admin.
- Header `Origin` dipasang otomatis lewat skrip pre-request collection.
- Akun demo (`secret~+removed`) memang publik.
- Untuk API ulasan, siapkan dulu data uji sesuai deskripsi collection
  (buku uji, pinjaman disetujui, lalu isi variabel `bukuIdUlasan`).
- Untuk menguji situs di Vercel, duplikat environment dan ganti `baseUrl`
  menjadi alamat live.

  ## Dokumentasi API

Koleksi Postman ada di [`docs/postman/`](docs/postman) (cara memakai ada di
[README-nya](docs/postman/README.md)). Detail endpoint:
[API buku](docs/api-buku.md) dan [API ulasan](docs/api-ulasan.md).

| Metode | Path | Akses | Status |
| --- | --- | --- | --- |
| GET | `/api/buku` | publik | 200, 400 |
| POST | `/api/buku` | admin | 201, 400, 401, 403, 409 |
| GET | `/api/buku/{id}` | publik | 200, 400, 404 |
| PUT | `/api/buku/{id}` | admin | 200, 400, 401, 403, 404 |
| DELETE | `/api/buku/{id}` | admin | 200, 401, 403, 404, 409 |
| GET | `/api/ulasan` | publik | 200, 400, 404 |
| POST | `/api/ulasan` | anggota yang pernah meminjam | 201, 400, 401, 403, 404, 409 |
| GET | `/api/ulasan/{id}` | publik | 200, 400, 404 |
| PUT | `/api/ulasan/{id}` | pemilik ulasan | 200, 400, 401, 403, 404 |
| DELETE | `/api/ulasan/{id}` | pemilik atau admin | 200, 401, 403, 404 |

Bukti pengujian: ![Runner API buku](docs/bukti/postman-buku.png)
![Runner API ulasan](docs/bukti/postman-ulasan.png)