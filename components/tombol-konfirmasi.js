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

// aksi  = Server Action yang menerima id
// bahaya = true untuk aksi yang merugikan (warna merah)
export default function TombolKonfirmasi({
  id,
  aksi,
  label,
  judul,
  deskripsi,
  labelKonfirmasi = "Ya, lanjutkan",
  bahaya = false,
}) {
  const [buka, setBuka] = useState(false);
  const [sedang, mulai] = useTransition();

  function jalankan() {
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
        className={
          bahaya
            ? "text-red-700 hover:bg-red-50 hover:text-red-800"
            : "text-ungu hover:bg-lavender"
        }
      >
        {label}
      </Button>

      <AlertDialog open={buka} onOpenChange={setBuka}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{judul}</AlertDialogTitle>
            <AlertDialogDescription>{deskripsi}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={sedang}>Batal</AlertDialogCancel>
            <AlertDialogAction
              disabled={sedang}
              onClick={(e) => {
                e.preventDefault();
                jalankan();
              }}
              className={bahaya ? "bg-red-700 text-white hover:bg-red-800" : ""}
            >
              {sedang ? "Memproses..." : labelKonfirmasi}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
