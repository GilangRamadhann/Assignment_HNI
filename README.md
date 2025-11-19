## Mini Ecommerce – Fullstack Assessment HPAI

Project ini dibuat untuk memenuhi seluruh requirement Assessment Fullstack Developer.
Teknologi yang digunakan:

Backend: NodeJS (Express + Prisma ORM + JWT)
Frontend: NextJS
Database: SQLite (Prisma)
Auth: JWT Authorization (Bearer Token)
Docker: Backend Dockerized
Unit Test: Jest + Supertest

## 📌 Fitur API (Backend)

1. Login (JWT)

POST /api/auth/login
Login menggunakan email & password, mengembalikan JWT token.

2. Daftar Produk + Pagination

GET /api/products?page=1&limit=5

3. Tambah ke Keranjang

POST /api/cart

4. Daftar Keranjang

GET /api/cart

5. Hapus Item Keranjang

DELETE /api/cart/:id

Semua endpoint (kecuali login) wajib memakai Bearer Token.

## 📌 Fitur Frontend

1. Halaman Login

Form login modern & responsif

Menyimpan JWT ke localStorage

Redirect ke produk setelah login

2. Halaman Produk

Menampilkan daftar produk

Pagination

Tombol “Tambah ke Keranjang”

3. Halaman Keranjang

Tabel ringkas & bersih

Subtotal + total belanja

Tombol “Hapus”

## 📌 Akun Demo

Email: gilang@admin.com
Password: password123

## 📌 Cara Menjalankan Backend

cd backend
npm install
npx prisma migrate dev
node prisma/seed.js
npm run dev

Backend berjalan di:

http://localhost:3001

## 📌 Cara Menjalankan Frontend

cd frontend
npm install
npm run dev

Buka:

http://localhost:3000

## 📌 Menjalankan via Docker (Backend)

cd backend
docker-compose up --build -d

## 📌 Unit Test

cd backend
npm test

Tampilan Login
![Alt text](image.png)

Tampilan Product
![Alt text](image-1.png)

Tampilan Halaman Keranjang
![Alt text](image-2.png)
