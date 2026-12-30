Ish paytida commit'lar tartibsiz chiqadi: «narx», «yana narx», «xatoni tuzatdim», «endi aniq to'g'ri». O'zingiz uchun bu yaxshi, tez-tez saqlayapsiz. Lekin pull request'ni o'qiydigan odamga bunday tarix yordam bermaydi. **`git rebase -i`** (*interactive*, interaktiv) commit'larni yuborishdan oldin tartibga soladi: birlashtiradi, nomini o'zgartiradi, o'rnini almashtiradi, keraksizini tashlaydi.

## Ro'yxat ochiladi

`git rebase -i HEAD~3` — «oxirgi uchta commit bilan ishlayman». Git muharrirda ro'yxat ochadi:

```
pick 3f1a2b4 # Yetkazish narxlari qo'shildi
pick 8c0d9e1 # xato
pick b27f6a0 # Yunusobod ham qo'shildi

# Rebase 5e1c4d2..b27f6a0 onto 5e1c4d2 (3 commands)
#
# Commands:
# p, pick <commit> = use commit
# r, reword <commit> = use commit, but edit the commit message
# ...
```

Ikki narsaga e'tibor bering:

- Tartib `git log` nikiga **teskari**: eng eskisi tepada. Ro'yxat yuqoridan pastga bajariladi.
- `#` bilan boshlangan satrlar izoh, ularga tegish shart emas.

Siz har satrning birinchi so'zini o'zgartirasiz, saqlaysiz, yopasiz. Git ro'yxatni bajaradi.

| So'z | Qisqasi | Nima qiladi |
| --- | --- | --- |
| `pick` | `p` | Commit o'zicha qoladi |
| `reword` | `r` | O'zgarish qoladi, xabarni qayta yozasiz |
| `squash` | `s` | Yuqoridagi commit'ga qo'shiladi, xabarlar birlashtiriladi |
| `fixup` | `f` | Yuqoridagiga qo'shiladi, o'z xabari tashlanadi |
| `edit` | `e` | Shu commit'da to'xtaydi, uni o'zgartirasiz |
| `drop` | `d` | Commit tashlanadi (satrni o'chirish ham shu) |

Satrlarning **o'rnini** almashtirsangiz, commit'larning tartibi ham almashadi.

Bu sahifadagi terminalda ro'yxat pastda ochiladigan oynada chiqadi. Haqiqiy kompyuterda [sozlangan muharriringizda](/git/ornatish) ochiladi.

## fixup: tuzatishni o'z joyiga qo'shish

Eng ko'p kerak bo'ladigani. «xato» nomli commit mustaqil ish emas, oldingisining davomi:

```git run
@sayt
@ git switch -c yetkazish
@ echo "Chilonzor 1500" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish narxlari qo'shildi"
@ sed -i 's/1500/15000/' yetkazish.txt
@ git commit -am "xato"
@ echo "<p>Yetkazib beramiz</p>" >> index.html
@ git commit -am "Bosh sahifaga yetkazish yozildi"
git log --oneline -4
git rebase -i HEAD~3
| pick HEAD~2 # Yetkazish narxlari qo'shildi
| fixup HEAD~1 # xato
| pick HEAD # Bosh sahifaga yetkazish yozildi
git log --oneline -4
git show HEAD~1
```

Uchta commit ikkita bo'ldi, `1500` degan xato narx tarixda umuman ko'rinmaydi. Misolda hash o'rnida `HEAD~2` yozilgan: ro'yxatda istalgan manzil ishlaydi. O'zingiz sinaganda Git yozib bergan hash'larga tegmang, faqat birinchi so'zni almashtiring.

## squash va reword: xabar bilan ishlash

`squash` dan keyin Git ikkinchi marta muharrir ochadi va hamma xabarni ko'rsatadi. Yakuniy matnni o'zingiz qoldirasiz. `reword` da ham shunday oyna chiqadi:

```git run
@sayt
@ git switch -c menyu
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "norin"
@ echo "Lag'mon 30000" >> menyu.txt
@ git commit -am "lagmon"
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "css"
git log --oneline -4
git rebase -i HEAD~3
| pick HEAD~2 # norin
| squash HEAD~1 # lagmon
| reword HEAD # css
|---
| Menyuga norin va lag'mon qo'shildi
|---
| Sarlavha oralig'i olib tashlandi
git log --stat -2
```

Birinchi oyna — ro'yxat, ikkinchisi — `squash` natijasining xabari, uchinchisi — `reword`.

## edit: commit'ni ochib, ikkiga bo'lish

`edit` rebase'ni shu commit'da to'xtatadi. Undan keyin `git commit --amend` qilsangiz bo'ladi. Yoki commit'ni `git reset HEAD~1` bilan ochib, bo'lib-bo'lib qayta saqlaysiz:

```git run
@sayt
@ git switch -c aralash
@ echo "Norin 32000" >> menyu.txt
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Menyu va uslub"
@ echo "<p>Yetkazib beramiz</p>" >> index.html
@ git commit -am "Bosh sahifaga yetkazish yozildi"
git rebase -i HEAD~2
| edit HEAD~1 # Menyu va uslub
| pick HEAD # Bosh sahifaga yetkazish yozildi
git reset HEAD~1
git status -s
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git add uslub.css
git commit -m "Sarlavha oralig'i olib tashlandi"
git rebase --continue
git log --oneline -4
```

Rebase davomida `git status` har doim qayerda turganingizni va keyingi buyruqni aytib turadi. Adashsangiz, `git rebase --abort` hammasini boshlang'ich holatga qaytaradi.

## commit --fixup va --autosquash

Xatoni payqadingiz va u qaysi commit'ga tegishli ekanini bilasiz. Unda tuzatishni darrov belgilab qo'ying:

```git run
@sayt
@ git switch -c yetkazish
@ echo "Chilonzor 1500" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish narxlari qo'shildi"
@ echo "<p>Yetkazib beramiz</p>" >> index.html
@ git commit -am "Bosh sahifaga yetkazish yozildi"
sed -i 's/1500/15000/' yetkazish.txt
git commit -a --fixup HEAD~1
git log --oneline -3
git rebase --autosquash HEAD~3
git log --oneline -3
git show HEAD~1
```

`--fixup` xabarga `fixup!` qo'shadi, `--autosquash` esa shunday commit'larni o'z joyiga olib borib, qo'shib yuboradi. `-i` ham qo'shsangiz, tayyor ro'yxatni ko'rasiz. Ko'p jamoalarda ko'rib chiqish paytida aynan shunday ishlanadi: tuzatishlar alohida turadi, birlashtirishdan oldin bitta buyruq bilan yig'iladi.

## Konflikt chiqsa

Tartibni almashtirganda yoki commit'ni tashlaganda keyingi commit'lar suyangan satr yo'qolishi mumkin. Hal qilish [oddiy rebase](/git/rebase) dagidek: to'g'rilash, `git add`, `git rebase --continue`.

```git run error
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ sed -i 's/Norin 32000/Norin 35000/' menyu.txt
@ git commit -am "Norin narxi oshdi"
git rebase -i HEAD~2
| drop HEAD~1 # Menyuga norin qo'shildi
| pick HEAD # Norin narxi oshdi
git status
git rebase --abort
git log --oneline -3
```

Ikkinchi commit norin narxini o'zgartiradi, norinning o'zi esa tashlandi. Git to'xtab so'ragani to'g'ri: bu yerda qaror odamniki.

## Qachon mumkin emas

Oltin qoida o'zgarmaydi: **boshqalar ham ishlatayotgan commit'larni qayta yozmang.** `git rebase -i` faqat hali yuborilmagan yoki yolg'iz o'zingiz ishlayotgan branch'da. `main` ni tartibga solmoqchi bo'lsangiz, demak bir oz kechikdingiz, qolsin.

Tarixni bezashga ham me'yor kerak. Jamoangiz PR'larni **squash** bilan birlashtirsa, hamma commit baribir bitta bo'ladi, bir soat rebase qilish ortiqcha.

## Ko'p uchraydigan xatolar

- **Birinchi satrga `squash` yoki `fixup` yozish.** Ular **yuqoridagiga** qo'shiladi, birinchining yuqorisida hech narsa yo'q: `cannot 'squash' without a previous commit`.
- **Hash yonidagi matnni o'zgartirib, xabar o'zgaradi deb kutish.** Ro'yxatdagi `#` dan keyingi matn faqat eslatma. Xabar uchun `reword` kerak.
- **`edit` da to'xtaganini unutish.** Muharrir yopildi, hammasi tugagandek. `git status` ni ko'ring.
- **Satrni o'chirib yuborish.** O'chirilgan satr — tashlangan commit. Qaytarish: [reflog](/git/reflog) va `git reset --hard`.

## Xulosa

- `git rebase -i HEAD~3` oxirgi uchta commit ro'yxatini ochadi, eskisi tepada.
- `fixup` va `squash` birlashtiradi, `reword` xabarni o'zgartiradi, `drop` tashlaydi, `edit` to'xtatadi.
- `git commit --fixup` + `git rebase --autosquash` — tuzatishni o'z joyiga avtomatik qo'shish.
- Faqat yuborilmagan yoki o'zingizniki bo'lgan commit'larda.

--- task
`buyurtma` branch'ida to'rtta commit bor, PR ochishdan oldin tarixni tozalang:

- `tuzatdim` commit'i `Buyurtma sahifasi ochildi` ga qo'shilib ketsin, o'z xabari qolmasin;
- `sinov` commit'i butunlay yo'q bo'lsin;
- `Buyurtma uslubi berildi` o'z holicha qolsin.

Natijada branch'da **ikkita** commit bo'ladi.
--- setup
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyutrma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "test test" > sinov.txt
@ git add .
@ git commit -m "sinov"
@ echo "form { padding: 8px; }" >> uslub.css
@ git commit -am "Buyurtma uslubi berildi"
@ sed -i 's/Buyutrma/Buyurtma/' buyurtma.html
@ git commit -am "tuzatdim"
--- checks
ichida main buyurtma :: main'dagi commit'lar qayta yozilgan: faqat oxirgi to'rttasi bilan ishlang.
teng main~0 BOSH:main :: main o'zgarmasligi kerak edi.
teng buyurtma~2 main :: Branch'da ikkita commit qolishi kerak.
commit buyurtma sinov.txt yoq :: sinov commit'i hali tarixda.
tarix buyurtma yoq Buyutrma :: Xato yozilgan «Buyutrma» hali tarixda bor: tuzatdim o'z commit'iga qo'shilmagan.
xabar buyurtma~1 = Buyurtma sahifasi ochildi :: Birinchi commit'ning xabari «Buyurtma sahifasi ochildi» bo'lib qolishi kerak.
xabar buyurtma = Buyurtma uslubi berildi :: Ikkinchi commit «Buyurtma uslubi berildi» bo'lishi kerak.
commit buyurtma uslub.css ~ padding :: Uslub o'zgarishi yo'qolgan.
branch buyurtma :: Rebase tugamagan: git status.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git rebase -i HEAD~4`. `tuzatdim` satrini `Buyurtma sahifasi ochildi` ning tagiga ko'chiring va birinchi so'zini `fixup` qiling.
- `sinov` satrining birinchi so'zi `drop` bo'ladi yoki satr o'chiriladi.
--- solution
git rebase -i HEAD~4
| pick HEAD~3 # Buyurtma sahifasi ochildi
| fixup HEAD # tuzatdim
| drop HEAD~2 # sinov
| pick HEAD~1 # Buyurtma uslubi berildi
git log --oneline
--- alt
git rebase -i main
| pick HEAD~3
| fixup HEAD
| pick HEAD~1
--- wrong
git rebase -i HEAD~4
| pick HEAD~3
| drop HEAD~2
| pick HEAD~1
| fixup HEAD
-
git rebase -i HEAD~4
| pick HEAD~3
| pick HEAD~1
-
git reset --soft main
git commit -m "Buyurtma sahifasi ochildi"
-
git rebase -i HEAD~4
| pick HEAD~3
| squash HEAD
| pick HEAD~2
| pick HEAD~1

--- task
Oxirgi commit'dan **oldingisi** xato nomlangan: xabari `asdf`, o'zi esa `kontakt.html` ni qo'shadi. Uning xabarini `Kontakt sahifasi qo'shildi` ga o'zgartiring. Commit'lar soni ham, fayllar ham o'zgarmasin.
--- setup
@sayt
@ echo "<h1>Kontakt</h1>" > kontakt.html
@ git add .
@ git commit -m "asdf"
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
--- checks
xabar HEAD~1 ~ ^Kontakt sahifasi qo.shildi\s*$ :: HEAD~1 ning xabari hali «Kontakt sahifasi qo'shildi» emas.
xabar HEAD ~ ^Menyuga norin qo.shildi$ :: Oxirgi commit'ning xabari o'zgarib ketgan.
teng HEAD~2 BOSH~2 :: Commit'lar soni o'zgargan yoki eskilariga tegilgan.
head kontakt.html ~ Kontakt :: kontakt.html yo'qolgan.
head menyu.txt ~ Norin 32000 :: Norin yo'qolgan.
branch main :: Rebase tugamagan: git status.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git commit --amend` faqat oxirgi commit uchun. Bu yerda `git rebase -i HEAD~2` kerak.
- Birinchi satrda `pick` o'rniga `reword` yozing, saqlang. Keyingi oynada xabarni almashtiring.
--- solution
git rebase -i HEAD~2
| reword HEAD~1 # asdf
| pick HEAD # Menyuga norin qo'shildi
|---
| Kontakt sahifasi qo'shildi
git log --oneline -3
--- wrong
git commit --amend -m "Kontakt sahifasi qo'shildi"
-
git rebase -i HEAD~2
| pick HEAD~1 # Kontakt sahifasi qo'shildi
| pick HEAD
-
git reset --soft HEAD~2
git commit -m "Kontakt sahifasi qo'shildi"
