# Lug‘at frontend

Bu papkada React va TypeScript’da yozilgan kirish oynasi, lug‘at va foydalanuvchining shaxsiy so‘z ro‘yxatlari joylashgan.

## Ishga tushirish

Loyiha asosiy papkasida paketlarni bir marta o‘rnating:

```bash
pnpm install
```

Birinchi terminalda backendni ishga tushiring:

```bash
pnpm run start:dev:api
```

Ikkinchi terminalda frontendni ishga tushiring:

```bash
pnpm run watch:frontend
```

Brauzerda `http://localhost:5173` manzilini oching. Ishlab chiqarish uchun `pnpm run build` buyrug‘i frontendni yig‘adi, `pnpm start:prod` esa uni backend orqali `http://localhost:3000` manzilida ko‘rsatadi.

## Shaxsiy so‘z ro‘yxatlari

- `GET` va `POST /api/v1/word-list-categories` — foydalanuvchining ro‘yxat turlarini ko‘rish va yaratish
- `DELETE /api/v1/word-list-categories/:id` — ro‘yxat turini o‘chirish
- `GET` va `POST /api/v1/word-lists` — shaxsiy ro‘yxatlarni ko‘rish va yaratish
- `GET`, `PATCH` va `DELETE /api/v1/word-lists/:id` — bitta ro‘yxatni ko‘rish, o‘zgartirish va o‘chirish
- `POST /api/v1/word-lists/:id/items` — mavjud so‘zni ro‘yxatga qo‘shish
- `DELETE /api/v1/word-lists/:id/items/:wordId` — so‘zni ro‘yxatdan olib tashlash

Ro‘yxatlar va ro‘yxat turlari tizimga kirgan foydalanuvchiga tegishli bo‘ladi. Kirish uchun loyiha administratori bergan foydalanuvchi nomi va paroldan foydalaning.
