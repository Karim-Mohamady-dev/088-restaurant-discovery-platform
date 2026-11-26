# TableScout (تيبل سكاوت) — 088-restaurant-discovery-platform

مشروع تجريبي ضمن استوديو 100 مشروع ويب (الدفعة 17). منصة demo restaurant discovery platform ثنائية اللغة (العربية RTL والإنجليزية LTR) مع مبدّل لغة ظاهر وحفظ التفضيل في localStorage.

## المزايا
- بحث وتصفية حسب المطبخ والسعر والتقييم، مفضلات، تفاصيل مطعم، حجز طاولة يُحفظ محلياً.
- واجهة عربية وإنجليزية كاملة من ملفات `locales/en/common.json` و`locales/ar/common.json`.
- حالات تحميل وفراغ وخطأ، وتحقق من النماذج، وتصميم متجاوب من 320px إلى 1440px+.
- جميع البيانات تجريبية ومصنفة كعينات. لا توجد أسعار أو مراجعات حقيقية.

## التشغيل
```bash
npm install
npm run dev
npm run build
```

## التقنية
React + TypeScript + Vite + Tailwind CSS، وأيقونات Phosphor.
