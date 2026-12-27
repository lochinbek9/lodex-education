# Lodex Education

Robototexnika va dasturlashni o'zbek tilida, brauzerda o'rganish uchun loyiha.

| Papka | Nima | Ishga tushirish |
| --- | --- | --- |
| [`platforma/`](platforma/) | Veb-platforma: kurslar, darslar, kabinet, sertifikat (Vite + React) | `cd platforma && npm install && npm run dev` |
| [`simulyator/`](simulyator/) | 3D robot simulyatori: bloklar, Python, 4 ta datchik va 8 ta maydon | `python3 -m http.server 8765 --directory simulyator` |
| [`qollanma/`](qollanma/) | Mentorlar uchun 1–8-sinflar bo'yicha metodik qo'llanma (204 dars) | `python3 -m http.server 8766` va `/qollanma/` |

Platformadagi `/python` — "Python darslik": 56 ta mavzu (asoslardan algoritmlar, SQL, FastAPI va ishga tayyorgarlikkacha), brauzerda ishlaydigan misollar va mashqlar. Darslar `platforma/src/data/pydocs/lessons/` da, tekshiruv: `npm run test:docs`. Mavzular bog'liqligi `requires.js` da, bo'lim testlari (98 ta savol) `quiz/<bo'lim>.md` da: `test:docs` ularni ham tekshiradi. Asoslar va Yuqori daraja mavzulari tartibi [learnpython.org](https://www.learnpython.org/) (Apache 2.0) dan olingan, matn va mashqlar qaytadan yozilgan.

Platforma dev rejimda va build'da simulyator hamda qo'llanmani o'z ichiga oladi: `http://localhost:5173/simulyator/` va `http://localhost:5173/qollanma/`.

## Deploy

`platforma/` dan statik sayt yig'iladi:

```bash
cd platforma && npm install && npm run build
```

`platforma/dist/` papkasi istalgan statik hostingga joylanadi. Vercel uchun qo'shimcha sozlash kerak emas: repo ildizidagi `vercel.json` platformani o'rnatadi, build qiladi, `platforma/dist` ni beradi va SPA marshrutlarini sozlaydi (Vercel'da Root Directory bo'sh — repo ildizi — qoladi).

Build oxirida `platforma/seo.js` har bir ochiq sahifa uchun sarlavha va tavsifli HTML, `robots.txt` va `sitemap.xml` yozadi. Domen o'zgarsa, `platforma/src/config.js` dagi `SITE_URL` ni hamda `simulyator/index.html` va `qollanma/index.html` dagi `og:image` manzilini yangilang.
