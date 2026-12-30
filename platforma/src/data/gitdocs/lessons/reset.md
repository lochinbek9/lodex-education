`git reset` branch'ni **orqaga suradi**: go'yo keyingi commit'lar bo'lmagandek. Kuchli va foydali buyruq, lekin uning bir ko'rinishi ishingizni o'chiradi. Shuning uchun avval uch rejim farqini aniq tushunish kerak.

## Uch rejim

Uchalasi ham `main` ni ko'rsatilgan commit'ga ko'chiradi. Farqi — index va ishchi papka bilan nima qilishida:

| Rejim | Branch | Index | Ishchi papka | Commit'lardagi o'zgarish qayerda qoladi |
| --- | --- | --- | --- | --- |
| `--soft` | suriladi | o'zgarmaydi | o'zgarmaydi | tanlangan holda |
| `--mixed` (odatdagi) | suriladi | almashadi | o'zgarmaydi | papkada, tanlanmagan |
| `--hard` | suriladi | almashadi | **almashadi** | hech qayerda, **o'chadi** |

Har birini sinab ko'ring va panelga qarang.

```git run
@sayt
git reset --soft HEAD~2
git status -s
git log --oneline
```

```git run
@sayt
git reset HEAD~2
git status -s
```

```git run
@sayt
git reset --hard HEAD~2
git status
cat menyu.txt
```

Uchinchisida osh yana 35 000, telefon ham yo'q: papka uchta commit bo'lgan paytdagi holatga keldi.

## --soft: commit'larni birlashtirish

Bir ish uchun uchta mayda commit yig'ilib qoldi. Ularni bittaga aylantirish:

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "norin"
@ echo "Somsa 8000" >> menyu.txt
@ git commit -am "somsa ham"
@ sed -i 's/Somsa 8000/Somsa 9000/' menyu.txt
@ git commit -am "narx xato ekan"
git log --oneline -4
git reset --soft HEAD~3
git status -s
git commit -m "Menyuga norin va somsa qo'shildi"
git log --oneline -2
```

Hamma o'zgarish index'da qoldi, branch esa uch qadam orqaga ketdi. Bitta yangi commit qilasiz, tamom.

## --mixed: qaytadan ajratish

Aksincha holat: bitta commit'ga ikki xil ish tushib qolgan. Uni «ochib», fayllarni qaytadan tanlaysiz:

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ echo "p { color: gray; }" >> uslub.css
@ git commit -am "Har xil o'zgarishlar"
git reset HEAD~1
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git add uslub.css
git commit -m "Matn rangi berildi"
git log --oneline -3
```

Commit ko'rsatilmasa, `git reset` faqat index'ni tozalaydi: hamma tanlangan fayl papkaga qaytadi. `git reset fayl` esa bitta fayl uchun, `git restore --staged fayl` bilan bir xil.

## --hard: butunlay voz kechish

Tajriba o'xshamadi, oxirgi ikki commit va hamma saqlanmagan ish kerak emas:

```git run
@sayt
@ echo "tajriba" > index.html
@ git commit -am "Tajriba"
@ echo "yana tajriba" >> index.html
git status -s
git reset --hard HEAD~1
git status
git log --oneline -2
```

`git reset --hard` (commit'siz) esa tarixga tegmaydi, faqat saqlanmagan hamma tahrirni o'chiradi.

Nima qaytadi, nima qaytmaydi:

- **commit qilingan** ish qaytadi, eski commit bir muddat saqlanadi: [reflog](/git/reflog);
- **commit qilinmagan** tahrir qaytmaydi;
- yangi, kuzatilmaydigan fayllarga `--hard` tegmaydi.

Yozishdan oldin uch savol: `git status` da kerakli narsa yo'qmi? To'g'ri branch'damanmi? Commit'lar serverga yuborilmaganmi?

## reset yoki revert

| | `git reset` | `git revert` |
| --- | --- | --- |
| Nima qiladi | Branch'ni orqaga suradi | Teskari commit qo'shadi |
| Tarix | Qayta yoziladi | Saqlanadi |
| Faqat o'zingizda bo'lgan commit | Mos | Mumkin |
| Serverga yuborilgan commit | **Mumkin emas** | Mos |
| O'rtadagi bitta commit | Bo'lmaydi | Bo'ladi |

Serverga yuborilgan commit'ni reset qilsangiz, siz uni o'chirdingiz, hamkasblaringizda esa u bor. Ular keyingi safar ishini yuborganda o'chirganingiz qaytib keladi.

## Ko'p uchraydigan xatolar

```git run error
@sayt
git reset --hard HEAD~9
git reset --hard index.html
```

- **`HEAD~9`:** tarixda bunday chuqurlik yo'q.
- **`--hard` bilan fayl nomi:** bitta faylni qaytarish — `git restore`.
- **`HEAD~1` ni ikki marta yozish.** Har safar yana bittaga orqaga ketadi. Birinchisidan keyin `git log` ni ko'ring.
- **Javoblardan `git reset --hard` ni o'ylamay ko'chirish.** Internetda u har muammoga dori qilib yoziladi. Ko'pincha `restore` yoki `--mixed` yetarli.

## Xulosa

- `reset` branch'ni orqaga suradi, rejim o'zgarishlar qayerda qolishini belgilaydi.
- `--soft` — index'da, `--mixed` — papkada, `--hard` — o'chadi.
- Commit'larni birlashtirish: `git reset --soft HEAD~N`, keyin commit.
- Umumiy branch'ga yuborilgan bo'lsa, `revert`.

--- task
Bitta vazifa uchun uchta mayda commit qilib qo'ydingiz: `css`, `css2`, `tuzatish`. Hali serverga yubormagansiz. Ularni **bitta** commit'ga aylantiring:

- xabar: `Sahifa ranglari berildi`;
- fayllarning hozirgi mazmuni o'zgarmasin;
- undan oldingi beshta commit joyida qolsin.
--- setup
@sayt
@ echo "p { color: gry; }" >> uslub.css
@ git commit -am "css"
@ echo "a { color: teal; }" >> uslub.css
@ git commit -am "css2"
@ sed -i 's/gry/gray/' uslub.css
@ git commit -am "tuzatish"
--- checks
fayl uslub.css ~ gray :: uslub.css dagi ish yo'qolib qolgan. «Boshidan» bosing: --hard o'zgarishlarni o'chiradi.
fayl uslub.css ~ teal :: uslub.css dagi ishning bir qismi yo'qolib qolgan.
commitlar =6 :: Jami oltita commit qolishi kerak: beshta eskisi va bitta yangisi.
teng HEAD~1 BOSH~3 :: Eski beshta commit o'zgarib ketgan.
xabar HEAD ~ ^Sahifa ranglari berildi$ :: Xabar: Sahifa ranglari berildi.
head uslub.css ~ gray :: O'zgarish commit'ga kirmagan.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- Uchta commit orqaga: `HEAD~3`. O'zgarishlar saqlanib qoladigan rejimni tanlang.
- `git reset --soft HEAD~3`, keyin `git commit -m "…"`.
--- solution
git log --oneline
git reset --soft HEAD~3
git status -s
git commit -m "Sahifa ranglari berildi"
--- alt
git reset HEAD~3
git commit -am "Sahifa ranglari berildi"
--- wrong
git reset --hard HEAD~3
-
git commit --amend -m "Sahifa ranglari berildi"
-
git reset --soft HEAD~4
git commit -m "Sahifa ranglari berildi"

--- task
Oxirgi commit'ga ikki xil ish tushib qolgan: menyuga norin qo'shilgan va aloqa sahifasi ochilgan. Commit hali serverga yuborilmagan. Uni **ikkita** commit'ga ajrating: avval menyu, keyin aloqa.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ git add .
@ git commit -m "Yangiliklar"
--- checks
commitlar =7 :: Jami yettita commit bo'lishi kerak: beshta eskisi va ikkita yangisi.
teng HEAD~2 BOSH~1 :: Eski commit'lar o'zgarib ketgan yoki «Yangiliklar» commit'i hali joyida.
commit HEAD~1 menyu.txt ~ norin :: Avvalgi commit menyu haqida bo'lishi kerak.
commit HEAD~1 aloqa.html yoq :: aloqa.html birinchi commit'ga ham tushib qolgan.
head aloqa.html bor :: aloqa.html tarixda yo'q. U yangi fayl, git add kerak.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- Commit'ni «ochish»: `git reset HEAD~1`. O'zgarishlar papkada qoladi.
- Keyin fayllarni bittadan tanlab, ikki marta commit qiling.
--- solution
git reset HEAD~1
git status -s
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git add aloqa.html
git commit -m "Aloqa sahifasi ochildi"
--- alt
git reset --soft HEAD~1
git restore --staged aloqa.html
git commit -m "Norin"
git add .
git commit -m "Aloqa"
--- wrong
git reset HEAD~1
git add .
git commit -m "Hammasi"
-
git reset HEAD~1
git commit -am "Menyu"
