# Audit Keamanan Lembar

Tanggal: 2027-01-01 · Auditor: Gandul · Reviewer: Sholeh

## 1. Secret
| Pemeriksaan | Hasil |
|---|---|
| .env ter-commit atau ada di riwayat git | <Tidak / Ya, sudah diganti> |
| String rahasia di kode | <Tidak ditemukan> |
| Variabel NEXT_PUBLIC_ berisi secret | <Tidak> |
| .env.example ada dan tanpa nilai asli | <Ya> |
| Variabel di Vercel lengkap | <Ya> |

## 2. Dependensi
| Paket | Sebelum | Sesudah |
|---|---|---|
| next | <isi> | <isi> |
| eslint-config-next | <isi> | <isi> |

Advisory yang diperiksa: <nama advisory dan apakah terdampak>
Hasil `npm audit --omit=dev`: <isi, contoh: 0 vulnerabilities>

## 3. Matriks proteksi
| Area | Tamu | Anggota | Admin | Dicek dengan |
|---|---|---|---|---|
| /dashboard/** | redirect ke /masuk | ditolak | boleh | browser |
| /pinjaman-saya | redirect ke /masuk | boleh | boleh | browser |
| GET /api/buku | 200 | 200 | 200 | curl |
| POST /api/buku | 401 | 403 | boleh | curl dan Postman |
| POST /api/ulasan | 401 | boleh (syarat pernah pinjam) | 403 | curl dan Postman |
| PUT /api/ulasan/[id] | 401 | hanya pemilik | 403 | Postman |
| DELETE /api/ulasan/[id] | 401 | hanya pemilik | boleh | Postman |
| Server Action dashboard | - | ditolak | boleh | tinjau kode |
| Server Action ulasan dan batal pinjam | - | hanya miliknya | - | tinjau kode |

## 4. Temuan dan perbaikan
| No | Temuan | Perbaikan | Commit |
|---|---|---|---|
| 1 | <isi, atau tulis "Tidak ada temuan"> | <isi> | <hash> |

## 5. Belum dikerjakan (rencana lanjutan)
- Pembatasan percobaan login (rate limiting)
- Constraint unik [userId, bukuId] pada Ulasan (perlu perubahan skema lewat Sholeh)
- Header keamanan tambahan (CSP dan sejenisnya)