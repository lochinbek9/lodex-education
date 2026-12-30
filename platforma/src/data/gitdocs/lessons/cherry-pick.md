Sizga boshqa branch'dagi **bitta** commit kerak, qolganlari emas. Merge hammasini olib keladi, rebase butun branch'ni ko'chiradi. **`git cherry-pick`** esa tanlangan commit'ning o'zgarishini olib, siz turgan joyga yangi commit qilib qo'yadi.

## Bitta commit'ni ko'chirish

Yetkazish branch'ida ish hali tugamagan, lekin unda telefon raqami tuzatilgan. Tuzatish saytga bugun kerak:

```git run
@sayt
@ git switch -c yetkazish
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish: qoralama"
@ sed -i 's/71 200 00 00/71 200 11 22/' index.html
@ git commit -am "Telefon raqami tuzatildi"
@ echo "Yunusobod" >> yetkazish.txt
@ git commit -am "Yetkazish: davomi"
@ git switch main
git log --oneline main..yetkazish
git cherry-pick yetkazish~1
git log --oneline --graph --all -6
cat index.html
ls
```

`main` ga faqat telefon tuzatildi, `yetkazish.txt` kelmadi. Buyruqqa odatda `log` dan ko'chirilgan hash yoziladi, `yetkazish~1` ham shu commit'ning manzili.

Chizmaga qarang: endi bir xil xabarli **ikki** commit bor, hash'lari boshqa. Cherry-pick commit'ni ko'chirmaydi, uning **o'zgarishini takrorlaydi**. Muallif va sana saqlanadi, hash esa yangi, chunki otasi boshqa.

## Keyin branch birlashtirilsa

Bir xil o'zgarish ikki tomonda ham bor. Git buni tushunadi, satr ikki marta yozilmaydi:

```git run
@sayt
@ git switch -c yetkazish
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish: qoralama"
@ sed -i 's/71 200 00 00/71 200 11 22/' index.html
@ git commit -am "Telefon raqami tuzatildi"
@ git switch main
git cherry-pick yetkazish
git merge --no-edit yetkazish
cat index.html
git log --oneline --graph -5
```

Tarixda bitta ish ikki marta ko'rinib qoladi, xolos. Bu yerda `cherry-pick yetkazish` — «`yetkazish` branch'ining **oxirgi** commit'i», butun branch emas.

## Bir nechta commit

```git
git cherry-pick a1b2c3d e4f5a6b     # ikkitasi, yozilgan tartibda
git cherry-pick a1b2c3d..e4f5a6b    # oraliq: birinchisi KIRMAYDI
git cherry-pick a1b2c3d^..e4f5a6b   # oraliq: birinchisi ham kiradi
```

| Bayroq | Nima qiladi |
| --- | --- |
| `-n` | O'zgarishni olib keladi, lekin commit qilmaydi |
| `-e` | Xabarni o'zgartirish uchun muharrir ochadi |
| `-x` | Xabarga «(cherry picked from commit …)» qo'shadi, qayerdan kelgani bilinadi |

`-x` umumiy branch'lar orasida ko'chirganda foydali: masalan, `main` dagi tuzatishni eski `1.x` versiyasiga olib o'tganda. O'zingizning shaxsiy branch'ingizdan olsangiz kerak emas: u branch o'chgach, xabardagi hash hech qayerga olib bormaydi.

```git run
@sayt
@ git switch -c 1.x HEAD~2
@ git switch main
@ sed -i 's/green/darkgreen/' uslub.css
@ git commit -am "Sarlavha rangi tuzatildi"
git switch 1.x
git cherry-pick -x main
git show --stat
```

## Adashib boshqa branch'da qilingan commit

Cherry-pick'ning eng ko'p uchraydigan ishi. Commit `main` ga tushib qoldi, aslida `aksiya` da bo'lishi kerak edi:

```git run
@sayt
@ git switch -c aksiya
@ echo "Juma kuni 10% chegirma" > aksiya.txt
@ git add .
@ git commit -m "Aksiya matni"
@ git switch main
@ echo "Shanba kuni 5% chegirma" > shanba.txt
@ git add .
@ git commit -m "Shanba aksiyasi"
git switch aksiya
git cherry-pick main
git switch main
git reset --hard HEAD~1
git log --oneline --graph --all -4
```

Tartib muhim: avval to'g'ri joyga ko'chiriladi, keyin noto'g'ri joydan olib tashlanadi. `reset --hard` faqat commit hali serverga yuborilmagan bo'lsa ishlatiladi, yuborilgan bo'lsa [revert](/git/revert).

## Konflikt

Commit suyangan satr bu yerda boshqacha bo'lsa, Git to'xtaydi:

```git run error
@sayt
@ git switch -c narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git cherry-pick narx
git status
nano menyu.txt
| Osh 42000
| Manti 28000
| Choy 5000
git add menyu.txt
git cherry-pick --continue --no-edit
git log --oneline -3
```

| Buyruq | Qachon |
| --- | --- |
| `git cherry-pick --continue` | Konflikt hal qilindi |
| `git cherry-pick --skip` | Bu commit kerak emas ekan |
| `git cherry-pick --abort` | Hammasini boshlang'ich holatga qaytarish |

`--no-edit` bo'lmasa, Git xabarni tasdiqlash uchun muharrir ochadi.

«The previous cherry-pick is now empty» chiqsa, bu xato emas: o'sha o'zgarish bu yerda allaqachon bor. `--skip` yozing.

## Qachon ishlatilmaydi

Cherry-pick — istisno holat uchun asbob. Agar har hafta bir branch'dan ikkinchisiga o'nta commit ko'chirayotgan bo'lsangiz, tartibning o'zida muammo bor: branch'lar juda uzoq yashayapti yoki bitta branch'da aralash ish qilinyapti. Butun branch kerak bo'lsa, [merge](/git/merge) yoki [rebase](/git/rebase).

## Ko'p uchraydigan xatolar

- **Oraliqda birinchi commit'ni yo'qotish.** `A..B` ga `A` kirmaydi. `A^..B` yozing.
- **Commit suyangan oldingi commit'ni olmaslik.** Funksiyani ishlatadigan commit keldi, funksiyani yaratgani qoldi. Konflikt chiqmasligi ham mumkin, lekin kod ishlamaydi. Ko'chirgandan keyin albatta tekshiring.
- **Qaysi branch'da turganini unutish.** Cherry-pick **siz turgan** joyga qo'shadi. Avval `git switch`, keyin ko'chirish.

## Xulosa

- `git cherry-pick HASH` bitta commit'ning o'zgarishini turgan branch'ingizga yangi commit qilib qo'shadi.
- Asl commit joyida qoladi, yangisining hash'i boshqa.
- Konfliktda: to'g'rilash, `git add`, `--continue`; voz kechish `--abort`.
- Butun branch kerak bo'lsa, merge yoki rebase to'g'riroq.

--- task
`buyurtma` branch'ida uchta commit bor. Ulardan faqat **«Ish vaqti tuzatildi»** `main` ga kerak. Uni `main` ga olib o'ting. Buyurtma sahifasi `main` ga tushmasin, `buyurtma` branch'i o'zgarmasin.
--- setup
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ sed -i 's/22:00/23:00/' index.html
@ git commit -am "Ish vaqti tuzatildi"
@ echo "<form></form>" >> buyurtma.html
@ git commit -am "Buyurtma formasi qo'shildi"
--- checks
teng buyurtma BOSH:buyurtma :: buyurtma branch'i o'zgarib ketgan. Ko'chirishdan oldin main ga o'tish kerak edi.
commit main index.html ~ dan 23:00 :: main'da ish vaqti hali eski.
commit main buyurtma.html yoq :: main'ga buyurtma sahifasi ham tushib qolgan: faqat bitta commit kerak edi.
xabar main ~ ^Ish vaqti tuzatildi$ :: main'ning oxirgi commit'i «Ish vaqti tuzatildi» bo'lishi kerak.
teng main~1 BOSH:main :: main'ga bittadan ortiq commit qo'shilgan.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Avval kerakli commit hash'ini toping: `git log --oneline main..buyurtma`. Keyin `main` ga o'ting.
- `git switch main`, `git cherry-pick HASH`. Hash o'rnida `buyurtma~1` ham bo'ladi.
--- solution
git log --oneline main..buyurtma
git switch main
git cherry-pick buyurtma~1
git log --oneline --graph --all
--- wrong
git switch main
git merge buyurtma
-
git switch main
git cherry-pick buyurtma
-
git cherry-pick buyurtma~1
-
git switch main
git cherry-pick main..buyurtma

--- task
Siz ikkita commit'ni adashib `main` da qildingiz: `Aksiya matni` va `Aksiya sanasi`. Ular `aksiya` branch'ida bo'lishi kerak edi. Bu branch allaqachon bor va unda bitta commit turibdi. Serverga hali hech narsa yuborilmagan.

- Ikkala commit'ni `aksiya` ga ko'chiring, tartibi saqlansin.
- `main` dan ularni olib tashlang.
--- setup
@onlayn
@ git switch -c aksiya
@ echo "body { margin: 0; }" >> uslub.css
@ git commit -am "Aksiya uslubi"
@ git switch main
@ echo "Juma kuni 10% chegirma" > aksiya.txt
@ git add .
@ git commit -m "Aksiya matni"
@ echo "1-martgacha" >> aksiya.txt
@ git commit -am "Aksiya sanasi"
--- checks
commit aksiya aksiya.txt ~ ^1-martgacha$ :: aksiya branch'ida ikkala commit ham bo'lishi kerak.
xabar aksiya ~ ^Aksiya sanasi$ :: aksiya'ning oxirgi commit'i «Aksiya sanasi» bo'lishi kerak.
xabar aksiya~1 ~ ^Aksiya matni$ :: Tartib saqlanmagan: avval «Aksiya matni», keyin «Aksiya sanasi».
teng aksiya~2 BOSH:aksiya :: aksiya branch'ida ortiqcha commit bor yoki eskisi yo'qolgan.
teng main server:main :: main hali serverdagi holatiga qaytmagan.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git switch aksiya`, keyin `git cherry-pick main~1 main`.
- `git switch main` va `git reset --hard origin/main`.
--- solution
git switch aksiya
git cherry-pick main~1 main
git switch main
git reset --hard origin/main
git log --oneline --graph --all
--- alt
git switch aksiya
git cherry-pick origin/main..main
git switch main
git reset --hard HEAD~2
--- wrong
git switch aksiya
git cherry-pick main
-
git switch aksiya
git cherry-pick main~1 main
-
git switch aksiya
git merge --no-edit main
git switch main
git reset --hard origin/main
-
git switch aksiya
git cherry-pick main~1..main
git switch main
git reset --hard origin/main
