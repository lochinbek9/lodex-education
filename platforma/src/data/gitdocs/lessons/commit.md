Commit qilish oson, **yaxshi** commit qilish — mahorat. Yarim yildan keyin `git log` ni ochgan odam (ko'pincha o'zingiz) undan «nima bo'lgan va nega» degan savolga javob izlaydi. `tuzatildi`, `yana`, `asdf` degan xabarlar javob bermaydi.

## Bitta commit — bitta ish

Yaxshi commit bitta tugallangan o'zgarishdan iborat: bitta xato tuzatildi, bitta imkoniyat qo'shildi. Buning foydasi amaliy:

- **bekor qilish oson**: keraksiz o'zgarish yolg'iz o'zi qaytariladi, yonidagi foydalisi qoladi;
- **tekshirish oson**: hamkasbingiz 20 satrni diqqat bilan o'qiydi, 2000 satrni varaqlab o'tadi;
- **xatoni topish oson**: qaysi commit'dan keyin buzilgani darrov ko'rinadi.

O'zingizni tekshirish usuli: xabarda «va» so'zi kerak bo'lib qolsa, bular ehtimol ikki commit. «Kirish formasi tuzatildi **va** ranglar almashtirildi» — ikki ish.

Aksi ham bor: yarim qolgan ishni commit qilmang. Commit'dan keyin loyiha ishlab turishi kerak.

## Xabar qanday yoziladi

```
Savatda chegirma ikki marta hisoblanmaydi

Kupon va aksiya birga ishlatilganda chegirma ikki
marta ayirilardi. Endi faqat kattasi olinadi.

Kelishilgan qoida: buxgalteriya xati, 12-mart.
```

- **Birinchi satr — sarlavha**: nima o'zgargani, 50 belgi atrofida, oxirida nuqtasiz. Ro'yxatlarda faqat shu ko'rinadi.
- **Bo'sh satr** — sarlavhani matndan ajratadi. U bo'lmasa, Git hammasini sarlavha deb o'qiydi.
- **Matn** (kerak bo'lsa) — **nega** shunday qilingani. Nima o'zgarganini diff o'zi ko'rsatadi, sababini hech qayerdan topib bo'lmaydi. Satrlar 72 belgi atrofida bo'linadi.

| Yomon | Yaxshi |
| --- | --- |
| `tuzatildi` | `Telefon raqamida +998 qabul qilinadi` |
| `index.html o'zgardi` | `Bosh sahifaga ish vaqti qo'shildi` |
| `bug` | `Bo'sh savatda to'lov tugmasi yashiriladi` |
| `ish` | `Buyurtmalar ro'yxati sana bo'yicha saralanadi` |

Til haqida: o'zbek jamoada o'zbekcha yozsangiz bo'ladi, xalqaro jamoada ingliz tilida, buyruq maylida yoziladi: `Add opening hours to home page`. Loyihaga qo'shilganda avval `git log` ni o'qing va o'sha uslubni davom ettiring.

## Ikki qatorli xabar terminalda

Ikki marta `-m` yozsangiz, birinchisi sarlavha, ikkinchisi matn bo'ladi:

```git run
@sayt
echo "<p>Yakshanba dam olish kuni</p>" >> index.html
git commit -a -m "Ish vaqtiga dam olish kuni qo'shildi" -m "Mijozlar yakshanba kuni kelib, yopiq eshikka duch kelyapti."
git log -1
git log --oneline -2
```

`-m` siz yozilsa, Git muharrir ochadi. Uzun xabar uchun bu qulayroq:

```git run
@sayt
echo "Lag'mon 30000" >> menyu.txt
git add menyu.txt
git commit
| Menyuga lag'mon qo'shildi
|
| Oshpaz yangi taomni dushanbadan boshlab tayyorlaydi.
git log -1
```

O'zingiz yozib ko'rganda matn oynasi ochiladi. Xabarni bo'sh qoldirsangiz, commit **bekor bo'ladi**: bu fikrdan qaytishning ham yo'li.

## commit -a

`git commit -a` **avvaldan kuzatiladigan** hamma o'zgargan faylni o'zi tanlab, commit qiladi. `-am` — `-a` va `-m` birga.

```git run
@sayt
echo "Somsa 8000" >> menyu.txt
echo "Yangi fayl" > aloqa.txt
git commit -am "Menyuga somsa qo'shildi"
git status -s
```

`aloqa.txt` kirmadi: `-a` yangi fayllarni **ko'rmaydi**. Kichik, bitta mavzudagi o'zgarish uchun `-am` qulay. Bir necha ish aralashgan bo'lsa, fayllarni o'zingiz tanlang.

## Conventional Commits

Ko'p jamoada xabar kelishilgan qolipda yoziladi:

```
feat: savatga kupon maydoni qo'shildi
fix: bo'sh savatda to'lov tugmasi yashirildi
docs: README ga o'rnatish tartibi yozildi
```

| Boshi | Ma'nosi |
| --- | --- |
| `feat` | yangi imkoniyat |
| `fix` | xato tuzatildi |
| `docs` | faqat hujjat |
| `style` | ko'rinish: bo'sh joy, nuqtali vergul |
| `refactor` | ish o'zgarmadi, kod qayta yozildi |
| `test` | testlar |
| `chore` | yordamchi ish: kutubxona, sozlama |

Undan keyin qavsda joyi yozilishi mumkin: `fix(savat): …`. Bunday tarixdan o'zgarishlar ro'yxatini dastur o'zi tuza oladi. Bu Git qoidasi emas, jamoalar kelishuvi. Loyihada bo'lsa, rioya qilasiz.

## Commit'dan oldin

1. `git status` — nima o'zgargan, begona fayl yo'qmi?
2. `git diff` — har satrni o'zim yozganmanmi, sinov uchun yozilgan `console.log` qolib ketmaganmi?
3. Dastur ishlayaptimi, testlar o'tyaptimi?
4. `git add`, `git commit`.

Qanchalik tez-tez? Kuniga bir necha marta: har kichik, tugallangan ishdan keyin. Commit bepul, kam bo'lgani ko'proq muammo.

## Ko'p uchraydigan xatolar

- **Xabarda fayl nomini takrorlash.** Qaysi fayl o'zgarganini Git o'zi biladi. Siz ma'nosini yozing.
- **«Keyin yozaman» deb qoldirish.** Sababini ertaga eslash qiyin bo'ladi.
- **Qo'shtirnoqni unutish.** `git commit -m Menyu yangilandi` da `yangilandi` fayl nomi deb tushuniladi.
- **Bir haftalik ishni juma kuni bitta commit qilish.** Bunday tarixdan na sabab topiladi, na bir qismini qaytarib bo'ladi.

## Xulosa

- Bitta commit — bitta tugallangan ish.
- Sarlavha nima o'zgarganini, matn nega o'zgarganini aytadi. Orasida bo'sh satr.
- `-am` faqat kuzatiladigan fayllarni oladi, yangilarini emas.
- Commit'dan oldin `git status` va `git diff`.

--- task
`index.html` ga telefon raqami tuzatilgan holda yozilgan va hali saqlanmagan. Uni **sarlavha va izohli** xabar bilan commit qiling:

- sarlavha: `Telefon raqami tuzatildi`;
- alohida abzasda: nega o'zgargani, o'z so'zlaringiz bilan (masalan, eski raqam ishlamayotgani).
--- setup
@sayt
@ nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 10:00 dan 22:00 gacha</p>
| <p>Tel: 71 200 11 22</p>
--- checks
yangi =1 :: Bitta yangi commit bo'lishi kerak.
head index.html ~ 200 11 22 :: Commit'da yangi raqam yo'q. index.html tanlanganmi?
xabar HEAD ~ ^Telefon raqami tuzatildi$ :: Sarlavha aynan shunday bo'lsin: Telefon raqami tuzatildi.
xabar HEAD ~ ^Telefon raqami tuzatildi\n\n\S.{9,} :: Izoh yo'q yoki sarlavhadan bo'sh satr bilan ajratilmagan. Ikkinchi -m yordam beradi.
toza :: Saqlanmagan o'zgarish qoldi.
--- hints
- `git commit -a -m "sarlavha" -m "izoh"`.
- Yoki `git commit -a` yozing: ochilgan oynada sarlavha, bo'sh satr va izohni yozib, saqlang.
--- solution
git diff
git commit -a -m "Telefon raqami tuzatildi" -m "Eski raqam o'chirilgan, mijozlar qo'ng'iroq qila olmayapti."
git log -1
--- alt
git add index.html
git commit
| Telefon raqami tuzatildi
|
| Eski raqam ishlamay qo'ygan edi.
--- wrong
git commit -am "Telefon raqami tuzatildi"
-
git commit -am "Telefon raqami tuzatildi. Eski raqam ishlamaydi."

--- task
Bir necha soat ishladingiz va uch xil o'zgarish yig'ilib qoldi:

- `menyu.txt` — yangi taom;
- `uslub.css` — yangi rang;
- `aloqa.html` — yangi sahifa.

Uchta alohida commit qiling, tartibi muhim emas. Har birining xabari kamida 10 belgidan iborat va bir-biridan farqli bo'lsin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ echo "h1 { color: teal; }" > uslub.css
@ echo "<h1>Aloqa</h1>" > aloqa.html
--- checks
yangi =3 :: Aynan uchta yangi commit bo'lishi kerak.
toza :: Saqlanmagan o'zgarish qoldi.
head menyu.txt ~ norin :: Menyudagi o'zgarish yo'qolib qolgan.
head uslub.css ~ teal :: Uslubdagi o'zgarish yo'qolib qolgan.
head aloqa.html ~ aloqa :: aloqa.html tarixda yo'q.
bitta 3 :: Har commit'da bittadan fayl o'zgarishi kerak: hozir kamida bittasida boshqacha.
xabar HEAD ~ ^.{10} :: Oxirgi xabar juda qisqa.
xabar HEAD~1 ~ ^.{10} :: Ikkinchi xabar juda qisqa.
xabar HEAD~2 ~ ^.{10} :: Birinchi xabar juda qisqa.
harxil 3 :: Xabarlar bir xil, har biri o'z ishini aytsin.
--- hints
- Har safar bitta faylni nomi bilan tanlang: `git add menyu.txt`.
- `-am` ikkita o'zgargan faylni birga olib ketadi, bu yerda to'g'ri kelmaydi.
--- solution
git add menyu.txt
git commit -m "Menyuga norin qo'shildi"
git add uslub.css
git commit -m "Sarlavha rangi o'zgartirildi"
git add aloqa.html
git commit -m "Aloqa sahifasi ochildi"
--- wrong
git add menyu.txt uslub.css
git commit -m "Menyu va uslub o'zgardi"
git add aloqa.html
git commit -m "Aloqa sahifasi ochildi"
-
git add menyu.txt
git commit -m "o'zgarish"
git add uslub.css
git commit -m "o'zgarish"
git add aloqa.html
git commit -m "o'zgarish"
-
git add menyu.txt
git commit -m "O'zgarish kiritildi"
git add uslub.css
git commit -m "O'zgarish kiritildi"
git add aloqa.html
git commit -m "O'zgarish kiritildi"
