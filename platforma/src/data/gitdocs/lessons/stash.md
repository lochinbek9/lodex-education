Yarim ish ustida o'tiribsiz, fayllar chala, commit qilishga erta. Shu payt: «Saytda telefon raqami xato, hozir tuzat!» **`git stash`** saqlanmagan o'zgarishlarni bir chetga olib qo'yadi, papka toza bo'ladi. Shoshilinch ish tugagach, hammasini qaytarasiz.

## Olib qo'yish va qaytarish

```git run
@sayt
echo "Norin 32000" >> menyu.txt
git status -s
git stash
git status -s
git stash list
git stash pop
git status -s
```

- `git stash` — o'zgarishlarni oldi, papka oxirgi commit holatiga keldi.
- `git stash list` — nimalar olib qo'yilgan. `stash@{0}` — eng oxirgisi, `WIP` (*work in progress*) — tugallanmagan ish.
- `git stash pop` — qaytardi va ro'yxatdan o'chirdi.

## Butun hikoya

```git run
@sayt
@ git switch -c yangi-menyu
@ echo "Norin 32000" >> menyu.txt
git status -s
git stash push -m "Yangi menyu, yarmi yozilgan"
git switch main
sed -i 's/71 200 00 00/71 200 11 22/' index.html
git commit -am "Telefon raqami tuzatildi"
git switch yangi-menyu
git stash pop
```

`-m` bilan izoh yozing. Ikki kundan keyin `WIP on main: 1a2b3c4 ...` degan uch yozuvdan qaysi biri nima ekanini eslay olmaysiz.

Stash branch'ga bog'lanmagan: bittasida olib qo'yib, boshqasida qaytarish mumkin. Shuning uchun u noto'g'ri branch'da boshlangan ishni ko'chirishga ham yaraydi.

## Yangi fayllar qolib ketadi

Ko'pchilik shu yerda adashadi: oddiy `git stash` hali `git add` qilinmagan **yangi fayllarni olmaydi**.

```git run
@sayt
echo "Norin 32000" >> menyu.txt
echo "Aksiya" > aksiya.txt
git stash
git status -s
git stash pop
git stash -u
git status -s
git stash pop
```

`-u` (*untracked*) yangi fayllarni ham qo'shib oladi. `.gitignore` dagi fayllarga u ham tegmaydi.

## Ro'yxat bilan ishlash

```git run
@sayt
echo "Norin 32000" >> menyu.txt
git stash push -m "Norin"
echo "p { margin: 0; }" >> uslub.css
git stash push -m "Matn oralig'i"
git stash list
git stash show -p stash@{1}
git stash apply stash@{1}
git stash drop stash@{1}
git stash list
```

| Buyruq | Nima qiladi |
| --- | --- |
| `git stash show` | Qaysi fayllar borligi, `-p` bilan to'liq farq |
| `git stash pop` | Qaytaradi va ro'yxatdan o'chiradi |
| `git stash apply` | Qaytaradi, ro'yxatda ham qoldiradi |
| `git stash drop` | Qaytarmasdan o'chiradi |
| `git stash clear` | **Hammasini** o'chiradi, so'ramaydi |

Raqam eng yangisidan sanaladi. Bittasini o'chirsangiz, qolganlari suriladi: `stash@{1}` `stash@{0}` bo'lib qoladi. Shuning uchun har safar avval `list`.

## Qaytarishda konflikt

Bu orada o'sha satr o'zgargan bo'lsa:

```git run error
@sayt
sed -i 's/Osh 38000/Osh 42000/' menyu.txt
git stash
sed -i 's/Osh 38000/Osh 40000/' menyu.txt
git commit -am "Osh narxi 40000"
git stash pop
cat menyu.txt
git stash list
```

Belgilar [merge konfliktidagidek](/git/konflikt): `Updated upstream` — hozirgi commit'dagi, `Stashed changes` — olib qo'yganingiz. Oxirgi satrga qarang: konflikt bo'lsa, `pop` stash'ni **o'chirmaydi**, ishingiz xavfsiz. Faylni to'g'rilab, `git add` qilasiz, keyin `git stash drop` ni o'zingiz yozasiz.

Tanlangan (*staged*) o'zgarishlar odatda qaytganda tanlanmagan holda keladi. Index ham tiklansin desangiz: `git stash pop --index`.

## Stash yoki commit

Stash bir necha **soatga** mo'ljallangan. Kechgacha qolsa, branch'da oddiy commit qiling:

```git
git switch -c yangi-menyu
git commit -am "WIP: yangi menyu, narxlar yo'q"
```

Commit serverga ketadi, kompyuter buzilsa ham turadi, tarixda ko'rinadi. Keyin uni `git commit --amend` bilan tugatasiz. Stash esa faqat **shu kompyuterda** turadi va uni hech kim, bir oydan keyin o'zingiz ham eslamaysiz.

## Ko'p uchraydigan xatolar

- **Yangi faylni stash oldi deb o'ylash.** `-u` siz u papkada qoladi va boshqa branch'dagi commit'ga tushib ketadi.
- **`pop` ni noto'g'ri branch'da qilish.** Avval `git status` da qayerda ekaningizni ko'ring. Hali hech narsa yozmagan bo'lsangiz: yana `git stash`, to'g'ri branch'ga o'tish, `pop`.
- **Stash'ni arxiv qilish.** Ro'yxatda uchtadan ko'p yozuv bo'lsa, ularning ko'pi endi kerak emas.

## Xulosa

- `git stash` yarim ishni olib qo'yadi, `git stash pop` qaytaradi.
- Yangi fayllar uchun `-u`, eslash uchun `-m`.
- Konfliktda stash o'chmaydi: hal qiling, keyin `git stash drop`.
- Bir kundan uzoq turadigan ish uchun commit yaxshiroq.

--- task
Siz `dizayn` branch'ida uslubni o'zgartiryapsiz: `uslub.css` tahrirlangan, `yangi.css` esa hali `git add` qilinmagan yangi fayl. Zudlik bilan `main` da choy narxini tuzatish kerak:

- yarim ishni vaqtincha olib qo'ying;
- `main` da `menyu.txt` dagi choy narxini `6000` qilib, commit qiling. Bu commit'ga dizayn ishi tushmasin;
- `dizayn` ga qaytib, yarim ishni tiklang. U commit qilinmagan holda tursin.
--- setup
@sayt
@ git switch -c dizayn
@ echo "body { background: ivory; }" >> uslub.css
@ echo "nav { display: flex; }" > yangi.css
--- checks
commit main menyu.txt ~ Choy 6000 :: main'da choy narxi hali 6000 emas.
commit main menyu.txt ~ Osh 38000 :: Menyudagi boshqa satrlar o'zgarib ketgan.
commit main uslub.css !~ ivory :: Dizayndagi yarim ish main'ga tushib qolgan.
commit main yangi.css yoq :: yangi.css main'ga tushib qolgan: yangi fayllar uchun git stash -u.
branch dizayn :: Oxirida dizayn branch'iga qaytishingiz kerak.
teng dizayn BOSH :: dizayn'da yangi commit bo'lmasligi kerak edi.
fayl uslub.css ~ ivory :: uslub.css dagi yarim ish qaytmagan.
fayl yangi.css ~ flex :: yangi.css qaytmagan.
stash =0 :: Stash ro'yxatida yozuv qoldi: pop yoki drop.
--- hints
- Oddiy `git stash` yangi faylni olmaydi. Avval `git status -s` ni ko'ring: `??` belgisi bor.
- `git stash -u`, `git switch main`, tuzatish va commit, `git switch dizayn`, `git stash pop`.
--- solution
git status -s
git stash -u -m "Dizayn, yarmi"
git switch main
sed -i 's/Choy 5000/Choy 6000/' menyu.txt
git commit -am "Choy narxi 6000"
git switch dizayn
git stash pop
--- wrong
git stash
git switch main
sed -i 's/Choy 5000/Choy 6000/' menyu.txt
git add .
git commit -m "Choy narxi 6000"
git switch dizayn
git stash pop
-
git switch main
sed -i 's/Choy 5000/Choy 6000/' menyu.txt
git commit -am "Choy narxi 6000"
git switch dizayn
-
git stash -u
git switch main
sed -i 's/Choy 5000/Choy 6000/' menyu.txt
git commit -am "Choy narxi 6000"
git switch dizayn

--- task
Stash ro'yxatida uchta yozuv yig'ilib qolgan. Ulardan faqat **aloqa sahifasi** haqidagisi kerak:

- uni papkaga qaytaring va `main` da commit qiling;
- qolgan ikkitasini o'chiring, ular commit'ga tushmasin.
--- setup
@sayt
@ echo "Lag'mon 30000" >> menyu.txt
@ git stash push -m "Lagmon narxi"
@ echo "<p>Telegram: rayhon_oshxona</p>" >> index.html
@ git stash push -m "Aloqa: telegram manzili"
@ echo "h1 { color: red; }" >> uslub.css
@ git stash push -m "Qizil sarlavha"
--- checks
head index.html ~ Telegram :: Telegram manzili commit'da yo'q.
head uslub.css !~ red :: Qizil sarlavha commit'ga tushib qolgan.
head menyu.txt !~ Lag :: Lag'mon commit'ga tushib qolgan.
yangi =1 :: Bitta yangi commit bo'lishi kerak.
saqlangan :: Eski tarix o'zgarib ketgan.
stash =0 :: Stash ro'yxati hali bo'sh emas.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- `git stash list` bilan kerakli yozuv raqamini toping. Shubha bo'lsa: `git stash show -p stash@{1}`.
- `git stash pop stash@{1}`, commit, keyin `git stash clear`.
--- solution
git stash list
git stash pop stash@{1}
git commit -am "Aloqa uchun telegram manzili qo'shildi"
git stash clear
git stash list
--- alt
git stash apply stash@{1}
git commit -am "Telegram"
git stash drop
git stash drop
git stash drop
--- wrong
git stash pop
git commit -am "Aloqa"
git stash clear
-
git stash clear
-
git stash pop
git stash pop
git stash pop
git commit -am "Aloqa"
