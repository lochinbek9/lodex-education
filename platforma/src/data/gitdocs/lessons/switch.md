Kuniga o'nlab marta bajariladigan ish: vazifadan vazifaga, ya'ni branch'dan branch'ga o'tish. Buyruq bitta, lekin saqlanmagan o'zgarish bo'lsa, u har xil tutadi. Shuni bilmagan odam «ishim boshqa branch'ga o'tib ketdi» deb hayron bo'ladi.

## Yaratib o'tish: switch -c

```git run
@sayt
git switch -c tolov
echo "Karta va naqd" > tolov.txt
git add tolov.txt
git commit -m "To'lov turlari yozildi"
git switch main
git switch -
```

- `-c` (*create*) — yaratadi va darrov o'tadi. Kundalik ishda deyarli doim shu.
- `git switch -` — oldingi branch'ga qaytadi, terminaldagi `cd -` kabi.

Yangi branch **siz turgan joydan** boshlanadi. Boshqa joydan boshlash uchun uni oxirida yozasiz: `git switch -c tuzatish main` yoki `git switch -c eski-menyu HEAD~3`. Yangi vazifani boshlashdan oldin `main` ga o'tishni unutsangiz, oldingi yarim ish ham yangi branch'ga ergashib keladi.

## Saqlanmagan o'zgarish bilan o'tish

Bu yerda ikki holat bor. Birinchisi: siz o'zgartirgan fayl ikki branch'da **bir xil**.

```git run
@sayt
git switch -c tolov
echo "Norin 32000" >> menyu.txt
git switch main
git status -s
```

Git o'tkazdi va o'zgarishni **siz bilan birga olib ketdi**. Javobdagi `M menyu.txt` shu haqda. O'zgarish branch'ga emas, papkaga tegishli: commit qilinmagan ishning branch'i yo'q. Bu qulay (noto'g'ri branch'da boshlab qo'ygan bo'lsangiz, shunchaki o'tasiz), lekin kutilmagan bo'lishi ham mumkin.

Ikkinchisi: fayl ikki branch'da **har xil**.

```git run error
@sayt
@ git switch -c narxlar
@ sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ git commit -am "Osh narxi 42000"
@ git switch main
echo "Norin 32000" >> menyu.txt
git switch narxlar
git status -s
```

Git o'tkazmadi: papkaga `narxlar` dagi `menyu.txt` ni qo'ysa, sizning satringiz yo'qolardi. Bu xato emas, himoya. Uch yo'l bor:

1. **Commit qiling**, ish tayyor bo'lsa.
2. **`git stash`**, ish yarim bo'lsa: u o'zgarishni vaqtincha olib qo'yadi ([alohida dars](/git/stash)).
3. **`git restore menyu.txt`**, o'zgarish kerak bo'lmasa.

Majburlab o'tkazadigan `--discard-changes` belgisi ham bor. U ishingizni so'ramasdan o'chiradi.

## Ro'yxatni o'qish

```git run
@sayt
@ git switch -c tolov
@ echo "Karta" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
@ git branch eski-dizayn HEAD~2
git branch -v
git branch --merged
git branch --no-merged
```

`-v` har branch'ning oxirgi commit'ini ko'rsatadi. `--merged` — ishi hozirgi branch'ga **to'liq kirgan** branch'lar, ularni bemalol o'chirsa bo'ladi. `--no-merged` — ichida hali qo'shilmagan ish borlari.

## O'chirish va nomini almashtirish

```git run error
@sayt
@ git switch -c tolov
@ echo "Karta" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
@ git branch eski-dizayn HEAD~2
git branch -d eski-dizayn
git branch -d tolov
git branch -m tolov tolov-turlari
git branch
```

`-d` ehtiyotkor: ichidagi commit boshqa joyda bo'lmasa, o'chirmaydi. `-D` esa so'ramaydi. Adashib `-D` qilsangiz ham, commit'lar bir muddat turadi: `git branch -D` javobida hash yozilgan bo'ladi, `git branch nom HASH` uni qaytaradi. Javob yo'qolgan bo'lsa, [reflog](/git/reflog).

`-m` nomni almashtiradi. Bitta nom yozsangiz, turgan branch'ingiz nomi o'zgaradi. Turgan branch'ingizni o'chirib bo'lmaydi, avval boshqasiga o'ting.

## Eski holatni ko'rish: --detach

Branch'ga emas, commit'ga o'tish ham mumkin: o'sha paytdagi sayt qanday bo'lganini ko'rish uchun.

```git run
@sayt
git switch --detach HEAD~2
cat menyu.txt
git status
git switch main
```

`HEAD detached` (uzilgan) — `HEAD` branch'ga emas, to'g'ridan-to'g'ri commit'ga qarab turibdi. Ko'rish uchun zararsiz. Lekin shu holatda commit qilsangiz, uni **hech qaysi branch ushlab turmaydi**, boshqa joyga o'tganda u ko'rinmay qoladi. Eski joydan ish davom ettirmoqchi bo'lsangiz, avval branch oching: `git switch -c nom`.

## switch va checkout

Eski maqola va videolarda `git checkout` ni ko'rasiz. U ikki xil ishni qilardi: branch'ga o'tish va faylni tiklash. Adashish oson edi, shuning uchun 2019-yilda ikkiga ajratildi.

| Eski | Yangi |
| --- | --- |
| `git checkout nom` | `git switch nom` |
| `git checkout -b nom` | `git switch -c nom` |
| `git checkout HASH` | `git switch --detach HASH` |
| `git checkout -- fayl` | `git restore fayl` |

Eskisi ham ishlaydi va jamoada uchraydi, tanishingiz kerak. O'zingiz yangisini yozing.

## Ko'p uchraydigan xatolar

- **Yangi branch'ni noto'g'ri joydan ochish.** Avval `git switch main`, keyin `git switch -c yangi-ish`.
- **O'tgandan keyin fayl yo'qoldi deb qo'rqish.** U boshqa branch'da saqlangan. `git log --all -- fayl` qaysi commit'da ekanini aytadi.
- **Detached holatda ishlab ketish.** `git status` ning birinchi satrini o'qing: branch nomi bo'lishi kerak.

## Xulosa

- `git switch -c nom` yaratadi va o'tadi, `git switch -` oldingisiga qaytaradi.
- Saqlanmagan o'zgarish siz bilan birga o'tadi. Fayl ikki branch'da har xil bo'lsa, Git to'xtatadi.
- `git branch -d` faqat ishi qo'shilgan branch'ni o'chiradi, `-D` so'ramaydi.
- `--detach` eski holatni ko'rish uchun, ishlash uchun emas.

--- task
Siz `main` da turib menyuga yangi taom yozib qo'ydingiz, lekin hali commit qilmadingiz. Bu ish **`yangi-taom`** branch'ida bo'lishi kerak edi. O'zgarishni yo'qotmasdan shu branch'ni oching va o'sha yerda commit qiling. `main` o'zgarmasin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
--- checks
bor yangi-taom :: yangi-taom branch'i hali yo'q.
teng main BOSH :: Commit main'ga tushgan. U yangi-taom'da bo'lishi kerak edi.
commit yangi-taom menyu.txt ~ norin :: yangi-taom branch'ida norin yo'q.
commit yangi-taom menyu.txt ~ manti :: Menyudagi eski taomlar yo'qolgan.
toza :: O'zgarish hali commit qilinmagan.
--- hints
- Saqlanmagan o'zgarish yangi branch'ga siz bilan birga o'tadi.
- `git switch -c yangi-taom`, keyin `git commit -am "..."`.
--- solution
git status -s
git switch -c yangi-taom
git commit -am "Menyuga norin qo'shildi"
git log --oneline --graph --all
--- alt
git commit -am "Menyuga norin qo'shildi"
git branch yangi-taom
git reset --hard HEAD~1
--- wrong
git commit -am "Menyuga norin qo'shildi"
git switch -c yangi-taom
-
git restore menyu.txt
git switch -c yangi-taom

--- task
Repozitoriyda uchta eski branch yig'ilib qolgan: `eski-dizayn`, `sinov` va `tolov`. Tozalang:

- ishi `main` ga to'liq kirgan branch'larni o'chiring;
- ichida **hali qo'shilmagan ish bor** branch'ni saqlab qoling va nomini **`tolov-turlari`** ga almashtiring.

Qaysi biri qaysi ekanini o'zingiz aniqlang.
--- setup
@sayt
@ git branch eski-dizayn HEAD~2
@ git branch sinov HEAD~1
@ git switch -c tolov
@ echo "Karta va naqd" > tolov.txt
@ git add .
@ git commit -m "To'lov turlari yozildi"
@ git switch main
--- checks
bor tolov-turlari :: tolov-turlari degan branch yo'q.
commit tolov-turlari tolov.txt ~ karta :: To'lov haqidagi ish yo'qolgan.
teng main BOSH :: main o'zgarmasligi kerak edi.
teng tolov-turlari BOSH:tolov :: tolov-turlari eski tolov bilan bir xil commit'da bo'lishi kerak.
yozdi git\s+branch.*(-d|-D|--delete) :: Keraksiz branch'lar hali o'chirilmagan.
branchlar main,tolov-turlari :: Faqat main va tolov-turlari qolishi kerak: git branch bilan tekshiring.
--- hints
- `git branch --merged` va `git branch --no-merged` ikki guruhni ajratib beradi.
- O'chirish: `git branch -d nom1 nom2`. Nomini almashtirish: `git branch -m eski yangi`.
--- solution
git branch --merged
git branch --no-merged
git branch -d eski-dizayn sinov
git branch -m tolov tolov-turlari
git branch -v
--- wrong
git branch -D eski-dizayn sinov tolov
git branch tolov-turlari
-
git branch -m tolov tolov-turlari
-
git branch -d eski-dizayn
git branch -m tolov tolov-turlari
