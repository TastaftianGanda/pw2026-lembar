# Audit Keamanan Lembar

Tanggal: 2027-01-02 · Auditor: Gandul · Reviewer: Sholeh

## 1. Secret
| Pemeriksaan | Hasil |
|---|---|
| .env ter-commit atau ada di riwayat git | Tidak |
| String rahasia di kode | Tidak ditemukan (git grep "postgresql://" tidak menghasilkan apa pun) |
| Variabel NEXT_PUBLIC_ berisi secret | Tidak |

## 2. Dependensi
| Paket | Sebelum | Sesudah |
|---|---|---|
| next | 16.5.3 | 16.5.3 (sudah terbaru) |
| eslint-config-next | 16.5.3 | 16.5.3 (sudah terbaru) |

`npm audit --omit=dev`: 6 temuan (2 moderate, 4 high).
| Paket | Tingkat | Keputusan |
|---|---|---|
| minimatch, @isaacs/nonrecursive-glob-match | moderate | Dicatat, tidak diperbaiki menjelang pengumpulan |
| deepmerge-ts, effect (lewat @prisma/config) | high | Perbaikan hanya lewat Prisma 8 (perubahan besar), tidak diambil menjelang pengumpulan |

## 3. Proteksi
- Semua file actions.js (dashboard buku, kategori, penulis, peminjaman, dan pinjaman-saya) memuat pemanggilan penjaga sesi
- Keempat route API yang mengubah data memanggil cekLoginApi atau cekAdminApi
- Tidak ditemukan dangerouslySetInnerHTML, userId dari form atau query, atau include user: true
- Tidak ada kata "email" di app/katalog, components/buku, dan app/api
- Tidak ada middleware atau proxy

| Tes di URL live | Harapan | Hasil |
|---|---|---|
| GET /api/buku | 200 | 200 |
| POST /api/buku tanpa login | 401 | 401 |
| POST /api/ulasan tanpa login | 401 | 401 |
| DELETE /api/ulasan/999999 tanpa login | 401 | hasil: 401 |
| Tamu buka /dashboard | redirect ke /masuk | hasil: Diarahkan ke /masuk (lolos) |
| Anggota buka /dashboard | akses ditolak | hasil: Akses ditolak (lolos) |

## 4. Temuan dan perbaikan
| No | Temuan | Perbaikan |
|---|---|---|
| 1 | Tidak ada temuan pada kode dan perbaikannya |  |

## 5. Belum dikerjakan
- Pembaruan Prisma ke versi 8 untuk menutup temuan npm audit
- Pembatasan percobaan login (rate limiting)
- Constraint unik [userId, bukuId] pada Ulasan