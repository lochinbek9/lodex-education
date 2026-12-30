## git-nima

Commit nima?
+ Kuzatilayotgan hamma fayllarning shu paytdagi surati, muallifi va xabari
- Oxirgi o'zgargan satrlar ro'yxati, o'zgarmagan fayllar unda umuman qatnashmaydi
- Serverga yuborilgan fayllar to'plami
- Loyihaning arxivga olingan `.zip` nusxasi
> Commit — to'liq surat va oldingi commit'ga havola. Farqni Git ikki suratni solishtirib hisoblaydi.

## git-nima

Internet uzildi. Quyidagilardan qaysi birini Git bilan **qilib bo'lmaydi**?
+ GitHub'dagi yangi commit'larni olish
- Yangi commit qilish
- Tarixni o'qish
- Kechagi holatga qaytish
> Butun tarix kompyuteringizda turadi. Internet faqat server bilan almashish uchun kerak.

## git-nima

Commit hash'i nimaga bog'liq?
+ Fayllar, xabar, muallif, vaqt va ota commit'ga
- Faqat commit xabarining matniga
- Kompyuterning ichki raqamiga
- Tasodifiy son, hech nimaga bog'liq emas
> Shuning uchun commit'dagi bitta harf o'zgarsa ham, hash butunlay boshqa bo'ladi.

## ornatish

`git commit` javobida `Please tell me who you are` chiqdi. Nima qilish kerak?
+ `user.name` va `user.email` ni sozlash
- GitHub hisobining parolini kiritish
- Git'ni o'chirib, qaytadan o'rnatish
- Repozitoriyni `git init` bilan qaytadan ochish
> Bu parol emas, commit'ga yoziladigan imzo. Bir marta `--global` bilan sozlanadi.

## ornatish

Global email shaxsiy, bitta ish loyihasida esa boshqa email kerak. To'g'ri yo'l?
+ Ish loyihasi ichida `git config user.email` ni belgisiz yozish
- Har commit'dan oldin global emailni almashtirib turish
- Ish loyihasi uchun kompyuterda alohida foydalanuvchi ochish
- `git config --system user.email` yozish
> Belgisiz sozlama faqat shu repozitoriyga yoziladi va globaldan ustun turadi.

## terminal

`echo "salom" > matn.txt` bajarildi, faylda oldin 100 satr bor edi. Endi nima bo'ldi?
+ Faylda faqat bitta satr qoldi
- Faylga 101-satr qo'shildi
- Fayl borligi uchun xato chiqdi
- Terminal davom etishga ruxsat so'radi
> `>` ustidan yozadi va ogohlantirmaydi. Oxiriga qo'shish uchun `>>`.

## terminal

`No such file or directory` xatosi chiqdi. Birinchi navbatda nimani tekshirasiz?
+ `pwd` va `ls` bilan qayerda ekanimni
- Internet ulanishini
- Git versiyasini
- Diskda bo'sh joy qolganini
> Bu xatoning ikki sababi bor: imlo yoki boshqa papkada turganingiz.

## terminal

`cd ../css` nimani bildiradi?
+ Bir pog'ona yuqoriga chiqib, u yerdagi `css` papkasiga kirish
- Uy papkasidagi `css` ga kirish
- `css` papkasidan chiqish
- Ikki pog'ona yuqoriga chiqish
> `..` — yuqoridagi papka. Bu nisbiy manzil: turgan joyingizdan hisoblanadi.

## birinchi-repozitoriy

`git init` nima qiladi?
+ Papka ichida `.git` papkasini yaratadi
- Papkadagi hamma fayllarni birinchi commit'ga saqlaydi
- GitHub'da yangi repozitoriy ochadi
- Fayllarni maxsus `git` papkasiga ko'chiradi
> Fayllarga tegmaydi, commit ham qilmaydi. Tarix `.git` ichida yig'iladi.

## birinchi-repozitoriy

Papkadagi `.git` ni o'chirib yubordingiz. Natija?
+ Fayllar qoladi, tarix yo'qoladi
- Fayllar ham, tarix ham yo'qoladi
- Hech narsa o'zgarmaydi
- Git keyingi commit'da uni tiklaydi
> Butun tarix shu papkada edi. Serverda nusxasi bo'lsa, o'sha yerdan qaytarib olinadi.

## birinchi-repozitoriy

`git status` da `Untracked files: reja.txt` turibdi. Bu nima degani?
+ Fayl yangi, Git uni hali kuzatmaydi
- Fayl buzilgan va uni tiklash kerak
- Fayl `.gitignore` ro'yxatida turibdi
- Fayl oxirgi commit'dan keyin o'chirilgan
> Commit'ga kirishi uchun `git add reja.txt` kerak.
