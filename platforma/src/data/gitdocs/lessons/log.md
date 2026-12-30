Tarix yig'ish kifoya emas, uni **so'roq qila bilish** kerak: bu satrni kim qo'shgan, narx qachon o'zgargan, kecha nima qilingan? `git log` va `git show` shu savollarga javob beradi va hech narsani o'zgartirmaydi.

## To'liq va qisqa ko'rinish

```git run
@sayt
git log -2
git log --oneline
```

`git log` yangisidan eskisiga qarab chiqaradi. Haqiqiy terminalda uzun ro'yxat sahifalanadi: bo'sh joy — keyingi sahifa, `q` — chiqish.

| Belgi | Nima qiladi |
| --- | --- |
| `-3` | Faqat oxirgi uchtasi |
| `--oneline` | Har commit bitta satrda |
| `--stat` | Qaysi fayllar, necha satr o'zgargan |
| `-p` | Har commit'ning to'liq farqi |
| `--graph` | Shoxlangan tarixni chizma qilib |
| `--reverse` | Eskisidan boshlab |

Ular birga ishlaydi: `git log --oneline --stat -2`.

```git run
@sayt
git log --oneline --stat -2
git log -p -1
```

## Bitta commit: git show

```git run
@sayt
git show HEAD~1
git show HEAD~1 --stat
git show HEAD~3:menyu.txt
```

`git show` commit'ning xabari va farqini chiqaradi. Uchinchi ko'rinishi ayniqsa foydali: `COMMIT:yo'l` faylning **o'sha paytdagi to'liq mazmunini** ko'rsatadi, ishchi papkangizga tegmaydi.

## Commit'ga murojaat qilish

| Yozuv | Ma'nosi |
| --- | --- |
| `HEAD` | Hozir turgan commit'ingiz |
| `HEAD~1` yoki `HEAD~` | Undan bitta oldingi |
| `HEAD~3` | Uchta oldingi |
| `HEAD^` | Ota commit, oddiy tarixda `HEAD~1` bilan bir xil |
| `0309f31` | Hash boshi, kamida 4 belgi va takrorlanmas bo'lsin |
| `main` | Shu branch'ning oxirgi commit'i |
| `main~2` | Undan ikkita oldingi |

`HEAD~4` dan nariga chiqsangiz (tarixda beshta commit bor), Git `unknown revision` deb javob beradi.

Hash'ni qo'lda yozmang, ro'yxatdan nusxa oling.

## Qidirish

Katta loyihada o'n minglab commit bo'ladi. Ularni varaqlab emas, saralab o'qiydilar.

```git run
@sayt
git log --oneline --grep "narxi"
git log --oneline --author "Aziza"
git log --oneline -- menyu.txt
git log --oneline -S "38000"
git log --oneline HEAD~2..HEAD
```

- **`--grep "so'z"`** — xabarda shu so'z bor. `-i` qo'shilsa, katta-kichik harf farqlanmaydi.
- **`--author "ism"`** — muallif bo'yicha.
- **`-- fayl`** — faqat shu faylga tekkan commit'lar.
- **`-S "matn"`** — shu matn **paydo bo'lgan yoki yo'qolgan** commit. «Bu funksiyani kim o'chirgan?» degan savolning javobi.
- **`A..B`** — B da bor, A da yo'q commit'lar.
- **`--since="2 weeks ago"`**, **`--until="2027-01-15"`** — vaqt bo'yicha. Bu ikkisi sahifadagi terminalda yo'q, haqiqiy Git'da ishlaydi.

Shartlarni birlashtirsa bo'ladi: `git log --oneline --author "Aziza" -- menyu.txt`.

## Bir faylning butun hayoti

```git run
@sayt
git log -p --oneline -- menyu.txt
```

Ikki satrlik buyruq javob berdi: menyu qachon ochilgan va osh narxi qachon, qanchadan qanchaga o'zgargan.

Shu ishga yaqin yana bir buyruq bor: **`git blame fayl`**. U har satr yonida uni oxirgi marta o'zgartirgan commit va muallifni ko'rsatadi. Nomi «aybla» degani, lekin amalda «kimdan so'rasam bo'ladi?» uchun ishlatiladi. VS Code'da GitLens kengaytmasi buni satr yonida ko'rsatib turadi. Sahifadagi terminalda `blame` hozircha yo'q.

## O'zingizga qulay ko'rinish

```git run
@sayt
git log --format="%h  %an  %s"
```

`%h` — qisqa hash, `%an` — muallif, `%s` — sarlavha, `%ad` — sana. Ko'p yoziladigan buyruqqa taxallus beriladi. Bu o'z kompyuteringizda bajariladi:

```git
git config --global alias.lg "log --oneline --graph --all"
git lg
```

## Ko'p uchraydigan xatolar

```git run error
@sayt
git log --oneline -- menu.txt
git show HEAD~9
git show HEAD:menu.txt
```

- **Birinchisi jim.** `--` dan keyingi yo'lda xato bo'lsa, Git ogohlantirmaydi: bunday faylga tekkan commit yo'q, natija bo'sh.
- **`git log` dan chiqa olmaslik.** Terminal pastida `:` yoki `(END)` tursa, `q` bosing.
- **`git log` da commit yo'q deb o'ylash.** U faqat **turgan joyingizdan orqaga** ko'rinadigan commit'larni chiqaradi. Hammasi uchun `git log --all`.

## Xulosa

- `git log --oneline` — tarixning umumiy ko'rinishi, `git show` — bitta commit.
- `HEAD~2` — ikkita oldingi commit, `HEAD~2:fayl` — faylning o'sha paytdagi holati.
- `--grep` xabardan, `-S` mazmundan, `-- fayl` yo'ldan qidiradi.
- Bu buyruqlar hech narsani o'zgartirmaydi, bemalol sinang.

--- task
Rahbar so'rayapti: «Osh 38 000 bo'lgani qaysi o'zgarishda kirgan?» Osh narxi 38 000 ga ko'tarilgan commit'ni toping va uning **qisqa hash'ini** (7 belgi) `javob.txt` ga yozing. `javob.txt` ni commit qilmang.
--- setup
@sayt
--- checks
fayl javob.txt bor :: javob.txt hali yo'q: echo HASH > javob.txt.
hash javob.txt HEAD~1 :: Bu boshqa commit yoki hash to'liq ko'chirilmagan. git show HASH bilan tekshiring: farqda «+Osh 38000» satri bo'lishi kerak.
saqlangan :: Tarix o'zgarib ketgan, bu yerda faqat o'qish kerak edi.
yangi =0 :: Yangi commit qilish shart emas edi. «Boshidan» bosib, qayta urinib ko'ring.
--- hints
- Matn paydo bo'lgan commit'ni `-S` topadi: `git log --oneline -S "38000"`.
- Yoki `git log --oneline -- menyu.txt` bilan shu faylga tekkan commit'larni ko'ring.
- Hash terminaldan nusxalanadi, keyin `echo HASH > javob.txt`.
--- solution
git log --oneline -S "38000"
git show 0309f31
echo 0309f31 > javob.txt
--- wrong
git log --oneline
git rev-parse --short HEAD > javob.txt
-
echo "HEAD~1" > javob.txt

--- task
Menyuning **eng birinchi** ko'rinishini (menyu qo'shilgan paytdagi) toping va uni `eski-menyu.txt` fayliga yozing. Hozirgi `menyu.txt` o'zgarmasin.

Buyruq natijasini faylga `>` bilan yo'naltirsa bo'ladi.
--- setup
@sayt
--- checks
fayl eski-menyu.txt bor :: eski-menyu.txt yo'q.
fayl eski-menyu.txt = Osh 35000\nManti 28000\nChoy 5000 :: Mazmuni to'g'ri kelmadi: faqat faylning o'sha paytdagi matni bo'lsin, osh 35 000 turgan paytdagisi.
fayl menyu.txt ~ ^Osh 38000 :: Hozirgi menyu.txt o'zgarib ketgan, u joyida qolishi kerak edi.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- Menyu qo'shilgan commit'ni `git log --oneline -- menyu.txt` da toping, u ro'yxatning eng pastida.
- Faylning eski mazmuni: `git show COMMIT:menyu.txt`.
- `git show HEAD~3:menyu.txt > eski-menyu.txt`.
--- solution
git log --oneline -- menyu.txt
git show HEAD~3:menyu.txt
git show HEAD~3:menyu.txt > eski-menyu.txt
--- alt
git show HEAD~2:menyu.txt > eski-menyu.txt
--- wrong
git show HEAD~3 > eski-menyu.txt
-
cp menyu.txt eski-menyu.txt
-
git restore --source HEAD~3 menyu.txt
cp menyu.txt eski-menyu.txt
