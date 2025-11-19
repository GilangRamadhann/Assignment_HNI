# Frontend Mini Ecommerce - HPAI

Frontend sederhana (Next.js) untuk assignment Fullstack Developer HPAI.

## Halaman

- `/login` : Halaman login (mengambil token dari API)
- `/products` : Daftar produk + tombol tambah ke keranjang
- `/cart` : Daftar keranjang dan tombol hapus item

## Menjalankan Secara Lokal

1. Masuk ke folder frontend:

```bash
cd frontend
```

2. Install dependency:

```bash
npm install
```

3. Pastikan backend sudah berjalan di `http://localhost:3001`.

4. Jalankan aplikasi:

```bash
npm run dev
```

Buka `http://localhost:3000` di browser.

## Konfigurasi API

Secara default, frontend akan mengarah ke:

```text
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Anda bisa mengganti dengan membuat file `.env.local`:

```text
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```
