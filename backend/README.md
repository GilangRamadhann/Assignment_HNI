## Teknologi

- Node.js + Express
- SQLite + Prisma ORM
- JWT Authentication
- Jest + Supertest (Unit test)
- Docker (untuk menjalankan API di container)

## Menjalankan Secara Lokal

1. Masuk ke folder backend:

```bash
cd backend
```

2. Buat file `.env` dari `.env.example`:

```bash
cp .env.example .env
# di Windows bisa pakai: copy .env.example .env
```

3. Install dependency:

```bash
npm install
```

4. Jalankan migrate + generate Prisma:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. Jalankan seed data (membuat user demo dan produk contoh):

```bash
node prisma/seed.js
```

6. Jalankan server:

```bash
npm run dev
```

API akan berjalan di `http://localhost:3001`.

Akun demo:

- Email: `gilang@admin.com`
- Password: `password123`

## Endpoint Utama

- `POST /api/auth/login`
- `GET /api/products?page=1&limit=10`
- `POST /api/cart`
- `GET /api/cart`
- `DELETE /api/cart/:id`

Semua endpoint kecuali login wajib menggunakan header:

```text
Authorization: Bearer <token>
```

## Menjalankan dengan Docker

Tersedia `docker-compose.yml` sederhana
yang akan membangun image API dan menjalankannya di container.

```bash
cd backend
docker compose up --build
```
