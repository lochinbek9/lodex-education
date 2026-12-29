## modul
Bitta modul besh faylda import qilingan. Uning tanasi necha marta bajariladi?
+ Bir marta, eksportlar hammaga umumiy
- Besh marta, har faylga alohida nusxa
- Bir marta, lekin har faylga eksport nusxasi beriladi
- Faqat eksporti ishlatilgan fayllar soniga teng
> Shuning uchun sozlamani bitta modulda saqlash mumkin.

## modul
`type="module"` skript haqida qaysi gap **noto'g'ri**?
+ Yuqori darajadagi o'zgaruvchilari `window` xossasiga aylanadi
- Doim qat'iy rejimda ishlaydi
- HTML to'liq o'qilgandan keyin bajariladi
- Yuqori darajasida `await` yozish mumkin
> Modulning o'z ko'rinish sohasi bor, nomlari tashqarida ko'rinmaydi.

## modul
`import { a } from "salom.js"` brauzerda (yig'uvchi va import xaritasisiz) nega ishlamaydi?
+ Yo'l `./`, `/` yoki to'liq manzil bilan boshlanishi kerak
- Kengaytma `.mjs` bo'lishi shart
- Jingalak qavs faqat `default` uchun yoziladi
- Import faqat funksiya ichida ishlaydi
> `"salom.js"` — «yalang'och» nom, to'g'risi `"./salom.js"`.

## export-import
`export default class User {}` ni qanday import qilinadi?
+ `import User from "./User.js"`
- `import { User } from "./User.js"`
- `import * as User from "./User.js"`
- `import default User from "./User.js"`
> Default import jingalak qavssiz, nomini import qilgan fayl tanlaydi.

## export-import
`export * from "./a.js"` nimani o'tkazmaydi?
+ `default` eksportni
- Funksiyalarni
- `let` bilan e'lon qilinganlarni
- `as` bilan qayta nomlanganlarni
> Uni alohida yozish kerak: `export { default } from "./a.js"`.

## export-import
Modul `export let son = 0` ni ichkarida 5 ga o'zgartirdi. Import qilgan fayl nimani ko'radi?
+ `5`, chunki import jonli bog'lanish
- `0`, chunki import qiymat nusxasi
- `undefined`, chunki `let` eksport qilinmaydi
- `5`, lekin faqat qayta import qilgandan keyin
> Import qilgan faylning o'zi esa `son` ga qiymat yoza olmaydi.

## dinamik-import
`import("./a.js")` nima qaytaradi?
+ Modul obyekti bilan tugaydigan promise
- Modulning `default` eksportini
- Modul obyektining o'zini
- Modul manzilini satr ko'rinishida
> `const { default: A, b } = await import("./a.js")`.

## dinamik-import
Qaysi holatda dinamik import eng o'rinli?
+ Kam ochiladigan bo'limga og'ir kutubxona kerak bo'lsa
- Hamma sahifada ishlaydigan yordamchi funksiyalar uchun
- Modulni ikki marta bajarish uchun
- Eksport nomini qisqartirish uchun
> Shunda uni ochmagan foydalanuvchi ortiqcha kod yuklamaydi.
