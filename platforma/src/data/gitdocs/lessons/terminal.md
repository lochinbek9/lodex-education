Git tugmali dasturlar orqali ham ishlaydi, lekin ishda uni ko'pincha **terminalda** yozadilar. Serverda oyna bo'lmaydi, hujjat va javoblarning hammasi buyruq ko'rinishida, xato xabari ham to'liq ko'rinadi. Bu darsda Git uchun yetadigan o'nta buyruqni o'rganasiz. Terminalni bilsangiz, [keyingi mavzuga](/git/birinchi-repozitoriy) o'tavering.

## Terminal qanday ishlaydi

Terminal bitta savol beradi: «nima qilay?» Siz buyruq yozasiz, Enter bosasiz, u bajaradi va yana kutadi.

```
~/sayt $ ls -a rasmlar
```

- `~/sayt $` — **taklif belgisi** (*prompt*), uni o'zingiz yozmaysiz. U qaysi papkada turganingizni bildiradi;
- `ls` — buyruq;
- `-a` — **belgi** (*flag*): buyruqning ishlashini o'zgartiradi;
- `rasmlar` — **argument**: buyruq nima ustida ishlashi.

Hujjatlarda satr boshida `$` ko'rsangiz, uni ko'chirmang.

## Qayerdaman va bu yerda nima bor

```git run
@ mkdir -p loyiha/rasmlar
@ echo "Salom" > loyiha/index.html
@ touch loyiha/rasmlar/logo.png loyiha/.sozlama
pwd
ls
cd loyiha
pwd
ls
ls -a
```

- **`pwd`** — turgan papkangizning to'liq manzili.
- **`ls`** — papkadagi fayl va papkalar.
- **`cd papka`** — papkaga kirish.
- **`ls -a`** — yashirin fayllar ham. Nomi nuqta bilan boshlangan fayl (`.sozlama`) odatda ko'rinmaydi. Git o'z ma'lumotini aynan shunday `.git` papkasida saqlaydi.

`.` — shu papkaning o'zi, `..` — bir pog'ona yuqoridagi papka, `~` — uy papkangiz.

```git run
@ mkdir -p loyiha/css/eski
@ cd loyiha/css/eski
pwd
cd ..
pwd
cd ../..
pwd
cd loyiha/css
cd ~
pwd
```

**Manzil ikki xil.** `/home/aziza/loyiha` — *mutlaq*: `/` dan boshlanadi va qayerda turganingizga bog'liq emas. `loyiha/css` — *nisbiy*: turgan joyingizdan hisoblanadi. Windows'dagi Git Bash'da uy papkasi `/c/Users/Aziza` ko'rinishida bo'ladi, bo'lish belgisi ham `/`.

## Papka va fayl yaratish

```git run
mkdir blog
cd blog
touch index.html
echo "Birinchi satr" > matn.txt
echo "Ikkinchi satr" >> matn.txt
cat matn.txt
echo "Hammasi qaytadan" > matn.txt
cat matn.txt
```

- **`mkdir nom`** — papka yaratadi. `mkdir -p a/b/c` oradagilarini ham.
- **`touch nom`** — bo'sh fayl yaratadi.
- **`cat nom`** — fayl ichini chiqaradi.
- **`echo matn`** — matnni ekranga chiqaradi. **`>`** uni faylga yo'naltiradi va eskisini **o'chirib yozadi**, **`>>`** oxiriga **qo'shadi**.

`>` va `>>` ni adashtirish eng qimmat xatolardan biri. So'ramaydi, ogohlantirmaydi. Fayl Git'da saqlangan bo'lsa, qaytarish mumkin, saqlanmagan bo'lsa, yo'q.

Fayl ichini o'zgartirish uchun muharrir kerak. Bu sahifada **`nano nom`** matn oynasini ochadi: o'zgartirib, «Saqlash» ni bosasiz. Haqiqiy `nano` da Ctrl+O, Enter saqlaydi, Ctrl+X chiqaradi. Kod uchun VS Code qulayroq: `code .` turgan papkangizni unda ochadi.

```git run
@ mkdir blog
@ cd blog
nano reja.txt
| 1. Mavzu tanlash
| 2. Yozish
| 3. Tekshirish
cat reja.txt
```

## Ko'chirish, nusxa olish, o'chirish

```git run
@ mkdir blog
@ cd blog
@ echo "matn" > maqola.txt
@ mkdir arxiv
cp maqola.txt nusxa.txt
mv nusxa.txt eski.txt
mv eski.txt arxiv/
ls
ls arxiv
rm maqola.txt
rm -r arxiv
ls
```

- **`cp nima qayerga`** — nusxa oladi.
- **`mv nima qayerga`** — ko'chiradi. Nomini o'zgartirish ham shu: ikkinchisi papka bo'lmasa, yangi nom deb tushuniladi.
- **`rm fayl`** — o'chiradi, **`rm -r papka`** — papkani ichi bilan.

`rm` savatga tashlamaydi, **butunlay** o'chiradi. Shuning uchun `rm -r` dan oldin `pwd` va `ls` bilan qayerda ekaningizni tekshiring.

## Vaqtni tejaydigan odatlar

- **Tab** — nomni to'ldiradi. `cat ma` yozib, Tab bossangiz, `cat matn.txt` bo'ladi. Imlo xatosining oldini oladi.
- **↑** — oldingi buyruqlar.
- **`&&`** — ikki buyruqni ketma-ket bajaradi, birinchisi xato bersa, ikkinchisi bajarilmaydi: `mkdir blog && cd blog`.
- **Ctrl + C** — haqiqiy terminalda osilib qolgan buyruqni to'xtatadi.
- **`q`** — haqiqiy terminalda uzun ro'yxat (masalan, `git log`) ochilib, `:` belgisi turgan bo'lsa, undan chiqaradi.

Bo'sh joyli nom qo'shtirnoqqa olinadi: `cd "Mening saytim"`. Eng yaxshisi, loyiha papkasi va fayl nomlarida bo'sh joy, o'zbekcha `o'`, `g'` va kirill harflarini ishlatmang: `mening-saytim`.

## Ko'p uchraydigan xatolar

```git run error
cd loyha
mkdir loyiha
cd loyiha
cat index.html
sl
```

- **`No such file or directory`** — bunday nom yo'q. Yo imloda xato, yo boshqa papkadasiz. `pwd` va `ls` javob beradi.
- **`command not found`** — buyruq nomi xato yoki dastur o'rnatilmagan.
- **Katta-kichik harf.** Linux'da `Index.html` va `index.html` — ikki xil fayl. Windows va macOS'da odatda bitta. Serverda «kompyuterimda ishlagan edi» muammosining sababi ko'pincha shu.

## Xulosa

- `pwd` — qayerdaman, `ls` — nima bor, `cd` — o'tish. Adashsangiz, shu uchtasidan boshlang.
- `mkdir`, `touch`, `cp`, `mv`, `rm` — yaratish, ko'chirish, o'chirish. `rm` qaytarilmaydi.
- `>` ustidan yozadi, `>>` oxiriga qo'shadi.
- Tab va ↑ yozishni kamaytiradi.

--- task
Loyiha papkasini tartibga keltiring. Siz uy papkangizdasiz, bu yerda `sayt` papkasi bor. Uning ichida shunday tartib bo'lsin:

- `css` papkasi, ichida `uslub.css` (u hozir `sayt` ning o'zida turibdi);
- `index.html` (hozir nomi xato: `indeks.htm`);
- `README.md`, ichida bitta satr: `Oshxona sayti`;
- keraksiz `vaqtinchalik` papkasi bo'lmasin.
--- setup
@ mkdir -p sayt/vaqtinchalik
@ echo "h1 { color: green; }" > sayt/uslub.css
@ echo "<h1>Rayhon oshxonasi</h1>" > sayt/indeks.htm
@ echo "eski" > sayt/vaqtinchalik/a.txt
--- checks
papka sayt/css :: sayt ichida css papkasi yo'q.
fayl sayt/css/uslub.css ~ color :: uslub.css faylini css papkasiga ko'chiring: mv.
fayl sayt/uslub.css yoq :: uslub.css ko'chirilmagan, nusxa olingan: sayt ichida ham qolib ketdi.
fayl sayt/index.html ~ rayhon :: index.html yo'q yoki ichi bo'sh. indeks.htm nomini mv bilan o'zgartiring.
fayl sayt/indeks.htm yoq :: Eski indeks.htm hali turibdi.
fayl sayt/README.md = Oshxona sayti :: README.md da bitta satr bo'lishi kerak: Oshxona sayti.
fayl sayt/vaqtinchalik/a.txt yoq :: vaqtinchalik papkasi hali bor. Papkani o'chirish uchun rm ga -r kerak.
--- hints
- Avval `cd sayt`, keyin `ls` bilan nima borligini ko'ring.
- Nomni o'zgartirish ham, ko'chirish ham `mv`: `mv indeks.htm index.html`, `mv uslub.css css/`.
- README uchun `echo "Oshxona sayti" > README.md`.
--- solution
cd sayt
mkdir css
mv uslub.css css/
mv indeks.htm index.html
echo "Oshxona sayti" > README.md
rm -r vaqtinchalik
ls
--- alt
mkdir sayt/css
mv sayt/uslub.css sayt/css/uslub.css
mv sayt/indeks.htm sayt/index.html
nano sayt/README.md
| Oshxona sayti
rm -rf sayt/vaqtinchalik
--- wrong
cd sayt
mkdir css
cp uslub.css css/
mv indeks.htm index.html
echo "Oshxona sayti" > README.md
rm -r vaqtinchalik
-
cd sayt
mkdir css
mv uslub.css css/
touch index.html
rm indeks.htm
echo "Oshxona sayti" > README.md
rm -r vaqtinchalik
