# Lodex Education

Sun'iy intellekt, dasturlash va robototexnikani o'zbek tilida, brauzerda o'rganish uchun loyiha.

Platforma uch yo'nalishga bo'lingan (`platforma/src/data/tracks.js`): AI, Dasturlash, Robototexnika. Har bir kurs `track` maydoni orqali o'z yo'nalishiga tushadi.

| Papka | Nima | Ishga tushirish |
| --- | --- | --- |
| [`platforma/`](platforma/) | Veb-platforma: kurslar, darslar, kabinet, sertifikat (Vite + React) | `cd platforma && npm install && npm run dev` |
| [`simulyator/`](simulyator/) | 3D robot simulyatori: bloklar, Python, 4 ta datchik va 8 ta maydon | `python3 -m http.server 8765 --directory simulyator` |
| [`qollanma/`](qollanma/) | Mentorlar uchun 1–8-sinflar bo'yicha metodik qo'llanma (204 dars) | `python3 -m http.server 8766` va `/qollanma/` |

Platformadagi `/python` — "Python darslik": 56 ta mavzu (asoslardan algoritmlar, SQL, FastAPI va ishga tayyorgarlikkacha), brauzerda ishlaydigan misollar va mashqlar. Darslar `platforma/src/data/pydocs/lessons/` da, tekshiruv: `npm run test:docs`. Mavzular bog'liqligi `requires.js` da, bo'lim testlari (98 ta savol) `quiz/<bo'lim>.md` da: `test:docs` ularni ham tekshiradi. Asoslar va Yuqori daraja mavzulari tartibi [learnpython.org](https://www.learnpython.org/) (Apache 2.0) dan olingan, matn va mashqlar qaytadan yozilgan.

AI kursi `platforma/src/data/ai/` da, Python kursi bilan bir xil formatda (`npm run test:python` ikkalasini tekshiradi, numpy va scikit-learn kerak). Yangi modul qo'shish uchun `mN.md` yozish kifoya. `index.js` ga `upcoming` ro'yxati qo'shilsa, unda modul bor ekan kursda "Tez kunda" ko'rinadi va sertifikat berilmaydi.

Platforma dev rejimda va build'da simulyator hamda qo'llanmani o'z ichiga oladi: `http://localhost:5173/simulyator/` va `http://localhost:5173/qollanma/`.

## AI ustoz

"Python darslik"dagi "AI ustoz" oynasi, "Xatoni tushuntir", "Kodni tushuntir", "Yo'l ko'rsat" tugmalari va Word kursidagi "AI ustozdan so'rash" NeuronAI, Google Gemini yoki Claude API orqali ishlaydi (kalitlardan shu tartibda birinchisi). Brauzer `/api/ai` ga murojaat qiladi (`api/ai.mjs` -> `platforma/server/`), API kalit faqat serverda turadi. Kalit bo'lmasa, tugmalar ko'rinmaydi, qolgan sayt o'zgarishsiz ishlaydi.

- Kompyuterda: `platforma/.env.local` ga `NEURONAI_API_KEY` (yoki `GOOGLE_GEMINI_KEY`, `ANTHROPIC_API_KEY`) ni yozing va dev-serverni qayta ishga tushiring.
- Vercel'da: `NEURONAI_API_KEY` yetarli. Sayt uchun alohida kalit oching va unga albatta sarf chegarasi qo'ying: Redis'siz sayt limitlari taxminiy, pulni kalit chegarasi himoya qiladi. Marketplace'dan Upstash Redis ulansa, limitlar aniq hisoblanadi. Gemini va Claude kalitlari Vercel'da faqat Redis bilan ishlaydi.
- Limitlar: `AI_DAILY_PER_USER` (20), `AI_DAILY_PER_IP` (100), `AI_DAILY_TOTAL` (300), `AI_MONTHLY_SOM` (NeuronAI uchun, 50000), `AI_MONTHLY_USD` (qolganlari uchun, 20). `AI_OFF=1` hammasini o'chiradi. Tekshiruv: `npm run test:ai` (soxta server bilan, pul sarflanmaydi).

## Deploy

`platforma/` dan statik sayt yig'iladi:

```bash
cd platforma && npm install && npm run build
```

`platforma/dist/` papkasi istalgan statik hostingga joylanadi. Bunda AI yordamchi ishlamaydi, u Vercel funksiyasini talab qiladi. Vercel uchun qo'shimcha sozlash kerak emas: repo ildizidagi `vercel.json` platformani o'rnatadi, build qiladi, `platforma/dist` ni beradi va SPA marshrutlarini sozlaydi (Vercel'da Root Directory bo'sh — repo ildizi — qoladi).

Build oxirida `platforma/seo.js` har bir ochiq sahifa uchun sarlavha va tavsifli HTML, `robots.txt` va `sitemap.xml` yozadi. Domen o'zgarsa, `platforma/src/config.js` dagi `SITE_URL` ni hamda `simulyator/index.html` va `qollanma/index.html` dagi `og:image` manzilini yangilang.
