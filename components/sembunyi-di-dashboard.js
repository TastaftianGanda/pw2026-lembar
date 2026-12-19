"use client";

import { usePathname } from "next/navigation";

export default function SembunyiDiDashboard({ children }) {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return children;
}