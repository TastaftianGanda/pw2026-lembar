import { prisma } from "@/lib/prisma";

export default async function Statistik() {
  const [buku, kategori, penulis] = await Promise.all([
    prisma.buku.count(),
    prisma.kategori.count(),
    prisma.penulis.count(),
  ]);

  const data = [
    { label: "Judul buku", nilai: buku },
    { label: "Kategori", nilai: kategori },
    { label: "Penulis", nilai: penulis },
  ];

  return (
    <dl className="grid grid-cols-3 gap-3">
      {data.map((d) => (
        <div
          key={d.label}
          className="flex flex-col-reverse rounded-2xl border border-garis bg-kertas p-4 text-center"
        >
          <dt className="mt-1 text-xs text-redup sm:text-sm">{d.label}</dt>
          <dd className="font-judul text-3xl font-bold text-ungu-tua sm:text-4xl">
            {d.nilai}
          </dd>
        </div>
      ))}
    </dl>
  );
}