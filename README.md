# بُشرى (Bushra) — منصة صحة المرأة والطفل

منصة ويب تقدمية (PWA) ثنائية اللغة (العربية أولاً + الإنجليزية) لصحة المرأة والطفل في سلطنة عُمان، تعمل **كموقع ثابت بالكامل** بدون خادم خلفي وبدون أي مفاتيح API، مع حفظ كافة البيانات الشخصية والصحية محلياً على جهاز المستخدم فقط (IndexedDB).

## التشغيل المحلي (Local Development)

```bash
npm install
npm run dev
```

## التحقق والبناء الثابت (Lint, Test & Static Build)

```bash
npm run lint
npm test
npm run build
```

ينتج عن البناء مجلد `dist/` قابل للنشر على أي استضافة ثابتة (Cloudflare Pages أو خادم ذاتي خلف Cloudflare Tunnel).
