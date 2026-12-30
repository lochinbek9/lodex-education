Git'da saqlash ikki qadamdan iborat: tanlash va suratga olish. Ko'pchilik `git add .` ni o'ylamay yozib ketadi va keyin commit ichidan keraksiz fayl chiqqaniga hayron bo'ladi. Bu dars tanlash qanday ishlashini tushuntiradi.

## Uch joy

| Joy | Bu nima | Unga nima olib keladi |
| --- | --- | --- |
| **Ishchi papka** (*working tree*) | Diskdagi oddiy fayllar, muharrirda ochadiganingiz | O'zingizning tahriringiz |
| **Index** (*staging area*) | Keyingi commit'ning qoralamasi | `git add` |
| **Repozitoriy** | `.git` ichidagi commit'lar | `git commit` |

Buni ko'chib o'tishga o'xshatsa bo'ladi: uydagi narsalar — ishchi papka, ochiq turgan quti — index, yopishtirilib, ustiga yozilgan quti — commit. Yopilguncha qutidan narsa olsangiz ham, qo'shsangiz ham bo'ladi.

Terminal ostidagi uch ustunli panel aynan shu uch joyni ko'rsatadi.

## Faylning yo'li

```git run
@sayt
echo "<footer>2027</footer>" >> index.html
echo "Rayhon oshxonasi sayti" > README.md
git status
git add index.html
git status
git add README.md
git commit -m "Pastki qism va README qo'shildi"
```

Fayl to'rt holatdan birida bo'ladi:

- **untracked** — yangi, Git uni kuzatmaydi (`README.md` boshida);
- **modified** — kuzatiladi va o'zgargan, lekin tanlanmagan (`index.html` boshida);
- **staged** — index'da, keyingi commit'ga kiradi;
- **unmodified** — oxirgi commit'dagi bilan bir xil. Bunday fayllar `git status` da ko'rinmaydi.

## Index faylni emas, o'sha paytdagi mazmunni oladi

Bu darsning eng muhim joyi. `git add` **o'sha lahzadagi** mazmunni index'ga ko'chiradi. Undan keyingi tahrir index'ga o'zi tushmaydi:

```git run
@sayt
echo "Mastava 25000" >> menyu.txt
git add menyu.txt
echo "Norin 32000" >> menyu.txt
git status -s
git commit -m "Mastava qo'shildi"
git show
git status -s
```

Bitta fayl bir vaqtda ikki ustunda turdi: tanlangan qismi (mastava) commit'ga kirdi, keyin yozilgani (norin) ishchi papkada qoldi. Uni ham saqlash uchun yana `git add` kerak.

## git status -s ni o'qish

Qisqa ko'rinishda har satr boshida ikki belgi turadi: **chapdagisi — index, o'ngdagisi — ishchi papka**.

| Belgi | Ma'nosi |
| --- | --- |
| `??` | yangi fayl, kuzatilmaydi |
| `A ` | yangi fayl, tanlangan |
| `M ` | o'zgarish tanlangan |
| ` M` | o'zgarish bor, tanlanmagan |
| `MM` | bir qismi tanlangan, keyin yana o'zgargan |
| `D ` | o'chirilishi tanlangan |
| `R ` | nomi almashgani tanlangan |

## Nimani tanlash mumkin

```git run
@sayt
@ mkdir rasm
@ touch rasm/osh.jpg rasm/manti.jpg
@ echo "p { margin: 0; }" >> uslub.css
@ echo "Somsa 8000" >> menyu.txt
git status -s
git add uslub.css menyu.txt
git status -s
git add rasm
git status -s
```

| Buyruq | Nimani tanlaydi |
| --- | --- |
| `git add fayl1 fayl2` | Faqat shu fayllar |
| `git add papka` | Papka ichidagi hamma o'zgarish |
| `git add .` | Turgan papkangiz va uning ichidagi hammasi |
| `git add -A` | Butun repozitoriy, qayerda turganingizdan qat'i nazar |
| `git add -u` | Faqat avvaldan kuzatiladigan fayllar, yangilarisiz |
| `git add "*.css"` | Andozaga mos fayllar |

`git add .` qulay, lekin undan **oldin** `git status` ni o'qish shart: parol yozilgan fayl yoki 200 megabaytli video ham shu bilan ketib qoladi.

## O'chirish va nomini o'zgartirish ham tanlanadi

Fayl o'chirilgani ham o'zgarish, uni ham commit'ga kiritish kerak. `git rm` va `git mv` faylni o'zgartirib, darrov index'ga ham yozadi:

```git run
@sayt
git rm uslub.css
git mv menyu.txt taomlar.txt
git status
git commit -m "Uslub o'chirildi, menyu nomi o'zgardi"
```

Oddiy `rm` va `mv` bilan qilsangiz ham bo'ladi, faqat keyin `git add -A` kerak. Git «nom o'zgargani» ni alohida saqlamaydi. U eski fayl yo'qolib, juda o'xshash yangisi paydo bo'lganini ko'rib, buni o'zi taxmin qiladi.

## Bitta fayldan bir qismini tanlash

Bir faylda ikki xil ish qilgan bo'lsangiz, ularni ikki commit'ga ajratish mumkin:

```git
git add -p menyu.txt
```

Git o'zgarishlarni bo'lak-bo'lak ko'rsatib, har biri uchun so'raydi: `y` — tanla, `n` — qoldir, `s` — maydaroq bo'l, `q` — tugat. Bu buyruq savol-javob bilan ishlaydi va sahifadagi terminalda yo'q, o'z kompyuteringizda sinab ko'ring. Tajribali dasturchilar uni ko'p ishlatadi: commit'dan oldin har o'zgarishni yana bir bor ko'zdan kechirish imkoni bo'ladi.

VS Code'da ham shu ish bor: o'zgargan satrlarni belgilab, sichqonchaning o'ng tugmasi bilan **Stage Selected Ranges** tanlanadi.

## Ko'p uchraydigan xatolar

- **Tanlagandan keyin tahrirlab, qayta tanlamaslik.** Commit'ga eski mazmun kiradi. Commit'dan oldin `git status` da fayl ikki joyda ko'rinsa, sababi shu.
- **`git add .` ni ichki papkada yozish.** Yuqoridagi papkalardagi o'zgarish tanlanmay qoladi.
- **Tanlashdan qaytishni bilmaslik.** `git restore --staged fayl` uni index'dan chiqaradi, tahriringiz joyida qoladi. Batafsil: [faylni tiklash](/git/restore).

## Xulosa

- O'zgarish uch joydan o'tadi: ishchi papka → index → repozitoriy.
- `git add` faylning shu paytdagi mazmunini index'ga ko'chiradi.
- `git status -s` da chap belgi index'ga, o'ng belgi ishchi papkaga tegishli.
- `git add .` dan oldin doim `git status`.

--- task
Papkada uch xil ish aralashib yotibdi:

- `menyu.txt` ga yangi taom yozilgan;
- `uslub.css` da rang o'zgargan;
- `qoralama.txt` — shaxsiy eslatma, u tarixga **tushmasligi** kerak.

Ikkita alohida commit qiling: avval faqat menyu, keyin faqat uslub. `qoralama.txt` papkada qolsin, lekin commit'ga kirmasin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ echo "h1 { color: darkgreen; }" > uslub.css
@ echo "ertaga bankka borish" > qoralama.txt
--- checks
head qoralama.txt yoq :: qoralama.txt tarixga tushib qolgan. «Boshidan» bosib, fayllarni nomma-nom tanlang.
fayl qoralama.txt bor :: qoralama.txt o'chib ketgan, u papkada qolishi kerak edi.
index qoralama.txt yoq :: qoralama.txt index'da turibdi: git restore --staged qoralama.txt.
yangi =2 :: Aynan ikkita yangi commit bo'lishi kerak.
commit HEAD~1 menyu.txt ~ norin :: Birinchi commit menyu haqida bo'lishi kerak, unda norin yo'q.
commit HEAD~1 uslub.css !~ darkgreen :: Uslub birinchi commit'ga ham tushib qolgan, u ikkinchisida bo'lishi kerak.
head uslub.css ~ darkgreen :: Ikkinchi commit'da uslub.css dagi yangi rang yo'q.
--- hints
- `git add .` bu yerda to'g'ri kelmaydi: u uchala faylni ham oladi.
- Tartib: `git add menyu.txt`, commit, keyin `git add uslub.css`, yana commit.
--- solution
git status
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git add uslub.css
git commit -m "Sarlavha rangi to'qlashtirildi"
git status
--- alt
git add .
git restore --staged qoralama.txt uslub.css
git commit -m "Norin"
git commit -am "Rang"
--- wrong
git add .
git commit -m "Hammasi"
-
git commit -am "Menyu va uslub"
-
git add uslub.css
git commit -m "Uslub"
git add menyu.txt
git commit -m "Menyu"
-
rm qoralama.txt
git add menyu.txt
git commit -m "Menyu"
git add uslub.css
git commit -m "Uslub"

--- task
Fayl tanlangandan keyin yana o'zgargan: `git status` da `menyu.txt` ikki joyda ko'rinadi. Hamma o'zgarish **bitta** commit'ga tushsin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git add menyu.txt
@ echo "Mastava 25000" >> menyu.txt
--- checks
head menyu.txt ~ norin :: Commit'da norin yo'q.
head menyu.txt ~ mastava :: Commit'da mastava yo'q: git add faylning eski mazmunini olgan edi. Uni qaytadan tanlang.
yangi =1 :: Bitta commit bo'lishi kerak edi.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- Avval `git status -s` ni yozing: `MM` nimani bildirishini eslang.
- `git add` ni shu fayl uchun yana bir marta bajarsangiz, index yangi mazmunni oladi.
--- solution
git status -s
git add menyu.txt
git commit -m "Menyuga norin va mastava qo'shildi"
--- alt
git commit -am "Ikki taom"
--- wrong
git commit -m "Taomlar"
-
git commit -m "Norin"
git commit -am "Mastava"
