import { Fraunces, Inter, DM_Mono, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SembunyiDiDashboard from "@/components/sembunyi-di-dashboard";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

export const metadata = {
  title: { default: "Lembar", template: "%s | Lembar" },
  description:
    "Lembar adalah perpustakaan digital: cari buku, pinjam, dan baca ulasan.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${inter.variable} ${dmMono.variable} ${lora.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-krem font-isi text-ungu-tua antialiased">
        <SembunyiDiDashboard>
          <Navbar />
        </SembunyiDiDashboard>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}