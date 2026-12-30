Ish beruvchi rezyumedagi «Git bilaman» degan so'zga emas, GitHub sahifangizga qaraydi. Bunga u bir-ikki daqiqa ajratadi: nechta loyiha bor, README nima deydi, commit'lar qanday yozilgan. Bu loyihada kompyuteringizda yotgan papkani **ko'rsatsa bo'ladigan** repozitoriyga aylantiramiz.

## Nimaga qaraladi

| Qayerda | Savol | Yomon belgi |
| --- | --- | --- |
| Profil | Bu odam nima qiladi? | Bo'sh sahifa, 30 ta tashlab ketilgan nusxa |
| README | Loyiha nima, qanday ishga tushadi? | README yo'q yoki faqat nomi |
| Commit'lar | Qanday ishlaydi? | Bitta «first commit», ichida hammasi |
| Fayllar | Tartibli, xavfsizmi? | `node_modules`, `.env`, `yangi2_final` |

Uchta puxta loyiha o'ttizta chala loyihadan yaxshi. Kamida bittasi internetda **ishlab turgan** bo'lsin: havolani bosish kodni o'qishdan oson.

## README

README — loyihaning yuzi, repozitoriy ochilganda GitHub uni pastda ko'rsatadi. Tartib:

```
# Rayhon oshxonasi

Oshxona uchun bir sahifali sayt: menyu, narxlar, buyurtma.

**Jonli:** https://aziza.github.io/oshxona

![Bosh sahifa](rasmlar/bosh.png)

## Imkoniyatlar

- Menyu JSON fayldan o'qiladi, narxni kodga tegmay o'zgartirsa bo'ladi
- Telefon va kompyuterga moslashadi
- Buyurtma formasi xato raqamni qabul qilmaydi

## Ishga tushirish

    git clone https://github.com/aziza/oshxona.git
    cd oshxona
    npm install
    npm start

## Nima o'rgandim

Narxlar dastlab HTML ichida edi, har o'zgarishda uch joy tuzatilardi.
JSON'ga chiqargach, bitta fayl qoldi.
```

Oxirgi bo'limni ko'pchilik yozmaydi, aslida suhbatda eng ko'p shu haqda so'rashadi: qanday muammo chiqdi, qanday yechdingiz, nega aynan shunday.

Uch qoida:

- **Birinchi jumla** loyiha nima ekanini notanish odamga aytsin.
- «Ishga tushirish» buyruqlarini **toza papkada** o'zingiz bajarib ko'ring.
- Yozilmagan narsani yozilgandek ko'rsatmang. «Rejada» degan bo'lim halolroq.

## Commit'lar tarixi

Tayyor loyihani bitta commit bilan yuklash mumkin, lekin u ish jarayonini ko'rsatmaydi. Qaytadan boshlayotgan bo'lsangiz, mantiqiy bo'laklarga ajrating:

```git run
@ mkdir oshxona
@ cd oshxona
@ echo "<h1>Rayhon oshxonasi</h1>" > index.html
@ echo "h1 { color: green; }" > uslub.css
@ echo "Osh 38000" > menyu.txt
@ echo "KALIT=namuna" > .env
git init
echo ".env" > .gitignore
git add .gitignore
git commit -m "Maxfiy fayllar chetda qoladi"
git add index.html uslub.css
git commit -m "Bosh sahifa va uslub"
git add menyu.txt
git commit -m "Menyu qo'shildi"
git status
git log --oneline
```

Commit sanalarini soxtalashtirib, «yashil katakchalar»ni to'ldirish shart emas. Buni payqash oson, taassuroti esa yomon.

## Profil

- `username/username` nomli **ochiq** repozitoriy ochsangiz, uning README'si profilingizda chiqadi. Uch-to'rt satr yetadi: kimsiz, nima ustida ishlayapsiz, qanday bog'lanish mumkin.
- **Pin** orqali eng yaxshi oltitagacha loyihani yuqoriga chiqaring.
- Har repozitoriyga qisqa tavsif va *topics* qo'ying, qidiruvda topiladi.
- Email va telefonni ochiq yozishdan oldin o'ylang: ularni dasturlar ham yig'adi.

## Litsenziya

`LICENSE` fayli bo'lmasa, qonunan boshqalar kodingizdan foydalana olmaydi, ko'rib turgan bo'lsa ham. O'quv loyihasi uchun odatda **MIT** tanlanadi: «ishlating, muallifini ko'rsating, kafolat yo'q». Birovning kodi yoki rasmini olgan bo'lsangiz, uning litsenziyasini ham tekshiring va README'da manbani ayting.

## Topshirishdan oldin

- `git clone` qilib, README bo'yicha ishga tushiring.
- `git log --all -- .env` hech narsa chiqarmasin.
- README'dagi hamma havola ochilsin.
- Repozitoriyni notanish odamga ko'rsating: «Bu nima?» deb so'rasa, birinchi jumlani qayta yozing.

## Xulosa

- Uchta puxta loyiha, bittasi jonli havola bilan.
- README: nima, jonli havola, ishga tushirish, nima o'rgandim.
- Birinchi commit'da `.gitignore`, keyin mantiqiy bo'laklar.
- Oxirgi tekshiruv — toza papkaga clone qilish.

--- task
**1-qadam. Toza boshlash.** `oshxona` papkasida tayyor loyiha bor, Git hali yo'q. Repozitoriy oching va:

- birinchi commit'da **faqat** `.gitignore` bo'lsin; u `.env` va `node_modules/` ni chetda qoldirsin;
- qolgan fayllarni kamida **ikki** commit'ga bo'ling, xabarlari har xil bo'lsin;
- oxirida `git status` toza chiqsin.
--- setup
@ mkdir oshxona
@ cd oshxona
@ echo "<h1>Rayhon oshxonasi</h1>" > index.html
@ echo "h1 { color: green; }" > uslub.css
@ echo "Osh 38000" > menyu.txt
@ echo "KALIT=namuna" > .env
@ mkdir node_modules
@ echo "kutubxona" > node_modules/kod.js
--- checks
repo oshxona :: Repozitoriy hali ochilmagan: git init
fayl .gitignore ~ ^\.env$ :: .gitignore da .env yo'q.
fayl .gitignore ~ ^node_modules/?$ :: .gitignore da node_modules/ yo'q.
tarix HEAD yoq ^(\.env$|node_modules) :: .env yoki node_modules tarixga tushib qolgan. Eng osoni: .git papkasini o'chirib, qaytadan boshlash.
commitlar >=3 :: Kamida uchta commit bo'lsin: .gitignore va yana ikkitasi.
harxil 3 :: Commit xabarlari har xil bo'lsin.
head index.html bor :: index.html hali saqlanmagan.
head uslub.css bor :: uslub.css hali saqlanmagan.
head menyu.txt bor :: menyu.txt hali saqlanmagan.
toza :: Saqlanmagan narsa qolgan: git status.
fayl .env bor :: .env diskdan o'chib ketgan, u kerak edi.
--- hints
- `git init`, keyin `.gitignore` ga ikki satr: `echo ".env" > .gitignore` va `echo "node_modules/" >> .gitignore`.
- `git add .gitignore`, commit. Keyin `git add index.html uslub.css`, commit, `git add menyu.txt`, commit.
--- solution
git init
echo ".env" > .gitignore
echo "node_modules/" >> .gitignore
git add .gitignore
git commit -m "Keraksiz fayllar chetda qoladi"
git add index.html uslub.css
git commit -m "Bosh sahifa va uslub"
git add menyu.txt
git commit -m "Menyu qo'shildi"
git status
--- wrong
git init
git add .
git commit -m "first commit"
-
git init
echo ".env" > .gitignore
echo "node_modules/" >> .gitignore
git add .
git commit -m "Hammasi"
-
git init
git add .
git commit -m "Boshlandi"
echo ".env" > .gitignore
echo "node_modules/" >> .gitignore
git rm -r --cached .env node_modules
git add .
git commit -m "Tozalandi"

--- task
**2-qadam. README va nashr.** Repozitoriy tayyor, GitHub'da bo'sh `aziza/oshxona` ham ochilgan (`https://github.com/aziza/oshxona.git`).

- `README.md` yozing: `# ` bilan boshlangan sarlavha, kamida bitta jumla tavsif va **`## Ishga tushirish`** bo'limi, ichida `git clone` buyrug'i bo'lsin.
- Commit qiling, serverga ulang, `main` ni yuboring.
- Shu holatga `v1.0.0` izohli tegini qo'yib, uni ham yuboring.
--- setup
@ mkdir oshxona
@ cd oshxona
@ git init -q
@ echo ".env" > .gitignore
@ echo "<h1>Rayhon oshxonasi</h1>" > index.html
@ git add .
@ git commit -m "Bosh sahifa"
@ github aziza/oshxona
--- checks
fayl README.md bor :: README.md hali yo'q.
head README.md ~ ^# \S :: README sarlavhadan boshlansin: # Loyiha nomi
head README.md ~ ^[^#\s`].{14,} :: Sarlavhadan keyin loyiha nima ekanini aytadigan bitta to'liq jumla yozing.
head README.md ~ ^## Ishga tushirish[\s\S]*git clone :: «## Ishga tushirish» bo'limi va uning ichida git clone buyrug'i kerak.
manzil origin ~ aziza/oshxona :: origin hali ulanmagan: git remote add origin …
yuborilgan main :: main'ning oxirgi commit'i serverda emas.
teg v1.0.0 izohli :: v1.0.0 izohli tegi yo'q.
teng v1.0.0 main :: Teg oxirgi commit'da turishi kerak.
serverteg v1.0.0 bor :: Teg serverga yuborilmagan.
--- hints
- `nano README.md` bilan yozing, keyin `git add README.md` va commit.
- `git remote add origin https://github.com/aziza/oshxona.git`, `git push -u origin main`, `git tag -a v1.0.0 -m "Birinchi nashr"`, `git push origin v1.0.0`.
--- solution
nano README.md
| # Rayhon oshxonasi
|
| Oshxona uchun bir sahifali sayt: menyu, narxlar va buyurtma.
|
| ## Ishga tushirish
|
|     git clone https://github.com/aziza/oshxona.git
|     cd oshxona
|
| Keyin index.html ni brauzerda oching.
git add README.md
git commit -m "README yozildi"
git remote add origin https://github.com/aziza/oshxona.git
git push -u origin main
git tag -a v1.0.0 -m "Birinchi nashr"
git push origin v1.0.0
--- wrong
echo "# oshxona" > README.md
git add README.md
git commit -m "README"
git remote add origin https://github.com/aziza/oshxona.git
git push -u origin main
-
nano README.md
| # Rayhon oshxonasi
|
| Oshxona uchun bir sahifali sayt: menyu, narxlar va buyurtma.
|
| ## Ishga tushirish
|
|     git clone https://github.com/aziza/oshxona.git
git add README.md
git commit -m "README yozildi"
git remote add origin https://github.com/aziza/oshxona.git
git push -u origin main
git tag -a v1.0.0 -m "Birinchi nashr"
