Shu paytgacha hamma commit bitta chiziqqa, `main` ga tushdi. Endi tasavvur qiling: saytga yangi buyurtma sahifasini uch kun yozasiz, ikkinchi kuni esa telefon raqamini zudlik bilan tuzatish kerak bo'lib qoldi. Yarim tayyor sahifa bilan birga chiqarib bo'lmaydi. **Branch** (shox) aynan shu muammoni hal qiladi: har ish o'z chizig'ida boradi va tayyor bo'lgandagina asosiysiga qo'shiladi.

## Branch — commit'ga qo'yilgan nom

Branch fayllarning nusxasi emas. U bitta commit'ning hash'i yozilgan kichkina belgi, xolos. Shuning uchun branch ochish bir zumda bo'ladi va loyiha qancha katta bo'lsa ham joy olmaydi.

```git run
@sayt
git branch
git branch buyurtma
git branch
git log --oneline -2
```

Birinchi `git branch` ro'yxatda faqat `main` ni ko'rsatdi. `git branch buyurtma` yangi nom qo'ydi. Oxirgi satrda ikkala nom **bitta commit'da** turibdi: hali hech narsa ajralmagan. Yulduzcha va `HEAD` esa siz hali `main` da ekaningizni aytadi: `git branch nom` branch yaratadi, lekin unga **o'tkazmaydi**.

## O'tish va birinchi ayrilish

```git run
@sayt
git branch buyurtma
git switch buyurtma
echo "<h1>Buyurtma</h1>" > buyurtma.html
git add buyurtma.html
git commit -m "Buyurtma sahifasi ochildi"
git log --oneline -3
```

Chizmaga qarang: `buyurtma` bir qadam oldinga ketdi, `main` joyida qoldi. Qoida oddiy: **commit qilganda faqat siz turgan branch suriladi**. Git siz qaysi branch'da ekaningizni `HEAD` orqali biladi.

| Nom | Nima | Qachon suriladi |
| --- | --- | --- |
| `main`, `buyurtma` | Branch: bitta commit'ga ko'rsatkich | Shu branch'da turib commit qilganda |
| `HEAD` | Siz turgan joy, odatda branch nomi | `git switch` qilganda |
| Commit | Loyihaning o'sha paytdagi surati | Hech qachon |

## Ikki chiziq

Endi `main` ga qaytib, shoshilinch tuzatishni qilamiz.

```git run
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add buyurtma.html
@ git commit -m "Buyurtma sahifasi ochildi"
ls
git switch main
ls
echo "h1 { margin: 0; }" >> uslub.css
git commit -am "Sarlavha oralig'i tuzatildi"
git log --oneline --graph --all
```

`main` ga o'tganda `buyurtma.html` papkadan **yo'qoldi**. U o'chmadi: Git papkani `main` dagi suratga moslab qo'ydi. `buyurtma` ga qaytsangiz, fayl ham qaytadi.

Oxirgi buyruqni eslab qoling, uni har kuni ishlatasiz: `--graph` chiziqlarni chizadi, `--all` hamma branch'ni ko'rsatadi. `--all` siz faqat turgan branch'ingiz tarixi chiqadi va qolganlari «yo'qolgandek» ko'rinadi.

## Qachon branch ochiladi

Ishda tartib odatda shunday: `main` doim ishlaydigan holatda turadi, unga to'g'ridan-to'g'ri yozilmaydi. **Har vazifaga bitta branch**: yangi imkoniyat, xato tuzatish, tajriba. Vazifa tugasa, branch `main` ga qo'shiladi va o'chiriladi.

Yaxshi branch nomi qisqa va ish haqida aytadi:

| Nom | Baho |
| --- | --- |
| `buyurtma-sahifasi`, `fix/telefon-raqami` | Yaxshi: ish nomidan ko'rinib turibdi |
| `feature/123-tolov` | Yaxshi: vazifa raqami ham bor |
| `aziza`, `yangi`, `test2` | Yomon: ichida nima borligini hech kim bilmaydi |
| `tolov sahifasi` | Xato: nomda bo'sh joy bo'lmaydi |

`/` belgisi papka emas, faqat guruhlash uchun. Kirill harfi va `'` belgisi bilan nom ochish mumkin, lekin buyruq satrida noqulay, lotin harfi va chiziqchada qoling.

## Adashib main'ga commit qilib qo'ydim

Eng ko'p uchraydigan holat. Branch commit'ga qo'yilgan nom ekanini tushungan odam uni uch buyruqda hal qiladi:

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
git log --oneline -2
git branch norin
git reset --hard HEAD~1
git log --oneline --graph --all -3
```

1. Hozirgi commit'ga yangi nom qo'yildi: endi u yo'qolmaydi.
2. `main` bir qadam orqaga surildi.
3. Ishni `git switch norin` bilan davom ettirasiz.

`reset --hard` dan oldin `git status` toza ekanini tekshiring: [reset darsida](/git/reset) ko'rganimizdek, u saqlanmagan ishni o'chiradi. Commit serverga yuborilgan bo'lsa, `main` ni orqaga surmang.

## Ko'p uchraydigan xatolar

- **`git branch nom` dan keyin o'tishni unutish.** Commit eski branch'ga tushadi. Yaratib, darrov o'tish: `git switch -c nom` ([keyingi dars](/git/switch)).
- **Branch'ni papkadagi nusxa deb o'ylash.** Loyihaning `sayt-yangi` degan nusxasini ochish shart emas: bitta papka, ichida bir necha chiziq.
- **Bitta branch'da besh xil ish.** Bittasi kechiksa, qolgan to'rttasi ham kutadi.

## Xulosa

- Branch — bitta commit'ga qaragan nom, nusxa emas.
- `git branch nom` yaratadi, `git switch nom` o'tkazadi.
- Commit faqat turgan branch'ingizni suradi.
- `git log --oneline --graph --all` hamma chiziqni ko'rsatadi.
- Har vazifaga alohida, nomi tushunarli branch oching.

--- task
Menyuga chegirma qo'shmoqchisiz, lekin egasi hali rozi bo'lmagan. **`chegirma`** nomli branch oching va shu branch'da:

- `chegirma.txt` faylini yarating, ichida `Dushanba kuni 10% chegirma` satri bo'lsin;
- uni commit qiling.

`main` o'zgarmasin.
--- setup
@sayt
--- checks
bor chegirma :: chegirma nomli branch hali yo'q.
commit chegirma chegirma.txt ~ 10% :: chegirma branch'ida chegirma.txt fayli saqlanmagan.
teng main BOSH :: main o'zgarib qolgan: commit chegirma branch'ida bo'lishi kerak edi.
ichida BOSH chegirma :: chegirma branch'i main'dagi tarixdan ajralishi kerak.
toza :: Saqlanmagan narsa qoldi: git status ni ko'ring.
--- hints
- Branch yaratish va unga o'tish — ikki alohida ish. Commit'dan oldin `git branch` bilan qayerda ekaningizni tekshiring.
- `git branch chegirma`, `git switch chegirma`, keyin `echo "..." > chegirma.txt`, `git add`, `git commit`.
--- solution
git branch chegirma
git switch chegirma
echo "Dushanba kuni 10% chegirma" > chegirma.txt
git add chegirma.txt
git commit -m "Dushanba chegirmasi qo'shildi"
git log --oneline --graph --all
--- alt
git switch -c chegirma
echo "Dushanba kuni 10% chegirma" > chegirma.txt
git add .
git commit -m "Chegirma"
git switch main
--- wrong
git branch chegirma
echo "Dushanba kuni 10% chegirma" > chegirma.txt
git add chegirma.txt
git commit -m "Chegirma"
-
git branch chegirma
git switch chegirma
echo "Dushanba kuni 10% chegirma" > chegirma.txt

--- task
Adashib ikkita commit'ni to'g'ridan-to'g'ri `main` ga qilib qo'ygansiz: buyurtma sahifasi va uning uslubi. Hali hech qayerga yuborilmagan. Vaziyatni to'g'rilang:

- ikkala commit **`buyurtma`** branch'ida bo'lsin;
- `main` ulardan oldingi holatga qaytsin.
--- setup
@sayt
@ git branch eski
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "form { padding: 8px; }" >> uslub.css
@ git commit -am "Buyurtma formasi uslubi"
@ git branch -D eski
--- checks
bor buyurtma :: buyurtma branch'i hali yo'q.
teng buyurtma BOSH :: buyurtma ikkala yangi commit'ni o'z ichiga olishi kerak.
teng main BOSH~2 :: main ikki qadam orqaga qaytishi kerak edi.
toza :: Papkada saqlanmagan o'zgarish qoldi.
--- hints
- Avval commit'larga yangi nom qo'ying, shunda main orqaga surilganda ular yo'qolmaydi.
- `git branch buyurtma`, keyin main'da turib `git reset --hard HEAD~2`.
--- solution
git log --oneline
git branch buyurtma
git reset --hard HEAD~2
git log --oneline --graph --all
--- alt
git switch -c buyurtma
git branch -D main
git branch main HEAD~2
--- wrong
git reset --hard HEAD~2
git branch buyurtma
-
git branch buyurtma
git reset --soft HEAD~2
-
git branch buyurtma
git revert --no-edit HEAD
git revert --no-edit HEAD~2
