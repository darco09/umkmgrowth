# Technical Design Document (TDD)

# UMKM Growth Hub

## Version

1.0

## Product Type

Software as a Service (SaaS)

## Platform

Web Application

## Technology Stack

* Frontend : Next.js
* Styling : Tailwind CSS
* Backend : Supabase
* Database : PostgreSQL
* Authentication : Supabase Auth
* Hosting : Vercel
* Version Control : GitHub

---

# 1. System Architecture

## High Level Architecture

User Browser

↓

Next.js Frontend

↓

Supabase API

↓

PostgreSQL Database

---

## Architecture Description

Frontend bertanggung jawab untuk:

* Menampilkan antarmuka pengguna
* Mengelola state aplikasi
* Mengirim request ke backend

Backend bertanggung jawab untuk:

* Authentication
* CRUD Data
* Data Validation
* Database Access

Database bertanggung jawab untuk:

* Menyimpan data pengguna
* Menyimpan transaksi keuangan
* Menyimpan laporan bisnis

---

# 2. Folder Structure

```plaintext
src/
│
├── app/
│   ├── login/
│   ├── register/
│   ├── dashboard/
│   ├── income/
│   ├── expense/
│   ├── calculator/
│   └── reports/
│
├── components/
│   ├── Navbar
│   ├── Sidebar
│   ├── DashboardCard
│   ├── TransactionTable
│   └── Chart
│
├── lib/
│   ├── supabase.ts
│   └── utils.ts
│
├── hooks/
│
├── services/
│
└── types/
```

---

# 3. Database Design

## Table : users

| Column     | Type      |
| ---------- | --------- |
| id         | UUID      |
| name       | VARCHAR   |
| email      | VARCHAR   |
| created_at | TIMESTAMP |

### Purpose

Menyimpan data pengguna.

---

## Table : income

| Column           | Type      |
| ---------------- | --------- |
| id               | UUID      |
| user_id          | UUID      |
| amount           | DECIMAL   |
| category         | VARCHAR   |
| description      | TEXT      |
| transaction_date | DATE      |
| created_at       | TIMESTAMP |

### Purpose

Menyimpan data pemasukan.

---

## Table : expense

| Column           | Type      |
| ---------------- | --------- |
| id               | UUID      |
| user_id          | UUID      |
| amount           | DECIMAL   |
| category         | VARCHAR   |
| description      | TEXT      |
| transaction_date | DATE      |
| created_at       | TIMESTAMP |

### Purpose

Menyimpan data pengeluaran.

---

# 4. Entity Relationship Diagram

users

1

↓

income

users

1

↓

expense

Relationship:

users.id → income.user_id

users.id → expense.user_id

---

# 5. Authentication Design

## Register Flow

User

↓

Input Data

↓

Validation

↓

Supabase Auth

↓

Create Account

↓

Redirect Dashboard

---

## Login Flow

User

↓

Input Email & Password

↓

Supabase Auth

↓

Session Created

↓

Dashboard

---

# 6. Dashboard Module

## Purpose

Menampilkan kondisi bisnis secara ringkas.

## Data Sources

income

expense

## Calculation

Revenue

= SUM(income.amount)

Expense

= SUM(expense.amount)

Profit

= Revenue - Expense

Transaction Count

= Total Income + Expense Record

---

# 7. Income Module

## Features

* Create Income
* Read Income
* Update Income
* Delete Income

## Validation

Amount > 0

Category Required

Date Required

---

# 8. Expense Module

## Features

* Create Expense
* Read Expense
* Update Expense
* Delete Expense

## Validation

Amount > 0

Category Required

Date Required

---

# 9. Price Calculator Module

## Purpose

Menghitung harga jual produk.

## Formula

Cost Product
+
Operational Cost
================

Total Cost

Total Cost
+
Profit Margin
=============

Selling Price

---

## Input

| Field             | Type    |
| ----------------- | ------- |
| product_cost      | decimal |
| operational_cost  | decimal |
| margin_percentage | integer |

---

## Output

| Field            | Type    |
| ---------------- | ------- |
| total_cost       | decimal |
| selling_price    | decimal |
| estimated_profit | decimal |

---

# 10. Reports Module

## Features

Generate PDF Report

### Report Content

* Revenue
* Expense
* Profit
* Total Transaction

### Filter

* Daily
* Weekly
* Monthly

---

# 11. API Endpoints

## Authentication

### Register

POST

/api/auth/register

### Login

POST

/api/auth/login

### Logout

POST

/api/auth/logout

---

## Income

### Create

POST

/api/income

### Get All

GET

/api/income

### Update

PUT

/api/income/:id

### Delete

DELETE

/api/income/:id

---

## Expense

### Create

POST

/api/expense

### Get All

GET

/api/expense

### Update

PUT

/api/expense/:id

### Delete

DELETE

/api/expense/:id

---

# 12. Security Design

## Authentication

* JWT Session
* Supabase Auth

## Authorization

User hanya dapat mengakses datanya sendiri.

## Password

* Hashing menggunakan Supabase Auth

## Database Security

* Row Level Security (RLS)

---

# 13. Deployment Architecture

Developer

↓

GitHub Repository

↓

Vercel Deployment

↓

Production Environment

↓

User Access

---

# 14. Monitoring

## Metrics

* Login Success Rate
* API Response Time
* Monthly Active Users
* Error Rate

---

# 15. Non Functional Requirements

## Performance

Page Load < 3 Detik

## Availability

99% Uptime

## Scalability

Mendukung minimal 1.000 pengguna aktif

## Compatibility

* Chrome
* Firefox
* Edge
* Mobile Browser

---

# 16. Development Timeline

Week 1

* Authentication
* Database Setup

Week 2

* Income Module
* Expense Module

Week 3

* Dashboard

Week 4

* Price Calculator

Week 5

* Report Generator

Week 6

* Testing & Deployment

---

# Conclusion

UMKM Growth Hub dibangun menggunakan arsitektur modern berbasis Next.js, Supabase, dan PostgreSQL dengan biaya operasional awal Rp0 melalui penggunaan layanan free-tier. Sistem dirancang modular sehingga dapat dikembangkan menjadi platform manajemen bisnis UMKM yang lebih lengkap pada fase berikutnya.
