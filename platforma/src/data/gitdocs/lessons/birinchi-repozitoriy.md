**Repozitoriy** (qisqacha *repo*) — tarixi Git'da saqlanadigan papka. Uni ikki yo'l bilan olasiz: o'zingiz yaratasiz (`git init`) yoki tayyorini serverdan ko'chirib olasiz (`git clone`, 2-bosqichda). Bu darsda birinchisi.

## Boshidan oxirigacha bir marta

Avval butun yo'lni bosib o'ting, tushuntirish pastda.

```git run
mkdir kutubxona
cd kutubxona
git init
echo "# Mahalla kutubxonasi" > README.md
git status
git add README.md
git status
git commit -m "README qo'shildi"
git status
```

Uch ustunli panelga e'tibor bering: `README.md` avval «Ishchi papka» da, `git add` dan keyin «Index» da, commit'dan keyin tarixda paydo bo'ldi.

## git init

`git init` papka ichida yashirin **`.git`** papkasini yaratadi. Butun tarix, sozlama va branch'lar shu yerda turadi. O'z fayllaringiz o'zgarmaydi.

```git run
@ mkdir kutubxona
@ cd kutubxona
ls -a
git init
ls -a
ls .git
```

Bundan uch xulosa chiqadi:

- `.git` ni **qo'lda o'zgartirmang**. Unga faqat buyruqlar orqali tegasiz.
- `.git` o'chsa, tarix butunlay yo'qoladi, fayllarning o'zi qoladi. Papka oddiy papkaga aylanadi.
- Papkani boshqa joyga ko'chirsangiz, tarix ham u bilan birga ketadi.

`git init` ni tayyor loyihada ham ishlatsa bo'ladi: ichida yuzlab fayl bor papkada ham u faqat `.git` qo'shadi. Ikkinchi marta yozilsa ham zarar qilmaydi: `Reinitialized existing Git repository` deb javob beradi.

## git status: eng ko'p yoziladigan buyruq

`git status` hech narsani o'zgartirmaydi, faqat holatni aytadi. Yuqorida u uch xil javob berdi:

| Javob | Ma'nosi |
| --- | --- |
| `Untracked files` | Yangi fayl. Git uni ko'rib turibdi, lekin hali kuzatmaydi |
| `Changes to be committed` | Tanlangan, keyingi commit'ga kiradi |
| `nothing to commit, working tree clean` | Hammasi saqlangan, oxirgi commit'dan farq yo'q |

Qavs ichidagi maslahatlarni ham o'qing: `use "git add <file>..."` keyingi qadamni aytib turadi. Nima qilishni bilmay qolsangiz, birinchi buyruq doim `git status`.

## Nega ikki qadam: add va commit

Commit'dan oldin **nima** saqlanishini tanlaysiz. `git add` tanlaydi, `git commit` tanlanganning suratini oladi. Ishingiz bir necha faylga tegishli bo'lsa, ularni birga tanlaysiz, aloqasi yo'g'ini keyingi commit'ga qoldirasiz. Bu [keyingi bo'limda](/git/add) batafsil.

```git run
@ mkdir kutubxona
@ cd kutubxona
@ git init
@ echo "# Mahalla kutubxonasi" > README.md
@ git add README.md
@ git commit -m "README qo'shildi"
echo "O'tkan kunlar" > kitoblar.txt
echo "Kecha va kunduz" >> kitoblar.txt
echo "Azizov: 90 111 22 33" > shaxsiy.txt
git add kitoblar.txt
git commit -m "Kitoblar ro'yxati ochildi"
git status
git log
```

`shaxsiy.txt` tanlanmagan edi, shuning uchun tarixga kirmadi.

Commit javobidagi `[main 1a2b3c4] Kitoblar ro'yxati ochildi` yozuvida branch nomi, hash boshi va xabar bor. Birinchi commit'da yana `(root-commit)` yoziladi: uning ota commit'i yo'q.

`git log` da ko'ringan `(HEAD -> main)` ikki narsani bildiradi: **`main`** — shu commit'ga qaragan branch, **`HEAD`** — siz hozir turgan joy. Yangi commit qo'shilganda ikkalasi ham oldinga suriladi.

## Papka qayerda ochiladi

`git init` ni **loyihaning o'z papkasida** yozing. Uy papkasida yoki ish stolida yozilsa, Git butun kompyuteringizdagi fayllarni kuzatishga urinadi: `git status` minglab fayl ko'rsatadi, ichkaridagi loyihalar esa chalkashib ketadi.

```git run
@ mkdir hujjatlar rasmlar
@ touch hujjatlar/pasport.pdf rasmlar/oila.jpg
git init
git status
rm -rf .git
git init loyiha
ls
cd loyiha
git status
```

Xato joyda ochilgan bo'lsa, tuzatish oson: `.git` papkasini o'chirasiz, fayllar o'z joyida qoladi. `rm -rf` yozishdan oldin `pwd` bilan joyni tekshiring va bu papkada kerakli tarix yo'qligiga ishonch hosil qiling. `git init loyiha` esa papkani ham o'zi yaratadi.

## Ko'p uchraydigan xatolar

```git run error
@ mkdir kutubxona
git status
cd kutubxona
git init
git commit -m "Birinchi"
echo "Kitoblar" > royxat.txt
git commit -m "Birinchi"
git add ruyxat.txt
git add royxat.txt
git commit -m "Ro'yxat ochildi"
```

- **`not a git repository`** — bu papkada (va undan yuqorida) `.git` yo'q. Loyiha papkasiga kirmagansiz yoki `git init` qilmagansiz.
- **`nothing to commit`** — saqlaydigan narsa yo'q.
- **`nothing added to commit but untracked files present`** — fayl bor, lekin `git add` unutilgan.
- **`pathspec ... did not match any files`** — nom xato yozilgan.

Git **bo'sh papkani saqlamaydi**: u faqat fayllarni biladi. Papka tarixda bo'lishi shart bo'lsa, ichiga bo'sh `.gitkeep` fayli qo'yiladi. Bu qoida emas, odat.

## Xulosa

- `git init` papkani repozitoriyga aylantiradi: ichida `.git` paydo bo'ladi.
- Asosiy tartib: o'zgartirish → `git add` → `git commit -m "xabar"`.
- `git status` holatni aytadi va keyingi qadamni maslahat beradi.
- Repozitoriy har loyihaning o'z papkasida ochiladi.

--- task
Noldan repozitoriy yarating. Uy papkangizdasiz.

1. `kurs` nomli papka oching va uni repozitoriyga aylantiring.
2. Ichida `README.md` yarating, matni istalgan (bo'sh bo'lmasin).
3. Uni commit qiling.
4. `reja.txt` yarating, matni istalgan, va uni **alohida** commit qiling.
--- checks
repo kurs :: kurs papkasida repozitoriy yo'q. Avval cd kurs, keyin git init.
commitlar >=1 :: Hali birorta commit yo'q: git add, keyin git commit -m "…".
head README.md ~ \S :: Tarixda README.md yo'q yoki u bo'sh.
head reja.txt ~ \S :: Tarixda reja.txt yo'q yoki u bo'sh.
commitlar >=2 :: Ikkala fayl bitta commit'ga tushib qolgan. «Boshidan» bosib, har birini alohida commit qiling.
commit HEAD~1 reja.txt yoq :: reja.txt oldingi commit'da ham bor: u alohida commit'da qo'shilishi kerak edi.
toza :: Saqlanmagan o'zgarish qoldi: git status.
--- hints
- Boshlanishi: `mkdir kurs`, `cd kurs`, `git init`.
- Fayl yaratishning eng qisqa yo'li: `echo "matn" > README.md`.
- Har fayl uchun alohida juftlik: `git add fayl` va `git commit -m "xabar"`.
--- solution
mkdir kurs
cd kurs
git init
echo "# Git kursi" > README.md
git add README.md
git commit -m "README qo'shildi"
echo "1. Kirish" > reja.txt
git add reja.txt
git commit -m "Reja ochildi"
--- alt
git init kurs
cd kurs
nano README.md
| Kurs daftari
git add .
git commit -m "README"
echo "reja" > reja.txt
git add .
git commit -m "Reja"
--- wrong
mkdir kurs
cd kurs
git init
echo a > README.md
echo b > reja.txt
git add .
git commit -m "Hammasi"
-
git init
echo a > README.md
git add .
git commit -m a
echo b > reja.txt
git add .
git commit -m b
