Ish qayerdan boshlanadi? Jamoada — **issue** dan: bu vazifa, xato yoki taklif yozilgan sahifa. Begona loyihada esa sizda yozish huquqi yo'q, shuning uchun avval o'z nusxangizni ochasiz, bu **fork**. Shu ikkisini bilsangiz, dunyodagi istalgan ochiq loyihaga hissa qo'sha olasiz.

## Yaxshi issue

«Sayt ishlamayapti» degan issue bilan hech kim hech narsa qila olmaydi. Xato haqidagi yozuvda to'rt narsa bo'ladi:

```git
Sarlavha: Telefonda menyu narxlari ekrandan chiqib ketadi

Qadamlar:
1. Saytni telefonda oching (Android 14, Chrome).
2. "Menyu" bo'limiga o'ting.

Kutilgan: taom nomi va narxi bir satrda ko'rinadi.
Aslida: narx ekranning o'ng tomonida qirqilib qolgan (rasm ilova qilingan).
```

Taklif bo'lsa: qanday **muammo** bor, kimga kerak, qanday yechim ko'ryapsiz. Yozishdan oldin qidiring: shu issue allaqachon ochilgan bo'lishi mumkin.

Issue'ni boshqarish uchun:

- **Assignee** — kim qiladi. Belgilanmagan vazifani hamma «boshqasi qilyapti» deb o'ylaydi.
- **Label** — turi: `bug`, `enhancement`, `good first issue` (yangi qo'shilganlarga mos).
- **Milestone** — qaysi muddat yoki versiyaga.

## Issue, branch va PR'ni bog'lash

Har issue'ning raqami bor. Uni branch nomiga va PR tavsifiga yozsangiz, uchalasi bog'lanadi:

```git run
@onlayn
git switch -c 14-telefon-menyu
echo "table { width: 100%; }" >> uslub.css
git commit -am "Menyu telefon ekraniga moslandi (#14)"
git push -u origin 14-telefon-menyu
```

PR tavsifiga `Closes #14` yozilsa, birlashganda issue o'zi yopiladi. `Fixes #14` va `Resolves #14` ham shunday ishlaydi. Shunchaki `#14` faqat havola qo'yadi, yopmaydi. Yarim yildan keyin «bu satr nega bor?» degan savolga javob shu zanjirda turadi: satr, commit, PR, issue.

## Fork nima

Fork — begona repozitoriyning **sizning hisobingizdagi** to'liq nusxasi. Branch bilan adashtirmang:

| | Branch | Fork |
| --- | --- | --- |
| Qayerda | O'sha repozitoriy ichida | Sizning hisobingizda, alohida repozitoriy |
| Kimga kerak | Yozish huquqi bor jamoa a'zosiga | Huquqi yo'q odamga |
| Yaratish | `git switch -c nom` | GitHub'dagi **Fork** tugmasi |

## Fork bilan ishlash

GitHub'da **Fork** bosildi: `aziza/sayt` paydo bo'ldi. Endi uni olamiz va asl loyihani ikkinchi manzil qilib ulaymiz:

```git run
@oshxona
@ github aziza/sayt
@ bobur git push https://github.com/aziza/sayt.git main
git clone https://github.com/aziza/sayt.git
cd sayt
git remote add upstream https://github.com/oshxona/sayt.git
git remote -v
git fetch upstream
git branch -r
```

| Nom | Qayer | Huquqingiz |
| --- | --- | --- |
| `origin` | Sizning fork'ingiz | O'qish va yozish |
| `upstream` | Asl loyiha | Faqat o'qish |

Ishlash tartibi: yangilikni `upstream` dan olasiz, o'zingiznikini `origin` ga yuborasiz, keyin GitHub'da **fork'dan asl loyihaga** pull request ochasiz.

```git run
@oshxona
@ github aziza/sayt
@ bobur git push https://github.com/aziza/sayt.git main
@ git clone https://github.com/aziza/sayt.git
@ cd sayt
@ git remote add upstream https://github.com/oshxona/sayt.git
@ git fetch upstream
git switch -c choy-narxi
echo "Choy 5000" >> menyu.txt
git commit -am "Menyuga choy qo'shildi"
git push -u origin choy-narxi
```

## Fork'ni yangilab turish

Asl loyiha oldinga ketadi, fork esa o'zi yangilanmaydi. GitHub'da **Sync fork** tugmasi bor, terminalda esa:

```git run
@oshxona
@ github aziza/sayt
@ bobur git push https://github.com/aziza/sayt.git main
@ git clone https://github.com/aziza/sayt.git
@ cd sayt
@ git remote add upstream https://github.com/oshxona/sayt.git
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
git fetch upstream
git merge upstream/main
git push
git log --oneline -2
```

Fork'dagi `main` ga **hech qachon o'zingiz commit qilmang**. U asl loyihaning ko'zgusi bo'lib tursa, yangilash doim oddiy surish bo'ladi.

## Ochiq loyihaga birinchi hissa

1. O'zingiz ishlatadigan loyihani tanlang. `good first issue` belgisi bilan qidiring.
2. **README** va **CONTRIBUTING.md** ni o'qing: qoidalar har loyihada boshqacha. **LICENSE** borligini tekshiring.
3. Issue'da «shuni qilmoqchiman» deb yozing. Ikki kun ishlab, uni boshqa odam qilib bo'lganini bilish alam qiladi.
4. Kichik boshlang: hujjatdagi xato, tarjima, bitta test.
5. PR oching va sabr qiling: ko'p loyihani odamlar bo'sh vaqtida yuritadi.

Rad etilsa ham izohni o'qing, u bepul ustozlik. Qabul qilingan PR esa rezyumedagi eng ishonchli satrlardan biri.

## Ko'p uchraydigan xatolar

- **Asl loyihani clone qilib, push qilishga urinish.** `Permission denied` chiqadi. Avval fork.
- **Fork'ning `main` ida ishlash.** Keyingi yangilashda konflikt, PR'ga esa begona commit'lar kiradi.
- **Issue'siz katta PR.** Loyiha egasi bu ishni umuman istamasligi mumkin, avval so'rang.
- **Ochiq issue'ga maxfiy narsa yozish.** Parol, mijoz ma'lumoti, xavfsizlik teshigi ochiq yozilmaydi: loyihaning `SECURITY.md` fayliga qarang.

## Xulosa

- Issue: qadamlar, kutilgan natija, aslidagi natija.
- `Closes #14` PR birlashganda issue'ni yopadi.
- Yozish huquqi bo'lmasa: fork, clone, `upstream` ni ulash.
- `git fetch upstream`, `git merge upstream/main`, `git push` fork'ni yangilaydi.

--- task
`oshxona/sayt` loyihasini fork qildingiz va fork'ni clone qilib oldingiz (siz uning ichidasiz). Endi birinchi hissangizni tayyorlang:

- asl loyihani (`https://github.com/oshxona/sayt.git`) **`upstream`** nomi bilan ulang;
- `7-choy-narxi` branch'ini oching, `menyu.txt` ga `Choy 5000` satrini qo'shib, commit qiling. Xabarda `#7` bo'lsin;
- branch'ni **o'z fork'ingizga** yuboring.
--- setup
@oshxona
@ github aziza/sayt
@ bobur git push https://github.com/aziza/sayt.git main
@ git clone https://github.com/aziza/sayt.git
@ cd sayt
--- checks
manzil upstream ~ ^(https://github.com/|git@github.com:)oshxona/sayt(\.git)?$ :: upstream ulanmagan yoki manzili xato: git remote -v.
manzil origin ~ aziza/sayt(\.git)?$ :: origin sizning fork'ingiz bo'lib qolishi kerak edi.
server 7-choy-narxi bor :: Fork'ingizda 7-choy-narxi branch'i yo'q: git push -u origin 7-choy-narxi.
serverda 7-choy-narxi menyu.txt ~ ^Choy 5000$ :: Yuborilgan branch'da choy satri yo'q.
serverda 7-choy-narxi menyu.txt ~ Manti :: Menyudagi eski satrlar yo'qolgan.
xabar 7-choy-narxi ~ #7 :: Commit xabarida #7 yo'q.
teng server:main BOSH:main :: Fork'dagi main'ga commit tushgan, u toza turishi kerak.
teng main BOSH:main :: Lokal main'ga commit tushgan, ish faqat branch'da bo'lsin.
--- hints
- Ikkinchi manzil ham `git remote add` bilan ulanadi, faqat nomi boshqa.
- `git remote add upstream https://github.com/oshxona/sayt.git`, `git switch -c 7-choy-narxi`, tahrir, `git commit -am "Menyuga choy qo'shildi (#7)"`, `git push -u origin 7-choy-narxi`.
--- solution
git remote add upstream https://github.com/oshxona/sayt.git
git switch -c 7-choy-narxi
echo "Choy 5000" >> menyu.txt
git commit -am "Menyuga choy qo'shildi (#7)"
git push -u origin 7-choy-narxi
git remote -v
--- wrong
git remote add upstream https://github.com/oshxona/sayt.git
echo "Choy 5000" >> menyu.txt
git commit -am "Menyuga choy qo'shildi (#7)"
git switch -c 7-choy-narxi
git push -u origin 7-choy-narxi
-
git remote add upstream https://github.com/oshxona/sayt.git
git switch -c 7-choy-narxi
echo "Choy 5000" >> menyu.txt
git commit -am "Menyuga choy qo'shildi (#7)"
git push -u upstream 7-choy-narxi
-
git remote set-url origin https://github.com/oshxona/sayt.git
git switch -c 7-choy-narxi
echo "Choy 5000" >> menyu.txt
git commit -am "Menyuga choy qo'shildi (#7)"
git push -u origin 7-choy-narxi

--- task
Fork'ingiz bir oydan beri yangilanmagan, asl loyihada esa yangi commit'lar bor. `upstream` allaqachon ulangan. Siz `tuzatish` branch'idasiz, unda o'z ishingiz bor.

- `main` ni asl loyihaning oxirgi holatiga keltiring va fork'ingizga yuboring;
- keyin `tuzatish` branch'ini yangi `main` ustiga ko'chiring (rebase). Bu branch hali yuborilmagan.
--- setup
@oshxona
@ github aziza/sayt
@ bobur git push https://github.com/aziza/sayt.git main
@ git clone https://github.com/aziza/sayt.git
@ cd sayt
@ git remote add upstream https://github.com/oshxona/sayt.git
@ git switch -c tuzatish
@ echo "<p>Manzil: Navoiy ko'chasi 12</p>" >> index.html
@ git commit -am "Manzil qo'shildi"
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur echo "Somsa 8000" >> menyu.txt
@ bobur git commit -am "Menyuga somsa qo'shildi"
@ bobur git push
--- checks
commit main menyu.txt ~ somsa :: main'da asl loyihaning yangi commit'lari yo'q: git fetch upstream.
xabar main ~ ^Menyuga somsa qo.shildi$ :: main asl loyihaning oxirgi commit'ida turishi kerak, ustiga boshqa commit tushmasin.
yuborilgan main :: Yangilangan main hali fork'ingizga yuborilmagan.
teng tuzatish~1 main :: tuzatish yangi main'ning ustiga ko'chirilmagan.
commit tuzatish index.html ~ Navoiy :: O'z ishingiz yo'qolgan.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Avval `main` ga o'tasiz. Yangilik `origin` dan emas, `upstream` dan olinadi.
- `git switch main`, `git fetch upstream`, `git merge upstream/main`, `git push`, `git switch tuzatish`, `git rebase main`.
--- solution
git switch main
git fetch upstream
git merge upstream/main
git push
git switch tuzatish
git rebase main
git log --oneline --graph --all
--- alt
git switch main
git pull upstream main
git push origin main
git switch tuzatish
git rebase main
--- wrong
git switch main
git pull
git push
git switch tuzatish
git rebase main
-
git switch main
git fetch upstream
git merge upstream/main
git push
git switch tuzatish
git merge --no-edit main
-
git fetch upstream
git rebase upstream/main
