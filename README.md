# UMKM Growth Hub

Platform SaaS berbasis web untuk membantu pelaku UMKM mengelola keuangan usaha, menentukan harga jual produk, dan memantau perkembangan bisnis.

## Tech Stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS 4
- **Backend:** Supabase (Auth + PostgreSQL)
- **Charts:** Recharts
- **PDF Export:** jsPDF
- **Hosting:** Vercel (Free Tier)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com)
2. Jalankan SQL schema dari `supabase/schema.sql` di SQL Editor
3. Copy URL dan anon key ke file environment

### 3. Environment Variables

Copy `.env.example` ke `.env.local`:

```bash
cp .env.example .env.local
```

Isi dengan kredensial Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Features (MVP)

- **Authentication** — Register, Login, Logout, Forgot Password, Update Profile
- **Dashboard** — Total Omzet, Pengeluaran, Laba Bersih, Grafik Pendapatan
- **Pemasukan** — CRUD dengan filter tanggal dan pencarian
- **Pengeluaran** — CRUD dengan filter tanggal dan pencarian
- **Kalkulator Harga Jual** — Hitung harga jual otomatis dengan margin
- **Laporan Bisnis** — Laporan harian/mingguan/bulanan dengan export PDF

## Project Structure

```
src/
├── app/           # Next.js App Router pages & API routes
├── components/    # Reusable UI components
├── lib/           # Supabase client & utilities
├── hooks/         # Custom React hooks
├── services/      # Business logic services
└── types/         # TypeScript type definitions
```

## Deployment

Deploy ke Vercel:

```bash
npm run build
```

Atau connect repository GitHub ke Vercel untuk auto-deploy.
