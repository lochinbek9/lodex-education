## clone

`git clone` va «Download ZIP» farqi:
+ Clone butun tarix va server manzilini ham beradi
- ZIP tezroq yangilanadi
- Clone faqat oxirgi fayllarni oladi, ZIP esa hamma commit'larni
- Farqi faqat papka nomida
> ZIP ichida `.git` yo'q: tarix ham, yuborish imkoni ham bo'lmaydi.

## clone

`git remote add origin ...` yozdingiz, javob `remote origin already exists`. Manzilni almashtirish uchun:
+ `git remote set-url origin MANZIL`
- `git clone MANZIL` ni shu papkada qayta yozish
- `git push --force MANZIL`
- `git init`
> `add` yangi nom qo'shadi, `set-url` borining manzilini o'zgartiradi.

## push

Faylni o'zgartirib, darhol `git push` yozdingiz. GitHub'da o'zgarish yo'q. Nega?
+ O'zgarish commit qilinmagan
- GitHub yangilanishi uchun bir soat kerak
- Fayl avval `git pull` qilinishi shart
- Push faqat yangi fayllarni yuboradi, o'zgarganlarini emas
> Push faqat commit'larni yuboradi. `Everything up-to-date` shuni bildiradi.

## push

`git push -u origin main` dagi `-u` nima beradi?
+ Branch'ni serverdagisi bilan bog'laydi, keyin `git push` ning o'zi yetadi
- Serverdagi begona commit'larni o'chirib, sizniki bilan almashtiradi
- Hamma branch'larni yuboradi
- Fayllarni siqadi
> Har branch uchun bir marta yetadi.

## pull

`git fetch` dan keyin papkangizdagi fayllar:
+ O'zgarmaydi
- Serverdagi holatga keladi
- O'chib, qayta yuklanadi
- Faqat konflikt bo'lsa o'zgaradi
> Fetch faqat `origin/...` belgilarini yangilaydi. Fayllarni pull yoki merge o'zgartiradi.

## pull

`git status` «up to date with 'origin/main'» dedi. Bu nimani bildiradi?
+ Serverni oxirgi marta ko'rganingizdan farq yo'q
- Hozir serverda hech qanday yangilik yo'qligi aniq
- Hamkasblar bugun ishlamagan
- Internet ulangan
> `origin/main` — xotira. Haqiqiy holatni bilish uchun avval `git fetch`.

## rad-etilgan-push

Push `(fetch first)` bilan rad etildi. Birinchi qadam:
+ `git pull` bilan serverdagi commit'larni olish
- `git push --force` bilan qayta urinish
- Repozitoriyni o'chirib, qayta clone qilish
- `git reset --hard` qilib, ishni noldan boshlash
> Serverda sizda yo'q ish bor. Avval oling, keyin yuboring.

## rad-etilgan-push

`--force-with-lease` oddiy `--force` dan nimasi bilan yaxshi?
+ Server siz ko'rgandan beri o'zgargan bo'lsa, to'xtaydi
- Tezroq ishlaydi
- Konfliktlarni o'zi hal qiladi
- Eski commit'larni serverda arxivlab qo'yadi
> Shu sababli hamkasb qo'shgan commit bexosdan o'chib ketmaydi.
