`git status` **qaysi** fayl o'zgarganini, `git diff` esa **nima** o'zgarganini aytadi. Commit'dan oldin o'z diff'ini o'qiydigan odam yarim xatolarini hamkasblari ko'rmasidan topadi.

## Birinchi diff

```git run
@sayt
sed -i 's/Manti 28000/Manti 30000/' menyu.txt
echo "Norin 32000" >> menyu.txt
git diff
```

Birinchi buyruq (`sed`) faylda bir matnni boshqasiga almashtirdi. Odatda buni muharrirda qilasiz.

## Diff'ni o'qish

```
diff --git a/menyu.txt b/menyu.txt
index 2f06e88..2bbcb41 100644
--- a/menyu.txt
+++ b/menyu.txt
@@ -1,3 +1,4 @@
 Osh 38000
-Manti 28000
+Manti 30000
 Choy 5000
+Norin 32000
```

- **`--- a/…`** — eski holat, **`+++ b/…`** — yangisi. Yangi faylda eskisi o'rnida `/dev/null` turadi, o'chirilganda aksincha.
- **`@@ -1,3 +1,4 @@`** — bo'lakning joyi: eski faylda 1-satrdan 3 ta satr, yangisida 1-satrdan 4 ta.
- **`-`** — eski holatda bor edi, yangisida yo'q. **`+`** — yangi satr.
- Belgisiz satrlar o'zgarmagan. Ular joyni topish uchun atrofdan uch satrgacha ko'rsatiladi.

Git **satrlar** bilan ishlaydi. Satrdagi bitta raqam o'zgarsa ham, butun satr «o'chdi» va «qo'shildi» bo'lib chiqadi. «O'zgardi» degan alohida belgi yo'q.

Uzun satrda farqni topish qiyin bo'lsa, haqiqiy Git'da `git diff --word-diff` so'zma-so'z ko'rsatadi.

## Qaysi ikki narsa solishtirilyapti

Yangi boshlovchini eng ko'p chalg'itadigan savol: «O'zgartirgandim-ku, nega `git diff` bo'sh?» Chunki u ishchi papkani **index bilan** solishtiradi, tanlab bo'lganingizni ko'rsatmaydi.

```git run
@sayt
echo "Norin 32000" >> menyu.txt
git diff --stat
git add menyu.txt
git diff
git diff --staged
echo "Somsa 8000" >> menyu.txt
git diff
git diff HEAD
```

| Buyruq | Nimani nima bilan solishtiradi | Savol |
| --- | --- | --- |
| `git diff` | index → ishchi papka | Nimani hali tanlamadim? |
| `git diff --staged` | oxirgi commit → index | Commit qilsam, nima kiradi? |
| `git diff HEAD` | oxirgi commit → ishchi papka | Oxirgi commit'dan beri jami nima o'zgardi? |

`--cached` — `--staged` ning eski nomi, hujjatlarda ko'p uchraydi, ma'nosi bir xil.

`git diff` **yangi** (kuzatilmaydigan) fayllarni ko'rsatmaydi: solishtiradigan eski holati yo'q. Ular `git status` da ko'rinadi.

## Ikki commit orasidagi farq

```git run
@sayt
git log --oneline
git diff HEAD~2 HEAD
git diff HEAD~4 HEAD --stat
git diff HEAD~3 HEAD -- menyu.txt
```

`HEAD~2` — «oxirgidan ikkita oldingi commit», bu manzillar [keyingi darsda](/git/log). Tartib muhim: `git diff eski yangi`. Aksincha yozsangiz, plyus va minuslar o'rin almashadi.

`--` belgisidan keyin fayl yo'li yoziladi. Branch va fayl nomi bir xil bo'lib qolsa, Git shu belgiga qarab ajratadi.

`--stat` faqat jamlanmani ko'rsatadi: qaysi fayl, necha satr. Katta o'zgarishda avval shuni ko'rib, keyin kerakli faylni ochasiz. `--name-only` faqat nomlarni chiqaradi.

## Commit'dan oldingi tekshiruv

```git run
@sayt
@ nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 09:00 dan 23:00 gacha</p>
| <p>Tel: 71 200 00 00</p>
| <p>SINOV SINOV</p>
git diff
nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 09:00 dan 23:00 gacha</p>
| <p>Tel: 71 200 00 00</p>
git add index.html
git diff --staged
git commit -m "Ish vaqti uzaytirildi"
```

Diff'da qolib ketgan sinov satri ko'rindi va commit'ga tushmasdan olib tashlandi. O'qiyotganda shularni izlang:

- sinov uchun yozilgan satrlar: `print`, `console.log`, izohga olingan kod;
- parol va kalitlar;
- tasodifan tegib ketilgan, bu ishga aloqasi yo'q satrlar.

## Ko'p uchraydigan xatolar

- **Butun fayl o'zgargan bo'lib ko'rinadi.** Muharrir bo'sh joylarni yoki satr oxiri belgisini (Windows'da CRLF, Linux'da LF) almashtirgan. `git diff -w` bo'sh joy farqini yashiradi. Sababini yo'qotish uchun jamoa bitta sozlamaga kelishadi.
- **`git diff` jim, `git status` esa o'zgarish bor deydi.** Hammasi tanlangan yoki faylning o'zi yangi. `git diff --staged` ni ko'ring.
- **`\ No newline at end of file`.** Fayl oxirida satr ko'chirish belgisi yo'q. Xato emas, lekin ko'p muharrir uni qo'shib qo'yadi va ortiqcha farq chiqaradi.

## Xulosa

- `-` eski satr, `+` yangi satr, `@@` bo'lakning joyi.
- `git diff` — tanlanmagani, `git diff --staged` — commit'ga kiradigani, `git diff HEAD` — jami.
- `git diff eski yangi` ikki commit'ni solishtiradi, `--stat` jamlanma beradi.
- Commit'dan oldin o'z diff'ingizni o'qing.

--- task
Kecha `menyu.txt` va `uslub.css` ni o'zgartirib, commit qilmay ketgansiz. Orasida **bitta** xato bor: menyudagi narxlardan biri tasodifan o'zgarib qolgan (ortiqcha nol).

1. `git diff` bilan o'sha satrni toping.
2. Narxni oldingi holiga keltiring, qolgan o'zgarishlar turaversin.
3. Hammasini bitta commit qiling.
--- setup
@sayt
@ nano menyu.txt
| Osh 38000
| Manti 280000
| Choy 5000
| Norin 32000
@ echo "h1 { color: darkgreen; }" > uslub.css
--- checks
fayl menyu.txt ~ ^Manti 28000$ :: Manti narxi hali to'g'ri emas. git diff da minus bilan turgan satrga qarang: oldin nechta edi?
fayl menyu.txt ~ norin :: Norin yo'qolib qoldi: faqat xato satrni tuzatish kerak edi.
yangi =1 :: Bitta yangi commit bo'lishi kerak.
head menyu.txt ~ ^Manti 28000$ :: Commit'ga xato narx tushib qolgan: tuzatgandan keyin git add qilinganmi?
head menyu.txt ~ norin :: Commit'da norin yo'q.
head uslub.css ~ darkgreen :: Uslub o'zgarishi commit'ga kirmagan.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- `git diff` da minusli satr eski, plyusli satr yangi narxni ko'rsatadi.
- Tuzatish: `nano menyu.txt`, narxni o'zgartirib, «Saqlash».
- Keyin `git commit -am "…"`: ikkala fayl ham avvaldan kuzatiladi.
--- solution
git diff
nano menyu.txt
| Osh 38000
| Manti 28000
| Choy 5000
| Norin 32000
git diff
git commit -am "Menyuga norin qo'shildi, sarlavha to'qlashtirildi"
--- alt
sed -i 's/280000/28000/' menyu.txt
git add .
git commit -m "Norin va rang"
--- wrong
git commit -am "Menyu va uslub"
-
git restore menyu.txt
git commit -am "Uslub"

--- task
Birinchi commit'dan hozirgacha `index.html` da nima qo'shilganini toping. Faqat shu faylning farqini chiqaring va qo'shilgan **telefon raqamini** `javob.txt` fayliga yozing (faqat raqam, masalan `90 123 45 67`). `javob.txt` ni commit qilish shart emas.
--- setup
@sayt
--- checks
fayl javob.txt bor :: javob.txt yo'q: echo "raqam" > javob.txt.
fayl javob.txt ~ 71 ?200 ?00 ?00 :: Raqam to'g'ri kelmadi. Diff'dagi plyusli satrga qarang.
yozdi git\s+diff :: Javobni git diff bilan toping: birinchi commit HEAD~4.
saqlangan :: Tarix o'zgarib ketgan, bu mashqda faqat o'qish kerak.
--- hints
- Commit'lar beshta, demak birinchisi `HEAD~4`.
- `git diff HEAD~4 HEAD -- index.html`.
--- solution
git log --oneline
git diff HEAD~4 HEAD -- index.html
echo "71 200 00 00" > javob.txt
--- wrong
echo "71 200 00 00" > javob.txt
-
git diff HEAD~4
echo "38000" > javob.txt
