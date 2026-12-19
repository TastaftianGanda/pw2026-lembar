import { PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";
import { randomUUID } from "node:crypto";

const prisma = new PrismaClient();

// Akun demo ini sengaja publik karena dicantumkan di README untuk penilai
const PASSWORD = "demo12345";

const akun = [
  { name: "Petugas Lembar", email: "admin@lembar.test", role: "admin" },
  { name: "Anggota Satu", email: "anggota@lembar.test", role: "user" },
  { name: "Anggota Dua", email: "anggota2@lembar.test", role: "user" },
];

async function buatAkun({ name, email, role }) {
  const hash = await hashPassword(PASSWORD);

  const user = await prisma.user.upsert({
    where: { email },
    update: { role, name },
    create: { id: randomUUID(), name, email, role, emailVerified: true },
  });

  const akunKredensial = await prisma.account.findFirst({
    where: { userId: user.id, providerId: "credential" },
  });

  if (akunKredensial) {
    await prisma.account.update({
      where: { id: akunKredensial.id },
      data: { password: hash },
    });
  } else {
    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hash,
      },
    });
  }
  return user;
}

function hariIni(tambahHari = 0) {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() + tambahHari);
  return d;
}

async function buatPeminjaman(userId, slug, status) {
  const buku = await prisma.buku.findUnique({ where: { slug } });
  if (!buku) throw new Error(`Buku ${slug} tidak ada. Jalankan seed #08 dulu.`);

  const ada = await prisma.peminjaman.findFirst({
    where: { userId, bukuId: buku.id },
  });
  if (ada) return;

  await prisma.peminjaman.create({
    data: {
      userId,
      bukuId: buku.id,
      status,
      tanggalPinjam: hariIni(0),
      tanggalKembali: hariIni(7),
    },
  });

  // Stok berkurang 1 untuk peminjaman yang sudah disetujui
  if (status === "DISETUJUI") {
    await prisma.buku.update({
      where: { id: buku.id },
      data: { stok: { decrement: 1 } },
    });
  }
}

async function buatUlasan(userId, slug, rating, komentar) {
  const buku = await prisma.buku.findUnique({ where: { slug } });
  if (!buku) throw new Error(`Buku ${slug} tidak ada. Jalankan seed #08 dulu.`);

  await prisma.ulasan.upsert({
    where: { userId_bukuId: { userId, bukuId: buku.id } },
    update: { rating, komentar },
    create: { userId, bukuId: buku.id, rating, komentar },
  });
}

async function main() {
  await buatAkun(akun[0]);
  const satu = await buatAkun(akun[1]);
  const dua = await buatAkun(akun[2]);

  await buatPeminjaman(satu.id, "atomic-habits", "MENUNGGU");
  await buatPeminjaman(dua.id, "filosofi-teras", "DISETUJUI");

  await buatUlasan(
    satu.id,
    "filosofi-teras",
    5,
    "Mudah dipahami, contoh sehari-harinya dekat dengan kehidupan mahasiswa."
  );
  await buatUlasan(
    dua.id,
    "filosofi-teras",
    4,
    "Bagus untuk pemula. Beberapa bab terasa agak berulang."
  );

  console.log("Akun demo dan data contoh siap.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());