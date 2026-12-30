O'tgan oy hammasi ishlagan, bugun ishlamayapti. Orada yuzta commit bor. Birma-bir tekshirish — bir kunlik ish. **`git bisect`** oraliqni har safar **teng ikkiga** bo'ladi: yuzta commit uchun yetti marta tekshirish yetadi, mingta uchun o'nta.

## Qanday ishlaydi

Git'ga ikki nuqta aytiladi: **yomon** (xato bor, odatda hozirgi) va **yaxshi** (xato yo'q edi). Git o'rtadagi commit'ga o'tadi, siz tekshirib javob berasiz: `good` yoki `bad`. Shunday qilib oraliq torayaveradi.

Quyidagi saytda sakkizta o'zgarish bo'lgan, telefon raqami qayerdadir yo'qolgan:

```git run error
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ echo "p { margin: 4px; }" >> uslub.css
@ git commit -am "Matn oralig'i"
@ echo "Lag'mon 30000" >> menyu.txt
@ git commit -am "Menyuga lag'mon qo'shildi"
@ nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 9:00 dan 23:00 gacha</p>
@ git commit -am "Ish vaqti yangilandi"
@ echo "h2 { color: brown; }" >> uslub.css
@ git commit -am "Kichik sarlavha rangi"
@ echo "Somsa 9000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
@ echo "Sharbat 8000" >> menyu.txt
@ git commit -am "Menyuga sharbat qo'shildi"
@ echo "a { color: green; }" >> uslub.css
@ git commit -am "Havola rangi"
git bisect start
git bisect bad
git bisect good HEAD~8
grep Tel index.html
git bisect bad
grep Tel index.html
git bisect good
grep Tel index.html
git bisect good
git bisect reset
```

Uch marta tekshirildi va javob aniq: «Ish vaqti yangilandi» commit'i telefonni ham o'chirib yuborgan. Commit xabari buni aytmagan edi.

Qadamlar:

1. `git bisect start` — boshlash.
2. `git bisect bad` — hozirgi commit yomon. `git bisect good HASH` — shu commit yaxshi edi.
3. Git ko'rsatgan joyda tekshirib, `good` yoki `bad` deyish. Takrorlanadi.
4. `… is the first bad commit` — topildi.
5. **`git bisect reset`** — boshlagan branch'ingizga qaytish. Buni unutmang.

Boshini bitta satrda ham yozsa bo'ladi: `git bisect start HEAD HEAD~8` (avval yomon, keyin yaxshi).

## Avtomatik qidirish

Tekshirishni buyruq qila olsa, Git hammasini o'zi bajaradi. Qoida bitta: buyruq **0** bilan tugasa — yaxshi, **0 dan boshqa** (1–127) bilan tugasa — yomon. `grep` aynan shunday ishlaydi: topsa 0, topmasa 1.

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ echo "p { margin: 4px; }" >> uslub.css
@ git commit -am "Matn oralig'i"
@ nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 9:00 dan 23:00 gacha</p>
@ git commit -am "Ish vaqti yangilandi"
@ echo "Somsa 9000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
@ echo "Sharbat 8000" >> menyu.txt
@ git commit -am "Menyuga sharbat qo'shildi"
git bisect start HEAD HEAD~5
git bisect run grep -q Tel index.html
git bisect reset
```

Haqiqiy loyihada bu yerda test turadi: `git bisect run npm test` yoki `git bisect run pytest tests/test_narx.py`. Yaxshi testlarning yana bir foydasi shu: mingta commit ichidan aybdor kofe damlaguncha topiladi. Kod **125** esa «buni tekshirib bo'lmaydi, o'tkazib yubor» degani, masalan o'sha commit'da loyiha umuman yig'ilmasa. Qo'lda ishlayotganda buning o'rniga `git bisect skip` yoziladi.

## Yaxshi commit'ni qayerdan topish

- Oldingi nashr tegi: `git bisect start HEAD v1.2.0`. [Teglarning](/git/teg) yana bir foydasi.
- Sana bo'yicha: `git log --oneline --before="2 weeks ago" -1`.
- Taxminan: `HEAD~50` ga o'tib tekshiring. U ham yomon bo'lsa, yana orqaga.

«Yaxshi» deb aytishdan oldin **albatta tekshirib ko'ring**. Noto'g'ri boshlangan qidiruv bemalol davom etadi va aybsiz commit'ni ko'rsatadi.

## Javobda adashsangiz

`git bisect log` hamma javobingizni ko'rsatadi. Eng oddiy yo'l — `git bisect reset` qilib, qaytadan boshlash: qadam kam, vaqt ko'p ketmaydi.

```git run
@sayt
git bisect start HEAD HEAD~4
git bisect good
git status
git bisect log
git bisect reset
```

## git blame: bu satrni kim yozgan

Bisect «**qachon** buzildi»ga javob beradi. Qaysi satr aybdor ekani ma'lum bo'lsa, tezroq yo'l bor. **`git blame`** har satrning oxirgi o'zgargan commit'ini ko'rsatadi:

```git run
@sayt
@ git config user.name "Bobur Aliyev"
@ git config user.email bobur@misol.uz
@ sed -i 's/Manti 28000/Manti 82000/' menyu.txt
@ git commit -am "Narxlar tekshirildi"
git blame menyu.txt
git blame -L 2,2 menyu.txt
git log --oneline -2 -- menyu.txt
```

Chapdan o'ngga: commit, muallif, sana, satr raqami, matn. Nomi «ayblash» bo'lsa ham, maqsad odamni topish emas, **sababni** topish: `git show HASH` commit xabarini va atrofidagi o'zgarishni ochadi. Faylni kimdir qayta formatlagan bo'lsa, `git blame -w` bo'sh joy o'zgarishini hisobga olmaydi.

O'chirilgan satr `blame` da ko'rinmaydi, chunki u faylda yo'q. Buning uchun `git log -S "Tel:" -- index.html`: shu matn qo'shilgan yoki yo'qolgan commit'lar.

| Savol | Asbob |
| --- | --- |
| Bu satr qayerdan paydo bo'lgan? | `git blame` |
| Bu matn qachon yo'qolgan? | `git log -S "matn"` |
| Dastur qachondan beri ishlamaydi, sababi noma'lum | `git bisect` |

## Ko'p uchraydigan xatolar

- **`reset` ni unutish.** Bisect tugagach siz branch'da emassiz (*detached HEAD*). Shu holda commit qilsangiz, u branch'siz qoladi.
- **`good` va `bad` ni almashtirish.** `good` — xato **yo'q**. Xato emas, xulq qidirayotgan bo'lsangiz, `old` va `new` so'zlari qulayroq.
- **Saqlanmagan o'zgarish bilan boshlash.** Git commit'dan commit'ga o'tolmay qoladi. Avval commit yoki stash.
- **Katta commit'lar.** Bisect aybdor commit'ni topadi, lekin unda qirqta fayl bo'lsa, qidiruv yana davom etadi. Mayda commit'larning foydasi shu yerda bilinadi.

## Xulosa

- `git bisect start`, `bad`, `good HASH` — keyin har qadamda `good` yoki `bad`.
- `git bisect run BUYRUQ` hammasini o'zi bajaradi: 0 yaxshi, boshqasi yomon.
- Tugagach `git bisect reset`.
- Satr ma'lum bo'lsa `git blame`, matn yo'qolgan bo'lsa `git log -S`.

--- task
Menyudagi manti narxi qachondir `28000` dan `82000` ga aylanib qolgan, commit xabarlarida bu haqda hech narsa yo'q. Oxirgi o'nta commit ichidan xatoni kiritgan commit'ni toping.

- Uning hash'ini `izoh.txt` ga yozing (faqat hash, 7 yoki undan ko'p belgi).
- Qidiruvni tugating: oxirida `main` branch'ida turing.
--- setup
@sayt
@ echo "p { margin: 4px; }" >> uslub.css
@ git commit -am "Matn oralig'i"
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ sed -i 's/22:00/23:00/' index.html
@ git commit -am "Ish vaqti yangilandi"
@ echo "h2 { color: brown; }" >> uslub.css
@ git commit -am "Kichik sarlavha rangi"
@ echo "Lag'mon 30000" >> menyu.txt
@ git commit -am "Menyuga lag'mon qo'shildi"
@ echo "a { color: green; }" >> uslub.css
@ sed -i 's/Manti 28000/Manti 82000/' menyu.txt
@ git commit -am "Havola rangi"
@ echo "Somsa 9000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi yangilandi"
@ echo "Sharbat 8000" >> menyu.txt
@ git commit -am "Menyuga sharbat qo'shildi"
@ echo "ul { padding: 0; }" >> uslub.css
@ git commit -am "Ro'yxat oralig'i"
--- checks
fayl izoh.txt bor :: izoh.txt fayli hali yo'q: echo HASH > izoh.txt
hash izoh.txt main~4 :: izoh.txt dagi hash xatoni kiritgan commit'niki emas.
bisect yoq :: Qidiruv tugatilmagan: git bisect reset.
branch main :: Oxirida main branch'ida turishingiz kerak.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
--- hints
- `git bisect start HEAD HEAD~10`, keyin `git bisect run grep -q "Manti 28000" menyu.txt`.
- Topilgan hash'ni nusxalab, `git bisect reset` dan keyin `echo HASH > izoh.txt`. Hash'ni `git blame menyu.txt` ham ko'rsatadi.
--- solution
git bisect start HEAD HEAD~10
git bisect run grep -q "Manti 28000" menyu.txt
git rev-parse refs/bisect/bad > izoh.txt
git bisect reset
cat izoh.txt
--- alt
git blame menyu.txt
git rev-parse --short HEAD~4 > izoh.txt
--- wrong
git rev-parse --short HEAD~2 > izoh.txt
-
git bisect start HEAD HEAD~10
git bisect run grep -q "Manti 28000" menyu.txt
git rev-parse refs/bisect/bad > izoh.txt
-
git bisect start HEAD HEAD~10
git bisect run grep -q "Osh 40000" menyu.txt
git rev-parse refs/bisect/bad > izoh.txt
git bisect reset

--- task
Sahifada telefon raqami yo'qolgan. Aybdor commit unda yana bitta **kerakli** o'zgarish ham qilgan, shuning uchun uni butunlay bekor qilib bo'lmaydi.

- Telefonni o'chirgan commit'ni toping.
- `<p>Tel: 71 200 00 00</p>` satrini qaytaring, commit'dagi boshqa o'zgarish (yangi ish vaqti) saqlansin.
- Yangi commit qiling. Eski tarix o'zgarmasin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 9:00 dan 23:00 gacha</p>
@ git commit -am "Ish vaqti yangilandi"
@ echo "p { margin: 4px; }" >> uslub.css
@ git commit -am "Matn oralig'i"
@ echo "Somsa 9000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
--- checks
bisect yoq :: Qidiruv tugatilmagan: git bisect reset.
branch main :: Oxirida main branch'ida turishingiz kerak.
saqlangan :: Eski tarix o'zgargan: yangi commit qo'shish kifoya edi.
head index.html ~ <p>Tel: 71 200 00 00</p> :: Telefon satri hali commit'da yo'q.
head index.html ~ 9:00 dan 23:00 gacha :: Yangi ish vaqti yo'qolib qolgan: commit'ni to'liq bekor qilmang.
head menyu.txt ~ Somsa 9000 :: Menyudagi o'zgarish yo'qolgan.
yangi =1 :: Bitta yangi commit kutilgan edi.
toza :: Saqlanmagan o'zgarish bor: git status.
--- hints
- `git log --oneline -S "Tel:" -- index.html` telefon paydo bo'lgan va yo'qolgan commit'larni beradi. Keyin `git show HASH`.
- `echo "<p>Tel: 71 200 00 00</p>" >> index.html` va commit.
--- solution
git log --oneline -S "Tel:" -- index.html
git show HEAD~2
echo "<p>Tel: 71 200 00 00</p>" >> index.html
git commit -am "Telefon raqami qaytarildi"
--- wrong
git revert --no-edit HEAD~2
-
git restore --source HEAD~4 index.html
git commit -am "Telefon qaytarildi"
-
git reset --hard HEAD~3
-
echo "<p>Tel: 71 200 00 00</p>" >> index.html
