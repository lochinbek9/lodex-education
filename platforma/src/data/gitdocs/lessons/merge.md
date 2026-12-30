Branch'dagi ish tayyor, tekshirildi. Endi uni `main` ga qo'shish kerak. Buni **`git merge`** qiladi. Buyruq bitta, lekin tarix qanday turganiga qarab ikki xil natija beradi, ikkalasini ham bilish kerak.

## Tartib: avval qabul qiluvchi branch'ga o'ting

`git merge nom` degani: «`nom` dagi ishni **men turgan branch'ga** olib kel». Demak, avval `main` ga o'tasiz.

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ echo "Click va Payme" >> tolov.txt
@ git commit -am "Ilova orqali to'lov qo'shildi"
git log --oneline main..tolov
git switch main
git merge tolov
git log --oneline --graph -4
```

`main..tolov` — «`tolov` da bor, `main` da yo'q commit'lar». Qo'shishdan oldin nima kelayotganini ko'rish uchun eng yaxshi buyruq.

## Fast-forward: shunchaki surish

Javobda `Fast-forward` yozilgan. Siz branch'da ishlaganda `main` joyida turgan edi, ya'ni `tolov` uning to'g'ri davomi. Birlashtiradigan narsa yo'q: Git `main` belgisini oldinga **surib qo'ydi**, yangi commit yaratmadi.

## Merge commit: ikki yo'l uchrashganda

Bu orada `main` da ham commit bo'lgan bo'lsa, surish yetmaydi. Git **ikki ota-onali** yangi commit yaratadi.

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
git log --oneline --graph --all -4
git merge --no-edit tolov
git log --oneline --graph -5
git log -1
```

Oxirgi commit'da `Merge: ...` satri bor: ikki hash, ikki ota commit. Birinchisi — siz turgan branch, ikkinchisi — qo'shilgani. `git show HEAD^1` va `HEAD^2` shu ikki otaga olib boradi.

`--no-edit` tayyor xabarni qabul qiladi. Usiz haqiqiy Git'da muharrir ochiladi. Vim ochilib qolsa: `:wq` yozib, Enter bosing.

### Git nimaga qarab birlashtiradi

Git ikki faylni emas, **uchta suratni** solishtiradi: ikki branch va ularning umumiy ajdodi (*merge base*).

| Ajdodda | Sizda | Ularda | Natija |
| --- | --- | --- | --- |
| A | A | B | B: faqat ular o'zgartirgan |
| A | B | A | B: faqat siz o'zgartirgansiz |
| A | B | B | B: ikkalangiz bir xil o'zgartirgansiz |
| A | B | C | **Konflikt**: Git tanlay olmaydi |

Shuning uchun bitta faylning har xil joyida ishlagan ikki odamning ishi o'zi birlashadi. Oxirgi qator — [keyingi dars](/git/konflikt) mavzusi.

## --no-ff, --ff-only, --squash

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ echo "Click va Payme" >> tolov.txt
@ git commit -am "Ilova orqali to'lov qo'shildi"
@ git switch main
git merge --no-ff -m "To'lov bo'limi qo'shildi" tolov
git log --oneline --graph -4
git reset --hard HEAD~1
git merge --squash tolov
git commit -m "To'lov bo'limi qo'shildi"
git log --oneline --graph -3
```

- **`--no-ff`** — surish mumkin bo'lsa ham merge commit yaratadi. Tarixda «bu ikki commit bitta ish edi» degan iz qoladi, bekor qilish ham oson.
- **`--ff-only`** — faqat surish mumkin bo'lsa qo'shadi, bo'lmasa to'xtaydi. Kutilmagan merge commit'dan saqlaydi.
- **`--squash`** — branch'dagi hamma o'zgarishni index'ga bitta qilib qo'yadi, commit'ni o'zingiz qilasiz. Branch'dagi «tuzatdim», «yana tuzatdim» kabi mayda commit'lar `main` ga tushmaydi.

Squash'dan keyin Git `tolov` ni qo'shilgan deb **hisoblamaydi**, chunki tarixda bog'lanish yo'q: `git branch -d` rad etadi, `-D` kerak bo'ladi.

Qaysi birini tanlashni jamoa kelishadi. Kelishuv bo'lmasa, oddiy `git merge` bilan boshlang.

## Birlashtirishni bekor qilish

| Holat | Buyruq |
| --- | --- |
| Birlashtirish yarmida to'xtagan (konflikt) | `git merge --abort` |
| Tugagan, hali serverga yuborilmagan | `git reset --hard ORIG_HEAD` |
| Serverga yuborilgan | `git revert -m 1 HASH` |

`ORIG_HEAD` — xavfli buyruqdan oldingi joyingiz, Git uni o'zi yozib qo'yadi. `-m 1` «birinchi ota tomonni asos qil» degani: merge commit'da ikki ota bor, Git qaysi biriga nisbatan bekor qilishni bilishi kerak (sahifadagi terminalda bu belgi yo'q).

## Qo'shilgandan keyin

Vazifasi tugagan branch'ni o'chiring: `git branch -d tolov`. Commit'lar `main` tarixida qoladi, faqat nom o'chadi. O'chirilmagan branch'lar yarim yildan keyin yuzlab bo'lib, qaysi biri tirik ekanini hech kim bilmaydi.

## Ko'p uchraydigan xatolar

- **Teskari tomonga qo'shish.** `tolov` da turib `git merge main` yozsangiz, `main` emas, `tolov` o'zgaradi. Bu ham kerak bo'ladi (branch'ni yangilab olish uchun), lekin boshqa ish.
- **`Already up to date` ni xato deb o'ylash.** Bu «qo'shadigan yangi narsa yo'q» degani. Ko'pincha branch'da commit qilish esdan chiqqan bo'ladi.
- **Saqlanmagan o'zgarish bilan merge.** Boshlashdan oldin `git status` toza bo'lsin, aks holda bekor qilish qiyinlashadi.

## Xulosa

- Qabul qiluvchi branch'ga o'tasiz, keyin `git merge nom`.
- `main` joyida turgan bo'lsa, fast-forward. Ikkala tomonda ham commit bo'lsa, ikki otali merge commit.
- Git umumiy ajdodga qarab birlashtiradi.
- Oldin `git log main..nom`, keyin `git branch -d nom`.

--- task
`galereya` branch'idagi ish tayyor. Bu orada `main` ga ham commit qo'shilgan. Hozir siz `galereya` da turibsiz.

- `galereya` ni `main` ga birlashtiring;
- keyin `galereya` branch'ini o'chiring.
--- setup
@sayt
@ git switch -c galereya
@ echo "<h1>Galereya</h1>" > galereya.html
@ git add .
@ git commit -m "Galereya sahifasi ochildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
@ git switch galereya
--- checks
branch main :: Oxirida main'da turishingiz kerak.
ichida BOSH:galereya main :: galereya'dagi commit main tarixida yo'q.
ichida BOSH:main main :: main'dagi eski commit'lar yo'qolgan.
otalar main =2 :: main'ning oxirgi commit'i merge commit bo'lishi kerak (ikki otali).
head galereya.html ~ galereya :: main'da galereya.html yo'q.
head uslub.css ~ margin :: main'dagi uslub o'zgarishi yo'qolgan.
branchlar main :: galereya branch'i hali o'chirilmagan.
toza :: Tugallanmagan ish qoldi: git status.
--- hints
- Ish qaysi branch'ga qo'shilsa, avval o'shanga o'tiladi.
- `git switch main`, `git merge --no-edit galereya`, `git branch -d galereya`.
--- solution
git switch main
git log --oneline main..galereya
git merge --no-edit galereya
git branch -d galereya
git log --oneline --graph
--- wrong
git merge --no-edit main
-
git switch main
git merge --no-edit galereya
-
git switch main
git branch -D galereya

--- task
`tajriba` branch'ida to'rtta mayda commit yig'ilgan: «sinab ko'rdim», «tuzatdim», «yana tuzatdim»... Natija yaxshi, lekin bu tarix `main` ga kerak emas. `main` ga hamma o'zgarishni **bitta oddiy commit** bilan qo'shing. Xabari: `Yetkazib berish sahifasi qo'shildi`.
--- setup
@sayt
@ git switch -c tajriba
@ echo "Yetkazish" > yetkazish.txt
@ git add .
@ git commit -m "sinab ko'rdim"
@ echo "Chilonzor 15000" >> yetkazish.txt
@ git commit -am "tuzatdim"
@ echo "Yunusobod 20000" >> yetkazish.txt
@ git commit -am "yana tuzatdim"
@ echo "Sergeli 25000" >> yetkazish.txt
@ git commit -am "endi to'g'ri"
@ git switch main
--- checks
branch main :: main'da turishingiz kerak.
head yetkazish.txt ~ sergeli :: main'da yetkazish.txt ning oxirgi ko'rinishi yo'q.
yangi =1 :: main'ga aynan bitta commit qo'shilishi kerak: mayda commit'lar o'tib ketgan.
otalar HEAD =1 :: Bu merge commit bo'lib qolgan, oddiy commit kerak edi.
xabar HEAD ~ ^Yetkazib berish sahifasi qo.shildi$ :: Xabar boshqacha. Kerakli: Yetkazib berish sahifasi qo'shildi
saqlangan :: main'dagi eski tarix o'zgarib ketgan.
toza :: Commit qilish esdan chiqdi: git status.
--- hints
- Branch'dagi hamma o'zgarishni index'ga bitta qilib qo'yadigan belgi bor, u o'zi commit qilmaydi.
- `git merge --squash tajriba`, keyin `git commit -m "..."`.
--- solution
git merge --squash tajriba
git status -s
git commit -m "Yetkazib berish sahifasi qo'shildi"
git log --oneline --graph --all
--- alt
git restore --source tajriba yetkazish.txt
git add .
git commit -m "Yetkazib berish sahifasi qo'shildi"
--- wrong
git merge tajriba
-
git merge --no-ff -m "Yetkazib berish sahifasi qo'shildi" tajriba
-
git merge --squash tajriba
