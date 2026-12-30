Branch, pull request va push'ni alohida bilasiz. Jamoada esa savol boshqacha: **qachon** branch ochiladi, `main` da nima turadi, yangi versiya qachon chiqadi, shoshilinch tuzatish qayerdan o'tadi? Shu kelishuvlar to'plami **workflow** (ish tartibi) deyiladi. Birinchi ish kuningizda sizdan aynan shuni bilish kutiladi.

## Uch keng tarqalgan tartib

| Tartib | Qanday ishlaydi | Kimga mos |
| --- | --- | --- |
| **GitHub Flow** | Bitta doimiy branch — `main`. Har ish qisqa branch'da, PR orqali qaytadi | Ko'pchilik sayt va ilovalar |
| **Git Flow** | `main` (nashr etilgan) va `develop` (tayyorlanayotgan), ustiga `release` va `hotfix` branch'lari | Bir necha versiyasi parallel yashaydigan dasturlar |
| **Trunk-based** | Hamma kuniga bir necha marta to'g'ridan-to'g'ri yoki juda qisqa branch orqali `main` ga qo'shadi | Avtomatik testi kuchli, tajribali jamoalar |

Qaysi biri «to'g'ri»? Jamoangizniki. Yangi loyihada boshqa sabab bo'lmasa, **GitHub Flow** dan boshlang: qoidasi kam, hammasini shu paytgacha o'rgandingiz. Git Flow'ni esa eski yoki katta loyihalarda uchratasiz, `develop` nomini ko'rsangiz, demak shu.

## GitHub Flow, bitta ish boshidan oxirigacha

`main` **har doim ishlaydigan** holatda turadi. Undan istalgan payt nashr chiqarish mumkin. Bitta ishning yo'li:

```git run
@jamoa
git switch main
git pull
git switch -c yetkazish-narxi
echo "Chilonzor 15000" > yetkazish.txt
git add .
git commit -m "Chilonzorga yetkazish narxi qo'shildi"
git push -u origin yetkazish-narxi
```

Shu yerda GitHub'da PR ochiladi, hamkasb o'qiydi, tugma bosiladi. Keyin tozalash:

```git run
@jamoa
@ git switch -c yetkazish-narxi
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Chilonzorga yetkazish narxi qo'shildi"
@ git push -u origin yetkazish-narxi
@ bobur git fetch
@ bobur git merge --no-ff -m "Merge pull request #12 from aziza/yetkazish-narxi" origin/yetkazish-narxi
@ bobur git push
@ bobur git push origin --delete yetkazish-narxi
git switch main
git pull --prune
git branch -d yetkazish-narxi
git log --oneline --graph -4
```

`--prune` serverda o'chirilgan branch'ning izini (`origin/yetkazish-narxi`) sizdan ham olib tashlaydi.

## Branch qisqa bo'lsin

Branch qancha uzoq yashasa, `main` dan shuncha uzoqlashadi, konflikt ham shuncha katta bo'ladi. Odatiy o'lchov: **bir-uch kun**. Ish kattaroq bo'lsa:

- bo'laklang: avval baza, keyin sahifa, keyin bezak. Har biri alohida PR;
- yarim tayyor ish `main` da **ko'rinmasin**: sahifaga hali havola qo'ymang yoki uni sozlama bilan yoping (*feature flag*);
- branch'ni har kuni yangilang.

Yangilashning ikki yo'li bor. Branch'da yolg'iz bo'lsangiz — `git rebase origin/main`, birga ishlasangiz — `git merge origin/main`.

```git run
@jamoa
@ git switch -c yetkazish-narxi
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Chilonzorga yetkazish narxi qo'shildi"
@ bobur echo "h1 { margin: 0; }" >> uslub.css
@ bobur git commit -am "Sarlavha oralig'i tuzatildi"
@ bobur git push
git fetch
git status -sb
git log --oneline yetkazish-narxi..origin/main
git rebase origin/main
git log --oneline --graph --all -4
```

`git rebase origin/main` uchun `main` ga o'tish ham, uni pull qilish ham shart emas: `git fetch` yetadi.

## Shoshilinch tuzatish

Saytda telefon raqami noto'g'ri, siz esa boshqa ishning o'rtasidasiz. Tartib o'zgarmaydi, faqat tezlashadi: yangi branch **`main` dan** ochiladi, o'zingizning yarim ishingizdan emas.

```git run
@jamoa
@ git switch -c yetkazish-narxi
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish: qoralama"
@ echo "Yunusobod" >> yetkazish.txt
git stash
git fetch
git switch -c telefon-tuzatish origin/main
sed -i 's/71 200 00 00/71 200 11 22/' index.html
git commit -am "Telefon raqami tuzatildi"
git push -u origin telefon-tuzatish
git switch yetkazish-narxi
git stash pop
```

Agar branch'ni `yetkazish-narxi` da turib ochganingizda, tuzatish bilan birga yarim tayyor ish ham saytga chiqib ketardi. Adashib shunday qilib qo'yilgan bo'lsa ham yo'li bor: [cherry-pick](/git/cherry-pick).

## Yozma kelishuv

Jamoa qoidalari `CONTRIBUTING.md` faylida turadi. Bir sahifa yetadi:

- branch qanday nomlanadi: `yetkazish-narxi`, `tuzatish/telefon` yoki vazifa raqami bilan `142-yetkazish`;
- commit xabari qaysi tilda va qanday yoziladi;
- PR'ni kim va nechta odam tasdiqlaydi;
- qaysi usulda birlashtiriladi: merge, squash yoki rebase;
- nashr qanday chiqadi.

GitHub'da qoidani **majburiy** qilish mumkin: **Settings → Rules → Rulesets**. Eng foydalilari: `main` ga to'g'ridan-to'g'ri push taqiqlanadi, PR'ga kamida bitta tasdiq va o'tgan tekshiruv ([GitHub Actions](/git/github-actions)) talab qilinadi, `--force` yopiladi.

## Yangi jamoaga qo'shilganda

Birinchi kuni so'raladigan savollar:

1. Asosiy branch qaysi, unga kim yozadi?
2. Ishim qayerga PR qilinadi: `main` gami, `develop` gami?
3. Merge, squash yoki rebase?
4. PR'ni kim ko'radi, qancha kutaman?
5. `main` ga tushgan narsa saytga darrov chiqadimi yoki alohida qadam bormi?

Javobni so'ramasdan ham taxmin qilsa bo'ladi: `git log --oneline --graph -20` qilib qarang. Merge commit'lar ko'p bo'lsa — merge, tarix tekis va xabarlar `(#142)` bilan tugasa — squash.

## Ko'p uchraydigan xatolar

- **Eski `main` dan branch ochish.** Uch hafta oldingi holatdan boshlangan ish konflikt bilan tugaydi. Avval `git pull`.
- **Bitta branch'da uch xil ish.** Bittasi yoqmasa, uchalasi ham turib qoladi.
- **Tartibni «kichkina ish-ku» deb chetlab o'tish.** `main` ni eng ko'p buzadigan narsa aynan shoshib qilingan bir satrlik o'zgarish.
- **Birlashgan branch'da ishlashda davom etish.** Yangi ish — yangi branch.

## Xulosa

- GitHub Flow: `main` doim ishlaydi, har ish qisqa branch'da, PR orqali qaytadi.
- Branch yangi `main` dan ochiladi va bir-uch kun yashaydi.
- Shoshilinch tuzatish ham `main` dan ochilgan alohida branch'da qilinadi.
- Qoidalar `CONTRIBUTING.md` da yoziladi, GitHub'dagi rulesets ularni majburiy qiladi.

--- task
Siz `yetkazish-narxi` branch'ida ishlayapsiz, `yetkazish.txt` da **saqlanmagan** o'zgarish bor. Shoshilinch xabar keldi: saytdagi ish vaqti noto'g'ri, `22:00` emas, `23:00` bo'lishi kerak.

- Tuzatishni serverdagi eng yangi `main` dan ochilgan `ish-vaqti` branch'ida qiling va serverga yuboring. Unga yetkazish ishi aralashmasin.
- Keyin `yetkazish-narxi` ga qaytib, saqlanmagan ishni joyiga qo'ying.
--- setup
@jamoa
@ git switch -c yetkazish-narxi
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish: qoralama"
@ echo "Yunusobod 20000" >> yetkazish.txt
@ bobur echo "h1 { margin: 0; }" >> uslub.css
@ bobur git commit -am "Sarlavha oralig'i tuzatildi"
@ bobur git push
--- checks
server ish-vaqti bor :: Serverda ish-vaqti branch'i hali yo'q.
serverda ish-vaqti index.html ~ dan 23:00 gacha :: Serverdagi ish-vaqti branch'ida vaqt hali 23:00 emas.
serverda ish-vaqti yetkazish.txt yoq :: Tuzatishga yetkazish ishi aralashib ketgan: branch main'dan ochilishi kerak.
ichida server:main server:ish-vaqti :: ish-vaqti eski main'dan ochilgan. Avval git fetch, keyin origin/main dan boshlang.
branch yetkazish-narxi :: Oxirida yetkazish-narxi branch'iga qaytish kerak.
fayl yetkazish.txt ~ ^Yunusobod 20000$ :: Saqlanmagan ish joyiga qaytmagan: git stash pop.
stash =0 :: Stash'da ish qolib ketgan.
--- hints
- Avval yarim ishni chetga oling: `git stash`. Keyin `git fetch` va `git switch -c ish-vaqti origin/main`.
- `sed -i 's/22:00/23:00/' index.html`, commit, `git push -u origin ish-vaqti`, `git switch yetkazish-narxi`, `git stash pop`.
--- solution
git stash
git fetch
git switch -c ish-vaqti origin/main
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha"
git push -u origin ish-vaqti
git switch yetkazish-narxi
git stash pop
--- alt
git commit -am "Yunusobod narxi"
git switch main
git pull
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha"
git push -u origin ish-vaqti
git switch yetkazish-narxi
--- wrong
git stash
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha"
git push -u origin ish-vaqti
git switch yetkazish-narxi
git stash pop
-
git stash
git switch main
git switch -c ish-vaqti
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha"
git push -u origin ish-vaqti
git switch yetkazish-narxi
git stash pop
-
git stash
git fetch
git switch -c ish-vaqti origin/main
sed -i 's/22:00/23:00/' index.html
git commit -am "Ish vaqti 23:00 gacha"
git push -u origin ish-vaqti

--- task
`buyurtma` branch'ingiz ikki kun turib qoldi, bu orada Bobur `main` ga ikkita commit qo'shdi. Branch'da yolg'iz siz ishlaysiz va u serverga ham yuborilgan.

- `buyurtma` ni serverdagi yangi `main` ustiga **rebase** qiling.
- Yangilangan branch'ni serverga yuboring.
--- setup
@jamoa
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ git push -u origin buyurtma
@ bobur echo "h1 { margin: 0; }" >> uslub.css
@ bobur git commit -am "Sarlavha oralig'i tuzatildi"
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
--- checks
ichida server:main buyurtma :: buyurtma branch'ida Boburning yangi commit'lari yo'q: git fetch qilganmisiz?
birlashish =0 :: Tarixda merge commit paydo bo'lgan, rebase so'ralgan edi.
commit buyurtma buyurtma.html ~ Buyurtma :: Buyurtma sahifasi yo'qolgan.
yuborilgan buyurtma :: Serverda hali eski buyurtma turibdi.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git fetch`, keyin `git rebase origin/main`.
- Hash'lar o'zgargani uchun oddiy push rad etiladi. Branch faqat sizniki: `git push --force-with-lease`.
--- solution
git fetch
git rebase origin/main
git push --force-with-lease
git log --oneline --graph --all -5
--- alt
git switch main
git pull
git switch buyurtma
git rebase main
git push --force-with-lease
--- wrong
git rebase main
git push
-
git fetch
git merge --no-edit origin/main
git push
-
git fetch
git rebase origin/main
