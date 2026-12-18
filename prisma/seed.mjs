import { randomBytes, scryptSync } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Hash password sesuai format bawaan Better Auth: scrypt (N=16384, r=16, p=1, dkLen=64) -> "salt:key"
function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password.normalize("NFKC"), salt, 64, {
    N: 16384,
    r: 16,
    p: 1,
    maxmem: 128 * 16384 * 16 * 2,
  }).toString("hex");

  return `${salt}:${key}`;
}

const demoUsers = [
  {
    id: "seed-user-admin",
    name: "Admin Lembar",
    email: "admin@lembar.test",
    role: "admin",
    password: "Admin123!",
  },
  {
    id: "seed-user-demo",
    name: "Pengguna Demo",
    email: "user@lembar.test",
    role: "user",
    password: "User123!",
  },
];

const kategoriData = [
  { nama: "Fiksi", slug: "fiksi" },
  { nama: "Teknologi", slug: "teknologi" },
  { nama: "Sejarah", slug: "sejarah" },
  { nama: "Pengembangan Diri", slug: "pengembangan-diri" },
  { nama: "Sains", slug: "sains" },
];

const penulisData = [
  "Pramoedya Ananta Toer",
  "Andrea Hirata",
  "Tere Liye",
  "Leila S. Chudori",
  "Robert C. Martin",
  "Martin Kleppmann",
  "James Clear",
  "Yuval Noah Harari",
  "Carl Sagan",
  "Henry Manampiring",
];

const bukuData = [
  {
    judul: "Bumi Manusia",
    slug: "bumi-manusia",
    isbn: "9789799731234",
    sinopsis:
      "Kisah Minke, pemuda pribumi terpelajar di masa kolonial Hindia Belanda, yang berjuang menghadapi ketidakadilan sosial dan kolonialisme.",
    stok: 5,
    kategoriSlug: "fiksi",
    penulisNama: ["Pramoedya Ananta Toer"],
  },
  {
    judul: "Laskar Pelangi",
    slug: "laskar-pelangi",
    isbn: "9789793062792",
    sinopsis:
      "Perjalanan inspiratif sepuluh anak di Pulau Belitung yang berjuang menuntut ilmu di sekolah dasar Muhammadiyah sederhana.",
    stok: 7,
    kategoriSlug: "fiksi",
    penulisNama: ["Andrea Hirata"],
  },
  {
    judul: "Pulang",
    slug: "pulang-tere-liye",
    isbn: "9786020822129",
    sinopsis:
      "Cerita tentang Bujang yang menelusuri arti pulang, kesetiaan, dan keberanian di balik dunia shadow economy.",
    stok: 4,
    kategoriSlug: "fiksi",
    penulisNama: ["Tere Liye"],
  },
  {
    judul: "Laut Bercerita",
    slug: "laut-bercerita",
    isbn: "9786024246945",
    sinopsis:
      "Novel fiksi sejarah tentang persahabatan, cinta, kehilangan, dan perjuangan para aktivis mahasiswa pada akhir era Orde Baru.",
    stok: 6,
    kategoriSlug: "fiksi",
    penulisNama: ["Leila S. Chudori"],
  },
  {
    judul: "Clean Code",
    slug: "clean-code",
    isbn: "9780132350884",
    sinopsis:
      "Panduan praktis menulis kode yang bersih, mudah dibaca, mudah diuji, dan mudah dipelihara oleh tim pengembang perangkat lunak.",
    stok: 4,
    kategoriSlug: "teknologi",
    penulisNama: ["Robert C. Martin"],
  },
  {
    judul: "Designing Data-Intensive Applications",
    slug: "designing-data-intensive-applications",
    isbn: "9781449373320",
    sinopsis:
      "Pembahasan mendalam mengenai arsitektur sistem data modern seperti replikasi, partisi, transaksi, dan pemrosesan terdistribusi.",
    stok: 3,
    kategoriSlug: "teknologi",
    penulisNama: ["Martin Kleppmann"],
  },
  {
    judul: "Atomic Habits",
    slug: "atomic-habits",
    isbn: "9780735211292",
    sinopsis:
      "Strategi praktis membentuk kebiasaan baik dan menghilangkan kebiasaan buruk melalui perubahan kecil yang konsisten setiap hari.",
    stok: 8,
    kategoriSlug: "pengembangan-diri",
    penulisNama: ["James Clear"],
  },
  {
    judul: "Filosofi Teras",
    slug: "filosofi-teras",
    isbn: "9786024125189",
    sinopsis:
      "Pengenalan filsafat Stoa Yunani-Romawi kuno untuk membantu mengatasi emosi negatif dan hidup lebih tangguh di era modern.",
    stok: 6,
    kategoriSlug: "pengembangan-diri",
    penulisNama: ["Henry Manampiring"],
  },
  {
    judul: "Sapiens: Riwayat Singkat Umat Manusia",
    slug: "sapiens-riwayat-singkat-umat-manusia",
    isbn: "9786024244163",
    sinopsis:
      "Penelusuran sejarah manusia dari revolusi kognitif, revolusi pertanian, hingga revolusi ilmiah yang membentuk peradaban modern.",
    stok: 5,
    kategoriSlug: "sejarah",
    penulisNama: ["Yuval Noah Harari"],
  },
  {
    judul: "Jejak Langkah",
    slug: "jejak-langkah",
    isbn: "9789799731258",
    sinopsis:
      "Kelanjutan kisah Minke dalam membangun organisasi modern pertama di Hindia Belanda dan memperjuangkan suara bangsa.",
    stok: 4,
    kategoriSlug: "sejarah",
    penulisNama: ["Pramoedya Ananta Toer"],
  },
  {
    judul: "Cosmos",
    slug: "cosmos",
    isbn: "9780345539434",
    sinopsis:
      "Eksplorasi ilmiah dan puitis tentang alam semesta, evolusi bintang, sejarah astronomi, serta posisi manusia di jagat raya.",
    stok: 3,
    kategoriSlug: "sains",
    penulisNama: ["Carl Sagan"],
  },
  {
    judul: "Catatan Sains & Sistem Modern",
    slug: "catatan-sains-dan-sistem-modern",
    isbn: "9786020000012",
    sinopsis:
      "Kolaborasi gagasan tentang bagaimana cara berpikir ilmiah dan prinsip rekayasa perangkat lunak saling melengkapi di dunia digital.",
    stok: 2,
    kategoriSlug: "sains",
    penulisNama: ["Carl Sagan", "Martin Kleppmann"],
  },
];

async function main() {
  console.log("Mulai seeding database Lembar...");

  // 1. Seed akun demo (Admin & User) + Account credential untuk Better Auth
  for (const item of demoUsers) {
    const user = await prisma.user.upsert({
      where: { email: item.email },
      update: {
        name: item.name,
        role: item.role,
        emailVerified: true,
      },
      create: {
        id: item.id,
        name: item.name,
        email: item.email,
        role: item.role,
        emailVerified: true,
      },
    });

    const accountId = `${user.id}-credential`;
    await prisma.account.upsert({
      where: { id: accountId },
      update: {
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hashPassword(item.password),
      },
      create: {
        id: accountId,
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hashPassword(item.password),
      },
    });
  }
  console.log(`- Akun demo: ${demoUsers.length} user (admin & user)`);

  // 2. Seed kategori
  const kategoriMap = new Map();
  for (const k of kategoriData) {
    const kategori = await prisma.kategori.upsert({
      where: { slug: k.slug },
      update: { nama: k.nama },
      create: k,
    });
    kategoriMap.set(kategori.slug, kategori.id);
  }
  console.log(`- Kategori: ${kategoriMap.size} data`);

  // 3. Seed penulis (karena field nama tidak @unique, cek dulu dengan findFirst)
  const penulisMap = new Map();
  for (const nama of penulisData) {
    let penulis = await prisma.penulis.findFirst({ where: { nama } });
    if (!penulis) {
      penulis = await prisma.penulis.create({ data: { nama } });
    }
    penulisMap.set(penulis.nama, penulis.id);
  }
  console.log(`- Penulis: ${penulisMap.size} data`);

  // 4. Seed buku beserta relasi kategori dan penulis
  for (const b of bukuData) {
    const kategoriId = kategoriMap.get(b.kategoriSlug);
    const penulisConnect = b.penulisNama.map((nama) => ({
      id: penulisMap.get(nama),
    }));

    await prisma.buku.upsert({
      where: { slug: b.slug },
      update: {
        judul: b.judul,
        isbn: b.isbn,
        sinopsis: b.sinopsis,
        stok: b.stok,
        kategoriId,
        penulis: { set: penulisConnect },
      },
      create: {
        judul: b.judul,
        slug: b.slug,
        isbn: b.isbn,
        sinopsis: b.sinopsis,
        stok: b.stok,
        kategoriId,
        penulis: { connect: penulisConnect },
      },
    });
  }
  console.log(`- Buku: ${bukuData.length} data`);
  console.log("Seeding selesai!");
}

main()
  .catch((e) => {
    console.error("Seeding gagal:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });