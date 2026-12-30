Bir haftalik ishni bitta mashg'ulotga siqamiz. Siz va Bobur oshxona saytini yangilayapsiz: siz yangi sahifa, Bobur narxlar. Yo'lda real hayotdagi hamma narsa uchraydi: `main` oldinga ketadi, konflikt chiqadi, ko'rib chiqishda izoh keladi, oxirida nashr chiqariladi.

Yangi buyruq yo'q. Har qadamda **qaysi buyruq kerakligini o'zingiz tanlaysiz**.

## Rejaning ko'rinishi

| Kun | Voqea | Kerak bo'ladigan mavzu |
| --- | --- | --- |
| 1 | Branch ochildi, ish boshlandi | [Jamoa tartibi](/git/jamoa-tartibi) |
| 2 | Bobur `main` ga narxlarni qo'shdi, sizda konflikt | [Rebase](/git/rebase), [konflikt](/git/konflikt) |
| 3 | Ko'rib chiqishda izoh keldi, tarix tozalandi | [Kod ko'rib chiqish](/git/code-review), [rebase -i](/git/rebase-i) |
| 4 | Nashr va versiya | [Teglar](/git/teg) |

## Issue'dan boshlanadi

Ish «Buyurtma sahifasini qilish» degan issue bilan boshlanadi. Yaxshi issue'da **tayyorlik mezoni** bor: qachon tugagan hisoblanadi. Masalan:

- `buyurtma.html` ochiladi va bosh sahifadan havola bor;
- narxlar menyudagi bilan bir xil;
- telefon raqami ko'rinadi.

Mezon bo'lmasa, «tayyor» so'zini har kim o'zicha tushunadi.

## Konfliktdan oldin gaplashing

Bobur menyuga tegishini **aytgan** bo'lsa, siz o'sha faylga tegmasdingiz. Git texnik masalani hal qiladi, kelishuvni esa odamlar. Kun boshida ikki jumla yetadi: «Bugun menyu narxlarini yangilayman, `menyu.txt` ga tegmay turing».

Konflikt chiqsa ham birovning satrini **o'zboshimchalik bilan o'chirmang**. Kimning narxi to'g'ri ekanini so'rang. Quyidagi mashqda javob berilgan: narxda Bobur haq.

## Pull request matni

```
Buyurtma sahifasi (#14)

Nima: buyurtma.html, bosh sahifadan havola.
Nega: mijozlar telefon qilmasdan buyurtma bersin.
Qanday tekshiriladi: bosh sahifada «Buyurtma» ni bosing.
Ta'siri: menyu narxlari o'zgarmadi.

Closes #14
```

## Nashrdan keyin

Ish teg qo'yilganda tugamaydi: saytni oching, asosiy yo'lni bosib chiqing. Xato chiqsa, eng tez yo'l — oldingi versiyaga qaytish (`git revert` yoki hosting'dagi oldingi nashr), tuzatish keyin. Shoshib yozilgan tuzatish ikkinchi xatoni keltiradi.

Hafta oxirida besh daqiqalik suhbat foydali: nima yaxshi ketdi, nimada qotib qoldik, keyingi safar nimani o'zgartiramiz.

## Xulosa

- Ish issue'dan boshlanadi va tayyorlik mezoni bilan tugaydi.
- Branch kuniga bir marta yangilanadi, konflikt kichik bo'ladi.
- PR'dan oldin tarix tozalanadi, ko'rib chiqish boshlangach yangi commit qo'shiladi.
- Nashr: teg, tekshiruv, kerak bo'lsa orqaga qaytish.

--- task
**1-qadam. Yangilash va konflikt.** Siz `buyurtma` branch'ida ikkita commit qildingiz va uni serverga yuborgansiz. Shu orada Bobur `main` ga osh narxini `42000` qilib qo'shdi. Sizning commit'ingiz ham shu satrga tekkan.

- `buyurtma` ni serverdagi yangi `main` ustiga **rebase** qiling.
- Konfliktda osh narxi **Boburniki** (`42000`), siz qo'shgan `Yetkazish 15000` satri esa oxirida qolsin.
- Yangilangan branch'ni serverga yuboring.
--- setup
@jamoa
@ git switch -c buyurtma
@ nano menyu.txt
| Osh 39000
| Manti 28000
| Choy 5000
| Yetkazish 15000
@ git commit -am "Yetkazish narxi qo'shildi"
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ git push -u origin buyurtma
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi 42000"
@ bobur git push
--- checks
fayl menyu.txt !~ <<<<<<<|>>>>>>> :: Faylda konflikt belgilari qolgan.
branch buyurtma :: Rebase tugab, buyurtma branch'ida turishingiz kerak: git status.
ichida server:main buyurtma :: buyurtma branch'ida Boburning commit'i yo'q.
birlashish =0 :: Merge commit paydo bo'lgan, rebase so'ralgan edi.
commit buyurtma menyu.txt = Osh 42000\nManti 28000\nChoy 5000\nYetkazish 15000 :: Menyu kutilgandek emas: osh Boburniki (42000), oxirida Yetkazish 15000.
commit buyurtma buyurtma.html bor :: buyurtma.html yo'qolgan.
yuborilgan buyurtma :: Yangilangan branch serverda emas.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git fetch`, `git rebase origin/main`. To'xtaganda `nano menyu.txt`, `git add menyu.txt`, `git rebase --continue`.
- Tarix qayta yozildi, branch faqat sizniki: `git push --force-with-lease`.
--- flags
xato
--- solution
git fetch
git rebase origin/main
nano menyu.txt
| Osh 42000
| Manti 28000
| Choy 5000
| Yetkazish 15000
git add menyu.txt
git rebase --continue
git push --force-with-lease
git log --oneline --graph --all -6
--- wrong
git fetch
git rebase origin/main
git checkout --theirs menyu.txt
git add menyu.txt
git rebase --continue
git push --force-with-lease
-
git fetch
git rebase origin/main
git rebase --skip
git push --force-with-lease
-
git fetch
git merge origin/main
nano menyu.txt
| Osh 42000
| Manti 28000
| Choy 5000
| Yetkazish 15000
git commit -am "Birlashtirildi"
git push

--- task
**2-qadam. Pull request'dan oldin.** `buyurtma` branch'ida to'rtta commit bor, ular hali **yuborilmagan**. Tarixni o'qiladigan qiling:

- `imlo` commit'i `Buyurtma sahifasi ochildi` ga qo'shilsin (xabari qolmasin);
- `wip` ning xabari `Bosh sahifaga buyurtma havolasi qo'shildi` ga almashsin;
- `Vaqtincha chop etish` commit'i tashlansin.

Keyin branch'ni serverga yuboring. Unda **ikkita** commit bo'ladi.
--- setup
@jamoa
@ git switch -c buyurtma
@ echo "<h1>Buyrtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "<a href=buyurtma.html>Buyurtma</a>" >> index.html
@ git commit -am "wip"
@ echo "chop" > sinov.js
@ git add .
@ git commit -m "Vaqtincha chop etish"
@ sed -i 's/Buyrtma/Buyurtma/' buyurtma.html
@ git commit -am "imlo"
--- checks
teng buyurtma~2 main :: Branch'da ikkita commit qolishi kerak.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
tarix buyurtma yoq Buyrtma :: Imlo xatosi hali tarixda: imlo commit'i o'z joyiga qo'shilmagan.
commit buyurtma sinov.js yoq :: Vaqtincha chop etish commit'i hali bor.
xabar buyurtma~1 = Buyurtma sahifasi ochildi :: Birinchi commit'ning xabari «Buyurtma sahifasi ochildi» bo'lib qolsin.
xabar buyurtma ~ ^Bosh sahifaga buyurtma havolasi qo.shildi\s*$ :: wip ning xabari hali almashmagan.
commit buyurtma index.html ~ buyurtma.html :: Bosh sahifadagi havola yo'qolgan.
yuborilgan buyurtma :: Branch hali serverda emas.
--- hints
- `git rebase -i main`. `imlo` satrini birinchi commit tagiga ko'chirib, `fixup` qiling.
- `wip` ga `reword`, `Vaqtincha chop etish` ga `drop`. Keyin `git push -u origin buyurtma`.
--- solution
git rebase -i main
| pick HEAD~3 # Buyurtma sahifasi ochildi
| fixup HEAD # imlo
| reword HEAD~2 # wip
| drop HEAD~1 # Vaqtincha chop etish
|---
| Bosh sahifaga buyurtma havolasi qo'shildi
git log --oneline main..buyurtma
git push -u origin buyurtma
--- wrong
git rebase -i main
| pick HEAD~3
| fixup HEAD
| pick HEAD~2
| drop HEAD~1
git push -u origin buyurtma
-
git push -u origin buyurtma
-
git reset --soft main
git commit -m "Buyurtma sahifasi ochildi"
git push -u origin buyurtma

--- task
**3-qadam. Nashr.** `buyurtma` tasdiqlandi. Oldingi nashr `v1.1.0`.

- `buyurtma` ni `main` ga **merge commit** bilan qo'shing (bir vaqtda qo'shilganini tarix ko'rsatsin).
- Natijaga semantik versiyalash bo'yicha to'g'ri raqamli izohli teg qo'ying: qo'shilgan narsa — yangi sahifa.
- `main` va tegni yuboring, `buyurtma` branch'ini sizda ham, serverda ham o'chiring.
--- setup
@onlayn
@ git tag -a v1.1.0 -m "Telefon raqami"
@ git push origin v1.1.0
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "<a href=buyurtma.html>Buyurtma</a>" >> index.html
@ git commit -am "Bosh sahifaga buyurtma havolasi qo'shildi"
@ git push -u origin buyurtma
--- checks
commit main buyurtma.html bor :: buyurtma hali main'ga qo'shilmagan.
otalar main =2 :: main'ning oxirgi commit'i merge commit bo'lishi kerak: --no-ff.
teg v1.2.0 izohli :: Yangi imkoniyat qo'shildi: o'rtadagi raqam oshadi, teg izohli bo'ladi.
teng v1.2.0 main :: Teg merge commit'da turishi kerak.
yuborilgan main :: main serverga yuborilmagan.
serverteg v1.2.0 bor :: Teg serverda yo'q.
branchlar main :: buyurtma branch'i sizda hali turibdi.
server buyurtma yoq :: buyurtma branch'i serverda hali turibdi.
--- hints
- `git switch main`, `git merge --no-ff --no-edit buyurtma`, `git tag -a v1.2.0 -m "Buyurtma sahifasi"`.
- `git push --follow-tags`, `git branch -d buyurtma`, `git push origin --delete buyurtma`.
--- solution
git switch main
git merge --no-ff --no-edit buyurtma
git tag -a v1.2.0 -m "Buyurtma sahifasi"
git push --follow-tags
git branch -d buyurtma
git push origin --delete buyurtma
git log --oneline --graph -5
--- wrong
git switch main
git merge buyurtma
git tag -a v1.2.0 -m "Buyurtma sahifasi"
git push --follow-tags
git branch -d buyurtma
git push origin --delete buyurtma
-
git switch main
git tag -a v1.2.0 -m "Buyurtma sahifasi"
git merge --no-ff --no-edit buyurtma
git push --follow-tags
git branch -d buyurtma
git push origin --delete buyurtma
-
git switch main
git merge --no-ff --no-edit buyurtma
git tag -a v1.1.1 -m "Buyurtma sahifasi"
git push --follow-tags
git branch -d buyurtma
git push origin --delete buyurtma
