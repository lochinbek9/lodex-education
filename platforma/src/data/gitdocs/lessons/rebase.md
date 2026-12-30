Merge ikki yo'lni uchrashtiradi va tarixda ayrilish izi qoladi. **`git rebase`** boshqacha yo'l tutadi: commit'laringizni olib, `main` ning **eng oxirgi** joyidan keyin qaytadan qo'yib chiqadi. Tarix bitta toza chiziq bo'ladi. Buning narxi ham bor: commit'lar qayta yaratiladi.

## Nima qiladi

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ echo "Click va Payme" >> tolov.txt
@ git commit -am "Ilova orqali to'lov qo'shildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
@ git switch tolov
git log --oneline --graph --all -5
git rebase main
git log --oneline --graph --all -5
```

Ikkala `log` ni solishtiring: ayrilish yo'qoldi, `tolov` endi `main` ning to'g'ri davomi. Lekin ikki commit'ning **hash'i boshqa**. Git har birini o'zgarish sifatida olib, yangi joyda qaytadan commit qildi. Chizmadagi xira ikkitasi — eskilari.

Yo'nalishga e'tibor bering. Merge'da `main` ga o'tib `git merge tolov` yozilardi. Rebase'da **o'z branch'ingizda** turib `git rebase main` yozasiz: «meni `main` ning ustiga ko'chir».

## Merge yoki rebase

| | merge | rebase |
| --- | --- | --- |
| Tarix | Qanday bo'lgan bo'lsa, shunday | Bitta chiziq, o'qish oson |
| Commit'lar | O'zgarmaydi | Qayta yaratiladi, hash boshqa |
| Konflikt | Bir marta | Har commit'da alohida chiqishi mumkin |
| Umumiy branch'da | Xavfsiz | **Mumkin emas** |

Ko'p jamoalarda qoida shunday: o'z branch'ingizni `main` bilan yangilab turish uchun rebase, tayyor ishni `main` ga qo'shish uchun merge.

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
@ git switch tolov
git rebase main
git switch main
git merge tolov
git log --oneline --graph -4
```

Rebase'dan keyin merge oddiy surish (*fast-forward*) bo'ldi.

## Oltin qoida

**Boshqalar ham ishlatayotgan commit'larni rebase qilmang.** Sizda commit'lar yangi hash oldi, hamkasbingizda eskisi qoldi. U keyingi safar pull qilganda bitta ish ikki marta, ikki xil hash bilan paydo bo'ladi.

- Faqat sizning kompyuteringizda: bemalol.
- Serverda, lekin branch'da faqat siz ishlaysiz: mumkin, keyin `git push --force-with-lease` kerak ([push rad etilganda](/git/rad-etilgan-push)).
- `main` yoki birgalikdagi branch: yo'q.

## Rebase paytida konflikt

Commit'lar birma-bir qo'yiladi, shuning uchun Git aynan qaysi commit'da to'xtaganini aytadi.

```git run error
@sayt
@ git switch -c narx
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
@ git switch narx
git rebase main
git status
cat menyu.txt
nano menyu.txt
| Osh 42000
| Manti 28000
| Choy 5000
git add menyu.txt
git rebase --continue
git log --oneline --graph --all -4
```

Merge'dan ikki farqi bor:

- Oxirida `git commit` emas, **`git rebase --continue`**.
- **Tomonlar almashgan.** `HEAD` endi `main`, chunki siz uning ustiga qo'yilyapsiz; pastdagi qism esa sizning commit'ingiz. `--ours` ham `main` ni, `--theirs` sizning ishingizni bildiradi.

| Buyruq | Qachon |
| --- | --- |
| `git rebase --continue` | Konflikt hal qilindi, davom etamiz |
| `git rebase --skip` | Bu commit endi kerak emas |
| `git rebase --abort` | Hammasidan voz kechamiz, avvalgi holat qaytadi |

## Rebase'dan keyin fikrdan qaytish

Tugagandan keyin `--abort` ishlamaydi, lekin eski commit'lar turibdi:

```git run
@sayt
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
@ git switch tolov
git rebase main
git reflog tolov
git reset --hard tolov@{1}
git log --oneline --graph --all -4
```

`tolov@{1}` — «`tolov` bitta harakatdan oldin turgan joy». Bu [reflog](/git/reflog) ning branch uchun ko'rinishi.

## Ko'p uchraydigan xatolar

- **`main` da turib `git rebase tolov` yozish.** Bunda `main` ning commit'lari qayta yoziladi, oltin qoida buziladi.
- **Konfliktdan keyin `git commit`.** Odatda zarar qilmaydi, lekin rebase tugamagan bo'ladi. `git status` ga qarang va `--continue` yozing.
- **Uzun branch'ni rebase qilib, bitta joyda o'n marta konflikt yechish.** `--abort` qilib, oddiy merge ishlating.

`git rebase -i` (commit'larni birlashtirish, tartibini almashtirish) kursning keyingi qismida, «commit'larni tartibga solish» mavzusida bo'ladi.

## Xulosa

- `git rebase main` branch'ingiz commit'larini `main` ning oxiriga qayta qo'yadi.
- Tarix toza chiziq bo'ladi, hash'lar o'zgaradi.
- Umumiy commit'larga ishlatilmaydi.
- Konfliktda: to'g'rilash, `git add`, `git rebase --continue`. Voz kechish: `--abort`.

--- task
`buyurtma` branch'ida ikki commit bor, `main` esa oldinga ketgan. Tarix **bitta chiziq** bo'lsin:

- `buyurtma` ni `main` ning oxiriga ko'chiring;
- keyin `main` ga qo'shing. Merge commit paydo bo'lmasin.
--- setup
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "<form></form>" >> buyurtma.html
@ git commit -am "Buyurtma formasi qo'shildi"
@ git switch main
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i tuzatildi"
@ git switch buyurtma
--- checks
birlashish =0 :: Tarixda merge commit bor, bitta chiziq bo'lishi kerak edi.
ichida BOSH:main main :: main'dagi commit'lar qayta yozilgan: rebase buyurtma branch'ida qilinishi kerak.
commit main buyurtma.html ~ form :: main'da buyurtma sahifasi hali yo'q.
commit main uslub.css ~ margin :: main'dagi uslub o'zgarishi yo'qolgan.
xabar main ~ ^Buyurtma formasi qo.shildi$ :: main'ning oxirgi commit'i «Buyurtma formasi qo'shildi» bo'lishi kerak.
xabar main~1 ~ ^Buyurtma sahifasi ochildi$ :: Ikki commit alohida qolishi kerak edi.
teng main~2 BOSH:main :: Ikki commit main'ning oxirgi commit'idan keyin turishi kerak.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Siz hozir `buyurtma` dasiz. Rebase aynan shu yerda qilinadi.
- `git rebase main`, `git switch main`, `git merge buyurtma`.
--- solution
git rebase main
git switch main
git merge buyurtma
git log --oneline --graph --all
--- wrong
git switch main
git merge --no-edit buyurtma
-
git switch main
git rebase buyurtma
-
git rebase main
-
git switch main
git merge --squash buyurtma
git commit -m "Buyurtma formasi qo'shildi"

--- task
`narx` branch'ini `main` ustiga rebase qilishni boshlang. Bitta konflikt chiqadi. Uni shunday hal qiling: osh narxi **branch'dagi** `45000`, choy narxi esa **`main` dagi** `6000` bo'lsin. Rebase'ni oxiriga yetkazing.
--- setup
@sayt
@ git switch -c narx
@ nano menyu.txt
| Osh 45000
| Manti 28000
| Choy 5000
@ git commit -am "Osh narxi 45000"
@ git switch main
@ nano menyu.txt
| Osh 40000
| Manti 28000
| Choy 6000
@ git commit -am "Osh va choy narxi yangilandi"
@ git switch narx
--- checks
fayl menyu.txt !~ <<<<<<<|>>>>>>> :: Faylda konflikt belgilari qolgan.
commit narx menyu.txt = Osh 45000\nManti 28000\nChoy 6000 :: narx branch'idagi menyu kutilgandek emas: osh 45000, manti 28000, choy 6000.
branch narx :: Rebase tugab, narx branch'ida turishingiz kerak: git status.
teng narx~1 BOSH:main :: narx main'ning oxirgi commit'idan keyin turishi kerak.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
xabar narx ~ ^Osh narxi 45000$ :: Commit xabari saqlanib qolishi kerak edi.
toza :: Rebase tugamagan: git status.
--- hints
- `git rebase main` to'xtaydi. `nano menyu.txt` bilan belgilarni o'chirib, uchta satrni to'g'rilang.
- Keyin `git add menyu.txt` va `git rebase --continue`.
--- flags
xato
--- solution
git rebase main
nano menyu.txt
| Osh 45000
| Manti 28000
| Choy 6000
git add menyu.txt
git rebase --continue
git log --oneline --graph --all
--- wrong
git rebase main
git checkout --theirs menyu.txt
git add .
git rebase --continue
-
git rebase main
git rebase --abort
-
git rebase main
git rebase --skip
-
git merge main
nano menyu.txt
| Osh 45000
| Manti 28000
| Choy 6000
git commit -am "Birlashtirildi"
