Parol, API kalit yoki mijozlar ro'yxati GitHub'ga chiqib ketdi. Bu hamma dasturchida kamida bir marta bo'ladi. Ochiq repozitoriylarni kalit qidiradigan dasturlar to'xtovsiz kuzatadi, shuning uchun hisob **daqiqalarga** ketadi. Tartib esa ko'pchilik o'ylaganidan teskari: avval tarix tozalanmaydi.

## Birinchi ish: kalitni bekor qilish

1. **Kalitni bekor qiling va yangisini oling.** Xizmatning o'z sahifasida: to'lov tizimi, bulut, bot. Shu qadamdan keyin sirqib chiqqan matn foydasiz bo'ladi.
2. **Ishlatilganini tekshiring.** Xizmatdagi so'nggi so'rovlar, to'lovlar, yangi foydalanuvchilar.
3. **Rahbar yoki mijozga ayting.** Yashirilgan voqea ochiq aytilganidan qimmatroq tushadi. Mijoz ma'lumoti sirqqan bo'lsa, buni qonun ham talab qilishi mumkin.
4. **Kodni tuzating:** kalit fayldan chiqarilsin, `.gitignore` ga qo'shilsin.
5. Faqat shundan keyin, **kerak bo'lsa**, tarixni tozalang.

Nega tozalash oxirida? Chunki u kalitni qaytarib olmaydi. Commit'ni allaqachon kimdir yuklab olgan, fork qilgan yoki nusxalagan bo'lishi mumkin. Bekor qilingan kalit esa hech qayerda ishlamaydi. GitHub hujjatining maslahati ham shunday: kalit bekor qilingan bo'lsa, tarixni qayta yozish odatda shart emas.

## Yangi commit yetarli emas

```git run
@sayt
@ echo "TOLOV_KALITI=namuna-maxfiy-kalit" > .env
@ git add .
@ git commit -m "To'lov sozlamalari"
git rm --cached .env
echo ".env" > .gitignore
git add .gitignore
git commit -m "Maxfiy fayl olib tashlandi"
git status
git log --oneline --all -- .env
git show HEAD~1:.env
```

Oxirgi holatda fayl yo'q, lekin oxirgi buyruq kalitni bemalol o'qidi. Repozitoriyni olgan har bir odam shunday qila oladi.

## Hali yuborilmagan bo'lsa: osongina

`git push` qilinmagan commit faqat sizda. Uni qayta yozish mumkin. Oxirgi commit bo'lsa, `--amend`:

```git run
@onlayn
@ echo "TOLOV_KALITI=namuna-maxfiy-kalit" > .env
@ echo "<h1>To'lov</h1>" > tolov.html
@ git add .
@ git commit -m "To'lov sahifasi"
git status -sb
git rm --cached .env
echo ".env" > .gitignore
git add .gitignore
git commit --amend --no-edit
git show --stat
ls
```

`git rm --cached` faylni Git'dan chiqaradi, diskda esa qoldiradi: dasturga u kerak. Kalit chuqurroqda, bir necha commit oldin bo'lsa, [`git rebase -i`](/git/rebase-i) va `edit`.

Yuborilmagan bo'lsa ham kalitni almashtirish — yaxshi odat: u reflog'da, zaxira nusxada, ekran rasmida qolishi mumkin.

## Yuborilgan bo'lsa: tarixni qayta yozish

Tozalashga arziydigan holatlar bor: bekor qilib bo'lmaydigan narsa (mijozlar ro'yxati, pasport rasmi), shartnoma talabi. Buning uchun `git filter-repo` ishlatiladi. U Git tarkibida yo'q, alohida o'rnatiladi. Ishni **yangi klonda** boshlang:

```git
git clone https://github.com/aziza/sayt.git sayt-tozalash
cd sayt-tozalash

# faylni butun tarixdan olib tashlash
git filter-repo --sensitive-data-removal --invert-paths --path .env

# yoki faqat matnni almashtirish: kalitlar.txt da har satrda bittadan
git filter-repo --sensitive-data-removal --replace-text ../kalitlar.txt

git push --force --mirror origin
```

Oqibatlarini oldindan biling:

- o'sha joydan keyingi **hamma** commit'ning hash'i o'zgaradi, imzolar yo'qoladi;
- hamkasblar eski nusxani tashlab, **qaytadan clone** qiladi. Kimdir eski branch'ni merge qilsa, kalit qaytib keladi;
- fork'lar va boshqalarning nusxasi o'zgarmaydi;
- GitHub'da eski commit hash bo'yicha yoki pull request ichida ko'rinib turishi mumkin. Buni GitHub qo'llab-quvvatlash xizmati tozalaydi, lekin faqat kalitni almashtirish yordam bermaydigan holatda.

`git filter-branch` haqidagi eski maqolalarga ishonmang: sekin va xavfli, Git hujjatining o'zi `filter-repo` ni tavsiya qiladi.

## Kalit qayerda turishi kerak

| Joy | Nima uchun |
| --- | --- |
| `.env` fayli, `.gitignore` da | O'z kompyuteringiz |
| `.env.namuna` (qiymatsiz), Git'da | Qaysi sozlamalar kerakligi hammaga ko'rinsin |
| Server yoki hosting sozlamalari | Ishlab turgan sayt |
| GitHub **Settings → Secrets and variables → Actions** | [Avtomatik tekshiruvlar](/git/github-actions) |

`.env.namuna` ichida faqat nomlar bo'ladi: `TOLOV_KALITI=`. Namuna faylga adashib haqiqiy kalitni yozib qo'yish ham tez-tez uchraydi, uni commit'dan oldin o'qing.

Brauzerda ishlaydigan JavaScript'ga yozilgan kalit ham **ochiq**: uni sahifa manbasidan istalgan odam o'qiydi. Maxfiy kalit faqat serverda turadi.

## Oldini olish

- Loyihaning **birinchi** commit'ida `.gitignore` bo'lsin.
- `git add .` dan keyin `git status`, commit'dan oldin `git diff --staged`.
- GitHub'ning **push protection** himoyasi tanish ko'rinishdagi kalitni topsa, push'ni to'xtatadi. Ochiq repozitoriyga yuborganingizda u sizning hisobingiz uchun odatda yoqilgan. Yopiq repozitoriyda alohida yoqiladi. U hamma turdagi maxfiy matnni tanimaydi, oddiy parolni o'tkazib yuborishi mumkin.
- Kalitga eng kam huquq bering: faqat o'qish kerak bo'lsa, faqat o'qish.

Push to'xtatilsa, «baribir yuborish» tugmasini qidirmang. Commit hali sizda, uni yuqoridagidek qayta yozing.

## Ko'p uchraydigan xatolar

- **Repozitoriyni yopiq qilib, tinchlanish.** U ochiq turgan vaqt ichida nusxa olingan bo'lishi mumkin. Kalit baribir almashtiriladi.
- **`.gitignore` ga qo'shib, fayl Git'dan chiqdi deb o'ylash.** Allaqachon saqlangan fayl kuzatilaveradi, `git rm --cached` kerak.
- **Kalitni chatga yoki issue'ga yozish.** «Mana shu kalit sirqib chiqdi» deb uni yana bir joyda e'lon qilish.

## Xulosa

- Avval kalit bekor qilinadi va yangisi olinadi, tarix keyin.
- Yangi commit eski commit'dagi kalitni yashirmaydi.
- Yuborilmagan commit: `git rm --cached`, `.gitignore`, `--amend` yoki `rebase -i`.
- Yuborilgan bo'lsa: `git filter-repo` va hamma qaytadan clone qiladi.

--- task
Uchta commit qildingiz, hali push qilmagansiz. Birinchisiga adashib `.env` ham tushgan, ichida to'lov kaliti bor. Repozitoriy ochiq.

- Kalit yuboriladigan **birorta** commit'da qolmasin.
- `.env` diskda qolsin (sayt uni ishlatadi) va `.gitignore` ga qo'shilsin.
- `tolov.html`, `yordam.html` va menyudagi norin saqlansin. Commit'lar soni ahamiyatsiz.
- Oxirida `main` ni serverga yuboring.
--- setup
@onlayn
@ echo "TOLOV_KALITI=namuna-maxfiy-kalit" > .env
@ echo "<h1>To'lov</h1>" > tolov.html
@ git add .
@ git commit -m "To'lov sahifasi"
@ echo "<h1>Yordam</h1>" > yordam.html
@ git add .
@ git commit -m "Yordam sahifasi"
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
--- checks
fayl .env ~ TOLOV_KALITI :: .env diskdan ham o'chib ketgan, dasturga u kerak edi.
tarix HEAD yoq namuna-maxfiy-kalit :: Kalit hali tarixda turibdi. Yangi commit uni yashirmaydi.
head .gitignore ~ ^\.env$ :: .gitignore da .env yo'q yoki u commit qilinmagan.
head tolov.html bor :: tolov.html yo'qolgan.
head yordam.html bor :: yordam.html yo'qolgan.
head menyu.txt ~ Norin 32000 :: Menyudagi norin yo'qolgan.
yuborilgan main :: main hali serverga yuborilmagan.
tarix server:main yoq namuna-maxfiy-kalit :: Kalit serverga chiqib ketdi.
butun main :: Serverdagi eski commit'lar almashtirib yuborilgan.
--- hints
- Eng qisqa yo'l: `git reset --soft origin/main` uchta commit'ni yechadi, fayllar joyida qoladi. Keyin `.env` ni index'dan chiqarasiz.
- `git rm --cached .env`, `echo ".env" > .gitignore`, `git add .`, commit, `git push`. Commit'lar alohida qolsin desangiz, `git rebase -i` va `edit`.
--- solution
git reset --soft origin/main
git rm --cached .env
echo ".env" > .gitignore
git add .
git commit -m "To'lov va yordam sahifalari, menyuga norin"
git push
--- alt
git rebase -i HEAD~3
| edit HEAD~2
| pick HEAD~1
| pick HEAD
git rm --cached .env
echo ".env" > .gitignore
git add .gitignore
git commit --amend --no-edit
git rebase --continue
git push
--- wrong
git rm --cached .env
echo ".env" > .gitignore
git add .
git commit -m "Maxfiy fayl olib tashlandi"
git push
-
git reset --soft origin/main
git rm -f .env
echo ".env" > .gitignore
git add .
git commit -m "Sahifalar"
git push
-
git reset --hard origin/main
-
git reset --soft origin/main
git rm --cached .env
echo ".env" > .gitignore
git add .
git commit -m "Sahifalar"

--- task
Boshqa loyihada `.env` bir oy oldin serverga chiqib ketgan. Siz kalitni **allaqachon bekor qildingiz** va yangisini `.env` ga yozdingiz. Jamoa tarixni qayta yozmaslikka kelishdi. Endi kodni tartibga soling:

- `.env` Git kuzatuvidan chiqsin, diskda qolsin, `.gitignore` ga qo'shilsin;
- `.env.namuna` faylida faqat `TOLOV_KALITI=` satri bo'lsin, qiymatsiz;
- hammasi oddiy push bilan serverga yetsin, eski commit'larga tegilmasin.
--- setup
@sayt
@ echo "TOLOV_KALITI=eski-namuna-kalit" > .env
@ git add .
@ git commit -m "To'lov sozlamalari"
@ github aziza/sayt
@ git remote add origin https://github.com/aziza/sayt.git
@ git push -u origin main
@ echo "TOLOV_KALITI=yangi-namuna-kalit" > .env
--- checks
fayl .env ~ yangi-namuna-kalit :: Yangi kalit yozilgan .env diskda qolishi kerak edi.
tarix HEAD yoq yangi-namuna-kalit :: Yangi kalit ham commit qilinib qolgan.
head .env yoq :: .env hali Git kuzatuvida: git rm --cached .env
head .gitignore ~ ^\.env$ :: .gitignore da .env yo'q yoki u commit qilinmagan.
head .env.namuna = TOLOV_KALITI= :: .env.namuna da faqat «TOLOV_KALITI=» satri bo'lishi kerak.
butun main :: Serverdagi eski tarix almashtirib yuborilgan, kelishuv boshqa edi.
yuborilgan main :: Oxirgi commit hali serverda emas.
--- hints
- `git rm --cached .env`, `echo ".env" > .gitignore`, `echo "TOLOV_KALITI=" > .env.namuna`.
- `git add .gitignore .env.namuna`, `git status` bilan tekshiring, commit va push.
--- solution
git rm --cached .env
echo ".env" > .gitignore
echo "TOLOV_KALITI=" > .env.namuna
git add .gitignore .env.namuna
git status
git commit -m "Maxfiy sozlamalar Git'dan chiqarildi, namuna qo'shildi"
git push
--- wrong
echo ".env" > .gitignore
echo "TOLOV_KALITI=" > .env.namuna
git add .
git commit -am "Sozlamalar"
git push
-
git rm --cached .env
echo ".env" > .gitignore
cp .env .env.namuna
git add .
git commit -m "Sozlamalar"
git push
-
git rm --cached .env
echo ".env" > .gitignore
echo "TOLOV_KALITI=" > .env.namuna
git add .
git commit --amend --no-edit
git push --force
