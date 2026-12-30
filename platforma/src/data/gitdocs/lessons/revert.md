Xato commit allaqachon serverda, ustiga boshqa commit'lar ham qo'shilgan. Tarixni qayta yozish mumkin emas. **`git revert`** aynan shu holat uchun: u eski commit'ni o'chirmaydi, uning **teskarisini** yangi commit qilib qo'shadi.

## Oddiy holat

```git run
@sayt
@ echo "Osh 380" > menyu.txt
@ git commit -am "Narxlar yangilandi"
git show
git revert --no-edit HEAD
git log --oneline -3
git show
cat menyu.txt
```

Ikki farqni solishtiring: birinchisida minus bo'lgan satrlar ikkinchisida plyus bo'ldi. Natijada fayl xato commit'dan oldingi holiga qaytdi, tarixda esa ikkalasi ham qoldi: xato ham, uning bekor qilingani ham.

`--no-edit` tayyor xabarni qabul qiladi. U yozilmasa, Git muharrir ochadi: `This reverts commit …` satridan keyin **sababini** yozib qo'yish yaxshi odat.

## O'rtadagi commit'ni bekor qilish

Revert faqat oxirgisi bilan emas, **istalgan** commit bilan ishlaydi. Undan keyingi ishlar joyida qoladi:

```git run
@sayt
git log --oneline
git revert --no-edit HEAD~2
git log --oneline -3
ls
```

`HEAD~2` — «Sarlavha rangi berildi». Undan keyingi narx va telefon joyida, faqat `uslub.css` ketdi, chunki uni aynan o'sha commit yaratgan edi.

Nega bu mumkin? Revert faylni eski holiga **qaytarmaydi**, u faqat o'sha commit'ning farqini teskari qo'llaydi. `restore --source` bilan farqi ham shu: u butun faylni eski holiga keltiradi va keyingi o'zgarishlarni ham yo'qotadi.

## Konflikt

O'sha satrlar keyin yana o'zgargan bo'lsa, Git nima qilishni bilmaydi va sizdan so'raydi:

```git run error
@sayt
@ sed -i 's/38000/42000/' menyu.txt
@ git commit -am "Osh narxi yana oshdi"
git log --oneline -3
git revert --no-edit HEAD~2
cat menyu.txt
git status
```

`HEAD~2` oshni 35 000 dan 38 000 ga o'tkazgan. Uni bekor qilish — «38 000 ni 35 000 ga qaytar» degani, lekin faylda endi 42 000 turibdi. Git joyni belgilab qo'ydi:

- `<<<<<<< HEAD` va `=======` orasida — hozirgi holat;
- `=======` va `>>>>>>>` orasida — revert taklif qilayotgan holat.

Ikki yo'lingiz bor. **Voz kechish:** `git revert --abort` hammasini boshlanish holiga qaytaradi. **Hal qilish:** faylda to'g'ri matnni qoldirib, belgilarni o'chirasiz, keyin `git add` va `git revert --continue`.

```git run error
@sayt
@ sed -i 's/38000/42000/' menyu.txt
@ git commit -am "Osh narxi yana oshdi"
git revert --no-edit HEAD~2
nano menyu.txt
| Osh 35000
| Manti 28000
| Choy 5000
git add menyu.txt
git revert --continue
git log --oneline -3
```

Konfliktlar 2-bosqichda branch'lar bilan birga batafsil o'rganiladi.

## Bir nechtasini bekor qilish

Ketma-ket commit'larni **yangisidan eskisiga** qarab bekor qilasiz, shunda konflikt chiqmaydi. `-n` commit qilmasdan o'zgarishni index'ga qo'yadi, natijada hammasi bitta commit bo'ladi:

```git run
@sayt
git revert -n HEAD
git revert -n HEAD~1
git status
git commit -m "Telefon va narx o'zgarishi bekor qilindi"
git log --oneline -2
```

`HEAD~1` ikkinchi marta ham to'g'ri: `-n` commit yaratmagani uchun `HEAD` joyida turibdi.

## Bekor qilishni bekor qilish

Fikringizdan qaytdingiz, o'sha o'zgarish kerak ekan. Revert ham oddiy commit, demak **uni ham revert qilasiz**:

```git run
@sayt
git revert --no-edit HEAD
git revert --no-edit HEAD
git log --oneline -3
cat index.html
```

Git ikkinchisining xabarini `Reapply "…"` deb yozdi: o'zgarish qaytarildi.

## Ko'p uchraydigan xatolar

- **`git revert HEAD~2` ni «ikkita oldingi holatga qayt» deb tushunish.** Yo'q: u faqat **bitta**, aynan `HEAD~2` commit'ini bekor qiladi. O'sha holatga qaytish — [reset](/git/reset).
- **Saqlanmagan ish bilan boshlash.** Papkada o'zgarish bo'lsa, Git to'xtaydi: `your local changes would be overwritten`. Avval commit qiling.
- **Konfliktda belgilarni qoldirib commit qilish.** `<<<<<<<` faylda qolsa, sayt ham, dastur ham buziladi. Commit'dan oldin `git diff --staged`.
- **Xato kalit yoki parolni revert bilan «o'chirish».** U eski commit'da qoladi. Kalitni almashtirish kerak.

## Xulosa

- `git revert COMMIT` o'sha commit'ning teskarisini yangi commit qilib qo'shadi.
- Tarix o'zgarmaydi, shuning uchun umumiy branch'da xavfsiz.
- O'rtadagi commit ham bekor qilinadi, keyingi ishlar qoladi.
- Konfliktda: tuzatish → `git add` → `git revert --continue`, yoki `git revert --abort`.

--- task
Jamoa branch'ida kimdir menyudan mantini olib tashlagan. Undan keyin yana ikkita foydali commit bo'lgan. Mantini qaytaring:

- faqat o'sha bitta commit bekor bo'lsin;
- keyingi ishlar joyida qolsin;
- tarix qayta yozilmasin.
--- setup
@sayt
@ nano menyu.txt
| Osh 38000
| Choy 5000
@ git commit -am "Menyu qisqartirildi"
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ git add .
@ git commit -m "Aloqa sahifasi ochildi"
@ echo "p { color: gray; }" >> uslub.css
@ git commit -am "Matn rangi berildi"
--- checks
saqlangan :: Eski tarix o'zgarib ketgan. Umumiy branch'da bunday qilib bo'lmaydi: git revert kerak.
fayl menyu.txt ~ ^Manti 28000 :: Manti hali qaytmagan.
fayl aloqa.html bor :: Aloqa sahifasi yo'qolib qoldi, u foydali commit edi.
fayl uslub.css ~ gray :: Matn rangi yo'qolib qoldi, u foydali commit edi.
head menyu.txt ~ ^Manti 28000 :: O'zgarish hali commit qilinmagan.
xabar HEAD ~ ^This reverts commit :: Bekor qilish git revert bilan bo'lsin: xabarda qaysi commit bekor qilingani yozilib qoladi.
yangi =1 :: Bitta yangi commit bo'lishi kerak.
--- hints
- `git log --oneline` da «Menyu qisqartirildi» nechanchi o'rinda? Oxirgisi `HEAD`, undan oldingisi `HEAD~1`.
- `git revert --no-edit HEAD~2`.
--- solution
git log --oneline
git show HEAD~2
git revert --no-edit HEAD~2
cat menyu.txt
--- wrong
git reset --hard HEAD~3
-
git restore --source HEAD~3 .
git add .
git commit -m "Manti qaytdi"
-
git revert --no-edit HEAD

--- task
Choy narxi avval 5 000 dan 7 000 ga, keyin 9 000 ga ko'tarilgan. Rahbar «Choy 7000 bo'ldi» commit'ini bekor qilishni so'radi va natijada narx yana **5 000** bo'lsin dedi. `git revert` konflikt beradi: uni hal qiling va revert'ni oxiriga yetkazing.
--- setup
@sayt
@ sed -i 's/Choy 5000/Choy 7000/' menyu.txt
@ git commit -am "Choy 7000 bo'ldi"
@ sed -i 's/Choy 7000/Choy 9000/' menyu.txt
@ git commit -am "Choy 9000 bo'ldi"
--- checks
yozdi git\s+revert :: Avval git revert bilan «Choy 7000 bo'ldi» commit'ini bekor qilishni boshlang.
fayl menyu.txt !~ (<<<<|====|>>>>) :: Faylda konflikt belgilari qolgan: <<<<<<<, =======, >>>>>>>. Ularni o'chirib tashlang.
fayl menyu.txt = Osh 38000\nManti 28000\nChoy 5000 :: Menyuda uchta satr bo'lishi va choy 5000 turishi kerak.
head menyu.txt ~ ^Choy 5000$ :: Fayl to'g'ri, lekin revert tugamagan: git add menyu.txt, keyin git revert --continue.
xabar HEAD ~ ^This reverts commit :: Oxirgi commit revert emas. Konfliktdan keyin git revert --continue bilan yakunlang.
saqlangan :: Eski tarix o'zgarib ketgan.
toza :: Hali tugallanmagan narsa bor: git status.
--- hints
- Kerakli commit `HEAD~1`: `git revert HEAD~1`.
- `nano menyu.txt`: belgilangan bo'lak o'rnida faqat `Choy 5000` qolsin.
- `git add menyu.txt`, `git revert --continue`.
--- flags
xato
--- solution
git revert --no-edit HEAD~1
nano menyu.txt
| Osh 38000
| Manti 28000
| Choy 5000
git add menyu.txt
git revert --continue
git log --oneline -3
--- wrong
git revert HEAD~1
git add menyu.txt
git revert --continue
-
git revert HEAD~1
git revert --abort
-
git revert HEAD~1
nano menyu.txt
| Osh 38000
| Manti 28000
| Choy 9000
git add menyu.txt
git commit -m "Choy"
