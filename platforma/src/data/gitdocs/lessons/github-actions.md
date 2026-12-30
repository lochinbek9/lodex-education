Pull request'da hamkasb kodni o'qiydi, lekin u testlarni ishga tushirganmi? Loyiha uning kompyuterida yig'iladimi? Buni odam emas, mashina tekshirsin. **GitHub Actions** har push yoki pull request'da siz yozgan buyruqlarni toza kompyuterda bajaradi va natijani PR yonida ko'rsatadi. Bu yondashuv **CI** (*continuous integration*, uzluksiz birlashtirish) deyiladi.

## Birinchi workflow

Sozlama repozitoriyning o'zida, `.github/workflows/` papkasidagi YAML faylda turadi. Fayl nomi ixtiyoriy, papka nomi aniq shunday bo'lishi shart.

```git run
@onlayn
mkdir -p .github/workflows
nano .github/workflows/tekshiruv.yml
| name: Tekshiruv
| on:
|   push:
|     branches: [main]
|   pull_request:
| jobs:
|   test:
|     runs-on: ubuntu-latest
|     steps:
|       - uses: actions/checkout@v6
|       - run: grep -q "Osh" menyu.txt
git add .github
git commit -m "Avtomatik tekshiruv qo'shildi"
git push
```

Push qilinishi bilan GitHub faylni ko'radi va ishga tushiradi. Bu sahifadagi server faylni saqlaydi, lekin **bajarmaydi**: natijani haqiqiy GitHub'da, repozitoriyning **Actions** bo'limida ko'rasiz.

## Fayl qanday o'qiladi

| Qism | Ma'nosi |
| --- | --- |
| `name` | Actions bo'limida ko'rinadigan nom |
| `on` | **Qachon** ishlaydi: `push`, `pull_request`, `schedule` (jadval bo'yicha), `workflow_dispatch` (tugma bilan) |
| `jobs` | Ishlar. Bir nechta bo'lsa, odatda **parallel** ketadi |
| `runs-on` | Qaysi kompyuterda: `ubuntu-latest`, `windows-latest`, `macos-latest` |
| `steps` | Qadamlar, yuqoridan pastga |
| `uses` | Birov yozgan tayyor qadam (*action*) |
| `run` | Oddiy terminal buyrug'i |

Uch narsani yodda tuting:

- Har ish **bo'sh** kompyuterda boshlanadi. Kodingiz ham u yerda yo'q, shuning uchun birinchi qadam deyarli doim `actions/checkout`.
- Buyruq 0 dan boshqa kod bilan tugasa, qadam yiqiladi, ish qizil bo'ladi, keyingi qadamlar bajarilmaydi. Bu [bisect run](/git/bisect) dagi qoidaning o'zi.
- YAML'da ma'no **chekinishda**. Faqat bo'sh joy ishlatiladi, Tab mumkin emas.

## Haqiqiy loyiha: testlar

Node.js loyihasi uchun odatiy fayl:

```
name: Testlar
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
```

Python uchun `setup-node` o'rnida `actions/setup-python`, keyin `pip install -r requirements.txt` va `pytest` bo'ladi.

`npm install` emas, `npm ci`: u `package-lock.json` dagi versiyalarni aynan o'rnatadi, shuning uchun natija hammada bir xil.

`@v6` — action'ning versiyasi, ya'ni uning repozitoriysidagi [teg](/git/teg). Yangi versiyalar chiqib turadi: dars yozilganda GitHub hujjatlarida shu raqamlar edi, o'zingizniki uchun action sahifasiga qarang. Notanish muallifning action'ini ishlatsangiz, teg o'rniga commit hash'ini yozing: teg ko'chirilishi mumkin, hash esa yo'q.

## Maxfiy kalit kerak bo'lsa

Faylning o'zi repozitoriyda, demak unga kalit **yozilmaydi**. Kalit **Settings → Secrets and variables → Actions** ga kiritiladi, faylda esa nomi bilan olinadi:

```
      - run: npm run deploy
        env:
          TOLOV_KALITI: ${{ secrets.TOLOV_KALITI }}
```

Jurnalda (log) u yulduzcha bilan yashiriladi. Fork'dan kelgan pull request'ga maxfiy qiymatlar berilmaydi. Bu himoya: aks holda begona odam PR ochib, kalitni chop etib olardi.

## Tekshiruvni majburiy qilish

Yashil belgi o'zi hech kimni to'xtatmaydi. **Settings → Rules → Rulesets** da `main` uchun «Require status checks to pass» yoqilsa, qizil PR'ni birlashtirib bo'lmaydi. [Jamoa tartibi](/git/jamoa-tartibi) dagi «`main` doim ishlaydi» qoidasi shu yerda haqiqatga aylanadi.

## Nashr qilish

Test o'tgach saytni o'zi chiqarish ham mumkin, bu **CD** (*continuous delivery*). Ko'p hosting'lar (Vercel, Netlify, Cloudflare Pages) GitHub'ga ulanib, `main` ga push bo'lganda buni o'zi qiladi. [GitHub Pages](/html-css/github-pages) uchun ham **Settings → Pages** da «GitHub Actions» manbasi bor.

Faqat teg qo'yilganda ishlaydigan nashr:

```
on:
  push:
    tags: ['v*']
```

## Qizil bo'lsa

1. PR'dagi qizil belgi yonidan **Details**, yiqilgan qadamni oching. Sabab odatda oxirgi satrlarda.
2. Xuddi shu buyruqni kompyuteringizda bajaring: `npm ci && npm test`.
3. «Menda ishlayapti» bo'lsa, farqni qidiring: commit qilinmagan fayl, `.env` dagi sozlama, katta-kichik harf (Linux'da `Menyu.txt` va `menyu.txt` boshqa-boshqa fayl), boshqa Node versiyasi.
4. Tuzatib, o'sha branch'ga push qiling. Tekshiruv o'zi qayta ishlaydi.

Testni o'chirib yashil qilish tuzatish emas.

## Narxi

Ochiq repozitoriyda GitHub'ning oddiy kompyuterlari bepul. Yopiq repozitoriyda oyiga cheklangan daqiqa beriladi, keyin pullik. Keraksiz sarfning oldini olish: `on: push` ni faqat `main` ga cheklash (yuqoridagidek), aks holda PR'da bitta ish ikki marta bajariladi.

## Ko'p uchraydigan xatolar

- **`.github/workflow/` deb yozish.** Oxirida `s` bor. Xato papkadagi fayl jim turadi, hech qanday xabar chiqmaydi.
- **Asosiy branch nomi boshqa.** Faylda `master`, repozitoriyda `main`: workflow hech qachon ishlamaydi.
- **`checkout` ni unutish.** «No such file or directory» — kompyuterda kodning o'zi yo'q.
- **Hech narsani tekshirmaydigan tekshiruv.** `echo "ok"` doim yashil, lekin foydasi yo'q.

## Xulosa

- `.github/workflows/*.yml` fayl push yoki PR'da buyruqlarni toza kompyuterda bajaradi.
- Tarkibi: `on` (qachon), `jobs`, `runs-on`, `steps` (`uses` va `run`).
- 0 dan boshqa kod — qizil. Rulesets orqali qizil PR'ni to'xtatish mumkin.
- Kalitlar faylda emas, `secrets` da.

--- task
Loyihaga avtomatik tekshiruv qo'shing. `.github/workflows/tekshiruv.yml` faylini yarating:

- u **pull request** da va `main` ga **push** bo'lganda ishlasin;
- `ubuntu-latest` da kodni yuklab olib (`actions/checkout`), `npm test` ni bajarsin.

Ishni `ci` branch'ida qiling va shu branch'ni serverga yuboring.
--- setup
@onlayn
@ nano package.json
| {
|   "name": "sayt",
|   "scripts": { "test": "node tekshir.js" }
| }
@ echo "console.log('hammasi joyida')" > tekshir.js
@ git add .
@ git commit -m "Test qo'shildi"
@ git push
--- checks
server ci bor :: Serverda ci branch'i hali yo'q.
serverda ci .github/workflows/tekshiruv.yml bor :: Serverdagi ci branch'ida .github/workflows/tekshiruv.yml yo'q. Papka nomini harfma-harf tekshiring.
serverda ci .github/workflows/tekshiruv.yml ~ ^on: :: Faylda on: qismi yo'q, GitHub qachon ishga tushirishni bilmaydi.
serverda ci .github/workflows/tekshiruv.yml ~ pull_request :: Pull request'da ishlashi ko'rsatilmagan.
serverda ci .github/workflows/tekshiruv.yml ~ push[\s\S]*main :: main ga push bo'lganda ishlashi ko'rsatilmagan.
serverda ci .github/workflows/tekshiruv.yml !~ \t :: YAML'da Tab ishlatilmaydi, faqat bo'sh joy.
serverda ci .github/workflows/tekshiruv.yml ~ runs-on:\s*ubuntu-latest :: runs-on: ubuntu-latest yo'q.
serverda ci .github/workflows/tekshiruv.yml ~ uses:\s*actions/checkout@[\s\S]*npm test :: Avval actions/checkout, keyin npm test bo'lishi kerak: kompyuter bo'sh holda boshlanadi.
teng server:main BOSH:main :: Ish main'ga tushib qolgan, ci branch'i so'ralgan edi.
--- hints
- `git switch -c ci`, `mkdir -p .github/workflows`, `nano .github/workflows/tekshiruv.yml`.
- Mavzuning boshidagi faylni asos qiling, oxirgi `run` satrini `npm test` ga almashtiring. Chekinishlarga e'tibor bering.
--- solution
git switch -c ci
mkdir -p .github/workflows
nano .github/workflows/tekshiruv.yml
| name: Tekshiruv
| on:
|   push:
|     branches: [main]
|   pull_request:
| jobs:
|   test:
|     runs-on: ubuntu-latest
|     steps:
|       - uses: actions/checkout@v6
|       - run: npm test
git add .github
git commit -m "Avtomatik tekshiruv qo'shildi"
git push -u origin ci
--- wrong
git switch -c ci
mkdir -p .github/workflow
nano .github/workflow/tekshiruv.yml
| on: [push, pull_request]
| jobs:
|   test:
|     runs-on: ubuntu-latest
|     steps:
|       - uses: actions/checkout@v6
|       - run: npm test
git add .github
git commit -m "CI"
git push -u origin ci
-
git switch -c ci
mkdir -p .github/workflows
nano .github/workflows/tekshiruv.yml
| on:
|   push:
|     branches: [main]
|   pull_request:
| jobs:
|   test:
|     runs-on: ubuntu-latest
|     steps:
|       - run: npm test
git add .github
git commit -m "CI"
git push -u origin ci

--- task
Hamkasb workflow qo'shgan, lekin Actions bo'limi bo'sh: u **bir marta ham** ishlamagan. Faylni o'qib, ikkita xatoni toping va tuzating. Fayl nomi `test.yml` bo'lib qolsin. Natijani `main` ga commit qilib, yuboring.
--- setup
@onlayn
@ mkdir -p .github/workflow
@ nano .github/workflow/test.yml
| name: Testlar
| on:
|   push:
|     branches: [master]
| jobs:
|   test:
|     runs-on: ubuntu-latest
|     steps:
|       - uses: actions/checkout@v6
|       - run: npm test
@ git add .
@ git commit -m "Testlar avtomatik bo'ldi"
@ git push
--- checks
serverda main .github/workflows/test.yml bor :: Serverda .github/workflows/test.yml yo'q. Papka nomiga harfma-harf qarang.
serverda main .github/workflow/test.yml yoq :: Noto'g'ri papkadagi eski nusxa hali turibdi.
serverda main .github/workflows/test.yml !~ master :: Fayl hali boshqa branch'ni kutyapti.
serverda main .github/workflows/test.yml ~ push[\s\S]*main :: main ga push bo'lganda ishlashi kerak.
serverda main .github/workflows/test.yml ~ actions/checkout@v6[\s\S]*npm test :: Qadamlar o'zgarmasligi kerak edi.
butun main :: Serverdagi eski commit'lar almashtirib yuborilgan.
yuborilgan main :: Oxirgi commit hali serverda emas.
--- hints
- `ls .github` va `git branch`: papka nomi va branch nomini fayldagi bilan solishtiring.
- `git mv .github/workflow .github/workflows`, keyin `sed -i 's/master/main/' .github/workflows/test.yml`.
--- solution
cat .github/workflow/test.yml
git branch
git mv .github/workflow .github/workflows
sed -i 's/master/main/' .github/workflows/test.yml
git commit -am "Workflow papkasi va branch nomi tuzatildi"
git push
--- wrong
sed -i 's/master/main/' .github/workflow/test.yml
git commit -am "Branch nomi tuzatildi"
git push
-
git mv .github/workflow .github/workflows
git commit -am "Papka tuzatildi"
git push
-
git mv .github/workflow .github/workflows
sed -i 's/master/main/' .github/workflows/test.yml
git commit -am "Tuzatildi"
