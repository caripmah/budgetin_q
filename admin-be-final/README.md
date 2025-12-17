# Admin Dashboard Backend

Backend API menggunakan Express.js, Prisma ORM, dan MySQL.

## Setup

1. Install dependency:
```bash
npm install
```

2. Update `.env` dengan koneksi database.

3. Jalankan migrasi Prisma:
```bash
npx prisma migrate dev --name init
```

4. Jalankan server:
```bash
npm start
```