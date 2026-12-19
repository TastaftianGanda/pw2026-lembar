"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

function IkonMata() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IkonMataCoret() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

export default function InputSandi({
  id,
  name = "password",
  autoComplete,
  minLength,
}) {
  const [tampil, setTampil] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id}
        name={name}
        type={tampil ? "text" : "password"}
        required
        minLength={minLength}
        autoComplete={autoComplete}
        className="h-[46px] rounded-xl border-garis bg-lavender/40 pr-12"
      />
      <button
        type="button"
        onClick={() => setTampil((v) => !v)}
        aria-label={tampil ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={tampil}
        className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-redup transition-colors hover:text-ungu-tua"
      >
        {tampil ? <IkonMataCoret /> : <IkonMata />}
      </button>
    </div>
  );
}