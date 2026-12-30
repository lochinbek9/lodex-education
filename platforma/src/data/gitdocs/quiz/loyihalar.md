## git-nima

Internet yo'q. Quyidagilardan qaysi birini qilib **bo'lmaydi**?
+ `git push`
- `git commit`
- `git log`
- `git branch yangi`
> Git kompyuteringizda ishlaydi, server faqat almashish uchun kerak.

## ornatish

`git config --global user.email` nimaga ta'sir qiladi?
+ Keyingi commit'larda yoziladigan muallifga
- GitHub hisobiga kirish paroliga
- Eski commit'lardagi muallifga
- Faqat joriy papkadagi fayllarga
> Eski commit'lar o'zgarmaydi, kirish esa SSH kalit yoki token bilan.

## birinchi-repozitoriy

`git init` nima yaratadi?
+ `.git` papkasini
- Birinchi commit'ni
- GitHub'da repozitoriy
- `README.md` faylini
> Commit'gacha tarix bo'sh, GitHub esa umuman xabarsiz.

## add

Faylni `git add` qildingiz, keyin yana o'zgartirdingiz va `git commit` yozdingiz. Commit'ga nima tushadi?
+ `add` paytidagi holat
- Fayldagi oxirgi holat
- Ikkala holat alohida
- Hech narsa, xato chiqadi
> Index — `add` paytidagi surat.

## commit

Qaysi commit xabari eng foydali?
+ Savat bo'sh bo'lganda chegirma xatosi tuzatildi
- Tuzatdim
- index.html, uslub.css, app.js
- Oxirgi o'zgarishlar, endi aniq ishlaydi
> Xabar nima va nega o'zgarganini aytadi, fayllar ro'yxatini Git o'zi biladi.

## diff

Hammasini `git add` qildingiz. Commit'ga nima tushishini qaysi buyruq ko'rsatadi?
+ `git diff --staged`
- `git diff`
- `git log -p`
- `git show`
> Oddiy `git diff` ishchi papka bilan index'ni solishtiradi, ular endi bir xil.

## log

`git log main..tolov` nimani ko'rsatadi?
+ `tolov` da bor, `main` da yo'q commit'larni
- `main` da bor, `tolov` da yo'q commit'larni
- Ikkala branch'dagi hamma commit'ni
- Ikki branch umumiy commit'larini
> Birinchisidan ko'rinadiganlar ayriladi.

## gitignore

`node_modules/` ni `.gitignore` ga qachon qo'shgan ma'qul?
+ Birinchi commit'dan oldin
- Birinchi push'dan keyin
- Repozitoriy sekinlashganda
- Nashr chiqarishdan oldin
> Keyin qo'shilsa, papka tarixda qolib ketadi.

## restore

`menyu.txt` dagi saqlanmagan o'zgarishdan butunlay voz kechish:
+ `git restore menyu.txt`
- `git restore --staged menyu.txt`
- `git revert menyu.txt`
- `git rm --cached menyu.txt`
> `--staged` faqat index'dan chiqaradi, fayldagi o'zgarish qoladi.

## amend

Serverga yuborilgan `main` dagi oxirgi commit xabarida imlo xatosi bor. Jamoada olti kishi. Eng to'g'risi:
+ Shundayligicha qoldirish
- `git commit --amend` va `git push --force`
- `git reset --hard HEAD~1` va `git push --force`
- Repozitoriyni qaytadan ochish
> Imlo xatosi umumiy tarixni qayta yozishga arzimaydi.

## revert

`git revert HASH` dan keyin eski commit:
+ Tarixda qoladi, ustiga teskarisi qo'shiladi
- Tarixdan o'chiriladi
- Stash'ga o'tkaziladi
- Boshqa branch'ga ko'chiriladi
> Shuning uchun u umumiy branch'da xavfsiz.

## reset

Oxirgi uch commit'ni bitta qilmoqchisiz, fayllar va index o'z holicha qolsin:
+ `git reset --soft HEAD~3`
- `git reset --hard HEAD~3`
- `git revert HEAD~3`
- `git restore --source HEAD~3 .`
> `--soft` faqat branch'ni suradi, keyin bitta `git commit`.

## reflog

`git reset --hard HEAD~2` dan keyin fikringiz o'zgardi. Yo'qolgan commit'lar qayerdan topiladi?
+ `git reflog`
- `git log --all`
- `git stash list`
- `git status`
> `log --all` faqat nom yetib boradigan commit'larni ko'rsatadi.

## branch-nima

Branch aslida nima?
+ Bitta commit'ga qo'yilgan ko'chma nom
- Loyiha papkasining to'liq nusxasi
- Commit'lar solingan alohida papka
- Serverdagi himoyalangan joy
> Ichida bitta hash yozilgan fayl, shuning uchun bir zumda yaratiladi.

## switch

`git switch -c sinov` nima qiladi?
+ `sinov` ni yaratib, unga o'tadi
- `sinov` ni o'chiradi
- `sinov` ga o'tadi, yo'q bo'lsa xato beradi
- `sinov` dagi o'zgarishni bekor qiladi
> `-c` — *create*.

## merge

`git merge tolov` «Fast-forward» deb yozdi. Demak:
+ `main` ajralgan joydan beri qimirlamagan
- Merge commit yaratildi
- `tolov` branch'i o'chirildi
- Konflikt avtomatik hal qilindi
> Nom oldinga surildi, yangi commit kerak bo'lmadi.

## konflikt

Konflikt belgilarini tozaladingiz va `git add` qildingiz. Oddiy merge'ni nima tugatadi?
+ `git commit`
- `git push`
- `git merge --abort`
- `git rebase --continue`
> Rebase paytida esa `git rebase --continue`.

## rebase

Qaysi holatda rebase **mumkin emas**?
+ Hamkasblar ham ishlatayotgan branch'da
- Hali yuborilmagan commit'larda
- Faqat o'zingiz ishlayotgan branch'da
- `main` oldinga ketgan bo'lsa
> Commit'lar yangi hash oladi, boshqalarda eskisi qoladi.

## stash

`git stash` yangi, hali add qilinmagan faylni:
+ Olmaydi, `-u` kerak
- Oladi
- O'chirib yuboradi
- Commit qiladi
> `git stash -u` kuzatilmagan fayllarni ham qo'shadi.

## clone

`origin` nima?
+ Server manziliga berilgan nom
- Asosiy branch
- Repozitoriyning birinchi commit'i
- GitHub'dagi foydalanuvchi nomi
> `git remote -v` nom va manzilni ko'rsatadi.

## pull

`git fetch` dan keyin ishchi papkadagi fayllar:
+ O'zgarmaydi
- Serverdagi holatga o'tadi
- Stash'ga olinadi
- Konflikt belgilari bilan to'ladi
> Yangilik `origin/main` ga tushadi, qo'shish alohida qadam.

## rad-etilgan-push

Push «fetch first» deb rad etildi. Birinchi qadam:
+ `git pull` yoki `git fetch` bilan yangilikni olish
- `git push --force`
- Repozitoriyni o'chirib, qayta clone qilish
- `git reset --hard HEAD~1`
> Serverda sizda yo'q commit bor. `--force` uni yo'q qilardi.

## github-hisob

SSH kalitning qaysi qismi kompyuterdan chiqmasligi kerak?
+ `id_ed25519`
- `id_ed25519.pub`
- `known_hosts`
- Ikkalasi ham GitHub'ga qo'yiladi
> `.pub` ochiq kalit, u GitHub'ga qo'yiladi.

## pull-request

Pull request ochilgandan keyin o'sha branch'ga yana push qildingiz:
+ PR o'zi yangilanadi
- Yangi PR ochiladi
- PR yopiladi
- O'zgarish faqat `main` da ko'rinadi
> PR commit'ga emas, branch'ga bog'langan.

## issue-fork

Fork qilingan loyihada `upstream` odatda nimani bildiradi?
+ Asl loyihaning repozitoriysini
- Sizning nusxangizni
- Eng yangi branch'ni
- Ochilgan pull request'ni
> `origin` — sizning nusxangiz, `upstream` dan yangiliklar olinadi.

## rebase-i

To'rtta mayda commit'ni PR ochishdan oldin bittaga yig'ish va tarixdan sinov commit'ini tashlash uchun bitta buyruq:
+ `git rebase -i HEAD~5`
- `git merge --squash main`
- `git cherry-pick HEAD~5`
- `git revert HEAD~5..HEAD`
> `fixup`, `squash` va `drop` bitta ro'yxatda.

## teg

Nashr etilgan `v2.0.0` tegida xato bor ekan. Nima qilasiz?
+ Tuzatib, `v2.0.1` chiqaraman
- Tegni o'chirib, yangi commit'ga qo'yaman
- Tegni `main` ga aylantiraman
- `git push --tags --force` qilaman
> Bir nom ostida ikki xil dastur bo'lmasin.

## bisect

Xatoni kiritgan satr ma'lum, uni kim va qaysi commit'da yozganini bilmoqchisiz:
+ `git blame`
- `git bisect start`
- `git reflog`
- `git describe`
> `bisect` sabab noma'lum bo'lganda, `blame` satr ma'lum bo'lganda.

## github-actions

PR'da test yiqildi, lekin «menda ishlayapti». Eng ehtimolli sabablardan biri:
+ Kerakli fayl commit qilinmagan
- GitHub testlarni teskari tartibda bajaradi
- PR ochiq bo'lgani uchun testlar o'chadi
- Commit xabari juda uzun
> Kompyuter toza: faqat Git'da bor narsa yetib boradi.

## ichkaridan

Nega rebase'dan keyin hash'lar o'zgaradi?
+ Hash'ga ota commit'ning hash'i ham kiradi
- Git ularni tasodifiy tanlaydi
- Fayllar qayta nomlanadi
- Branch nomi hash'ga qo'shiladi
> Otasi almashdi, demak mazmun boshqa, hash ham boshqa.
