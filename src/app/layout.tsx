import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UMKM Growth Hub - Kelola Keuangan Bisnis Anda",
  description:
    "Platform SaaS untuk membantu UMKM mengelola keuangan, menghitung harga jual, dan memantau perkembangan bisnis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
