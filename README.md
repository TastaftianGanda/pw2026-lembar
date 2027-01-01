# Lembar

Aplikasi perpustakaan kampus: katalog buku untuk umum, pengajuan peminjaman dan ulasan untuk anggota, serta dashboard pengelolaan untuk petugas.

Tugas Besar Praktikum Web 2026/2027.

- Tim    : [ISI NAMA TIM]
- Live   : https://pw2026-lembar.vercel.app
- Mentor : [ISI NAMA MENTOR]

## Anggota & pembagian fitur

| Nama | NPM | Peran | Fitur yang dipegang |
| --- | --- | --- | --- |
| Tastaftian Ganda Permana (Gandul) | 243040053 | Ketua | Autentikasi dan role, layout utama (navbar, footer, 404), deploy Vercel, proteksi dashboard, audit keamanan, README |
| Raja | [243040039] | Pemilik fitur | Katalog publik (daftar buku, live search, filter kategori, detail buku `[slug]`), beranda, halaman Tentang, integrasi API publik Open Library |
| Sholeh | [243040035] | Pemilik fitur | Dashboard: ringkasan, CRUD kategori dan buku (relasi kategori dan penulis), pencarian dan pagination tabel, REST API buku, schema Prisma dan migration |
| Ega | [243040057] | Pemilik fitur | Peminjaman (user mengajukan, admin menyetujui), ulasan buku beserta REST API `/api/ulasan`, CRUD penulis, ERD dan seed data |

Bersama: desain Figma, metadata dan state loading/error/kosong, koleksi Postman, pengecekan responsif dan build, latihan presentasi.

GitHub: [TastaftianGanda](https://github.com/TastaftianGanda), [@ISI-RAJA](https://github.com/ISI-RAJA), [@ISI-SHOLEH](https://github.com/ISI-SHOLEH), [@ISI-EGA](https://github.com/ISI-EGA)

## Akun demo

Khusus demo, bukan kata sandi pribadi.

- Admin   : admin@lembar.test / demo12345
- User    : anggota@lembar.test / demo12345
- User 2  : anggota2@lembar.test / demo12345

## ERD

![ERD Lembar](docs/erd.png)

Kode sumber diagram: [`docs/erd.dbml`](docs/erd.dbml)

Relasi utama:
- Buku ke Kategori: many-to-one
- Buku dan Penulis: many-to-many
- Peminjaman dan Ulasan menghubungkan User dengan Buku

## Tech stack & API publik

- Next.js (App Router) + Tailwind CSS + shadcn/ui
- Prisma ORM + PostgreSQL (Supabase, memakai connection pooler)
- Better Auth (email dan kata sandi, role admin dan user)
- API publik: Open Library (metadata dan sampul buku)
- Deploy: Vercel

## REST API

[ISI NANTI DI #28: daftar endpoint dan lokasi koleksi Postman di `docs/`]

## Cara menjalankan di lokal

```bash
git clone https://github.com/NAMA-GANDUL/pw2026-lembar.git
cd pw2026-lembar
npm install
```

1. Salin `.env.example` menjadi `.env`, lalu isi nilainya (minta ke ketua tim).
2. Buat Prisma Client dan jalankan aplikasi:

```bash
npx prisma generate
npm run dev
```

Buka http://localhost:3000.

Data awal (hanya jika database masih kosong):

```bash
npx prisma db seed
npm run seed:akun
```

## Fitur eksplorasi (bonus) yang diklaim

[ISI NANTI DI #28: fitur bonus yang selesai, beserta lokasi kodenya]

## AI Log

Pemakaian AI sesuai aturan tugas (zona kuning: kode dibaca, dites, dan dipahami anggota yang bersangkutan).

| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
| --- | --- | --- | --- | --- |
| [ISI] | Gandul | Claude | Setup Next.js, tema, dan layout | `app/layout.js`, `app/globals.css`, `components/navbar.js` |
| [ISI] | Gandul | Claude | Setup Better Auth dan akun demo | `lib/auth.js`, `components/form-*.js`, `prisma/seed-akun.mjs` |
| [ISI] | Sholeh | [ISI] | Schema Prisma | `prisma/schema.prisma` |
| [ISI] | Ega | [ISI] | Seed data | `prisma/seed.js` |
| 2026-12-26 | Raja | [Cloude] | Membantu membuat halaman Jelajah (Open Library) | `app/jelajah/`, `lib/open-library.js`, `components/jelajah/` |

## API publik: Open Library

Halaman `/jelajah` mengambil data dari Open Library
(`https://openlibrary.org/subjects/{topik}.json`) di **Server Component**.
- Pemanggilan ada di `lib/open-library.js` dan hanya berjalan di server
- Topik dibatasi daftar tetap, input URL tidak diteruskan mentah
- `app/jelajah/loading.js`: state memuat
- `app/jelajah/error.js`: state galat dengan tombol "Coba lagi"
- Hasil di-cache 1 jam dan permintaan dibatalkan setelah 8 detik
- Tidak memakai kunci API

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