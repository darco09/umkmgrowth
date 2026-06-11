# Product Requirements Document (PRD)

# UMKM Growth Hub

## Version

1.0

## Product Type

Software as a Service (SaaS)

## Platform

Web Application

## Development Cost

Rp0 (Free Tier)

---

# 1. Executive Summary

UMKM Growth Hub adalah platform SaaS berbasis web yang membantu pelaku UMKM mengelola keuangan usaha, menentukan harga jual produk, dan memantau perkembangan bisnis melalui dashboard sederhana yang mudah digunakan.

Tujuan utama platform ini adalah membantu UMKM mengambil keputusan bisnis berbasis data tanpa memerlukan pengetahuan akuntansi atau manajemen bisnis yang kompleks.

---

# 2. Problem Statement

Sebagian besar UMKM masih menghadapi masalah:

* Tidak memiliki pencatatan keuangan yang rapi
* Sulit mengetahui keuntungan usaha
* Menentukan harga jual secara manual
* Tidak memiliki laporan usaha
* Sulit memantau perkembangan bisnis

Akibatnya pelaku UMKM kesulitan mengembangkan usaha secara berkelanjutan.

---

# 3. Product Goals

### Business Goals

* Membantu UMKM mengelola usaha lebih profesional
* Meningkatkan literasi keuangan UMKM
* Menjadi platform pendamping bisnis UMKM

### User Goals

* Mencatat pemasukan dan pengeluaran
* Mengetahui laba usaha
* Menghitung harga jual yang tepat
* Mendapatkan laporan bisnis

---

# 4. Target Users

## Primary Users

* UMKM Makanan & Minuman
* Coffee Shop
* Warung
* Laundry
* Reseller Online
* Usaha Rumahan

## User Characteristics

* Usia 20-50 tahun
* Memiliki smartphone atau laptop
* Tidak memiliki latar belakang akuntansi

---

# 5. MVP Scope (Phase 1)

## Modul 1 - Authentication

### User Story

Sebagai pemilik usaha, saya ingin memiliki akun agar data usaha saya tersimpan dengan aman.

### Features

* Register
* Login
* Logout
* Forgot Password
* Update Profile

### Acceptance Criteria

* User dapat membuat akun
* User dapat login
* User dapat logout
* User dapat mengubah profil

---

## Modul 2 - Dashboard

### User Story

Sebagai pemilik usaha, saya ingin melihat kondisi bisnis secara cepat melalui dashboard.

### Features

* Total Omzet
* Total Pengeluaran
* Total Laba Bersih
* Jumlah Transaksi
* Grafik Pendapatan

### Acceptance Criteria

* Data ditampilkan real-time
* Dashboard dapat menampilkan data bulanan

---

## Modul 3 - Pencatatan Pemasukan

### User Story

Sebagai pemilik usaha, saya ingin mencatat pemasukan agar mengetahui total pendapatan usaha.

### Features

* Tambah Pemasukan
* Edit Pemasukan
* Hapus Pemasukan
* Filter Tanggal
* Pencarian Data

### Data Fields

* Tanggal
* Nominal
* Kategori
* Keterangan

---

## Modul 4 - Pencatatan Pengeluaran

### User Story

Sebagai pemilik usaha, saya ingin mencatat pengeluaran agar mengetahui biaya operasional usaha.

### Features

* Tambah Pengeluaran
* Edit Pengeluaran
* Hapus Pengeluaran
* Filter Tanggal
* Pencarian Data

### Data Fields

* Tanggal
* Nominal
* Kategori
* Keterangan

---

## Modul 5 - Kalkulator Harga Jual

### User Story

Sebagai pemilik usaha, saya ingin menghitung harga jual secara otomatis agar memperoleh keuntungan yang sesuai.

### Input

* Modal Produk
* Biaya Operasional
* Margin Keuntungan

### Output

* Harga Jual Rekomendasi
* Estimasi Keuntungan

### Formula

Harga Jual = (Modal + Operasional) + Margin

---

## Modul 6 - Laporan Bisnis

### User Story

Sebagai pemilik usaha, saya ingin mengunduh laporan agar dapat mengevaluasi perkembangan usaha.

### Features

* Laporan Harian
* Laporan Mingguan
* Laporan Bulanan
* Export PDF

---

# 6. Phase 2 - Business Management

## Modul 7 - Inventory Management

### Features

* Data Produk
* Barang Masuk
* Barang Keluar
* Stok Minimum
* Riwayat Perubahan Stok

### Output

* Total Stok
* Notifikasi Stok Menipis

---

## Modul 8 - Supplier Management

### Features

* Data Supplier
* Riwayat Pembelian
* Kontak Supplier

---

## Modul 9 - Hutang Piutang

### Features

* Catat Hutang
* Catat Piutang
* Jatuh Tempo
* Status Pembayaran

---

# 7. Phase 3 - Customer Growth

## Modul 10 - Customer Management

### Features

* Data Pelanggan
* Riwayat Pembelian
* Total Belanja

---

## Modul 11 - Loyalty Program

### Features

* Sistem Poin
* Voucher Reward
* Program Membership

---

## Modul 12 - Digital Membership

### Features

* QR Member
* Digital Membership Card

---

# 8. Phase 4 - Scale Up

## Modul 13 - Multi User

### Roles

* Owner
* Manager
* Staff

---

## Modul 14 - Multi Outlet

### Features

* Kelola Banyak Cabang
* Dashboard Gabungan

---

## Modul 15 - Invoice Generator

### Features

* Generate Invoice
* Download PDF
* Share Invoice

---

## Modul 16 - Business Analytics

### Features

* Produk Terlaris
* Pengeluaran Terbesar
* Tren Penjualan
* Tren Profit

---

# 9. Database Design (MVP)

## Users

| Field      | Type      |
| ---------- | --------- |
| id         | UUID      |
| name       | VARCHAR   |
| email      | VARCHAR   |
| password   | VARCHAR   |
| created_at | TIMESTAMP |

---

## Income

| Field            | Type    |
| ---------------- | ------- |
| id               | UUID    |
| user_id          | UUID    |
| amount           | DECIMAL |
| category         | VARCHAR |
| description      | TEXT    |
| transaction_date | DATE    |

---

## Expense

| Field            | Type    |
| ---------------- | ------- |
| id               | UUID    |
| user_id          | UUID    |
| amount           | DECIMAL |
| category         | VARCHAR |
| description      | TEXT    |
| transaction_date | DATE    |

---

# 10. User Flow

Landing Page

↓

Register

↓

Login

↓

Dashboard

↓

Tambah Pemasukan

↓

Tambah Pengeluaran

↓

Lihat Profit

↓

Hitung Harga Jual

↓

Download Laporan

---

# 11. Technology Stack

## Frontend

* Next.js
* Tailwind CSS

## Backend

* Supabase

## Database

* PostgreSQL

## Authentication

* Supabase Auth

## Hosting

* Vercel Free Tier

## Design

* Figma Free

## Source Control

* GitHub

---

# 12. Development Roadmap

## Sprint 1

Authentication

* Register
* Login
* Logout

Durasi: 3 Hari

---

## Sprint 2

Financial Module

* Pemasukan
* Pengeluaran

Durasi: 5 Hari

---

## Sprint 3

Dashboard

* Omzet
* Profit
* Grafik

Durasi: 3 Hari

---

## Sprint 4

Price Calculator

* Kalkulator Harga Jual

Durasi: 2 Hari

---

## Sprint 5

Reporting

* Export PDF
* Laporan Bulanan

Durasi: 3 Hari

---

# 13. Success Metrics

## KPI

* 100 UMKM Terdaftar
* 50 Pengguna Aktif Bulanan
* 1.000 Transaksi Tercatat
* Retention Rate > 60%

---

# 14. Future Monetization

## Free

* Dashboard
* Catatan Keuangan
* Kalkulator Harga Jual

## Pro (Rp29.000/Bulan)

* Export PDF
* Multi User
* Multi Cabang
* Analitik Bisnis

---

# Conclusion

UMKM Growth Hub adalah SaaS berbasis web yang membantu UMKM mengelola keuangan, menghitung harga jual, dan memantau perkembangan bisnis melalui dashboard sederhana. Produk dapat dibangun menggunakan layanan free-tier sehingga biaya pengembangan awal dapat ditekan hingga Rp0.
