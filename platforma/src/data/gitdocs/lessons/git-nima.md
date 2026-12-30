Diplom ishi yoki shartnoma ustida ishlaganda papkada shunday fayllar paydo bo'ladi: `hisobot.docx`, `hisobot2.docx`, `hisobot_oxirgi.docx`, `hisobot_oxirgi_rostdan.docx`. Qaysi biri kerakli? Ikkinchisida nima bor edi? Nega o'zgartirilgan? Javob yo'q.

Dasturda bunday fayllar yuzlab, ular ustida bir necha kishi bir vaqtda ishlaydi. **Git** shu muammoni hal qiladi: loyihaning har bir saqlangan holatini, uni kim, qachon va nega o'zgartirganini eslab qoladi.

## Git nima qiladi

Git — **versiyalarni boshqarish tizimi** (*version control system*). U papkangizni kuzatadi va siz aytgan paytda uning suratini oladi. Shu surat **commit** deyiladi. Commit'lar zanjiri — loyiha **tarixi**.

Tarix bo'lsa, quyidagilar mumkin bo'ladi:

- **Orqaga qaytish.** Kecha ishlayotgan narsa bugun buzildi. Kechagi holatni bir buyruq bilan qaytarasiz.
- **Sababini bilish.** Bu satr nega bunday yozilgan? Uni qo'shgan commit'ni ochib, xabarini o'qiysiz.
- **Bemalol sinash.** Yangi g'oyani alohida shoxda (*branch*) sinaysiz. Chiqmasa, tashlab yuborasiz, asosiy kodga ta'sir qilmaydi.
- **Birga ishlash.** Ikki kishi bitta loyihani o'zgartirsa, Git ishlarini birlashtiradi. Bir joyni ikkalasi har xil o'zgartirgan bo'lsa, buni ko'rsatadi.

## Tarix qanday ko'rinadi

Quyida tayyor loyiha bor: kichik oshxona sayti. «Birinchi buyruq» tugmasini bosing, keyin yana davom eting. Pastda uning tarixi chizma bo'lib ko'rinadi.

```git run
@sayt
git log --oneline
git show HEAD~1
```

`git log` commit'lar ro'yxatini chiqardi: chapda har birining **raqami** (hash), o'ngda **xabari**. `git show` esa bitta commit'da nima o'zgarganini ko'rsatdi: `-` bilan boshlangan qizil satr o'chgan, `+` bilan boshlangan yashil satr qo'shilgan. Osh narxi 35 000 dan 38 000 ga o'zgargan, kim va qachon o'zgartirgani ham yozilgan.

Terminalga o'zingiz ham buyruq yozishingiz mumkin. Biror narsani buzib qo'ysangiz, «Boshidan» tugmasi hammasini qaytaradi. Bu mashg'ulot kompyuteringizdagi fayllarga tegmaydi.

## Commit ichida nima bor

| Qism | Ma'nosi | Misol |
| --- | --- | --- |
| Surat | Kuzatilayotgan **hamma** fayllarning shu paytdagi holati | `index.html`, `menyu.txt`, `uslub.css` |
| Muallif va vaqt | Kim va qachon | Aziza Karimova, 11-yanvar |
| Xabar | Nima va nega o'zgargan | «Osh narxi yangilandi» |
| Ota commit | Oldingi holatga havola | oldingi commit'ning hash'i |

Bu ro'yxatda ikki narsa muhim.

**Commit — farq emas, to'liq surat.** `git show` farqni ko'rsatdi, lekin uni saqlangan ikki suratni solishtirib, o'sha paytda hisobladi. O'zgarmagan fayl ikkinchi marta saqlanmaydi, shuning uchun mingta commit ham kam joy oladi.

**Hash — commit mazmunidan hisoblanadi.** `40` ta belgidan iborat bu raqam commit'dagi fayllar, xabar, muallif, vaqt va ota commit'ga bog'liq. Bitta harf o'zgarsa ham, hash butunlay boshqacha chiqadi. Demak, eski commit'ni hech kimga sezdirmay o'zgartirib bo'lmaydi. Kundalik ishda dastlabki 7 ta belgi yetarli.

## Git va GitHub — bir narsa emas

Ko'p adashtiriladigan joy:

| | Git | GitHub |
| --- | --- | --- |
| Bu nima | Kompyuteringizdagi dastur | Internetdagi sayt (xizmat) |
| Vazifasi | Tarixni saqlaydi | Tarix nusxasini serverda saqlaydi, jamoaga ishlash uchun joy beradi |
| Internet | Kerak emas | Kerak |
| Muqobili | Mercurial, Subversion | GitLab, Bitbucket |

Git — **taqsimlangan** (*distributed*) tizim: loyihaning butun tarixi har bir ishtirokchining kompyuterida to'liq turadi. Internetsiz ham commit qilasiz, tarixni o'qiysiz, orqaga qaytasiz. GitHub faqat almashish uchun kerak. U alohida bo'limda o'rganiladi.

Git'ni 2005-yilda Linus Torvalds Linux yadrosi ustida ishlash uchun yozgan. Hozir dasturchi vakansiyalarining deyarli hammasida Git talab qilinadi yoki so'zsiz bilasiz deb hisoblanadi.

## Git nimaga yaramaydi

Git **matnli** fayllar uchun yaratilgan: kod, sozlama, Markdown, CSV. Ularda qaysi satr o'zgarganini ko'rsata oladi. Rasm, video, `.docx` va `.xlsx` ni ham saqlaydi, lekin ichidagi farqni ko'rsatmaydi. Katta fayllar esa repozitoriyni og'irlashtiradi.

Git zaxira nusxa (*backup*) ham emas. Tarix loyiha papkasining ichida turadi: disk buzilsa, u ham yo'qoladi. Shuning uchun nusxasi serverda ham saqlanadi.

## Ko'p uchraydigan xatolar

- **«Git o'zi saqlab boradi» deb o'ylash.** Yo'q. Siz commit qilmaguningizcha tarixda hech narsa paydo bo'lmaydi.
- **Bir haftalik ishni bitta commit'ga solish.** Bunday suratdan keraklisini ajratib olib bo'lmaydi.
- **«GitHub'siz Git ishlamaydi» deb o'ylash.** Bu bo'limdagi hamma narsa internetsiz bajariladi.

## Xulosa

- Git loyihaning saqlangan holatlarini tarix qilib yig'adi.
- Commit — hamma fayllarning surati, muallifi, vaqti, xabari va oldingi commit'ga havola.
- Hash commit mazmunidan hisoblanadi va uning raqami bo'lib xizmat qiladi.
- Git — kompyuteringizdagi dastur, GitHub — tarix nusxasi turadigan sayt.

--- task
Birinchi commit'ingiz. Siz tayyor oshxona saytining papkasidasiz. Menyuga yangi taom qo'shing va o'zgarishni tarixga saqlang. Uchta buyruqni ketma-ket yozing:

```git
echo "Lag'mon 30000" >> menyu.txt
git add menyu.txt
git commit -m "Menyuga lag'mon qo'shildi"
```

Birinchisi `menyu.txt` oxiriga satr qo'shadi, ikkinchisi uni saqlashga tanlaydi, uchinchisi suratni tarixga yozadi. Har buyruqdan keyin pastdagi uch ustunga qarang: o'zgarish birinchisidan uchinchisiga ko'chib boradi.
--- setup
@sayt
--- checks
fayl menyu.txt ~ ^lag.?mon :: menyu.txt da lag'mon yo'q. echo buyrug'ini yozing, >> belgisi ikkita bo'lsin.
fayl menyu.txt ~ ^osh :: Menyuning eski satrlari o'chib ketgan: bitta > faylni boshidan yozadi. «Boshidan» tugmasini bosib, >> bilan qayta urinib ko'ring.
yangi >=1 :: Yangi commit yo'q. git add va git commit buyruqlarini bajaring.
head menyu.txt ~ ^lag.?mon :: Commit bor, lekin unda lag'mon yo'q. git add menyu.txt qilib, yana commit qiling.
toza :: Saqlanmagan o'zgarish qoldi. git status nimani ko'rsatyapti?
--- hints
- Buyruqlarni bittalab yozing, har biridan keyin Enter bosing.
- Oxirgi buyruqdan keyin terminalda "1 file changed, 1 insertion(+)" chiqishi kerak.
--- solution
echo "Lag'mon 30000" >> menyu.txt
git add menyu.txt
git commit -m "Menyuga lag'mon qo'shildi"
--- alt
nano menyu.txt
| Osh 38000
| Manti 28000
| Choy 5000
| Lag'mon 30000
git commit -am "Yangi taom"
--- wrong
echo "Lag'mon 30000" > menyu.txt
git commit -am "Yangi taom"
-
echo "Lag'mon 30000" >> menyu.txt
git add menyu.txt
