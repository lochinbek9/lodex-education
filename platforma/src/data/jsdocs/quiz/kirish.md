## javascript-nima
Faylning oxirgi satrida yopilmagan qavs bor. Fayl brauzerda ochilsa, nima bo'ladi?
+ Birorta satr ham bajarilmaydi
- Xatogacha bo'lgan satrlar bajariladi
- Faqat oxirgi satr o'tkazib yuboriladi
- Brauzer qavsni o'zi yopib, davom etadi
> Dvigatel avval butun faylni o'qib chiqadi. Sintaksis xatosi shu bosqichda topiladi, bajarish hali boshlanmagan bo'ladi.

## javascript-nima
Hujjatda «bu imkoniyat V8 da bor» deyilgan. U qayerda ishlaydi?
+ Chrome, Edge va Node.js'da
- Faqat Safari va Firefox'da
- Barcha brauzerlarda, chunki V8 — til standarti
- Faqat serverda, brauzerlarda V8 ishlatilmaydi
> V8 — Chrome, Edge, Opera, Node.js va Deno dvigateli. Firefox'da SpiderMonkey, Safari'da JavaScriptCore ishlaydi.

## javascript-nima
`https://a.uz` sahifasidagi skript boshqa oynada ochilgan `https://bank.uz` ma'lumotini o'qiy oladimi?
+ Yo'q, kelib chiqishi har xil
- Ha, ikkalasi ham HTTPS bo'lgani uchun
- Ha, oynani o'sha skriptning o'zi ochgan bo'lsa
- Yo'q, chunki skriptlar boshqa oyna borligini umuman bilmaydi
> Kelib chiqish protokol, domen va port birligidir. Bittasi farq qilsa, sahifa ichiga kirib bo'lmaydi.

## manbalar
TC39 taklifi 2-bosqichda turibdi. Uni ish loyihasida ishlatish kerakmi?
+ Yo'q, sintaksisi hali o'zgarishi mumkin
- Ha, 2-bosqich standartga kirganini bildiradi
- Ha, lekin faqat Node.js'da, brauzerda emas
- Yo'q, 2-bosqichdagi takliflar odatda rad etilgan bo'ladi
> 3-bosqichda taklif deyarli tugagan, 4-bosqichda standartga kiradi. Undan oldin shakli o'zgarishi mumkin.

## manbalar
Massiv metodi asl massivni o'zgartiradimi yoki yangisini qaytaradimi, MDN'da qayerdan tez bilasiz?
+ Tavsif va «Return value» qismidan
- «Browser compatibility» jadvalidan
- «Syntax» dagi parametrlar tartibidan
- Sahifa manzilidagi metod nomidan
> «Return value» nima qaytishini, tavsif esa asl massivga ta'sirini aytadi. `slice` va `splice` farqi aynan shu yerda ko'rinadi.

## muharrirlar
Loyihada bitta funksiya nomini hamma faylda birga almashtirish kerak. VS Code'da eng ishonchli yo'l qaysi?
+ Nom ustida `F2`
- `Ctrl+F` bilan joriy fayldan qidirish
- `Ctrl+/` bilan satrni izohga olish
- Fayllarni birma-bir ochib, qo'lda yozish
> `F2` nomni kod ma'nosiga qarab o'zgartiradi: xuddi shunday yozilgan, lekin boshqa o'zgaruvchi bo'lgan nomlarga tegmaydi.

## brauzer-konsoli
Konsolda `Uncaught ReferenceError: narxi is not defined at app.js:14:9` chiqdi. Bu nimani bildiradi?
+ 14-satrda e'lon qilinmagan nom ishlatilgan
- 14-satrda `narxi` ning qiymati nolga teng
- `app.js` faylida 14 ta xato bor
- `narxi` bor, lekin turi amalga mos emas
> Xabar uch narsani aytadi: turi, tavsifi va joyi (fayl, satr, ustun). Qiymat turi mos kelmasa, `TypeError` chiqar edi.

## brauzer-konsoli
Obyektni `console.log` qildingiz, keyin kod uni o'zgartirdi. Brauzer konsolida uchburchakni ochsangiz, nima ko'rinadi?
+ Ochgan paytingizdagi holat
- Chiqarilgan paytdagi holat
- Ikkala holat yonma-yon
- Obyekt yaratilgan paytdagi holat
> Konsol obyektga havola saqlaydi. O'sha lahzadagi holat kerak bo'lsa, `structuredClone(o)` ni chiqaring.
