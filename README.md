# API Akademik (Express + TypeScript + Prisma + PostgreSQL)

API untuk mengelola **Mata Kuliah** dan **Mahasiswa** (relasi many-to-many lewat tabel pivot `kelas`).

## Teknologi
Express 4, TypeScript, Prisma 6, PostgreSQL, Zod (validasi), pnpm.

## Cara menjalankan
Prasyarat: Node.js (LTS), pnpm (`npm install -g pnpm`), PostgreSQL yang sedang jalan.

1. Salin `env.example` menjadi `.env`, lalu ganti `PASSWORD` dengan password PostgreSQL kamu.
2. Pasang dependency:
   ```
   pnpm install
   ```
   (Kalau pnpm menulis "Ignored build scripts", jalankan `pnpm approve-builds`, pilih semua, lalu `pnpm install` lagi.)
3. Buat database + tabel (database `akademik` dibuat otomatis oleh Prisma):
   ```
   pnpm prisma migrate dev --name init
   ```
4. Isi dummy data (2 mata kuliah, 5 mahasiswa):
   ```
   pnpm prisma db seed
   ```
5. Jalankan server:
   ```
   pnpm dev
   ```
   Server jalan di http://localhost:3000

## Tes di Postman
Import `Akademik_API.postman_collection.json` (10 request siap kirim). Urutan yang disarankan: POST, lalu GET, lalu PUT/DELETE.

## Endpoint
| Method | URL | Body (JSON) |
|---|---|---|
| POST | /mahasiswa | `{"nama":"Fani","nim":"00000000006"}` |
| GET | /mahasiswa | - |
| PUT | /mahasiswa/:id | `{"nama":"Fani Baru"}` (field boleh sebagian) |
| DELETE | /mahasiswa/:id | - |
| POST | /mahasiswa/:id/matakuliah | `{"matakuliahId":1,"tanggalKelas":"2026-12-22","jamKelas":"08:00"}` |
| POST | /matakuliah | `{"nama":"Basis Data","kode":"IMT01303303","namaDosen":"Siti","imageUrl":"https://picsum.photos/400"}` |
| GET | /matakuliah | - (mata kuliah + mahasiswa, tiap mahasiswa hanya sekali) |
| GET | /matakuliah/:id/jadwal | - (daftar tanggal & jam kelas) |
| PUT | /matakuliah/:id | field boleh sebagian |
| DELETE | /matakuliah/:id | - |

Kode status: 201 (dibuat), 204 (dihapus), 400 (input salah), 404 (tidak ditemukan), 409 (duplikat NIM / kode / jadwal).

## Struktur
```
prisma/schema.prisma   3 tabel: matakuliah, mahasiswa, kelas (pivot, FK ke keduanya)
prisma/seed.ts         dummy data
src/routes/            daftar URL
src/controllers/       baca request, validasi, kirim response
src/services/          query database (Prisma)
src/validations/       aturan input (Zod)
src/models/            bentuk response
src/middleware/        penanganan error
```
