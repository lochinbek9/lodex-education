Bobur ertalab ishini serverga yubordi. Sizning kompyuteringiz bundan bexabar: Git serverga o'zi qarab turmaydi. Yangilikni ikki xil olasiz: **`git fetch`** — ko'rish, **`git pull`** — ko'rish va darrov qo'shish.

## fetch: xavfsiz ko'rish

```git run
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
git status
git fetch
git status
git log --oneline main..origin/main
git diff main origin/main
```

Birinchi `git status` «hammasi joyida» dedi, chunki `origin/main` — eski xotira. `git fetch` commit'larni olib keldi va **faqat `origin/main` belgisini** surdi. Sizning `main`, papkangiz va saqlanmagan ishingiz o'zgarmadi. Shuning uchun fetch hech qachon zarar qilmaydi, uni istalgan payt yozsa bo'ladi.

`main..origin/main` — serverda bor, sizda yo'q commit'lar. Qo'shishdan oldin nima kelayotganini shu yerda o'qiysiz.

## pull: olish va qo'shish

```git run
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
git pull
git log --oneline -2
```

`git pull` = `git fetch` + `git merge origin/main`. Sizda yangi commit bo'lmagani uchun [fast-forward](/git/merge) bo'ldi: `main` shunchaki oldinga surildi. Ish kunini shundan boshlang.

## Ikkala tomonda ham commit bo'lsa

Siz ham, Bobur ham commit qilgansiz. Endi surish yetmaydi va Git qanday birlashtirishni **so'raydi**:

```git run error
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
git pull
git status
git pull --no-rebase --no-edit
git log --oneline --graph -4
```

Birinchi `git pull` xato bilan tugadi, lekin fetch qismi bajarildi: `git status` endi `diverged` (yo'llar ayrilgan), har tomonda bittadan commit deydi. Ikki yo'l bor:

| Buyruq | Natija |
| --- | --- |
| `git pull --no-rebase` | Merge commit: `Merge branch 'main' of https://...` |
| `git pull --rebase` | Sizning commit'laringiz serverdagilardan keyin qayta qo'yiladi |

```git run
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
git pull --rebase
git log --oneline --graph -4
git push
```

Bu yerda rebase xavfsiz: qayta yozilayotgan commit hali **yuborilmagan**, uni hech kim ko'rmagan. Natijada tarix toza, mazmunsiz «Merge branch 'main' of...» commit'lari yig'ilmaydi. Ko'p jamoalar shu yo'lni tanlaydi.

Tanlovni bir marta yozib qo'ysangiz, Git qayta so'ramaydi:

```git
git config --global pull.rebase true     # har doim rebase
git config --global pull.rebase false    # har doim merge
git config --global pull.ff only         # faqat surish, bo'lmasa to'xtasin
```

## Saqlanmagan ish bilan pull

```git run error
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
echo "Lag'mon 30000" >> menyu.txt
git pull
git stash
git pull
git stash pop
```

Kelayotgan commit siz tahrirlayotgan faylga tegadi, Git to'xtadi. [Stash](/git/stash) bilan olib qo'yib, pull qilib, qaytardik. Bu misolda ikkalangiz fayl oxiriga yozgansiz, shuning uchun `pop` konflikt berdi. U odatdagidek [hal qilinadi](/git/konflikt).

Eng tinch tartib: **avval commit, keyin pull**.

## Hamkasbning branch'ini olish

```git run
@jamoa
@ bobur git switch -c galereya
@ bobur echo "<h1>Galereya</h1>" > galereya.html
@ bobur git add .
@ bobur git commit -m "Galereya sahifasi ochildi"
@ bobur git push -u origin galereya
git fetch
git branch -r
git switch galereya
git branch -vv
```

Sizda `galereya` yo'q edi, lekin `origin/galereya` bor. `git switch galereya` buni ko'rib, lokal branch yaratdi va uni serverdagisi bilan bog'ladi. `git switch -c galereya` yozsangiz, **hozirgi joydan** yangi, bo'sh branch ochilardi. Bu ko'p uchraydigan xato.

Serverda o'chirilgan branch'lar sizda `origin/...` bo'lib turaveradi. Ularni `git fetch --prune` tozalaydi.

## Ko'p uchraydigan xatolar

- **`git status` ga ishonib, «yangilik yo'q» deyish.** Avval `git fetch`.
- **Kelgan yangilikni o'qimasdan ishlash.** `git log -p main..origin/main` bir daqiqa oladi.
- **Haftada bir marta pull qilish.** Farq qancha katta bo'lsa, konflikt shuncha og'ir.
- **`fetch` dan keyin fayllar o'zgarishini kutish.** Fetch papkaga tegmaydi, buning uchun pull yoki merge kerak.

## Xulosa

- `git fetch` faqat `origin/...` ni yangilaydi, xavfsiz.
- `git pull` = fetch + merge (yoki rebase).
- Yo'llar ayrilgan bo'lsa: `--no-rebase` yoki `--rebase`, tanlovni `pull.rebase` ga yozib qo'yish mumkin.
- Hamkasb branch'i: `git fetch`, `git switch nom`.

--- task
Bobur kechqurun `main` ga ikkita commit yuborgan. Sizda ham bitta **yuborilmagan** commit bor. Vazifa:

- Boburning ishini oling;
- tarix **bitta chiziq** bo'lsin, merge commit paydo bo'lmasin;
- natijani serverga yuboring.
--- setup
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur echo "Somsa 8000" >> menyu.txt
@ bobur git commit -am "Menyuga somsa qo'shildi"
@ bobur git push
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
--- checks
head menyu.txt ~ somsa :: Boburning commit'lari sizda hali yo'q.
head uslub.css ~ margin :: O'zingizning commit'ingiz yo'qolgan.
birlashish =0 :: Tarixda merge commit bor: rebase bilan olish kerak edi.
xabar HEAD ~ ^Sarlavha oralig.i tuzatildi$ :: Sizning commit'ingiz eng oxirida turishi kerak.
yuborilgan main :: Natija hali serverga yuborilmagan.
butun main :: Serverdagi Boburning commit'lari o'chib ketgan!
toza :: Tugallanmagan ish bor: git status.
--- hints
- Oddiy `git pull` qanday birlashtirishni so'raydi. Bitta chiziq uchun qaysi belgi kerakligini jadvaldan ko'ring.
- `git pull --rebase`, keyin `git push`.
--- solution
git pull --rebase
git log --oneline --graph
git push
--- alt
git fetch
git rebase origin/main
git push
--- wrong
git pull --no-rebase --no-edit
git push
-
git push --force
-
git pull --rebase

--- task
Bobur `aksiya` nomli branch'da ishlayapti va uni serverga yuborgan. Unga yordam bering:

- uning branch'ini oling va unga o'ting;
- `aksiya.txt` oxiriga `Muddati: 31-yanvargacha` satrini qo'shib, commit qiling;
- o'sha branch'ga yuboring. `main` ga tegmang.
--- setup
@jamoa
@ bobur git switch -c aksiya
@ bobur echo "Dushanba kuni choy bepul" > aksiya.txt
@ bobur git add .
@ bobur git commit -m "Aksiya matni yozildi"
@ bobur git push -u origin aksiya
--- checks
bor aksiya :: Sizda aksiya branch'i hali yo'q.
serverda aksiya aksiya.txt ~ choy bepul :: Serverdagi aksiya branch'ida Boburning matni yo'qolgan.
serverda aksiya aksiya.txt ~ 31-yanvar :: Muddat satri serverdagi aksiya branch'ida yo'q.
butun aksiya :: Serverda Boburning commit'i o'chib ketgan.
yuborilgan aksiya :: Sizda yuborilmagan commit qoldi.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
teng server:main BOSH:main :: Serverdagi main o'zgarib ketgan.
--- hints
- Avval `git fetch`, aks holda Git bunday branch borligini bilmaydi. `-c` yozmang: branch yangi emas.
- `git fetch`, `git switch aksiya`, `echo "Muddati: 31-yanvargacha" >> aksiya.txt`, commit, `git push`.
--- solution
git fetch
git switch aksiya
echo "Muddati: 31-yanvargacha" >> aksiya.txt
git commit -am "Aksiya muddati qo'shildi"
git push
--- wrong
git switch -c aksiya
echo "Muddati: 31-yanvargacha" > aksiya.txt
git add .
git commit -m "Aksiya muddati qo'shildi"
git push -u origin aksiya
-
git fetch
git merge origin/aksiya
echo "Muddati: 31-yanvargacha" >> aksiya.txt
git commit -am "Aksiya muddati qo'shildi"
git push
-
git fetch
git switch aksiya
echo "Muddati: 31-yanvargacha" >> aksiya.txt
git commit -am "Aksiya muddati qo'shildi"
