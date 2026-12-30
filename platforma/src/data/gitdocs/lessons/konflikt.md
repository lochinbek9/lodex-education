**Konflikt** — ikki branch bir joyni har xil o'zgartirgan va Git qaysi biri to'g'riligini bilmaydi. Bu nosozlik emas va hech narsa buzilmagan: Git to'xtab, qarorni sizga berdi. Yangi boshlovchilar aynan shu yerda qo'rqadi, holbuki tartib to'rt qadam.

## Konflikt qanday ko'rinadi

Siz osh narxini 40 000 qildingiz, Bobur esa boshqa branch'da 42 000.

```git run error
@sayt
@ git switch -c bobur-narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git merge bobur-narx
git status
cat menyu.txt
```

Fayl ichida Git qo'ygan belgilar:

| Belgi | Ma'nosi |
| --- | --- |
| `<<<<<<< HEAD` | Shu yerdan **siz turgan branch** dagi matn boshlanadi |
| `=======` | Ikki variant orasidagi chegara |
| `>>>>>>> bobur-narx` | **Qo'shilayotgan branch** dagi matn shu yerda tugaydi |

Belgilardan tashqaridagi satrlar konfliktsiz birlashgan, ularga tegilmaydi.

## Hal qilish: to'rt qadam

1. `git status` — qaysi fayllar `both modified` ekanini ko'ring.
2. Faylni oching, kerakli matnni qoldiring, **uchala belgini ham o'chiring**.
3. `git add fayl` — «bu fayl hal qilindi» degani.
4. `git commit` — birlashtirishni yakunlaydi.

```git run error
@sayt
@ git switch -c bobur-narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git merge bobur-narx
nano menyu.txt
| Osh 41000
| Manti 28000
| Choy 5000
git diff
git add menyu.txt
git status
git commit --no-edit
git log --oneline --graph -4
```

Bu misolda Bobur bilan gaplashib, 41 000 ga kelishildi: to'g'ri javob har doim ham ikkisidan biri emas. Ba'zan ikkala satr ham kerak bo'ladi. **Nima to'g'ri ekanini kod emas, ish hal qiladi**: narx haqida hamkasbdan so'rash bir daqiqa, noto'g'ri narx bilan chiqqan sayt — ancha qimmat.

`git diff` konflikt paytida ikki ustunli belgi bilan chiqadi: birinchi ustun sizga nisbatan, ikkinchisi ularga nisbatan farq. `++` — ikkalasida ham yo'q, siz yozgan satr.

## Butun faylni bir tomondan olish

Ba'zan tanlash oson: butun fayl ularnikidek yoki meniki kabi bo'lsin.

```git run error
@sayt
@ git switch -c bobur-narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git merge bobur-narx
git checkout --theirs menyu.txt
cat menyu.txt
git add menyu.txt
git commit -m "Narxlar birlashtirildi: Boburniki to'g'ri"
```

`--ours` — turgan branch'ingizdagi, `--theirs` — qo'shilayotgan branch'dagi fayl. Ehtiyot bo'ling: ikkinchi tomonning **shu fayldagi hamma** o'zgarishi tashlanadi, konfliktsizlari ham.

## Voz kechish

Vaqt yo'q, tushunmadingiz yoki noto'g'ri branch'ni qo'shib yubordingiz. Hamma narsa merge'dan oldingi holatga qaytadi:

```git run error
@sayt
@ git switch -c bobur-narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git merge bobur-narx
git merge --abort
git status
cat menyu.txt
```

Shu buyruqni bilsangiz, konfliktdan qo'rqishga sabab qolmaydi: istalgan payt orqaga qaytasiz.

## O'chirilgan va o'zgartirilgan fayl

Bir tomon faylni o'chirgan, ikkinchisi tahrir qilgan. Belgilar qo'yilmaydi, chunki solishtiradigan ikki matn yo'q:

```git run error
@sayt
@ git switch -c tozalash
@ git rm uslub.css
@ git commit -m "Eski uslub fayli o'chirildi"
@ git switch main
@ echo "p { margin: 0; }" >> uslub.css
@ git commit -am "Matn oralig'i tuzatildi"
git merge tozalash
git status
git rm uslub.css
git commit --no-edit
```

Fayl qolsin desangiz `git add uslub.css`, o'chsin desangiz `git rm uslub.css`.

## VS Code'da

VS Code konfliktli faylni o'zi taniydi va satr tepasida tugmalar chiqaradi: **Accept Current Change** (sizniki), **Accept Incoming Change** (ularniki), **Accept Both Changes** (ikkalasi). Tugmalar faqat matnni tahrirlaydi, `git add` va `git commit` ni baribir qilasiz.

## Kamroq konflikt uchun

- **Branch qisqa yashasin.** Ikki kunlik branch'da konflikt kam, ikki oylikda deyarli aniq.
- **`main` dagi yangilikni tez-tez oling**: o'z branch'ingizda turib `git merge main`.
- **Bir vaqtda bitta faylni qayta formatlamang.** Hamma satr o'zgarsa, hamma satr konflikt beradi.
- **Kim nima qilayotganini ayting.** Ko'p konflikt Git'da emas, kelishuvda boshlanadi.

## Ko'p uchraydigan xatolar

- **Belgilar faylda qolib ketadi.** Git `git add` dan keyin tekshirmaydi, `<<<<<<<` saytga chiqib ketadi. Commit'dan oldin `git diff --staged` ni o'qing yoki `grep "<<<<<<<" fayl`.
- **O'ylamasdan o'zinikini qoldirish.** Hamkasbning ishi jimgina yo'qoladi va buni bir hafta keyin payqashadi.
- **Konflikt o'rtasida boshqa ishni boshlash.** Avval tugating yoki `--abort`.

## Xulosa

- Konflikt — bir joyning ikki xil o'zgarishi, qaror sizdan.
- Fayl to'g'rilanadi, belgilar o'chiriladi, `git add`, `git commit`.
- `git merge --abort` hammasini orqaga qaytaradi.
- `--ours` va `--theirs` butun faylni bir tomondan oladi.

--- task
`main` da osh narxi yangilangan, `yangi-menyu` branch'ida esa oshning nomi aniqlashtirilgan. Ikki o'zgarish bitta satrda. `yangi-menyu` ni `main` ga birlashtiring, natijada:

- satr `To'y oshi 40000` bo'lsin: **nomi** branch'dan, **narxi** `main` dan;
- manti va choy joyida qolsin;
- branch qo'shgan `norin.txt` ham kirsin.
--- setup
@sayt
@ git switch -c yangi-menyu
@ sed -i "s/Osh 38000/To'y oshi 38000/" menyu.txt
@ echo "Norin 32000" > norin.txt
@ git add .
@ git commit -m "Taom nomlari aniqlashtirildi"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
--- checks
fayl menyu.txt !~ <<<<<<<|=======|>>>>>>> :: Faylda konflikt belgilari qolib ketgan.
head menyu.txt = To'y oshi 40000\nManti 28000\nChoy 5000 :: Commit'dagi menyu kutilgandek emas. Birinchi satr: To'y oshi 40000, qolganlari o'zgarmaydi.
ichida BOSH:yangi-menyu main :: yangi-menyu main'ga birlashtirilmagan.
ichida BOSH main :: main'dagi eski commit yo'qolgan.
otalar main =2 :: Natija merge commit bo'lishi kerak.
head norin.txt ~ norin :: norin.txt birlashtirishdan tushib qolgan.
toza :: Birlashtirish hali tugamagan: git status.
--- hints
- `git merge yangi-menyu` to'xtagach, `nano menyu.txt` bilan faylni oching va belgilarning uchalasini ham o'chiring.
- To'g'ri matn: `To'y oshi 40000`, `Manti 28000`, `Choy 5000`. Keyin `git add menyu.txt` va `git commit --no-edit`.
--- flags
xato
--- solution
git merge yangi-menyu
nano menyu.txt
| To'y oshi 40000
| Manti 28000
| Choy 5000
git add menyu.txt
git commit --no-edit
git log --oneline --graph
--- wrong
git merge yangi-menyu
git add .
git commit --no-edit
-
git merge yangi-menyu
git checkout --theirs menyu.txt
git add .
git commit --no-edit
-
nano menyu.txt
| To'y oshi 40000
| Manti 28000
| Choy 5000
git commit -am "Menyu"
-
git merge yangi-menyu
nano menyu.txt
| To'y oshi 40000
| Manti 28000
| Choy 5000

--- task
Kimdir `eski-tajriba` branch'ini birlashtirishni boshlab, konfliktda tashlab ketgan. Repozitoriy hozir yarim holatda. Bu branch umuman kerak emas ekan:

- birlashtirishdan voz keching, `main` avvalgidek qolsin;
- `eski-tajriba` branch'ini butunlay o'chiring.
--- setup
@sayt
@ git switch -c eski-tajriba
@ sed -i 's/Choy 5000/Choy 9000/' menyu.txt
@ git commit -am "Choy narxi tajriba"
@ git switch main
@ sed -i 's/Choy 5000/Choy 6000/' menyu.txt
@ git commit -am "Choy narxi 6000"
@ git merge eski-tajriba
--- checks
teng main BOSH :: main o'zgarib qolgan, u avvalgi commit'ida turishi kerak.
fayl menyu.txt ~ Choy 6000 :: menyu.txt da choy narxi 6000 bo'lishi kerak.
fayl menyu.txt !~ <<<<<<< :: Faylda konflikt belgilari turibdi.
toza :: Birlashtirish hali to'xtatilmagan: git status.
branchlar main :: eski-tajriba branch'i hali bor.
--- hints
- Avval `git status` ni o'qing: voz kechish buyrug'i uning ichida yozilgan.
- `git merge --abort`, keyin `git branch -D eski-tajriba` (ishi qo'shilmagan, shuning uchun katta `-D`).
--- solution
git status
git merge --abort
git branch -D eski-tajriba
git log --oneline
--- alt
git reset --hard
git branch -D eski-tajriba
--- wrong
git add .
git commit --no-edit
git branch -d eski-tajriba
-
git merge --abort
