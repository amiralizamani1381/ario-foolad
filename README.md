# آریو فولاد خاورمیانه

سایت و پنل مدیریت با Next.js (App Router)، TypeScript و Tailwind؛ دیتابیس MySQL.

## اجرا روی کامپیوتر
```bash
npm install
npm run build
npm start
```
برای ورود پنل (`/admin`) این سه مقدار را در `.env.local` بگذارید: `ADMIN_USER`، `ADMIN_PASS`، `SESSION_SECRET`.
بدون مشخصات دیتابیس، استوری‌ها و قیمت‌ها در پوشه‌ی `data/` ذخیره می‌شوند.

## روی هاست (Node.js نسخه‌ی ۲۰.۹ یا بالاتر و MySQL)
1. در cPanel با «MySQL Database Wizard» دیتابیس، کاربر و رمز بسازید.
2. `.env.example` را با نام `.env` کپی و پر کنید. جدول‌ها خودکار ساخته می‌شوند.
3. بعد از `npm run build`، پوشه‌ی `.next/standalone` را بالا ببرید و `public` و `.next/static` و `.env` را داخل همان جای خودشان کپی کنید.
4. در «Setup Node.js App» فایل شروع را `server.js` بگذارید.

این مراحل هنوز روی هاست واقعی آزمایش نشده‌اند.

## ساختار
- `src/app` صفحه‌ها و مسیرهای سرور
- `src/content` متن‌ها و داده‌ی اولیه، `src/config` تنظیمات و لینک‌ها
- `src/app/admin` پنل مدیریت؛ ادمین‌های جدید فقط توسط مدیرعامل ساخته می‌شوند
- `old-static` نسخه‌ی قبلی (برای مقایسه)
