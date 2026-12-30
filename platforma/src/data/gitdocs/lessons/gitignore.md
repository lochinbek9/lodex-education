Loyiha papkasidagi hamma narsa tarixga kirmasligi kerak. Yuklab olingan kutubxonalar, dastur o'zi yaratadigan fayllar, parollar — bularni Git ko'rmasin. **`.gitignore`** fayli unga nimani e'tiborsiz qoldirishni aytadi.

## Birinchi .gitignore

```git run
@sayt
@ mkdir node_modules
@ touch node_modules/kutubxona.js xato.log
@ echo "KALIT=maxfiy-123" > .env
git status -s
nano .gitignore
| node_modules/
| *.log
| .env
git status -s
git add .
git commit -m "Keraksiz fayllar ro'yxati ochildi"
git ls-files
```

Fayl nomi aynan `.gitignore`, repozitoriyning asosiy papkasida turadi va **o'zi commit qilinadi**: butun jamoaga bir xil qoida kerak. `git ls-files` Git kuzatayotgan fayllar ro'yxatini chiqaradi, keraksizlari unda yo'q.

## Nima kiritiladi

| Nima | Misol | Sababi |
| --- | --- | --- |
| Kutubxonalar | `node_modules/`, `.venv/` | Bir buyruq bilan qayta o'rnatiladi, hajmi katta |
| Yig'ilgan natija | `dist/`, `build/`, `__pycache__/`, `*.pyc` | Koddan qayta hosil bo'ladi |
| Maxfiy ma'lumot | `.env`, `*.pem` | Parol va kalitlar tarixga tushmasligi shart |
| Jurnal va kesh | `*.log`, `.cache/` | Har ishga tushganda o'zgaradi |
| Tizim va muharrir | `.DS_Store`, `Thumbs.db`, `.idea/` | Loyihaga aloqasi yo'q |

Umumiy qoida: **qo'lda yozilgani saqlanadi, dastur hosil qilgani yo'q.** Istisno — `package-lock.json` va `poetry.lock` kabi qulf fayllari: ular ham dastur tomonidan yoziladi, lekin commit qilinadi, chunki kutubxonalarning aniq versiyasini belgilaydi.

Tayyor ro'yxatlar [github.com/github/gitignore](https://github.com/github/gitignore) da til va muhit bo'yicha yig'ilgan.

## Andozalar

| Yozuv | Nimaga mos keladi |
| --- | --- |
| `*.log` | Istalgan papkadagi `.log` fayllar |
| `node_modules/` | Shu nomli **papka**, qayerda bo'lsa ham |
| `/build` | Faqat asosiy papkadagi `build`, `src/build` emas |
| `hujjat/*.pdf` | `hujjat` ichidagi pdf'lar, undagi ichki papkalar emas |
| `hujjat/**/*.pdf` | Ichki papkalar ham |
| `rasm?.png` | `?` — bitta istalgan belgi |
| `!muhim.log` | Istisno: yuqoridagi qoidaga qaramay saqlansin |
| `# izoh` | Izoh |

Qoidalar yuqoridan pastga o'qiladi, **oxirgi mos kelgani** kuchga kiradi. Shuning uchun istisno umumiy qoidadan keyin yoziladi.

```git run
@ mkdir -p loyiha/build loyiha/src/build
@ cd loyiha
@ git init
@ touch build/a.js src/build/b.js xato.log muhim.log
nano .gitignore
| *.log
| !muhim.log
| /build
git status -s
git add .
git ls-files
git check-ignore -v xato.log build/a.js
```

**`git check-ignore -v fayl`** — «nega bu fayl ko'rinmayapti?» savoliga javob: qaysi faylning nechanchi satridagi qaysi qoida ishlaganini ko'rsatadi.

Bitta cheklov bor: papkaning o'zi chetlab o'tilgan bo'lsa (`build/`), uning ichidagi faylni `!` bilan qaytarib bo'lmaydi. Git bunday papkaga umuman kirmaydi.

## Allaqachon saqlangan fayl

Eng ko'p uchraydigan savol: «`.gitignore` ga yozdim, lekin Git baribir kuzatyapti». Sababi: `.gitignore` faqat **kuzatilmaydigan** fayllarga ta'sir qiladi. Fayl bir marta commit qilingan bo'lsa, uni avval kuzatuvdan chiqarish kerak:

```git run
@sayt
@ echo "1-xato" > xato.log
@ git add .
@ git commit -m "Jurnal"
echo "*.log" > .gitignore
echo "2-xato" >> xato.log
git status -s
git rm --cached xato.log
git add .gitignore
git commit -m "Jurnal kuzatuvdan chiqarildi"
echo "3-xato" >> xato.log
git status
ls
```

`git rm --cached` faylni **faqat index'dan** o'chiradi, diskda qoladi. `--cached` siz yozilsa, fayl diskdan ham ketadi. Papka uchun: `git rm -r --cached node_modules`.

Hamkasblaringiz bu commit'ni olganda fayl ularning diskidan **o'chadi**: Git uchun bu oddiy o'chirish. Sozlama fayli bo'lsa, oldindan ogohlantiring.

## Maxfiy kalit tarixga tushib qolsa

`git rm --cached .env` va yangi commit muammoni **hal qilmaydi**: kalit eski commit'da turibdi, uni `git show HEAD~1:.env` bilan istalgan odam o'qiydi.

```git run
@sayt
@ echo "KALIT=maxfiy-123" > .env
@ git add .
@ git commit -m "Sozlama"
git rm --cached .env
echo ".env" > .gitignore
git add .gitignore
git commit -m "Kalit olib tashlandi"
git show HEAD~1:.env
```

To'g'ri tartib:

1. **Kalitni darrov bekor qiling** va yangisini oling. Internetga chiqqan bo'lsa, uni boshqalar allaqachon ko'chirgan deb hisoblang: ochiq repozitoriylarni maxsus dasturlar tinimsiz kuzatadi.
2. `.env` ni `.gitignore` ga qo'shing.
3. Tarixni tozalash — alohida, murakkab ish, birinchi qadamning o'rnini bosmaydi.

Yaxshi odat: loyihaga **`.env.example`** qo'shiladi, unda faqat nomlar bo'ladi, qiymatlar yo'q: `KALIT=`. Yangi hamkasb nimani to'ldirishni ko'radi.

## Shaxsiy ro'yxat

`.DS_Store` yoki `.idea/` kabi faqat sizga tegishli fayllar uchun hamma loyihalarga ta'sir qiladigan umumiy ro'yxat bor. Buni o'z kompyuteringizda bajaring:

```git
git config --global core.excludesFile ~/.gitignore_global
```

Keyin `~/.gitignore_global` ga kerakli qatorlarni yozasiz.

## Ko'p uchraydigan xatolar

- **`.gitignore` ni kech yozish.** U birinchi commit'dan **oldin** yaratiladi. Shunda `git add .` xavfsiz bo'ladi.
- **Nomini xato yozish.** `gitignore.txt` yoki `.gitignore.txt` ishlamaydi. Windows kengaytmani yashirishi mumkin, `ls -a` bilan tekshiring.
- **Istisnoni umumiy qoidadan oldin yozish.** Oxirgi qoida yutadi.
- **`git add -f`** e'tiborsiz faylni majburlab qo'shadi. Sababini aniq bilmasangiz, ishlatmang.

## Xulosa

- `.gitignore` kuzatilmasligi kerak bo'lgan fayllar ro'yxati, o'zi commit qilinadi.
- Kutubxona, yig'ilgan natija, jurnal va maxfiy fayllar kiritiladi.
- Allaqachon saqlangan fayl uchun `git rm --cached` kerak.
- Tarixga tushgan kalit bekor qilinadi, o'chirishning o'zi yetmaydi.

--- task
Node loyihasi papkasida hali birorta commit yo'q. `.gitignore` yozing va loyihani commit qiling. Tarixga **tushmasligi** kerak:

- `node_modules` papkasi;
- `.env`;
- hamma `.log` fayllar, lekin `namuna.log` **saqlansin**.

Qolgan hammasi, `.gitignore` ning o'zi ham, commit'ga kirsin.
--- setup
@ mkdir -p loyiha/node_modules/express loyiha/src
@ cd loyiha
@ git init
@ echo "console.log('salom')" > src/server.js
@ echo "module" > node_modules/express/index.js
@ echo "PAROL=qwerty" > .env
@ echo "xato" > server.log
@ echo "xato" > src/debug.log
@ echo "2027-01-11 xato" > namuna.log
@ echo "{}" > package.json
--- checks
fayl .gitignore bor :: .gitignore fayli yo'q (nomi nuqta bilan boshlanadi).
commitlar >=1 :: Hali commit yo'q.
head .env yoq :: .env tarixga tushib qolgan! «Boshidan» bosib, avval .gitignore yozing.
head node_modules/express/index.js yoq :: node_modules tarixga tushib qolgan.
head server.log yoq :: server.log tarixga tushib qolgan: *.log qoidasi kerak.
head src/debug.log yoq :: src ichidagi debug.log tarixga tushib qolgan: qoida hamma papkaga ta'sir qilsin.
head namuna.log bor :: namuna.log saqlanishi kerak edi: *.log dan keyin !namuna.log qatorini yozing.
head src/server.js bor :: src/server.js commit'ga kirmagan.
head package.json bor :: package.json commit'ga kirmagan.
head .gitignore bor :: .gitignore ning o'zi commit'ga kirmagan.
fayl .env bor :: .env diskdan o'chib ketgan, u papkada qolishi kerak.
--- hints
- `nano .gitignore` bilan to'rt satr yozing: papka, `.env`, umumiy qoida va istisno.
- Istisno umumiy qoidadan **keyin** turadi: `*.log`, keyin `!namuna.log`.
- Commit'dan oldin `git add .` va `git status` bilan ro'yxatni tekshiring.
--- solution
nano .gitignore
| node_modules/
| .env
| *.log
| !namuna.log
git add .
git status
git commit -m "Loyiha boshlandi"
--- wrong
git add .
git commit -m "Loyiha"
-
nano .gitignore
| !namuna.log
| node_modules/
| .env
| *.log
git add .
git commit -m "Loyiha"
-
nano .gitignore
| node_modules/
| .env
| /*.log
| !namuna.log
git add .
git commit -m "Loyiha"

--- task
Hamkasbingiz `sozlama.json` ni xato qilib commit qilgan: unda har kimning o'z kompyuteriga tegishli yo'llar bor. Git uni boshqa kuzatmasin, lekin fayl **diskda qolsin**. O'zgarishni commit qiling.
--- setup
@sayt
@ echo "{ \"papka\": \"/home/aziza\" }" > sozlama.json
@ git add .
@ git commit -m "Sozlama qo'shildi"
--- checks
fayl sozlama.json bor :: sozlama.json diskdan o'chib ketdi. «Boshidan» bosing: --cached belgisi kerak.
fayl .gitignore ~ sozlama :: .gitignore da sozlama.json yo'q, keyingi git add . uni yana qo'shib yuboradi.
index sozlama.json yoq :: Git faylni hali kuzatyapti: .gitignore ning o'zi yetmaydi, git rm --cached kerak.
head sozlama.json yoq :: Kuzatuvdan chiqarildi, lekin commit qilinmadi.
head .gitignore ~ sozlama :: .gitignore commit qilinmagan.
saqlangan :: Eski tarix o'zgarib ketgan, yangi commit qo'shish kerak edi.
--- hints
- Ikki ish kerak: ro'yxatga yozish va kuzatuvdan chiqarish.
- `echo "sozlama.json" > .gitignore`, keyin `git rm --cached sozlama.json`.
- Oxirida `git add .gitignore` va commit.
--- solution
echo "sozlama.json" > .gitignore
git rm --cached sozlama.json
git add .gitignore
git commit -m "Shaxsiy sozlama kuzatuvdan chiqarildi"
git status
--- wrong
echo "sozlama.json" > .gitignore
git add .
git commit -m "Ro'yxat"
-
git rm sozlama.json
echo "sozlama.json" > .gitignore
git add .
git commit -m "O'chirildi"
-
git rm --cached sozlama.json
git commit -m "Kuzatuvdan chiqdi"
