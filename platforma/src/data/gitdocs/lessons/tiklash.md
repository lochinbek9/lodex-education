«Hammasi yo'qoldi» degan gap Git bilan ishlaganda deyarli hech qachon to'g'ri emas. Commit qilingan narsa kamida bir necha hafta saqlanadi. Bu loyihada to'rtta buzilgan repozitoriyni tiklaysiz. Har birida avval **tashxis**, keyin davolash.

## Birinchi qoida: to'xtang

Vahimada yozilgan uchinchi buyruq ko'pincha birinchi xatodan ko'proq zarar qiladi. Tartib:

1. **Hech narsa yozmang.** `git status`, `git log --oneline --graph --all`, `git reflog` — uchalasi faqat o'qiydi.
2. **Nusxa oling.** `cp -r sayt sayt-nusxa` butun papkani, `.git` bilan birga saqlaydi. Yoki hech bo'lmasa `git branch zaxira`.
3. **Nima bo'lganini bitta jumla bilan ayting:** «Branch uch commit orqaga surilgan».
4. Tuzatib, natijani yana o'sha uch buyruq bilan tekshiring.

## Tashxis jadvali

| Belgi | Nima bo'lgan | Yo'l |
| --- | --- | --- |
| Oxirgi commit'lar `log` da yo'q | `reset --hard` yoki yomon rebase | [reflog](/git/reflog), `git reset --hard HEAD@{1}` |
| Branch yo'q | `git branch -D` | Reflog'dan hash, `git branch nom HASH` |
| `HEAD detached` va commit qilingan | Branch'siz ishlangan | `git switch -c nom` |
| Fayl yo'q, commit'larda bor | O'chirib commit qilingan | `git restore --source` |
| `Unmerged paths` | Birlashtirish yarim qolgan | Hal qilish yoki `--abort` |
| Serverda commit'lar yo'qolgan | Majburiy push | Kimningdir nusxasidan yoki reflog'dan qaytarish |
| Add qilingan, commit qilinmagan fayl yo'q | `reset --hard` | `git fsck` ([Git ichkaridan](/git/ichkaridan)) |

## Reflog'ni o'qish

```git run
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "Buyurtma sahifasi ochildi"
@ echo "<form></form>" >> buyurtma.html
@ git commit -am "Buyurtma formasi qo'shildi"
@ git switch main
@ git branch -D buyurtma
git log --oneline --all -3
git reflog -5
git branch buyurtma HEAD@{1}
git log --oneline --graph --all -4
```

Reflog'da «main ga o'tildi» yozuvidan **oldingi** satr — o'chirilgan branch'ning oxirgi commit'i. Shu yerga nom qo'yildi va hammasi qaytdi.

`HEAD@{1}` har yangi harakatda siljiydi. Bir necha qadam ishlaydigan bo'lsangiz, raqam emas, **hash** ni yozib oling.

## Bitta faylni qaytarish

Fayl qaysi commit'da o'chirilganini topish va undan **bitta oldingi** holatni olish:

```git run
@sayt
@ git rm menyu.txt
@ git commit -m "Tozalash"
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i"
git log --oneline --diff-filter=D -- menyu.txt
git restore --source HEAD~2 menyu.txt
cat menyu.txt
git status -s
```

`--diff-filter=D` faqat o'chirish bo'lgan commit'larni ko'rsatadi. Faylni o'chirgan commit `HEAD~1`, demak u oxirgi marta `HEAD~2` da bor.

## Nima qaytmaydi

- `git add` qilinmagan o'zgarish: `git restore`, `git reset --hard` va `git clean -f` uni butunlay o'chiradi.
- `.git` papkasi bilan birga o'chirilgan repozitoriy, agar hech qayerga push qilinmagan bo'lsa.

Ikkalasining ham davosi bitta: tez-tez commit va har kuni push. **Push — eng arzon zaxira nusxa.**

## Xulosa

- Avval to'xtash, o'qish, nusxa olish, keyin tuzatish.
- Commit qilingan narsa deyarli doim reflog'dan topiladi.
- O'chirilgan fayl: `git log --diff-filter=D`, keyin `git restore --source`.
- Umumiy branch'da tuzatish yangi commit bilan qilinadi.

--- task
**1-holat. Yo'qolgan uch commit.** Hamkasb `main` da `git reset --hard HEAD~3` yozib yubordi va **ustiga yana bitta commit** qildi. Uchala eski commit ham, yangi commit ham kerak.

- `main` da eski uch commit va ularning ustida `Havola rangi` commit'i bo'lsin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ echo "<h1>Yordam</h1>" > yordam.html
@ git add .
@ git commit -m "Yordam sahifasi"
@ echo "Somsa 9000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
@ git reset --hard HEAD~3
@ echo "a { color: green; }" >> uslub.css
@ git commit -am "Havola rangi"
--- checks
head menyu.txt ~ Somsa 9000 :: Eski commit'lar hali main'da yo'q: git reflog.
head yordam.html bor :: Yordam sahifasi hali qaytmagan.
head uslub.css ~ a \{ color: green; \} :: «Havola rangi» commit'idagi o'zgarish yo'qolgan.
xabar HEAD ~ ^(Havola rangi|Merge)\b :: Eng ustida «Havola rangi» bo'lishi kerak.
branch main :: main branch'ida turishingiz kerak.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git reflog`: «reset: moving to HEAD~3» dan **oldingi** satr — `Menyuga somsa qo'shildi`. Uning hash'ini yozib oling.
- Bir yo'li: `git branch yangi`, `git reset --hard HASH`, `git cherry-pick yangi`. Yana biri: `git rebase HASH`.
--- solution
git reflog -5
git rebase HEAD@{2}
git log --oneline --graph --all
--- alt
git branch yangi
git reset --hard HEAD@{2}
git cherry-pick yangi
git branch -D yangi
--- wrong
git reset --hard HEAD@{2}
-
git reset --hard HEAD@{1}
-
git cherry-pick HEAD@{2}

--- task
**2-holat. Branch'siz ish.** Kimdir eski versiyani ko'rish uchun `git switch --detach` qilgan, shu holda **ikkita** commit yozgan, keyin `main` ga qaytgan. Endi bu commit'lar hech qayerda ko'rinmaydi.

- Ularni `yetkazish` branch'i qilib qaytaring. `main` o'zgarmasin.
--- setup
@sayt
@ git switch --detach HEAD~1
@ echo "Chilonzor 15000" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazish narxlari"
@ echo "Yunusobod 20000" >> yetkazish.txt
@ git commit -am "Yunusobod qo'shildi"
@ git switch main
--- checks
bor yetkazish :: yetkazish branch'i hali yo'q.
commit yetkazish yetkazish.txt ~ ^Chilonzor 15000$ :: yetkazish branch'ida kerakli commit'lar yo'q.
commit yetkazish yetkazish.txt ~ ^Yunusobod 20000$ :: Ikkinchi commit tushib qolgan: branch oxirgisiga qo'yilishi kerak.
teng yetkazish~2 main~1 :: Commit'lar o'zgarib ketgan: ko'chirish kerak emas, nom qo'yish kifoya.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
--- hints
- `git reflog` da «checkout: moving from … to main» dan oldingi commit qidirilayotgani.
- `git branch yetkazish HEAD@{1}`.
--- solution
git reflog -4
git branch yetkazish HEAD@{1}
git log --oneline --graph --all
--- wrong
git branch yetkazish HEAD@{2}
-
git switch -c yetkazish
-
git merge --no-edit HEAD@{1}

--- task
**3-holat. O'chirilgan fayl va umumiy branch.** `Tozalash` commit'i keraksiz `eski.txt` bilan birga **kerakli** `menyu.txt` ni ham o'chirib yuborgan. Bu commit serverga chiqqan, hamkasblar olib bo'lgan.

- `menyu.txt` o'chirilishidan oldingi holatida qaytsin, `eski.txt` esa o'chirilganicha qolsin.
- Yangi commit bilan tuzating va oddiy push qiling.
--- setup
@sayt
@ echo "eski matn" > eski.txt
@ echo "Norin 32000" >> menyu.txt
@ git add .
@ git commit -m "Norin va eski matn"
@ github aziza/sayt
@ git remote add origin https://github.com/aziza/sayt.git
@ git rm eski.txt menyu.txt
@ git commit -m "Tozalash"
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i"
@ git push -u origin main
--- checks
butun main :: Serverdagi umumiy tarix almashtirib yuborilgan.
head menyu.txt bor :: menyu.txt hali qaytmagan yoki commit qilinmagan.
head menyu.txt ~ Norin 32000 :: menyu.txt eskiroq holatdan olingan: norin ham bo'lishi kerak.
head eski.txt yoq :: eski.txt ham qaytib qolgan, u kerak emas edi.
head uslub.css ~ margin :: Keyingi o'zgarish yo'qolgan.
yuborilgan main :: Tuzatish hali serverda emas.
toza :: Tugallanmagan ish bor: git status.
--- hints
- `git log --oneline --diff-filter=D -- menyu.txt` o'chirgan commit'ni topadi. Fayl undan **bitta oldingi** commit'da bor.
- `git restore --source HEAD~2 menyu.txt`, `git add menyu.txt`, commit, `git push`.
--- solution
git log --oneline --diff-filter=D -- menyu.txt
git restore --source HEAD~2 menyu.txt
git add menyu.txt
git commit -m "Adashib o'chirilgan menyu qaytarildi"
git push
--- wrong
git revert --no-edit HEAD~1
git push
-
git reset --hard HEAD~2
git push --force
-
git restore --source HEAD~3 menyu.txt
git add menyu.txt
git commit -m "Menyu qaytdi"
git push

--- task
**4-holat. Yarim qolgan birlashtirish.** Repozitoriyda kimdir merge boshlagan, konfliktni ko'rib ketib qolgan. Siz bu ishni davom ettirishingiz shart emas: `narx` branch'i hali tayyor emas ekan.

- Merge'dan voz keching, `main` avvalgi holatiga qaytsin.
- `narx` branch'i saqlansin, hech qanday fayl yo'qolmasin.
--- setup
@sayt
@ git switch -c narx
@ sed -i 's/Osh 38000/Osh 45000/' menyu.txt
@ git commit -am "Yangi narxlar: qoralama"
@ git switch main
@ sed -i 's/Osh 38000/Osh 40000/' menyu.txt
@ git commit -am "Osh narxi 40000"
@ git merge narx
--- checks
teng main BOSH:main :: main avvalgi joyida emas.
teng narx BOSH:narx :: narx branch'i o'zgargan yoki o'chirilgan.
fayl menyu.txt = Osh 40000\nManti 28000\nChoy 5000 :: menyu.txt main'dagi holatiga qaytmagan.
toza :: Merge hali tugallanmagan: git status.
--- hints
- `git status` ning o'zi yo'lni aytadi: «use "git merge --abort"».
- Bitta buyruq yetadi.
--- solution
git status
git merge --abort
git status
--- wrong
git add .
git commit --no-edit
-
git checkout --ours menyu.txt
git add .
-
git merge --abort
git branch -D narx
