# app-one

اولین اپ محصول — Next.js (App Router, TypeScript).

## نقش این ریپو

- اپ با `basePath` و `assetPrefix` یکتا: **`/app-one`**
- صفحه‌ی «لیست نوت‌بوک» که داده را از API می‌گیرد
- دکمه‌ای که با `<a href>` به `/app-two?from=app-one&id=5` می‌رود
  (ناوبری بین zoneها با لینک عادی، نه `next/link`)
- استفاده از پکیج `shared/core` برای fetch و گارد ۴۰۱ — بدون کد تکراری
- `Dockerfile` با `output: 'standalone'` + workflow ساده‌ی GitHub Actions
  (build → push به ghcr.io → deploy فقط همان کانتینر)

## چرا جدا؟

برنامه‌نویس این ریپو فقط سورس همین اپ را می‌بیند؛ می‌تواند روت‌های خودش را آزاد بسازد.
تغییر و build فقط خودش را deploy می‌کند، بقیه را نه.
