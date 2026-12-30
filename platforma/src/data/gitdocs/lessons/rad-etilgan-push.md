`git push` qizil `! [rejected]` bilan qaytdi. Ko'pchilik shu yerda internetdan `--force` ni topib yozadi va hamkasbining bir kunlik ishini o'chirib yuboradi. Aslida rad javobi himoya: server «sizda men biladigan commit'lar yo'q» deyapti. Sababini ajratib olsangiz, yechim oson.

## Nega rad etiladi

Server branch'ni faqat **oldinga suradi**. Yangi commit eskisining davomi bo'lmasa, eski commit'lar branch'dan tushib qolardi.

```git run error
@jamoa
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
echo "h1 { margin: 0; }" >> uslub.css
git commit -am "Sarlavha oralig'i tuzatildi"
git push
git pull --rebase
git push
git log --oneline --graph -4
```

Qavs ichidagi so'z sababni aytadi:

| Javob | Ma'nosi | Yechim |
| --- | --- | --- |
| `(fetch first)` | Serverda siz hali **ko'rmagan** commit bor | `git pull`, keyin push |
| `(non-fast-forward)` | O'sha commit'larni ko'rgansiz, lekin tarixingiz ulardan ajralgan | `git pull` yoki, tarixni ataylab qayta yozgan bo'lsangiz, pastga qarang |
| `(stale info)` | `--force-with-lease` himoyasi ishladi | `git fetch`, nima o'zgarganini ko'ring |
| `(protected branch hook declined)` | `main` himoyalangan | [Pull request](/git/pull-request) oching |

## Pull paytida konflikt

Bobur bilan bir satrni o'zgartirgansiz. Yangi narsa yo'q, bu o'sha [konflikt](/git/konflikt):

```git run error
@jamoa
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi 42000"
@ bobur git push
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
git push
git pull --no-rebase
nano menyu.txt
| Osh 42000
| Manti 28000
| Choy 5000
git add menyu.txt
git commit --no-edit
git push
```

`git pull --rebase` bilan olgan bo'lsangiz, oxiri `git commit` emas, `git rebase --continue`. Voz kechish: `git merge --abort` yoki `git rebase --abort`.

## O'zingiz qayta yozgan tarix

Branch'ni yuborgansiz, keyin `--amend` yoki `rebase` qildingiz. Bobur aybdor emas, tarixni siz almashtirdingiz:

```git run error
@onlayn
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "Tolov turlri yozldi"
@ git push -u origin tolov
git commit --amend -m "To'lov turlari yozildi"
git status
git push
git push --force-with-lease
git log --oneline --all -3
```

`git status` bu yerda `git pull` ni maslahat beradi. **Unga amal qilmang**: pull eski commit'ni qaytarib olib keladi va ikkalasi birlashib ketadi. Tarixni ataylab almashtirdingiz, demak serverda ham almashtirish kerak. Shart bitta: **bu branch'da faqat siz ishlaysiz**.

## --force va --force-with-lease

Farqi bitta vaziyatda ko'rinadi: siz bilmasdan turib kimdir shu branch'ga commit qo'shgan.

```git run error
@jamoa
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "Tolov turlri yozldi"
@ git push -u origin tolov
@ bobur git fetch
@ bobur git switch tolov
@ bobur echo "Click va Payme" >> tolov.txt
@ bobur git commit -am "Ilova orqali to'lov"
@ bobur git push
git commit --amend -m "To'lov turlari yozildi"
git push --force-with-lease
git fetch
git log --oneline tolov..origin/tolov
```

`--force-with-lease` avval tekshiradi: «server hali men oxirgi ko'rgan holatdami?» Yo'q ekan, to'xtadi. Oddiy `--force` esa so'ramasdan Boburning commit'ini **o'chirib yuborardi**.

Oxirgi `git fetch` dan keyin himoya zaiflashadi: endi siz Boburning commit'ini «ko'rgan» hisoblanasiz. Shuning uchun fetch'dan keyin albatta `log` ni o'qing va shundan keyin qaror qiling. Bu yerda to'g'ri yo'l — `git pull --rebase`.

Qoidalar:

- `main` va boshqa umumiy branch'ga **hech qachon** majburan yubormang.
- Majburlash kerak bo'lsa, faqat `--force-with-lease`.
- `--force` ni yodlab ham o'tirmang.

## Birovning commit'i o'chib ketsa

Vahima qilmang, commit'lar kimningdir kompyuterida turibdi. O'sha odam o'zining branch'ini yana yuboradi (`git push`). Hech kimda bo'lmasa, majburlagan odamning reflog'i yordam beradi: `git reflog origin/tolov` oldingi hash'ni ko'rsatadi, `git branch qutqarilgan HASH` uni ushlab qoladi.

## Ko'p uchraydigan xatolar

- **Rad javobini o'qimasdan `--force` yozish.** Avval qavs ichidagi so'z.
- **Pull qilib, konfliktda qo'rqib, papkani o'chirib qayta clone qilish.** Yuborilmagan commit'lar ham o'chadi. `--abort` bor.
- **Yuborilgan branch'da amend qilib, keyin pull qilish.** Tarixda bir ish ikki marta paydo bo'ladi.

## Xulosa

- `rejected` — server sizda yo'q ishni himoya qilyapti.
- `(fetch first)`: `git pull --rebase`, keyin `git push`.
- O'z branch'ingiz tarixini almashtirgan bo'lsangiz: `git push --force-with-lease`.
- Umumiy branch'ga majburlash yo'q.

--- task
Ikkalangiz ham menyuni o'zgartirgansiz va push rad etilyapti. Sizda: osh `40000`. Boburda: manti `30000` va norin qo'shilgan. Natijada **ikkala ish ham** saqlansin:

- `menyu.txt` da: `Osh 40000`, `Manti 30000`, `Choy 5000`, `Norin 32000`;
- hammasi serverga yuborilsin.
--- setup
@jamoa
@ bobur nano menyu.txt
| Osh 38000
| Manti 30000
| Choy 5000
| Norin 32000
@ bobur git commit -am "Manti narxi yangilandi, norin qo'shildi"
@ bobur git push
@ nano menyu.txt
| Osh 40000
| Manti 28000
| Choy 5000
@ git commit -am "Osh narxi 40000"
--- checks
fayl menyu.txt !~ <<<<<<<|>>>>>>> :: Faylda konflikt belgilari qolgan.
butun main :: Boburning commit'i serverdan o'chib ketgan! Majburiy push ishlatmang.
serverda main menyu.txt = Osh 40000\nManti 30000\nChoy 5000\nNorin 32000 :: Serverdagi menyu hali kutilgandek emas.
yuborilgan main :: Sizda yuborilmagan commit bor.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git pull --no-rebase` yoki `git pull --rebase`. Konflikt chiqadi (satrlar yonma-yon), menyuni to'rt satrga keltiring.
- Merge bo'lsa: `git add menyu.txt`, `git commit --no-edit`, `git push`. Rebase bo'lsa, commit o'rniga `git rebase --continue`.
--- flags
xato
--- solution
git push
git pull --rebase
nano menyu.txt
| Osh 40000
| Manti 30000
| Choy 5000
| Norin 32000
git add menyu.txt
git rebase --continue
git push
--- alt
git pull --no-rebase
nano menyu.txt
| Osh 40000
| Manti 30000
| Choy 5000
| Norin 32000
git commit -am "Birlashtirildi"
git push
--- wrong
git push --force
-
nano menyu.txt
| Osh 40000
| Manti 30000
| Choy 5000
| Norin 32000
git commit -am "Menyu"
git push --force
-
git pull --rebase
git checkout --ours menyu.txt
git add .
git rebase --skip
git push

--- task
O'z branch'ingiz `aloqa` ni yuborgansiz, keyin ko'rdingiz: oxirgi commit'ga `parol.txt` ham tushib qolgan, xabarida esa xato bor. Branch'da faqat siz ishlaysiz.

- `parol.txt` ni oxirgi commit'dan olib tashlang va xabarni `Aloqa sahifasi ochildi` qiling. Yangi commit qo'shilmasin;
- serverdagi `aloqa` ni ham almashtiring;
- `main` ga tegmang.
--- setup
@onlayn
@ git switch -c aloqa
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ echo "qwerty" > parol.txt
@ git add .
@ git commit -m "Aloqa shifasi"
@ git push -u origin aloqa
--- checks
head parol.txt yoq :: parol.txt hali commit ichida.
xabar aloqa ~ ^Aloqa sahifasi ochildi$ :: Xabar kutilgandek emas: Aloqa sahifasi ochildi.
teng aloqa~1 BOSH~1 :: Yangi commit qo'shilgan: oxirgisini almashtirish kerak edi, aks holda parol tarixda qoladi.
head aloqa.html ~ aloqa :: aloqa.html commit'dan tushib qolgan.
yuborilgan aloqa :: Serverda hali eski commit turibdi.
teng server:main BOSH:main :: Serverdagi main o'zgarib ketgan.
--- hints
- Faylni index'dan chiqarib, amend qilasiz. Shundan keyin oddiy push rad etiladi, bu kutilgan holat.
- `git rm --cached parol.txt`, `git commit --amend -m "Aloqa sahifasi ochildi"`, `git push --force-with-lease`.
--- solution
git rm --cached parol.txt
git commit --amend -m "Aloqa sahifasi ochildi"
git push --force-with-lease
git log --oneline --graph --all
--- alt
git rm parol.txt
git commit --amend -m "Aloqa sahifasi ochildi"
git push -f
--- wrong
git rm parol.txt
git commit -m "Aloqa sahifasi ochildi"
git push
-
git rm --cached parol.txt
git commit --amend -m "Aloqa sahifasi ochildi"
git pull --no-rebase --no-edit
git push
-
git rm --cached parol.txt
git commit --amend -m "Aloqa sahifasi ochildi"
