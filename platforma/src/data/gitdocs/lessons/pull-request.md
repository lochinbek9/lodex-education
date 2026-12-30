Jamoada `main` ga hech kim to'g'ridan-to'g'ri yozmaydi. O'rniga **pull request** (qisqacha PR) ochiladi: «mana shu branch'dagi ishim tayyor, ko'rib chiqib, `main` ga qo'shinglar». PR — Git buyrug'i emas, GitHub'dagi sahifa: farq, muhokama, tekshiruvlar va «birlashtirish» tugmasi bir joyda. GitLab'da u *merge request* deyiladi.

## Butun yo'l

```git run
@onlayn
git switch main
git pull
git switch -c yetkazish
echo "Chilonzor 15000" > yetkazish.txt
git add yetkazish.txt
git commit -m "Yetkazib berish narxlari qo'shildi"
git push -u origin yetkazish
git log --oneline main..yetkazish
```

1. Yangi `main` dan boshlang. Eski joydan boshlansa, PR'da keraksiz konfliktlar chiqadi.
2. Har vazifaga alohida branch.
3. Branch'ni yuboring.
4. GitHub'da repozitoriyni oching: tepada **Compare & pull request** tugmasi chiqadi.
5. Yo'nalishni tekshiring: `base: main` ← `compare: yetkazish`.
6. Sarlavha va tavsif yozib, **Create pull request**.

`git log main..yetkazish` — PR'da aynan shu commit'lar ko'rinadi. Ochishdan oldin `git diff main...yetkazish` (uch nuqta) bilan farqni **o'zingiz birinchi bo'lib o'qing**: qolib ketgan tekshiruv satri, keraksiz fayl shu yerda topiladi.

## Yaxshi tavsif

Ko'rib chiquvchi vazifani bilmaydi. Tavsif uch savolga javob beradi: nima, nega, qanday tekshiriladi.

```git
Yetkazib berish narxlari qo'shildi

Nima: yetkazish.txt da 4 tuman narxi.
Nega: mijozlar har kuni telefon qilib so'raydi (Closes #14).
Tekshirish: faylni oching, narxlar 12-yanvar kelishuviga mos bo'lsin.

Kirmagan: viloyatlar narxi, keyingi PR'da.
```

`Closes #14` — maxsus yozuv: PR birlashganda 14-raqamli [issue](/git/issue-fork) o'zi yopiladi.

Sahifa o'zgargan bo'lsa, rasm qo'ying. Yuz satr matndan bitta rasm tezroq tushuntiradi.

## Kichik PR

| O'lcham | Nima bo'ladi |
| --- | --- |
| 50–200 satr | O'n daqiqada o'qiladi, xato topiladi |
| 500 satr | Ertaga qoldiriladi |
| 2000 satr | O'qilmasdan «zo'r» deb yoziladi |

Katta ishni bo'ling: avval tayyorgarlik, keyin asosiy qism, keyin ko'rinish. Hali tugamagan, lekin maslahat kerak bo'lsa, **Create draft pull request**: birlashtirib bo'lmaydi, muhokama qilish mumkin.

## Tuzatish kiritish

PR ochilgandan keyin yangi PR kerak emas. Xuddi o'sha branch'ga commit qo'shib, push qilasiz, sahifa o'zi yangilanadi:

```git run
@onlayn
@ git switch -c yetkazish
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazib berish narxlari qo'shildi"
@ git push -u origin yetkazish
echo "Sergeli 25000" >> yetkazish.txt
git commit -am "Sergeli narxi qo'shildi"
git push
git log --oneline main..yetkazish
```

## PR'da konflikt chiqsa

GitHub `This branch has conflicts` deydi: `main` siz ishlayotgan paytda o'zgargan. Yechim o'z kompyuteringizda, **o'z branch'ingizda**:

```git run error
@jamoa
@ git switch -c narx
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
@ git push -u origin narx
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi 42000"
@ bobur git push
git fetch
git merge origin/main
nano menyu.txt
| Osh 40000
| Manti 28000
| Choy 5000
git add menyu.txt
git commit --no-edit
git push
```

`main` ga tegmadik: uni o'z branch'imizga **olib keldik** va konfliktni shu yerda hal qildik. Endi PR'dagi ogohlantirish yo'qoladi.

## Birlashtirish: uch tugma

| Tugma | `main` da nima bo'ladi | Qachon |
| --- | --- | --- |
| **Create a merge commit** | Hamma commit + merge commit | Har commit mazmunli bo'lsa |
| **Squash and merge** | Hammasi **bitta** commit | Mayda «tuzatdim» lar ko'p bo'lsa. Eng ko'p tanlanadigani |
| **Rebase and merge** | Commit'lar birma-bir, merge commit'siz | Toza chiziq kerak bo'lsa |

Bular [merge](/git/merge) va [rebase](/git/rebase) darslaridagi amallar, faqat serverda bajariladi.

## Birlashgandan keyin

PR birlashdi, GitHub'da **Delete branch** bosildi. Kompyuteringiz bundan bexabar:

```git run
@jamoa
@ git switch -c yetkazish
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazib berish narxlari qo'shildi"
@ git push -u origin yetkazish
@ bobur git fetch
@ bobur git merge --no-ff origin/yetkazish -m "Merge pull request #15 from aziza/yetkazish"
@ bobur git push
@ bobur git push origin --delete yetkazish
git switch main
git pull --prune
git branch -d yetkazish
git log --oneline --graph -4
```

`--prune` serverda o'chirilgan branch'larning `origin/...` belgisini ham olib tashlaydi. PR **squash** bilan birlashgan bo'lsa, `-d` «not fully merged» deydi: commit'lar boshqa hash bilan o'tgan. Ish `main` da borligini ko'rib, `-D` yozasiz.

## main'ni himoyalash

Repozitoriy egasi **Settings → Rules → Rulesets** da `main` uchun qoida qo'yadi: faqat PR orqali, kamida bitta tasdiq, tekshiruvlar o'tgan bo'lsin, majburiy push taqiqlangan. Shundan keyin `git push origin main` rad etiladi. Bu ishonchsizlik emas: hamma, tajribali dasturchi ham, bir xil yo'ldan yuradi.

## Ko'p uchraydigan xatolar

- **PR'ni eski branch'ga davom ettirish.** Birlashgan branch'da ishlamang, yangi `main` dan yangi branch oching.
- **Bir PR'da ikki ish.** Bittasi bahsli bo'lsa, ikkinchisi ham kutadi.
- **`base` ni noto'g'ri tanlash.** Ochishdan oldin yo'nalishga qarang.
- **Tavsifsiz PR.** «update» degan sarlavha ko'rib chiquvchining vaqtini oladi.

## Xulosa

- PR — branch'ni `main` ga qo'shish taklifi va muhokama joyi.
- Yangi `main`, yangi branch, commit, `git push -u origin nom`, keyin GitHub'da PR.
- Tuzatish o'sha branch'ga push qilinadi.
- Birlashgandan keyin: `git switch main`, `git pull --prune`, `git branch -d nom`.

--- task
Vazifa: ish vaqtini o'zgartirish. Pull request uchun branch tayyorlang:

- avval `main` ni serverdagi oxirgi holatga keltiring (Bobur yangi commit yuborgan);
- shundan keyin **`ish-vaqti`** branch'ini oching;
- `index.html` dagi `22:00` ni `23:00` qilib, commit qiling;
- branch'ni serverga yuboring. `main` ga hech narsa yubormang.
--- setup
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
--- checks
server ish-vaqti bor :: Serverda ish-vaqti branch'i yo'q: push qilinmagan yoki nomi boshqa.
serverda ish-vaqti index.html ~ 23:00 :: Serverdagi branch'da ish vaqti hali 23:00 emas.
serverda ish-vaqti index.html ~ Rayhon :: index.html dagi boshqa satrlar yo'qolgan.
serverda ish-vaqti menyu.txt ~ norin :: Branch eski main'dan ochilgan: avval git pull, keyin yangi branch.
serverda main index.html ~ 22:00 :: O'zgarish to'g'ridan-to'g'ri main'ga yuborilgan. U faqat branch'da bo'lishi kerak.
teng ish-vaqti~1 server:main :: Branch'da main'dan keyin aynan bitta commit bo'lishi kerak.
yuborilgan ish-vaqti :: Sizda yuborilmagan commit qoldi.
--- hints
- Tartib muhim: `git pull`, undan keyin `git switch -c ish-vaqti`.
- Tahrir: `nano index.html` yoki `sed -i 's/22:00/23:00/' index.html`. Yuborish: `git push -u origin ish-vaqti`.
--- solution
git pull
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha uzaytirildi"
git push -u origin ish-vaqti
git log --oneline main..ish-vaqti
--- alt
git fetch
git switch -c ish-vaqti origin/main
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti"
git push -u origin ish-vaqti
--- wrong
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti"
git push -u origin ish-vaqti
-
git pull
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti"
git push
git switch -c ish-vaqti
git push -u origin ish-vaqti
-
git pull
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti"

--- task
`galereya` pull request'ingiz GitHub'da **squash** bilan birlashtirildi va serverdagi branch o'chirildi. Siz hali `galereya` branch'idasiz. Kompyuterni tartibga keltiring:

- `main` ni yangilang, galereya sahifasi unda bo'lsin;
- lokal `galereya` branch'ini o'chiring;
- eskirgan `origin/galereya` belgisini ham olib tashlang.
--- setup
@jamoa
@ git switch -c galereya
@ echo "<h1>Galereya</h1>" > galereya.html
@ git add .
@ git commit -m "galereya"
@ echo "<img src=osh.jpg>" >> galereya.html
@ git commit -am "tuzatdim"
@ git push -u origin galereya
@ bobur git fetch
@ bobur git merge --squash origin/galereya
@ bobur git commit -m "Galereya sahifasi qo'shildi (#16)"
@ bobur git push
@ bobur git push origin --delete galereya
--- checks
branch main :: main'da turishingiz kerak.
teng main server:main :: main serverdagi bilan bir xil emas: git pull.
branchlar main :: Lokal galereya branch'i hali turibdi.
belgi origin/galereya yoq :: origin/galereya belgisi hali turibdi: git fetch --prune.
toza :: Saqlanmagan narsa qoldi.
--- hints
- Squash'dan keyin `git branch -d` rad etadi, chunki commit'lar boshqa hash bilan o'tgan. Ish `main` da borligini ko'rib, katta `-D` yozasiz.
- `git switch main`, `git pull --prune`, `git branch -D galereya`.
--- flags
xato
--- solution
git switch main
git pull --prune
git branch -d galereya
git log --oneline -2
git branch -D galereya
git branch -a
--- alt
git switch main
git pull
git fetch --prune
git branch -D galereya
-
git switch main
git pull
git branch -D galereya
git branch -d -r origin/galereya
--- wrong
git switch main
git pull
git branch -D galereya
-
git switch main
git merge --no-edit galereya
git branch -d galereya
git fetch --prune
-
git switch main
git pull --prune
