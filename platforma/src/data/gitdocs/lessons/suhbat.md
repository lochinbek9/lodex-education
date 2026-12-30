Ishga kirish suhbatida Git alohida imtihon emas, lekin savol deyarli doim chiqadi: ikki-uch savol yoki «mana repozitoriy, tuzating» degan kichik vazifa. Ular buyruqlarni yodlaganingizni emas, **nima bo'layotganini tushunishingizni** tekshiradi.

## Qanday javob berish

Yaxshi javobning shakli: **qisqa ta'rif, farq, qachon ishlatganingiz**. Yarim daqiqa. «Bilmayman» ham javob, agar davomi bo'lsa: «Ishlatmaganman, lekin hujjatdan qaragan bo'lardim, taxminimcha…».

## Ko'p so'raladigan savollar

**Git va GitHub farqi nima?** Git — versiyalarni boshqaradigan dastur, kompyuterda internetsiz ishlaydi. GitHub — Git repozitoriylarini saqlaydigan sayt, ustiga pull request, issue, Actions qo'shilgan. O'rnida GitLab yoki Bitbucket bo'lishi mumkin.

**`merge` va `rebase` farqi?** Merge ikki tarixni merge commit bilan birlashtiradi, eski commit'larga tegmaydi. Rebase commit'larni yangi joyga qayta yaratadi, tarix tekis bo'ladi, hash'lar o'zgaradi. Shuning uchun umumiy branch'da rebase qilinmaydi.

**`fetch` va `pull` farqi?** `fetch` serverdagi yangilikni olib, `origin/main` ni yangilaydi, ishingizga tegmaydi. `pull` — `fetch` va ustiga merge yoki rebase.

**`reset`, `revert`, `restore`?** `reset` branch'ni boshqa commit'ga suradi, `revert` teskari commit qo'shadi, `restore` faylni tiklaydi. Serverga chiqqan commit uchun `revert`.

**`reset` ning `--soft`, `--mixed`, `--hard` rejimlari?** Uchalasi branch'ni suradi. `--soft` index va fayllarga tegmaydi, `--mixed` index'ni tozalaydi, `--hard` fayllarni ham almashtiradi, saqlanmagan ish yo'qoladi.

**Fast-forward nima?** Asosiy branch ajralgan joydan beri qimirlamagan bo'lsa, Git uni shunchaki oldinga suradi, merge commit yaratilmaydi.

**Commit nima?** Loyihaning to'liq surati, ota commit(lar)i, muallif, sana, xabar. Farq saqlanmaydi, hisoblanadi.

**HEAD nima? Detached HEAD-chi?** HEAD — hozir turgan joyingiz, odatda branch nomi. Detached — HEAD to'g'ridan-to'g'ri commit'ni ko'rsatadi. Shu holatda qilingan commit branch'siz qoladi, `git switch -c nom` bilan saqlanadi.

**`main` ga parol push qilib qo'ydingiz. Nima qilasiz?** Avval parolni almashtiraman va xabar beraman. Keyin kod tuzatiladi, tarixni tozalash oxirida va kerak bo'lsa. Birinchi bo'lib «`force push` qilaman» desangiz, javob noto'g'ri.

**Konfliktni qanday hal qilasiz?** Ikkala tomon nimani xohlaganini tushunaman, kerak bo'lsa muallifdan so'rayman, belgilarni olib tashlab, natijani ishlatib ko'raman, keyin `add` va davom.

**`cherry-pick` qachon kerak?** Boshqa branch'dagi bitta commit kerak bo'lganda, masalan, tuzatishni eski versiyaga olib o'tishda.

**Qaysi tartibda ishlagansiz?** O'zingizniki haqida gapiring: branch, PR, ko'rib chiqish, squash. Yolg'iz ishlagan bo'lsangiz, shuni ayting va jamoada qanday bo'lishini bilishingizni ko'rsating.

## Amaliy vazifa

Bunda natijadan ko'ra **yo'lingizga** qarashadi. Ovoz chiqarib o'ylang:

1. `git status` va `git log --oneline --graph --all` — holatni ayting.
2. Nima qilmoqchi ekaningizni **buyruqdan oldin** ayting.
3. Xavfli buyruqdan oldin zaxira: `git branch zaxira`.
4. Oxirida natijani tekshiring.

Buyruq bayrog'ini esdan chiqarish uyat emas, `git help` ochish mumkinmi deb so'rang. Tekshirmasdan `--force` yozish esa yomon belgi.

## O'zingiz so'raydigan savollar

- Kod `main` ga qanday yo'l bilan tushadi?
- Pull request'ni kim va qancha vaqtda ko'radi?
- Nashr qanchalik tez-tez chiqadi, qanday qaytariladi?

Javoblar ish joyi haqida ko'p narsa aytadi. «Hammamiz to'g'ridan-to'g'ri serverga yozamiz» — o'ylab ko'rishga arziydigan javob.

## Xulosa

- Javob: ta'rif, farq, tajribangizdan misol.
- Farqlarni biling: merge/rebase, fetch/pull, reset/revert/restore.
- Amaliyotda avval holatni o'qing, niyatni ayting, keyin yozing.
- Sirqqan parol: avval almashtirish.

Quyidagi to'rt mashq suhbatlarda beriladigan vazifalarga o'xshaydi. Vaqtni belgilab ko'ring: har biriga besh daqiqa.

--- task
**1-savol.** «Mana branch, unda uchta commit bor. Ularni **bitta** commit qilib `main` ga qo'shing, merge commit bo'lmasin. Xabari `Buyurtma sahifasi` bo'lsin».
--- setup
@sayt
@ git switch -c buyurtma
@ echo "<h1>Buyurtma</h1>" > buyurtma.html
@ git add .
@ git commit -m "boshladim"
@ echo "<form></form>" >> buyurtma.html
@ git commit -am "yana"
@ echo "form { padding: 8px; }" >> uslub.css
@ git commit -am "tugatdim"
@ git switch main
--- checks
commit main buyurtma.html ~ form :: Buyurtma ishi main'da yo'q.
commit main uslub.css ~ padding :: Uslub o'zgarishi main'da yo'q.
teng main~1 BOSH:main :: main'ga aynan bitta commit qo'shilishi kerak.
otalar main =1 :: Merge commit paydo bo'lgan.
xabar main ~ ^Buyurtma sahifasi\s*$ :: Commit xabari «Buyurtma sahifasi» bo'lishi kerak.
branch main :: main branch'ida turishingiz kerak.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Merge'ning «hammasini index'ga yig', lekin commit qilma» degan turi bor.
- `git merge --squash buyurtma`, keyin `git commit -m "Buyurtma sahifasi"`.
--- solution
git merge --squash buyurtma
git commit -m "Buyurtma sahifasi"
git log --oneline --graph --all
--- alt
git switch buyurtma
git reset --soft main
git commit -m "Buyurtma sahifasi"
git switch main
git merge buyurtma
--- wrong
git merge buyurtma
-
git merge --squash buyurtma
-
git merge --no-ff -m "Buyurtma sahifasi" buyurtma

--- task
**2-savol.** «Serverga chiqqan `Osh narxi yangilandi` commit'i xato ekan. Uni bekor qiling, undan keyingi ish qolsin. Repozitoriyda besh kishi ishlaydi».
--- setup
@onlayn
@ echo "Norin 32000" > yangi-taom.txt
@ git add .
@ git commit -m "Yangi taom"
@ git push
--- checks
butun main :: Umumiy tarix qayta yozilgan. Besh kishining ishi buziladi.
head menyu.txt ~ ^Osh 35000$ :: Osh narxi hali eski holatiga qaytmagan.
head index.html ~ Tel: :: Keyingi commit'lardagi ish yo'qolgan.
head yangi-taom.txt bor :: Keyingi commit'lardagi ish yo'qolgan.
yangi =1 :: Bitta yangi commit kutilgan edi.
yuborilgan main :: Tuzatish hali serverda emas.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Umumiy branch'da eski commit o'chirilmaydi, ustiga teskarisi qo'shiladi.
- `git log --oneline` dan hash'ni toping, `git revert --no-edit HASH`, `git push`.
--- solution
git log --oneline
git revert --no-edit HEAD~2
git push
--- wrong
git reset --hard HEAD~3
git push --force
-
git revert --no-edit HEAD
git push
-
git revert --no-edit HEAD~2

--- task
**3-savol.** «Push rad etildi. Tuzating, tarixda ortiqcha merge commit bo'lmasin». Avval `git push` yozib, sababini o'qing.
--- setup
@jamoa
@ echo "h1 { margin: 0; }" >> uslub.css
@ git commit -am "Sarlavha oralig'i"
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push
--- checks
butun main :: Boburning commit'i serverdan o'chib ketgan.
serverda main menyu.txt ~ Norin 32000 :: Boburning ishi serverda yo'q.
serverda main uslub.css ~ margin :: Sizning ishingiz hali serverda emas.
birlashish =0 :: Merge commit paydo bo'lgan.
yuborilgan main :: Oxirgi commit serverda emas.
toza :: Tugallanmagan ish bor: git status.
--- hints
- Serverda sizda yo'q commit bor. Uni olish kerak, lekin merge'siz.
- `git pull --rebase`, keyin `git push`.
--- flags
xato
--- solution
git push
git pull --rebase
git push
git log --oneline --graph -4
--- wrong
git push --force
-
git pull --no-rebase --no-edit
git push
-
git pull --rebase

--- task
**4-savol.** «`main` da ikkita saqlanmagan fayl bor. Faqat `menyu.txt` commit qilinsin, `index.html` dagi o'zgarish esa yangi `dizayn` branch'iga commit bo'lib tushsin. `main` da u bo'lmasin».
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ echo "<p>Yangi dizayn</p>" >> index.html
--- checks
commit main menyu.txt ~ Norin 32000 :: Menyu o'zgarishi main'da commit qilinmagan.
commit main index.html !~ Yangi dizayn :: Dizayn o'zgarishi main'ga tushib qolgan.
teng main~1 BOSH:main :: main'ga aynan bitta commit qo'shilishi kerak.
bor dizayn :: dizayn branch'i yo'q.
commit dizayn index.html ~ Yangi dizayn :: dizayn branch'ida index.html o'zgarishi commit qilinmagan.
ichida main dizayn :: dizayn branch'i menyu commit'idan keyin ochilishi kerak.
toza :: Saqlanmagan o'zgarish qolgan: git status.
--- hints
- Avval `main` da faqat `menyu.txt` ni add qilib, commit qiling.
- Saqlanmagan o'zgarish yangi branch'ga birga o'tadi: `git switch -c dizayn`, keyin `git commit -am "…"`.
--- solution
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git switch -c dizayn
git commit -am "Yangi dizayn"
git log --oneline --graph --all
--- wrong
git commit -am "Hammasi"
git switch -c dizayn
-
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git stash
git switch -c dizayn
-
git switch -c dizayn
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git commit -am "Yangi dizayn"
