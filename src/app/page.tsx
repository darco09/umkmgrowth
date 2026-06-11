import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import {
  TrendingUp,
  Wallet,
  Calculator,
  FileText,
  BarChart3,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Catat Keuangan",
    description:
      "Mencatat pemasukan dan pengeluaran usaha dengan mudah dan rapi.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Bisnis",
    description:
      "Pantau omzet, pengeluaran, dan laba bersih secara real-time.",
  },
  {
    icon: Calculator,
    title: "Kalkulator Harga",
    description:
      "Hitung harga jual produk otomatis dengan margin keuntungan yang tepat.",
  },
  {
    icon: FileText,
    title: "Laporan Bisnis",
    description:
      "Unduh laporan harian, mingguan, dan bulanan dalam format PDF.",
  },
  {
    icon: TrendingUp,
    title: "Pantau Pertumbuhan",
    description:
      "Lihat grafik pendapatan untuk memahami tren bisnis Anda.",
  },
  {
    icon: Shield,
    title: "Data Aman",
    description:
      "Data usaha Anda tersimpan aman dengan enkripsi dan autentikasi.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
              Gratis untuk UMKM Indonesia
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Kelola Keuangan UMKM{" "}
              <span className="text-emerald-600">Lebih Mudah</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              UMKM Growth Hub membantu Anda mencatat pemasukan, mengontrol
              pengeluaran, menghitung harga jual, dan memantau perkembangan
              bisnis — tanpa perlu pengetahuan akuntansi.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/register"
                className="w-full rounded-xl bg-emerald-600 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 sm:w-auto"
              >
                Mulai Gratis Sekarang
              </Link>
              <Link
                href="/login"
                className="w-full rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-center text-base font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
              >
                Sudah Punya Akun
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">
              Semua yang UMKM Butuhkan
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Fitur lengkap untuk mengelola keuangan bisnis Anda
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100">
                  <Icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-600 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Siap Mengembangkan Usaha Anda?
          </h2>
          <p className="mt-3 text-lg text-emerald-100">
            Bergabung dengan UMKM Growth Hub dan ambil keputusan bisnis
            berbasis data.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-emerald-600 hover:bg-emerald-50"
          >
            Daftar Gratis
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} UMKM Growth Hub. Platform pendamping
          bisnis UMKM Indonesia.
        </div>
      </footer>
    </div>
  );
}
