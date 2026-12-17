export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-10">
      <p className="font-label text-sm uppercase tracking-widest text-redup">
        Tes tema
      </p>
      <h1 className="font-judul text-5xl">
        Perpustakaan yang <em className="text-ungu">terasa hangat</em>
      </h1>
      <p className="mt-4 text-redup">Teks isi memakai font Inter.</p>
      <button className="mt-6 rounded-full bg-lime px-6 py-3 font-medium text-ungu-tua">
        Tombol lime
      </button>
    </main>
  );
}