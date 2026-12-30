## jamoa-tartibi

GitHub Flow'da `main` qanday holatda turishi kerak?
+ Istalgan payt nashr qilsa bo'ladigan
- Faqat hafta oxirida ishlaydigan
- Hamma tugallanmagan sinov kodlarini ham saqlaydigan
- `develop` dan bir versiya orqada
> Har ish qisqa branch'da qilinadi va PR orqali tayyor holda qaytadi.

## jamoa-tartibi

Siz `yetkazish` branch'idasiz, ishingiz yarim. Saytda shoshilinch xato chiqdi. Tuzatish branch'i qayerdan ochiladi?
+ `origin/main` dan
- `yetkazish` dan
- Oxirgi stash'dan
- Yangi klondan
> `yetkazish` dan ochilsa, tuzatish bilan birga yarim tayyor ish ham saytga chiqadi.

## rebase-i

`git rebase -i HEAD~3` ochgan ro'yxatda eng tepada qaysi commit turadi?
+ Uchtasining eng eskisi
- Uchtasining eng yangisi
- Eng ko'p fayl o'zgartirgani
- Hash'i alifboda birinchi kelgani
> Ro'yxat bajarilish tartibida, `git log` esa aksincha.

## rebase-i

Ro'yxatning birinchi satriga `fixup` yozdingiz. Nima bo'ladi?
+ Xato: qo'shiladigan oldingi commit yo'q
- Commit o'zidan keyingi satrdagi commit'ga qo'shiladi
- Commit tashlab yuboriladi
- Xabar uchun muharrir ochiladi
> `squash` va `fixup` yuqoridagi satrga qo'shiladi.

## rebase-i

Commit'ning o'zgarishi qolsin, faqat xabari almashsin. Qaysi so'z?
+ `reword`
- `edit`
- `squash`
- `pick` va yonidagi matnni o'zgartirish
> `pick` yonidagi matn faqat eslatma, uni o'zgartirish hech narsa bermaydi.

## cherry-pick

`git cherry-pick narx` nima qiladi (`narx` — branch)?
+ `narx` ning oxirgi commit'ini turgan branch'ga takrorlaydi
- `narx` dagi hamma commit'ni ko'chiradi
- `narx` ni o'chirib, commit'larini oladi
- `narx` ga joriy commit'ni qo'shadi
> Branch nomi bu yerda bitta commit'ning manzili.

## cherry-pick

`git cherry-pick A..B` da `A` commit'i:
+ Kirmaydi
- Kiradi, birinchi bo'lib
- Kiradi, oxirida
- Faqat konflikt bo'lsa kiradi
> `A` ham kerak bo'lsa: `A^..B`.

## teg

`v1.4.2` dan keyin yangi sahifa qo'shildi, eskilari o'zgarmadi. Keyingi raqam:
+ `v1.5.0`
- `v1.4.3`
- `v1.5.2`
- `v2.0.0`
> Yangi imkoniyat o'rtadagi raqamni oshiradi, o'ngdagisi nolga tushadi.

## teg

`git tag -a v1.0.0 -m "Nashr"` va `git push` qildingiz, GitHub'da teg yo'q. Sabab:
+ `git push` teglarni o'zicha yubormaydi
- Izohli teg serverda saqlanmaydi
- Teg yarim soatdan keyin ko'rinadi
- Avval `git commit` qilish kerak edi
> `git push origin v1.0.0` yoki `git push --follow-tags`.

## bisect

1000 ta commit ichidan xatoni kiritganini `bisect` bilan topishga taxminan nechta tekshirish kerak?
+ 10
- 32
- 100
- 500
> Har qadamda oraliq ikki baravar qisqaradi: 2 ning 10-darajasi 1024.

## bisect

`git bisect run BUYRUQ` da buyruq 1 kodi bilan tugadi. Git buni qanday tushunadi?
+ Bu commit yomon
- Bu commit yaxshi
- Tekshirib bo'lmadi, o'tkazib yubor
- Qidiruv tugadi
> 0 — yaxshi, 125 — o'tkazib yuborish, 1–127 dagi boshqalari — yomon.

## sirqqan-kalit

API kalit ochiq repozitoriyga chiqib ketdi. Birinchi ish:
+ Kalitni bekor qilib, yangisini olish
- `git push --force` bilan commit'ni o'chirish
- Repozitoriyni yopiq qilish
- `.gitignore` ga `.env` qo'shib, yangi commit qilish
> Nusxa olingan bo'lishi mumkin. Faqat bekor qilingan kalit xavfsiz.

## sirqqan-kalit

`.env` allaqachon commit qilingan. `.gitignore` ga `.env` qo'shsangiz:
+ Git uni kuzatishda davom etadi
- U keyingi commit'da o'chadi
- U butun tarixdan yo'qoladi
- U faqat serverdan o'chadi
> Kuzatuvdan `git rm --cached .env` chiqaradi, tarixda esa baribir qoladi.

## github-actions

Workflow fayli qaysi papkada turadi?
+ `.github/workflows/`
- `.github/workflow/`
- `.git/hooks/`
- `actions/`
> Oxiridagi `s` tushib qolsa, GitHub faylni ko'rmaydi va xato ham bermaydi.

## github-actions

Birinchi qadam odatda `actions/checkout`. Nega?
+ Kompyuter bo'sh, kod hali unda yo'q
- U testlarni ishga tushirib, natijasini PR'ga yozadi
- Usiz `main` ga push qilib bo'lmaydi
- U maxfiy kalitlarni ochadi
> Har ish toza kompyuterda boshlanadi.

## ichkaridan

Commit obyektida nima saqlanadi?
+ Tree, ota commit, muallif va xabar
- Oldingi commit'dan farq (diff)
- Faqat o'zgargan fayllar nomi
- Branch nomi va uning tarixi
> Farq har safar ikki suratni solishtirib hisoblanadi.

## ichkaridan

Bitta papkada mazmuni bir xil ikki fayl bor. Git nechta blob saqlaydi?
+ Bitta
- Ikkita
- Hech qancha, faqat tree
- Fayl hajmiga bog'liq
> Hash mazmundan hisoblanadi, nomlar tree'da turadi.
