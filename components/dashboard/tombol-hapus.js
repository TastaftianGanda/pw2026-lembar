"use client";

import { useState, useTransition } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

// Dipakai ulang untuk kategori, penulis, dan buku.
// aksi  = Server Action hapus (menerima id)
// jenis = "kategori", "penulis", dst. untuk teks dialog
// dipakai = jumlah data lain yang memakai item ini (0 kalau boleh dihapus)
export default function TombolHapus({ id, nama, jenis, aksi, dipakai = 0, pesanDipakai }) {  const [buka, setBuka] = useState(false);
  const [sedang, mulai] = useTransition();

  function hapus() {
    mulai(async () => {
      await aksi(id);
      setBuka(false);
    });
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setBuka(true)}
        className="text-red-700 hover:bg-red-50 hover:text-red-800"
      >
        Hapus
      </Button>

      <AlertDialog open={buka} onOpenChange={setBuka}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Hapus {jenis} <strong>{nama}</strong>?
            </AlertDialogTitle>
            <AlertDialogDescription>
                {dipakai > 0
                ? (pesanDipakai ??
                  `${jenis} ini masih dipakai ${dipakai} buku, jadi tidak bisa dihapus. Pindahkan atau hapus bukunya dulu.`)
                : "Tindakan ini tidak bisa dibatalkan."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={sedang}>Batal</AlertDialogCancel>
            {dipakai === 0 && (
              <AlertDialogAction
                disabled={sedang}
                onClick={(e) => {
                  e.preventDefault();
                  hapus();
                }}
                className="bg-red-700 text-white hover:bg-red-800"
              >
                {sedang ? "Menghapus..." : "Ya, hapus"}
              </AlertDialogAction>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}