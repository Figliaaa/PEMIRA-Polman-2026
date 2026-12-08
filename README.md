# PEMIRA KM POLMAN 2026

Sistem Pemungutan Suara Elektronik Terintegrasi untuk Pemilihan Raya (PEMIRA) KM POLMAN 2026, dilengkapi pemindaian QR Code KTM dan penyimpanan suara anonim berbasis SQLite.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: SQLite (`pemira.db`, WAL mode) dengan `better-sqlite3` & Drizzle ORM
- **QR Scanner**: `html5-qrcode`
- **Autentikasi Sesi Voting**: JWT (`jose`, HS256, masa berlaku 10 menit)

## Prasyarat

- Node.js & npm

## Cara Menjalankan

1. **Install dependensi**

   ```bash
   npm install
   ```

2. **Database**

   File database `pemira.db` sudah tersedia untuk uji coba. Jika ingin membuat ulang skema atau mengisi data awal secara manual:

   ```bash
   npx drizzle-kit push
   npx tsx src/db/seed.ts
   ```

   Data contoh pada `src/db/seed.ts`:
   - **DPT (`voters`)**: NIM `225443001` (Abdul Majid, `2AEC-1`), `225443008` (Farhan Maulana, `2AEC-1`)
   - **Paslon (`candidates`)**: No. 1 (Ahmad Fauzi & Siti Rahma), No. 2 (Budi Santoso & Dewi Lestari)

3. **Jalankan server development**

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) di browser.

   Jika mengakses kamera QR scanner dari perangkat lain di jaringan lokal, gunakan mode HTTPS:

   ```bash
   npm run dev:https
   ```

   Untuk menghentikan server di terminal, tekan `Ctrl + C`.

## Variabel Environment (Opsional)

- `JWT_SECRET`: Kunci rahasia untuk menandatangani token sesi voting (`src/lib/auth.ts`). Jika tidak diisi, aplikasi menggunakan nilai fallback bawaan untuk pengembangan lokal.

## Struktur Proyek

```text
src/
├── app/
│   ├── api/auth/qr-scan/route.ts  # Verifikasi QR/NIM ke DPT & buat token sesi
│   ├── globals.css                # Styling global & penyesuaian video scanner
│   ├── layout.tsx                 # Root layout aplikasi
│   └── page.tsx                   # Alur utama voting (SCAN → CONFIRM → VOTE → SUCCESS)
├── components/
│   └── QRScanner.ts               # Komponen pemindai QR KTM (html5-qrcode)
├── db/
│   ├── index.ts                   # Koneksi SQLite (WAL mode) & Drizzle ORM
│   ├── schema.ts                  # Skema tabel voters, candidates, dan votes (anonim)
│   └── seed.ts                    # Data awal paslon & contoh DPT
└── lib/
    └── auth.ts                    # Helper JWT sesi voting
```

## Skrip yang Tersedia

| Perintah | Deskripsi |
| --- | --- |
| `npm run dev` | Menjalankan server development (`next dev`) |
| `npm run dev:https` | Menjalankan server development dengan HTTPS di `0.0.0.0` |
| `npm run build` | Build aplikasi untuk produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan ESLint |
