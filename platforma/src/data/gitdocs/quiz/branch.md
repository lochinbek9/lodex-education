## branch-nima

Branch aslida nima?
+ Bitta commit'ga ishora qiluvchi nom
- Loyiha papkasining alohida to'liq nusxasi
- Faqat serverda turadigan bo'lim
- Commit'lar yig'iladigan arxiv fayl
> Shuning uchun branch ochish bir zumda bo'ladi: Git hech qaysi faylni ko'chirmaydi, bitta nom yozadi.

## branch-nima

`galereya` branch'ida turib commit qildingiz. Nima suriladi?
+ Faqat `galereya` branch'i
- `main` ham, `galereya` ham birga suriladi
- Faqat `main`
- Hech qaysisi, branch qo'lda suriladi
> HEAD ko'rsatib turgan branch yangi commit'ga o'tadi, boshqalari joyida qoladi.

## switch

`git switch -c tolov` nima qiladi?
+ Turgan joyingizdan `tolov` branch'ini ochib, unga o'tadi
- `tolov` nomli commit yaratadi
- Avval bor bo'lgan `tolov` branch'ini tozalab, noldan boshlaydi
- `tolov` faylini tanlaydi
> `-c` — create. Bor branch'ga o'tish uchun `-c` yozilmaydi.

## switch

Saqlanmagan tahriringiz bor va `git switch main` rad etildi. Sababi?
+ O'sha fayl `main` da boshqacha va o'tish tahriringizni o'chirib yuborardi
- Branch almashtirish uchun avval serverga yuborish shart
- `main` himoyalangan
- `switch` faqat yangi branch uchun ishlaydi
> Commit qiling yoki `git stash` bilan vaqtincha olib qo'ying.

## merge

`galereya` ni `main` ga qo'shmoqchisiz. To'g'ri tartib:
+ `git switch main`, keyin `git merge galereya`
- `git switch galereya`, keyin `git merge main`
- `git merge main galereya`
- `git branch -d galereya`, keyin `git merge`
> Merge doim turgan branch'ingizga olib keladi. Shuning uchun avval qabul qiluvchiga o'tasiz.

## merge

Fast-forward qachon bo'ladi?
+ Qabul qiluvchi branch'da ajralgandan keyin yangi commit bo'lmaganda
- Ikkala branch'da ham yangi commit bo'lganda
- Konflikt chiqqanda
- Faqat `--no-ff` yozilganda
> Bunda birlashtiradigan narsa yo'q, branch nomi oldinga suriladi, xolos.

## konflikt

Konflikt chiqqan faylda `=======` dan **yuqoridagi** qism kimniki (oddiy merge'da)?
+ Turgan branch'ingizdagi variant
- Qo'shilayotgan branch'dagi variant
- Ikki branch ajralishidan oldingi eski variant
- Serverdagi variant
> `<<<<<<< HEAD` dan `=======` gacha sizniki, undan pastda qo'shilayotgani.

## konflikt

Faylni to'g'riladingiz. Endi nima qilasiz?
+ `git add fayl`, keyin `git commit`
- `git merge` ni qayta yozasiz, Git o'zi davom ettiradi
- `git push --force`
- Hech narsa, fayl saqlangani yetadi
> `git add` konflikt hal bo'lganini bildiradi. Undan oldin faylda belgilar qolmaganini tekshiring.

## rebase

Rebase commit'lar bilan nima qiladi?
+ Ularni yangi joyga qayta yozadi, hash'lari o'zgaradi
- Ularni bitta merge commit bilan bog'laydi, hash'lar o'zgarmaydi
- Eskilarini serverga yuboradi
- Faqat xabarini o'zgartiradi
> Mazmun saqlanadi, lekin bular endi yangi commit'lar.

## rebase

Qaysi branch'ni rebase qilish **xavfli**?
+ Boshqalar ham ishlayotgan umumiy branch'ni
- Faqat kompyuteringizda turgan branch'ni
- Bitta commit'li branch'ni
- Kecha ochilgan, hali hech qayerga yuborilmagan branch'ni
> Hamkasblarda eski commit'lar qoladi va bir ish ikki marta paydo bo'ladi.

## stash

`git stash` dan keyin yangi, hali kuzatilmagan fayl papkada qoldi. Uni ham olib qo'yish uchun:
+ `git stash -u`
- `git stash -m`
- `git stash pop`
- `git add` ni bekor qilish
> `-u` — untracked. Oddiy stash faqat Git biladigan fayllarni oladi.

## stash

`git stash pop` va `git stash apply` farqi:
+ `pop` ishni qaytarib, ro'yxatdan o'chiradi, `apply` ro'yxatda qoldiradi
- `apply` faqat boshqa branch'da ishlaydi
- `pop` ishni o'chiradi, `apply` qaytaradi
- Farqi yo'q
> Ishonchingiz komil bo'lmasa, `apply` xavfsizroq: nusxasi qoladi.
