Xato qildingiz. Vahima qilmang: Git'da deyarli hamma narsani qaytarsa bo'ladi, faqat to'g'ri buyruqni tanlash kerak. Bu bo'limda beshta vosita bor. Birinchisi — hali **commit qilinmagan** o'zgarish uchun: `git restore`.

## O'zgarishdan voz kechish

Faylni buzib qo'ydingiz va oxirgi saqlangan holiga qaytmoqchisiz:

```git run
@sayt
echo "bir narsalar..." > index.html
git status -s
git restore index.html
git status -s
cat index.html
```

`git restore fayl` ishchi papkadagi faylni **index'dagi** nusxasi bilan almashtiradi. Hech narsa tanlanmagan bo'lsa, u oxirgi commit'dagi bilan bir xil.

O'chib ketgan faylni ham shu qaytaradi:

```git run
@sayt
rm menyu.txt uslub.css
git status -s
git restore .
ls
```

`git restore .` — turgan papkadagi hamma kuzatiladigan fayl.

**Diqqat.** Bu buyruq saqlanmagan ishingizni **qaytarib bo'lmaydigan** qilib o'chiradi: u hech qachon commit qilinmagan, Git'da nusxasi yo'q. So'ramaydi ham. Avval `git diff` bilan nimadan voz kechayotganingizni ko'ring. Ikkilansangiz, avval commit qiling, keyin bekor qiling.

## Index'dan chiqarish

Ortiqcha fayl tanlab yuborilgan bo'lsa, uni index'dan chiqarasiz. Tahriringiz **joyida qoladi**:

```git run
@sayt
@ echo "parol: 12345" > shaxsiy.txt
@ echo "Norin 32000" >> menyu.txt
git add .
git status
git restore --staged shaxsiy.txt
git status
git commit -m "Menyuga norin qo'shildi"
git status -s
```

Bu buyruqni yodlash shart emas: `git status` uni har safar qavs ichida yozib turadi.

| Buyruq | Index | Ishchi papka |
| --- | --- | --- |
| `git restore fayl` | o'zgarmaydi | index'dagidek bo'ladi, **tahrir o'chadi** |
| `git restore --staged fayl` | oxirgi commit'dagidek bo'ladi | o'zgarmaydi |
| `git restore --staged --worktree fayl` | oxirgi commit'dagidek | oxirgi commit'dagidek, **tahrir o'chadi** |

## Tanlangandan keyin yana o'zgargan fayl

`git restore fayl` index'dan olishini shu misolda ko'rasiz:

```git run
@sayt
echo "Norin 32000" >> menyu.txt
git add menyu.txt
echo "xato satr" >> menyu.txt
git status -s
git restore menyu.txt
cat menyu.txt
git status -s
```

`xato satr` yo'qoldi, `Norin` qoldi: u index'da edi. Shuning uchun uzoq ishda oraliq holatni `git add` bilan belgilab borish ham foydali: yarim commit vazifasini bajaradi.

## Eski commit'dagi holatni olish

`--source` qaysi commit'dan olishni aytadi. Tarix o'zgarmaydi, fayl esa eski holiga keladi va oddiy o'zgarish bo'lib ko'rinadi:

```git run
@sayt
git log --oneline -- menyu.txt
git restore --source HEAD~2 menyu.txt
git diff
git commit -am "Osh narxi eski holiga qaytarildi"
git log --oneline -3
```

Faqat ko'rmoqchi bo'lsangiz, faylga tegish shart emas: `git show HEAD~2:menyu.txt`.

Keyinroq o'chirilgan faylni ham shunday qaytarasiz: u bor bo'lgan oxirgi commit'ni topib, `--source` ga berasiz.

```git run
@sayt
@ git rm uslub.css
@ git commit -m "Uslub o'chirildi"
git log --oneline -- uslub.css
git restore --source HEAD~1 uslub.css
git status -s
```

Birinchi satrdagi commit faylni o'chirgani, demak undan oldingisida (`HEAD~1`) fayl hali bor.

## Yangi fayllarni tozalash

`git restore` faqat kuzatiladigan fayllar bilan ishlaydi. Keraksiz **yangi** fayllar uchun `git clean` bor:

```git run
@sayt
@ touch sinov1.txt sinov2.txt
git clean -n
git clean -f
git status
```

`-n` faqat nima o'chishini ko'rsatadi, `-f` o'chiradi, `-d` papkalarni ham qo'shadi. Doim avval `-n`. `.gitignore` dagi fayllarga u tegmaydi.

## Eski nomi: git checkout

2019-yilgacha bu ish `git checkout` bilan qilinardi, hozir ham javoblarning yarmida shunday yozilgan:

| Eski | Yangi |
| --- | --- |
| `git checkout -- fayl` | `git restore fayl` |
| `git reset HEAD fayl` | `git restore --staged fayl` |
| `git checkout HEAD~2 -- fayl` | `git restore --source HEAD~2 --staged --worktree fayl` |

`checkout` branch almashtirish uchun ham ishlatiladi va shu sababli chalkashtiradi. Yangi buyruqlar aynan shuni ajratish uchun qo'shilgan.

## Ko'p uchraydigan xatolar

- **`git restore .` ni `git status` siz yozish.** Bir soatlik ish bir soniyada ketadi.
- **`--staged` ni unutish.** Fayl index'dan chiqmaydi, tahriringiz esa o'chishi mumkin.
- **Yangi faylni restore qilishga urinish.** `pathspec ... did not match any file(s) known to git`: Git bu faylni bilmaydi, qaytaradigan nusxasi yo'q.

Fayl baribir o'chib ketgan bo'lsa, muharriringizni tekshiring: VS Code'da **Timeline** bo'limi saqlangan nusxalarni eslab qoladi.

## Xulosa

- `git restore fayl` — saqlanmagan tahrirdan voz kechish. Qaytarib bo'lmaydi.
- `git restore --staged fayl` — index'dan chiqarish, tahrir qoladi.
- `git restore --source COMMIT fayl` — eski holatni olish, tarix o'zgarmaydi.
- `git clean -n`, keyin `-f` — keraksiz yangi fayllar.

--- task
Ish chalkashib ketdi. Holat shunday:

- `index.html` buzilgan va **index'ga ham qo'shib yuborilgan**, uni oxirgi commit'dagi holiga to'liq qaytaring;
- `menyu.txt` ga norin yozilgan, bu **kerakli** o'zgarish, commit qilinsin;
- `uslub.css` tasodifan o'chirilgan, qaytaring.
--- setup
@sayt
@ echo "BUZILDI" > index.html
@ git add index.html
@ echo "Norin 32000" >> menyu.txt
@ rm uslub.css
--- checks
fayl uslub.css ~ color :: uslub.css hali yo'q: git restore uslub.css.
fayl index.html ~ rayhon :: index.html hali buzuq. U index'da ham buzuq turibdi, shuning uchun oddiy git restore yetmaydi.
index index.html !~ buzildi :: Ishchi papkada tuzaldi, lekin index'da buzuq nusxasi turibdi: --staged.
fayl menyu.txt ~ norin :: Norin yo'qolib qoldi, u kerakli o'zgarish edi. «Boshidan» bosib, fayllarni nomma-nom tiklang.
head menyu.txt ~ norin :: Menyudagi o'zgarish hali commit qilinmagan.
head index.html ~ rayhon :: Buzuq index.html commit'ga tushib qolgan.
yangi =1 :: Bitta yangi commit bo'lishi kerak.
toza :: Yana saqlanmagan o'zgarish bor: git status.
--- hints
- `git status` har fayl uchun kerakli buyruqni qavs ichida yozib turibdi.
- `index.html` uchun ikki joy: `git restore --staged --worktree index.html` yoki ketma-ket ikki buyruq.
- `git restore .` bu yerda xavfli: norin ham o'chadi.
--- solution
git status
git restore --staged --worktree index.html
git restore uslub.css
git commit -am "Menyuga norin qo'shildi"
--- alt
git restore --staged index.html
git restore index.html uslub.css
git add menyu.txt
git commit -m "Norin"
-
git checkout HEAD -- index.html uslub.css
git commit -am "Norin"
--- wrong
git restore .
git commit -am "Norin"
-
git restore index.html uslub.css
git commit -am "Norin"
-
git restore --staged .
git restore .

--- task
Kimdir `aloqa.html` sahifasini keraksiz deb o'chirib, commit qilgan. Undan keyin yana bir commit bo'lgan. Mijozlar aloqa sahifasini so'rayapti: uni **oxirgi mazmuni bilan** qaytaring va yangi commit qiling. Tarix o'zgarmasin.
--- setup
@sayt
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ git add .
@ git commit -m "Aloqa sahifasi ochildi"
@ echo "<p>Chilonzor, 5-uy</p>" >> aloqa.html
@ git commit -am "Aloqaga manzil qo'shildi"
@ git rm aloqa.html
@ git commit -m "Eski sahifalar olib tashlandi"
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
--- checks
saqlangan :: Eski tarix o'zgarib ketgan. «Boshidan» bosib, faqat yangi commit qo'shing.
fayl aloqa.html bor :: aloqa.html hali yo'q.
fayl aloqa.html ~ chilonzor :: Bu sahifaning eski ko'rinishi: manzil yo'q. O'chirilishidan oldingi oxirgi commit'dan oling.
head aloqa.html ~ chilonzor :: Fayl qaytdi, lekin commit qilinmadi. U yangi fayl, avval git add.
head menyu.txt ~ norin :: Menyu eski holiga qaytib qolgan: faqat aloqa.html kerak edi.
yangi =1 :: Bitta yangi commit bo'lishi kerak.
--- hints
- `git log --oneline -- aloqa.html` sahifaning tarixini ko'rsatadi, eng yuqoridagisi uni o'chirgan commit.
- O'chirgan commit `HEAD~1`, undan oldingisi `HEAD~2`.
- `git restore --source HEAD~2 aloqa.html`, keyin `git add` va commit.
--- solution
git log --oneline -- aloqa.html
git restore --source HEAD~2 aloqa.html
cat aloqa.html
git add aloqa.html
git commit -m "Aloqa sahifasi qaytarildi"
--- alt
git checkout HEAD~2 -- aloqa.html
git commit -m "Aloqa qaytdi"
-
git show HEAD~2:aloqa.html > aloqa.html
git add .
git commit -m "Aloqa qaytdi"
-
git revert HEAD~1
--- wrong
git restore --source HEAD~3 aloqa.html
git add .
git commit -m "Aloqa"
-
git reset --hard HEAD~2
-
git restore --source HEAD~2 .
git add .
git commit -m "Aloqa"
