## add

`git add menyu.txt` dan keyin faylga yana bir satr qo'shdingiz va `git commit -m "…"` yozdingiz. Yangi satr commit'ga kiradimi?
+ Yo'q, u ishchi papkada qoladi
- Ha, chunki fayl allaqachon tanlangan edi
- Ha, lekin Git oldin ogohlantiradi
- Commit umuman bajarilmaydi
> `git add` o'sha paytdagi mazmunni oladi. Keyingi tahrir uchun yana `git add` kerak.

## add

`git status -s` da ` M uslub.css` yozilgan (chapda bo'sh joy). Bu nima?
+ Fayl o'zgargan, lekin tanlanmagan
- O'zgarish tanlangan va commit'ga tayyor
- Fayl yangi, Git uni kuzatmaydi
- Fayl o'chirilgan
> Chap ustun — index, o'ng ustun — ishchi papka.

## add

`git add -u` va `git add -A` farqi nimada?
+ `-u` yangi fayllarni qo'shmaydi
- `-u` hamma fayllarni index'dan chiqaradi
- `-A` faqat turgan papkadagi fayllarni qo'shadi
- Farqi yo'q, biri ikkinchisining eski nomi
> `-u` faqat avvaldan kuzatiladigan fayllar bilan ishlaydi.

## commit

Qaysi xabar eng yaxshi?
+ `Bo'sh savatda to'lov tugmasi yashiriladi`
- `savat.js va uslub.css fayllari o'zgartirildi`
- `Bugungi ishlar, hammasi`
- `tuzatildi`
> Xabar nima o'zgarganining ma'nosini aytadi. Fayl nomlarini Git o'zi biladi.

## commit

Papkada o'zgargan `a.txt` va yangi `b.txt` bor. `git commit -am "ish"` nimani saqlaydi?
+ Faqat `a.txt`
- Faqat `b.txt`
- Ikkalasini ham
- Hech qaysisini
> `-a` faqat kuzatiladigan fayllarni oladi. Yangi fayl uchun `git add` kerak.

## commit

Commit xabarining matn qismida (sarlavhadan keyin) nimani yozish eng foydali?
+ O'zgarish nega kerak bo'lganini
- O'zgargan satrlarning to'liq ro'yxatini, eski va yangi ko'rinishi bilan
- Commit qilingan sana va vaqtni
- Muallifning ismi va lavozimini
> Qolgani commit'ning o'zida bor. Sababini esa boshqa joydan topib bo'lmaydi.

## diff

Hamma o'zgarishni `git add .` bilan tanladingiz, keyin `git diff` yozdingiz. U bo'sh. Nega?
+ U ishchi papkani index bilan solishtiradi
- O'zgarishlar `git add` paytida yo'qolgan
- `git diff` faqat commit'dan keyin ishlaydi
- Fayllar `.gitignore` ga tushib qolgan
> Tanlanganini ko'rish uchun `git diff --staged`.

## diff

Diff'da bitta raqam o'zgargan satr qanday ko'rinadi?
+ Bitta `-` satr va bitta `+` satr
- Bitta `~` satr
- Faqat o'sha raqam `+` bilan
- Satr yonida `M` belgisi bilan
> Git satrlar bilan ishlaydi: eskisi o'chgan, yangisi qo'shilgan bo'lib chiqadi.

## log

`git log --oneline -S "chegirma"` nimani topadi?
+ «chegirma» matni paydo bo'lgan yoki yo'qolgan commit'larni
- Xabarida «chegirma» so'zi bor commit'larni
- Nomida «chegirma» bor fayllarni
- «chegirma» nomli branch'ni
> Xabardan qidirish — `--grep`, mazmundan qidirish — `-S`.

## log

Faylning ikki commit oldingi mazmunini hech narsani o'zgartirmasdan ko'rmoqchisiz. Qaysi buyruq?
+ `git show HEAD~2:menyu.txt`
- `git restore --source HEAD~2 menyu.txt`
- `git reset --hard HEAD~2`
- `git log HEAD~2 -- menyu.txt`
> `COMMIT:yo'l` faylning o'sha paytdagi mazmunini ekranga chiqaradi, papkaga tegmaydi.

## gitignore

`.env` avval commit qilingan. Uni `.gitignore` ga yozdingiz, lekin Git baribir o'zgarishini ko'rsatyapti. Nima qilasiz?
+ `git rm --cached .env` va commit
- `.gitignore` faylini qayta yaratasiz
- `git add -f .env` va commit
- `.env` nomini o'zgartirasiz
> `.gitignore` faqat kuzatilmaydigan fayllarga ta'sir qiladi. Avval kuzatuvdan chiqarish kerak.

## gitignore

Maxfiy kalit ochiq repozitoriyga yuborilgan. **Birinchi** qilinadigan ish?
+ Kalitni bekor qilib, yangisini olish
- Faylni o'chirib, yangi commit qilish
- Faylni `.gitignore` ga qo'shish
- Repozitoriyni bir kunga yopib qo'yish
> Kalit tarixda qoladi va uni allaqachon ko'chirgan bo'lishlari mumkin. Qolgan ishlar keyin.

## gitignore

`.gitignore` da ikki satr: `!muhim.log`, undan keyin `*.log`. `muhim.log` saqlanadimi?
+ Yo'q, chunki oxirgi mos qoida kuchga kiradi
- Ha, istisno har doim ustun turadi
- Ha, lekin faqat birinchi commit'da
- Git xato beradi
> Istisno umumiy qoidadan keyin yozilishi kerak.
