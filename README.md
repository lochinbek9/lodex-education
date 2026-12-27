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

## Deploy

`platforma/` dan statik sayt yig'iladi:

```bash
cd platforma && npm install && npm run build
```

`platforma/dist/` papkasi istalgan statik hostingga joylanadi. Vercel uchun qo'shimcha sozlash kerak emas: repo ildizidagi `vercel.json` platformani o'rnatadi, build qiladi, `platforma/dist` ni beradi va SPA marshrutlarini sozlaydi (Vercel'da Root Directory bo'sh — repo ildizi — qoladi).

Build oxirida `platforma/seo.js` har bir ochiq sahifa uchun sarlavha va tavsifli HTML, `robots.txt` va `sitemap.xml` yozadi. Domen o'zgarsa, `platforma/src/config.js` dagi `SITE_URL` ni hamda `simulyator/index.html` va `qollanma/index.html` dagi `og:image` manzilini yangilang.
