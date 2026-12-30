`git commit` ishni faqat sizning kompyuteringizda saqlaydi. Serverga **`git push`** yuboradi. Bu ikki alohida qadam: bir necha commit qilib, tekshirib, keyin hammasini birga yuborasiz.

## Birinchi yuborish

```git run error
@sayt
@ github aziza/sayt
@ git remote add origin https://github.com/aziza/sayt.git
git push
git push -u origin main
git push
```

Birinchi `git push` rad etildi: Git `main` ni serverdagi **qaysi** branch'ga yuborishni bilmaydi. `git push -u origin main` ikki ish qildi:

- `main` ni `origin` ga yubordi;
- `-u` (*set upstream*) ikkalasini **bog'lab** qo'ydi. Endi shu branch'da `git push` va `git pull` ning o'zi yetadi.

`-u` har branch uchun **bir marta** kerak. Har safar unutsangiz: `git config --global push.autoSetupRemote true` buni avtomatik qiladi.

Haqiqiy GitHub'da javob uzunroq: `Enumerating objects`, `Compressing objects` kabi satrlar ham chiqadi. Ular yuborish jarayoni, natija esa oxirgi satrda: `main -> main`.

## Ahead: yuborilmagan commit'lar

```git run
@onlayn
echo "Norin 32000" >> menyu.txt
git commit -am "Menyuga norin qo'shildi"
git status
git log --oneline origin/main..main
git push
git status
```

`ahead of 'origin/main' by 1 commit` — sizda serverda yo'q bitta commit bor. `git log origin/main..main` aynan qaysilari ekanini ko'rsatadi. Chizmada ham ko'rinadi: `main` va `origin/main` belgilari orasidagi masofa — yuborilmagan ish.

Push **faqat commit'larni** yuboradi. Saqlanmagan yoki faqat `git add` qilingan narsa ketmaydi. «Push qildim, lekin GitHub'da ko'rinmayapti» degan shikoyatning sababi deyarli doim shu: commit esdan chiqqan.

## Yangi branch'ni yuborish

```git run
@onlayn
git switch -c tolov
echo "Karta va naqd" > tolov.txt
git add tolov.txt
git commit -m "To'lov turlari yozildi"
git push -u origin tolov
git branch -vv
```

Har branch alohida yuboriladi: `git push` faqat turgan branch'ingizni jo'natadi. Yuborilmagan branch'ni hamkasblar ko'rmaydi.

`git branch -vv` ro'yxatda har branch'ning serverdagi juftini kvadrat qavsda ko'rsatadi. Qavs yo'q bo'lsa, u bog'lanmagan. `ahead 2` yoki `behind 1` ham shu yerda.

## Serverdagi branch'ni o'chirish

Lokal branch'ni o'chirish serverdagisiga ta'sir qilmaydi, va aksincha:

```git run
@onlayn
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git push -u origin tolov
@ git switch main
@ git merge tolov
@ git push
git branch -a
git push origin --delete tolov
git branch -d tolov
git branch -a
```

## Yuborishdan oldin

Push — ishingiz boshqalarga ko'rinadigan payt. Undan keyin commit'ni jimgina almashtirib bo'lmaydi. Uch savol:

1. `git log origin/main..HEAD` — aynan shular ketishi kerakmi?
2. Ichida parol, kalit, `.env` yo'qmi? Serverga chiqqan kalit o'g'irlangan hisoblanadi, commit'ni o'chirish yetmaydi: kalitning o'zini almashtirish kerak.
3. To'g'ri branch'damanmi?

## Qanchalik tez-tez

Kunda kamida bir marta, ish oxirida. Yarim ish ham bo'laveradi, faqat o'z branch'ingizda: serverdagi nusxa noutbuk buzilganda qutqaradi. `main` ga esa faqat ishlaydigan holat boradi.

## Ko'p uchraydigan xatolar

- **`src refspec main does not match any`.** Yuboradigan branch yo'q: hali birorta commit qilinmagan yoki branch nomi boshqa (`master`). `git branch` bilan tekshiring.
- **`Repository not found`.** Manzil xato yoki ruxsat yo'q: `git remote -v`.
- **`rejected`.** Serverda sizda yo'q commit bor. Bu haqda [alohida dars](/git/rad-etilgan-push). `--force` bilan «hal qilmang».
- **100 MB dan katta fayl.** GitHub qabul qilmaydi. Video, arxiv va baza nusxasi Git uchun emas: [.gitignore](/git/gitignore).

## Xulosa

- `git push` commit'larni serverga yuboradi, faqat turgan branch'ingizdan.
- Yangi branch uchun birinchi marta `git push -u origin nom`.
- `git log origin/main..main` — hali yuborilmaganlar.
- `git push origin --delete nom` serverdagi branch'ni o'chiradi.

--- task
Loyihangiz tayyor, serverda `aziza/sayt` nomli **bo'sh** repozitoriy ochilgan. Manzili: `https://github.com/aziza/sayt.git`

- papkada bitta saqlanmagan o'zgarish bor, uni commit qiling;
- serverni `origin` nomi bilan ulang;
- `main` ni yuboring va keyingi safar `git push` ning o'zi yetadigan qilib bog'lang.
--- setup
@sayt
@ github aziza/sayt
@ echo "Norin 32000" >> menyu.txt
--- checks
manzil origin ~ ^(https://github.com/|git@github.com:)aziza/sayt(\.git)?$ :: origin ulanmagan yoki manzili xato: git remote -v.
server main bor :: Serverda hali main branch'i yo'q: git push.
serverda main menyu.txt ~ norin :: Saqlanmagan o'zgarish serverga yetib bormagan: push faqat commit'larni yuboradi.
yuborilgan main :: Sizda serverga yuborilmagan commit bor.
kuzatadi main origin/main :: main serverdagi branch bilan bog'lanmagan: push'da -u esdan chiqqan.
saqlangan :: Eski tarix o'zgarib ketgan.
--- hints
- Tartib: commit, `git remote add`, keyin push. Bog'laydigan belgi: `-u`.
- `git commit -am "..."`, `git remote add origin https://github.com/aziza/sayt.git`, `git push -u origin main`.
--- solution
git commit -am "Menyuga norin qo'shildi"
git remote add origin https://github.com/aziza/sayt.git
git push -u origin main
git status
--- alt
git remote add origin https://github.com/aziza/sayt.git
git push origin main
git commit -am "Norin"
git push -u origin main
--- wrong
git remote add origin https://github.com/aziza/sayt.git
git push -u origin main
-
git commit -am "Norin"
git remote add origin https://github.com/aziza/sayt.git
git push origin main
-
git commit -am "Norin"
git remote add origin https://github.com/aziza/sayt.git

--- task
Galereya sahifasi tayyor bo'lib, `galereya` branch'i `main` ga qo'shilgan. Lekin ish oxiriga yetmagan:

- `main` dagi yangi commit serverga yuborilmagan;
- `galereya` branch'i kompyuterda ham, serverda ham keraksiz bo'lib turibdi.

Ikkalasini ham bajaring.
--- setup
@onlayn
@ git switch -c galereya
@ echo "<h1>Galereya</h1>" > galereya.html
@ git add .
@ git commit -m "Galereya sahifasi ochildi"
@ git push -u origin galereya
@ git switch main
@ git merge galereya
--- checks
yuborilgan main :: main'dagi yangi commit hali serverda yo'q.
serverda main galereya.html ~ galereya :: Serverdagi main'da galereya.html yo'q.
server galereya yoq :: Serverda galereya branch'i hali turibdi.
branchlar main :: Kompyuterdagi galereya branch'i hali o'chirilmagan.
saqlangan :: main tarixi o'zgarib ketgan.
--- hints
- Serverdagi va kompyuterdagi branch alohida o'chiriladi.
- `git push`, `git push origin --delete galereya`, `git branch -d galereya`.
--- solution
git status
git push
git push origin --delete galereya
git branch -d galereya
git branch -a
--- wrong
git push
git branch -d galereya
-
git push origin --delete galereya
git branch -D galereya
-
git push
git push origin --delete main
git branch -d galereya
