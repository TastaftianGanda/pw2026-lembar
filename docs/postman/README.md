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