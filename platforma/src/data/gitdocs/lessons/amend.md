Commit qildingiz va shu zahoti ko'rdingiz: xabarda imlo xatosi bor yoki bitta fayl esdan chiqqan. Bunday mayda xato uchun yangi `tuzatish` commit'i shart emas: **`git commit --amend`** oxirgi commit'ni almashtiradi.

## Xabarni tuzatish

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga noirn qoshildi"
git log --oneline -2
git commit --amend -m "Menyuga norin qo'shildi"
git log --oneline -2
```

Commit'lar soni o'zgarmadi, xabar to'g'ri. Lekin hash'ga qarang: u **boshqa**.

`-m` siz yozsangiz, muharrir eski xabar bilan ochiladi, uni tahrirlab saqlaysiz.

## Esdan chiqqan faylni qo'shish

```git run
@sayt
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ echo "p { margin: 0; }" >> uslub.css
@ git add aloqa.html
@ git commit -m "Aloqa sahifasi va uslubi qo'shildi"
git status -s
git add uslub.css
git commit --amend --no-edit
git show --stat
git status
```

`--no-edit` — xabar o'zgarmasin. Tartib: esdan chiqqanini tanlaysiz, keyin `--amend`. Faylni commit'dan **olib tashlash** ham shu yo'l bilan: `git rm --cached fayl`, keyin `git commit --amend --no-edit`.

## Aslida nima bo'ldi

Commit'ni o'zgartirib bo'lmaydi: hash uning mazmunidan hisoblanadi. `--amend` eskisini tuzatmadi, uning o'rniga **yangi commit yaratdi** va `main` ni unga ko'chirdi.

```git run
@sayt
git log --oneline -2
git commit --amend -m "Bosh sahifada telefon raqami"
git log --oneline -2
git reflog -2
```

Chizmaga qarang: eski commit yon tomonda, uzuq chiziq bilan turibdi, «branch'siz qolgan» deb yozilgan. `git log` uni ko'rsatmaydi, lekin u hali o'chmagan va `git reflog` orqali topiladi. Bu [alohida darsda](/git/reflog).

## Qachon mumkin emas

**Serverga yuborilgan (push qilingan) commit'ni amend qilmang.** Hamkasblaringizda eski commit turibdi, sizda esa yangisi. Git uchun bular ikki xil commit, tarix ikkiga ajraladi. Serverga yuborishda rad javobini olasiz, hamkasblaringiz esa chalkash birlashtirishlarga duch keladi.

| Holat | Amend mumkinmi |
| --- | --- |
| Commit faqat sizning kompyuteringizda | Ha, bemalol |
| Serverga yuborilgan, branch'da faqat siz ishlaysiz | Mumkin, lekin [majburiy push](/git/rad-etilgan-push) kerak |
| Umumiy branch'ga (`main`) yuborilgan | Yo'q. Yangi commit yoki [revert](/git/revert) |

Bu qoida tarixni qayta yozadigan **hamma** buyruqqa tegishli: `amend`, `reset`, `rebase`.

## Faqat oxirgisi

`--amend` faqat **oxirgi** commit bilan ishlaydi. Undan oldingilarini tuzatish uchun `git rebase -i` kerak, u kursning keyingi qismida. Ungacha eng oddiy yo'l — yangi commit qo'shish: tarixda bitta ortiqcha satr hech kimga zarar qilmaydi.

## Muallifni tuzatish

Birinchi commit'ni boshqa email bilan qilib qo'ysangiz:

```git run
@sayt
git config user.email "a.karimova@korxona.uz"
echo "Somsa 8000" >> menyu.txt
git commit -am "Menyuga somsa qo'shildi"
git log -1
```

Yangi commit'lar yangi email bilan ketadi, eskilari o'zgarmaydi. Oxirgisini tuzatish: `git commit --amend --reset-author --no-edit` (bu belgi sahifadagi terminalda yo'q).

## Ko'p uchraydigan xatolar

- **Yangi ishni eski commit'ga qo'shib yuborish.** Yangi vazifani boshlab, odat bo'yicha `--amend` yozsangiz, ikki ish bir commit'ga tushadi. Amend faqat **o'sha** ishning davomi uchun.
- **Index'da begona narsa turganini unutish.** Xabarni tuzatmoqchi edingiz, tanlangan fayl ham qo'shilib ketdi. Avval `git status`.
- **Push qilingandan keyin amend qilish.** Yuqoridagi jadvalga qarang.

## Xulosa

- `git commit --amend -m "yangi xabar"` oxirgi xabarni almashtiradi.
- `git add fayl`, keyin `git commit --amend --no-edit` esdan chiqqan faylni qo'shadi.
- Amend yangi commit yaratadi, hash o'zgaradi.
- Umumiy branch'ga yuborilgan commit'ga ishlatilmaydi.

--- task
Oxirgi commit'da ikki kamchilik bor: xabar `asdf` deb yozilgan va `uslub.css` dagi o'zgarish kirmay qolgan (u papkada turibdi). Ikkalasini ham tuzating, **yangi commit qo'shilmasin**:

- xabar: `Aloqa sahifasi ochildi`;
- `uslub.css` dagi o'zgarish ham shu commit'ga kirsin.
--- setup
@sayt
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ git add aloqa.html
@ git commit -m "asdf"
@ echo "p { color: gray; }" >> uslub.css
--- checks
commitlar =6 :: Commit'lar soni o'zgarib qolgan: oxirgisini almashtirish kerak edi, yangisini qo'shish emas.
xabar HEAD ~ ^Aloqa sahifasi ochildi$ :: Xabar hali boshqacha. Kerakli: Aloqa sahifasi ochildi.
head uslub.css ~ gray :: uslub.css dagi o'zgarish commit'ga kirmagan: avval git add.
head aloqa.html ~ aloqa :: aloqa.html commit'dan tushib qolgan.
teng HEAD~1 BOSH~1 :: Oldingi commit'lar ham o'zgarib ketgan, faqat oxirgisi almashishi kerak edi.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- Avval esdan chiqqan faylni tanlang, keyin commit'ni almashtiring.
- `git add uslub.css`, `git commit --amend -m "Aloqa sahifasi ochildi"`.
--- solution
git status
git add uslub.css
git commit --amend -m "Aloqa sahifasi ochildi"
git show --stat
--- alt
git commit --amend -a -m "Aloqa sahifasi ochildi"
-
git reset --soft HEAD~1
git add .
git commit -m "Aloqa sahifasi ochildi"
--- wrong
git commit -am "Aloqa sahifasi ochildi"
-
git commit --amend -m "Aloqa sahifasi ochildi"
-
git reset --soft HEAD~2
git commit -am "Aloqa sahifasi ochildi"

--- task
Oxirgi commit'ga adashib `parol.txt` ham qo'shib yuborilgan. Commit hali serverga yuborilmagan. Uni shu commit'dan **olib tashlang**, lekin fayl diskda qolsin. Xabar o'zgarmasin va commit'lar soni ham o'zgarmasin.
--- setup
@sayt
@ echo "qwerty" > parol.txt
@ echo "Norin 32000" >> menyu.txt
@ git add .
@ git commit -m "Menyuga norin qo'shildi"
--- checks
fayl parol.txt bor :: parol.txt diskdan ham o'chib ketgan, u qolishi kerak edi.
head parol.txt yoq :: parol.txt hali commit ichida.
commitlar =6 :: Commit'lar soni o'zgarib qolgan. Yangi commit qo'shilsa, parol eskisida qolaveradi.
commit HEAD~1 parol.txt yoq :: parol.txt oldingi commit'da turibdi.
xabar HEAD ~ ^Menyuga norin qo.shildi$ :: Xabar o'zgarib qolgan.
head menyu.txt ~ norin :: Menyudagi o'zgarish commit'dan tushib qolgan.
--- hints
- Faylni faqat index'dan chiqaradigan buyruqni eslang: [.gitignore darsida](/git/gitignore) bor edi.
- `git rm --cached parol.txt`, keyin `git commit --amend --no-edit`.
--- solution
git rm --cached parol.txt
git commit --amend --no-edit
git show --stat
git status -s
--- alt
git reset --soft HEAD~1
git restore --staged parol.txt
git commit -m "Menyuga norin qo'shildi"
--- wrong
git rm --cached parol.txt
git commit -m "Parol olib tashlandi"
-
git rm parol.txt
git commit --amend --no-edit
