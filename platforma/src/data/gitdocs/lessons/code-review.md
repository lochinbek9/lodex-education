Pull request ochildi, endi uni hamkasb o'qiydi. **Kod ko'rib chiqish** (*code review*) xato qidirishdan kengroq: jamoada kamida ikki kishi har bir o'zgarishni biladi, yangi odam o'rganadi, yomon yechim `main` ga kirmasdan to'xtaydi. Siz ikkala tomonda ham bo'lasiz.

## Nimaga qaraladi

Shu tartibda. Birinchisida jiddiy muammo bo'lsa, oxirgisini muhokama qilishga hali erta.

1. **Vazifa.** Tavsifda aytilgan ish bajarilganmi? Ortiqcha narsa kirmaganmi?
2. **To'g'rilik.** Bo'sh qiymat, nol, juda katta son, internet uzilishi: chekka holatlarda nima bo'ladi?
3. **Xavfsizlik.** Parol, kalit yoki mijoz ma'lumoti yo'qmi?
4. **Tushunarlilik.** Yarim yildan keyin boshqa odam o'qib tushunadimi?
5. **Testlar.** Yangi xulq tekshirilganmi?

Bo'sh joy, vergul va qavslarga odam vaqt sarflamaydi, uni avtomatik formatlovchi hal qiladi.

## Branch'ni o'zingizda ochish

Kichik PR'ni GitHub'ning **Files changed** bo'limida o'qish yetadi. Kattasini kompyuterda ochib, ishlatib ko'rgan yaxshi.

```git run
@jamoa
@ bobur git switch -c yangi-narxlar
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi yangilandi"
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push -u origin yangi-narxlar
git fetch
git log --oneline main..origin/yangi-narxlar
git diff main...origin/yangi-narxlar
git switch yangi-narxlar
cat menyu.txt
git switch main
```

Uch nuqtali `git diff main...branch` — branch ajralgan joydan beri **unda** nima qilingani. GitHub ham aynan shuni ko'rsatadi. Ikki nuqta yoki bo'sh joy bilan yozsangiz, `main` da keyin bo'lgan o'zgarishlar ham teskari bo'lib aralashadi.

Fork'dan kelgan PR'ni raqami bilan olish ham mumkin:

```git
git fetch origin pull/15/head:pr-15
git switch pr-15
```

## Izoh yozish

Izoh **kod haqida**, odam haqida emas. Yaxshi izohda sabab va taklif bo'ladi.

| O'rniga | Bunday |
| --- | --- |
| «Bu noto'g'ri» | «Savat bo'sh bo'lsa, bu yerda nolga bo'linadi. Boshida tekshirsak-chi?» |
| «Nega bunday qilding?» | «Bu yerda sikl nega kerakligini tushunmadim, izoh qo'shib bera olasizmi?» |
| «Chalkash» | «`d` o'rniga `chegirma` desak, pastdagi formula o'zi tushunarli bo'ladi» |

Og'irligini ayting: qaysi biri **to'sqinlik qiladi**, qaysi biri shunchaki taklif. Ko'p jamoalar taklif oldiga `nit:` (mayda gap) yozadi. Yaxshi joyni ham ayting, bu xushmuomalalik emas, foydali ma'lumot: shunday davom etsin.

Kichik tuzatishni so'z bilan tushuntirish shart emas: izoh oynasidagi **Add a suggestion** tugmasi satrning tayyor yangi variantini yozish imkonini beradi, muallif uni bitta tugma bilan qabul qiladi.

## Yakuniy javob

Izohlar yig'ilgach, **Review changes** da uchtadan biri tanlanadi:

| Tanlov | Ma'nosi |
| --- | --- |
| **Comment** | Fikr bildirdim, qaror yo'q |
| **Approve** | Birlashtirish mumkin |
| **Request changes** | Aytilgan narsa tuzatilmaguncha mumkin emas |

O'qimagan narsangizni tasdiqlamang. «LGTM» (*looks good to me*) yozganingizda mas'uliyatni ham bo'lishasiz.

## Muallif tomonida

Izoh — hujum emas. Tartib:

1. Hammasini o'qib chiqing, keyin javob yozing.
2. Rozi bo'lsangiz, tuzatib, o'sha branch'ga push qiling va «tuzatildi: `a1b2c3d`» deb yozing.
3. Rozi bo'lmasangiz, sababini ayting. Ikki-uch javobdan keyin ham kelishilmasa, besh daqiqa gaplashib oling va natijani PR'ga yozib qo'ying.
4. Tayyor bo'lgach, qayta ko'rishni so'rang (**Re-request review**).

```git run
@jamoa
@ git switch -c yetkazish
@ echo "Chilonzor 1500" > yetkazish.txt
@ git add .
@ git commit -m "Yetkazib berish narxlari qo'shildi"
@ git push -u origin yetkazish
cat yetkazish.txt
sed -i 's/Chilonzor 1500/Chilonzor 15000/' yetkazish.txt
git commit -am "Chilonzor narxidagi xato tuzatildi"
git push
git log --oneline main..yetkazish
```

Ko'rib chiqish ketayotganda `--amend` va majburiy push **qilmang**: ko'rib chiquvchi «oxirgi marta ko'rganimdan beri nima o'zgardi»ni topa olmay qoladi. Alohida commit qo'shing, oxirida squash hammasini bitta qiladi.

## Commit bo'yicha o'qish

Katta PR'ni butunligicha emas, commit'ma-commit o'qish oson. Har commit bitta ish bo'lsa, bu ayniqsa qulay:

```git run
@jamoa
@ bobur git switch -c yangi-narxlar
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi yangilandi"
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur git push -u origin yangi-narxlar
git fetch
git log --reverse -p main..origin/yangi-narxlar
```

## Ko'p uchraydigan xatolar

- **Uch kun javobsiz qoldirish.** Kechikkan ko'rib chiqish butun jamoani to'xtatadi. Odatiy kelishuv: bir ish kuni ichida.
- **Faqat mayda gapni yozish.** O'nta vergul haqida izoh, asosiy xato esa o'tib ketgan.
- **PR ichida yangi vazifa so'rash.** «Shu bilan birga buni ham qilsang» emas, alohida issue.

## Xulosa

- Avval vazifa va to'g'rilik, oxirida uslub.
- `git diff main...origin/branch` PR'dagi farqni ko'rsatadi.
- Izoh: muammo, sabab, taklif. Og'irligi aytilsin.
- Muallif tuzatishni alohida commit bilan o'sha branch'ga yuboradi.

--- task
Bobur `yangi-narxlar` pull request'ini ochgan, unda to'rtta commit bor. Mijoz aytdi: choy narxi **noto'g'ri** bo'lib qolgan. Uni qaysi commit buzganini toping va o'sha commit hash'ini papkadagi `izoh.txt` fayliga yozing (faqat hash, 7 yoki undan ko'p belgi). Izohni commit qilish shart emas.
--- setup
@jamoa
@ bobur git switch -c yangi-narxlar
@ bobur sed -i 's/Osh 38000/Osh 42000/' menyu.txt
@ bobur git commit -am "Osh narxi yangilandi"
@ bobur sed -i 's/Choy 5000/Choy 50000/' menyu.txt
@ bobur echo "Norin 32000" >> menyu.txt
@ bobur git commit -am "Menyuga norin qo'shildi"
@ bobur sed -i 's/Manti 28000/Manti 30000/' menyu.txt
@ bobur git commit -am "Manti va choy narxi tekshirildi"
@ bobur echo "h1 { margin: 0; }" >> uslub.css
@ bobur git commit -am "Sarlavha oralig'i tuzatildi"
@ bobur git push -u origin yangi-narxlar
--- checks
fayl izoh.txt bor :: izoh.txt fayli hali yo'q: echo HASH > izoh.txt
hash izoh.txt server:yangi-narxlar~2 :: izoh.txt dagi hash boshqa commit'niki. Xabarga ishonmang, farqni o'qing: git log -p.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- Avval `git fetch`. Commit xabari chalg'itishi mumkin, har commit'ning farqini o'qing.
- `git log -p main..origin/yangi-narxlar -- menyu.txt` da `+Choy 50000` satrini qidiring.
--- solution
git fetch
git log --oneline main..origin/yangi-narxlar
git log -p main..origin/yangi-narxlar -- menyu.txt
git rev-parse --short origin/yangi-narxlar~2 > izoh.txt
cat izoh.txt
--- alt
git fetch
git log --format=%h -n 1 origin/yangi-narxlar~2 > izoh.txt
--- wrong
git fetch
git rev-parse --short origin/yangi-narxlar~1 > izoh.txt
-
git fetch
git rev-parse --short origin/yangi-narxlar > izoh.txt

--- task
`yetkazish` pull request'ingizga ikkita izoh keldi:

1. «Yunusobod narxi 2000 emas, `20000` bo'lishi kerak».
2. «`sinov.txt` PR'ga adashib tushib qolgan, olib tashlang».

Ikkalasini ham bajaring va o'sha PR'ga yuboring. Ko'rib chiqish ketayotgani uchun eski commit **o'zgarmasin**, tuzatish yangi commit bo'lib qo'shilsin.
--- setup
@jamoa
@ git switch -c yetkazish
@ echo "Chilonzor 15000" > yetkazish.txt
@ echo "Yunusobod 2000" >> yetkazish.txt
@ echo "salom" > sinov.txt
@ git add .
@ git commit -m "Yetkazib berish narxlari qo'shildi"
@ git push -u origin yetkazish
@ git switch main
--- checks
serverda yetkazish yetkazish.txt ~ ^Yunusobod 20000$ :: Serverdagi branch'da Yunusobod narxi hali 20000 emas.
serverda yetkazish yetkazish.txt ~ ^Chilonzor 15000$ :: Chilonzor narxi yo'qolgan yoki o'zgargan.
serverda yetkazish sinov.txt yoq :: sinov.txt hali pull request ichida.
butun yetkazish :: Eski commit almashtirib yuborilgan: ko'rib chiqish paytida amend va majburiy push qilinmaydi.
yuborilgan yetkazish :: Sizda yuborilmagan commit bor.
teng server:main BOSH:main :: Tuzatish main'ga tushib qolgan.
--- hints
- Siz hozir `main` dasiz. Avval kerakli branch'ga o'ting.
- `sed -i 's/Yunusobod 2000/Yunusobod 20000/' yetkazish.txt`, `git rm sinov.txt`, `git commit -am "..."`, `git push`.
--- solution
git switch yetkazish
sed -i 's/Yunusobod 2000/Yunusobod 20000/' yetkazish.txt
git rm sinov.txt
git commit -am "Yunusobod narxi tuzatildi, sinov fayli olib tashlandi"
git push
--- wrong
git switch yetkazish
sed -i 's/Yunusobod 2000/Yunusobod 20000/' yetkazish.txt
git rm sinov.txt
git commit -a --amend --no-edit
git push --force-with-lease
-
git switch yetkazish
sed -i 's/Yunusobod 2000/Yunusobod 20000/' yetkazish.txt
git commit -am "Narx tuzatildi"
git push
-
git switch yetkazish
sed -i 's/Yunusobod 2000/Yunusobod 20000/' yetkazish.txt
git rm sinov.txt
git commit -am "Tuzatildi"
