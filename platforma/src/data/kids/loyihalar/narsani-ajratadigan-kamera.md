Siz kameraga ko'rsatilgan narsani «qog'oz» yoki «plastik» deb ajratadigan haqiqiy neyron tarmoqni o'rgatasiz. Kod yozilmaydi, lekin ishning eng muhim qismi sizda: misol yig'ish va modelni halol sinash.

## Kerak bo'ladi

- Kamerali kompyuter, internet va brauzer. Kamera bo'lmasa, telefonda olingan rasm fayllari ham bo'ladi.
- 5–6 ta qog'oz narsa va 5–6 ta plastik narsa (shisha idish emas: sinib ketadi).
- Bir xil fonli stol.

Teachable Machine xizmatidan foydalanamiz: teachablemachine.withgoogle.com. Ro'yxatdan o'tish kerak emas. Xizmat qoidasiga ko'ra, o'qitish brauzerning o'zida bajariladi va loyihani Google Drive'ga saqlamasangiz, rasmlar serverga yuborilmaydi. Sahifa ingliz tilida, kerakli tugmalar quyida yozilgan.

**Kelishuv:** kadrda faqat narsa va qo'l bo'lsin. Yuz, hujjat va uy ichi ko'rinmasin. **Upload my model** (modelni internetga joylash) tugmasini bosmang.

## 1-qadam. Sinflarni oching

1. **Get Started**, keyin **Image Project** va **Standard image model** ni tanlang.
2. **Class 1** nomini «qogoz», **Class 2** nomini «plastik» deb o'zgartiring.
3. **Add a class** bilan uchinchi sinf qo'shing va «hech narsa» deb nomlang.

Uchinchi sinf nega kerak? Usiz model bo'sh stolni ham qog'oz yoki plastik deyishga majbur: u faqat o'zi bilgan javoblardan birini tanlaydi.

## 2-qadam. Misol yig'ing

Har sinfda **Webcam** ni oching va **Hold to Record** ni bosib turib, 60 tacha rasm oling.

- Har sinfdan **2 ta narsani chetga olib qo'ying**. Ular o'quvga kirmaydi, faqat sinovda ishlatiladi.
- Narsani aylantiring, yaqinlashtiring, uzoqlashtiring.
- «Hech narsa» sinfi uchun bo'sh stol va bo'sh qo'lni oling.

## 3-qadam. O'qiting

**Train Model** ni bosing va varaqni yopmasdan kuting. So'ng o'ngdagi **Preview** oynasida natija foizlarda ko'rinadi.

## Sinaymiz

Chetga qo'yilgan narsalarni ko'rsating. Har birini uch xil holatda sinang.

| Yangi narsa | O'sha stolda | Boshqa fonda | Chiroq o'chiq |
| --- | --- | --- | --- |
| 1-qog'oz | | | |
| 2-qog'oz | | | |
| 1-plastik | | | |
| 2-plastik | | | |

Katakka model javobini va foizini yozing. Har ustun uchun aniqlikni alohida hisoblang.

## O'ylab ko'ring

1. Qaysi ustunda xato ko'p? Bu model haqida nimani aytadi?
2. Model noto'g'ri javobni ham 90% ishonch bilan aytdimi? Unda foizga qanday qarash kerak?
3. Ikki sinfni ikki xil fonda suratga olgan bo'lsangiz, model nimani o'rgangan bo'lishi mumkin: narsanimi yoki fonni?

## Davom ettiring

- **Tajriba.** Ataylab yomon model yarating: qog'ozni faqat oq stolda, plastikni faqat qora stolda oling. Keyin joyini almashtirib ko'rsating.
- **Tuzatish.** Eng ko'p xato chiqqan holatdan yana 30 ta rasm qo'shib, qayta o'qiting. Sinov jadvalini takrorlang va ikki natijani yonma-yon qo'ying.
- **Saqlash.** Loyihani keyin davom ettirmoqchi bo'lsangiz, yuqoridagi menyudan **Download project as file** ni tanlang: fayl kompyuteringizda qoladi.

## O'qituvchiga

- **Kutiladigan natija.** Aniq foizni oldindan aytib bo'lmaydi: u kamera, narsa va yorug'likka bog'liq. Odatda o'sha stolda natija yaxshi, fon almashganda pasayadi. Pasaymasa ham, bu natija: sababini muhokama qiling.
- **3-savolga.** Model bizga nimani tanigani haqida hisobot bermaydi. Fonni o'rganib qolganini faqat fonni almashtirib bilish mumkin.
- **Internet yoki kamera yetmasa.** Bitta kompyuterda ekran orqali ishlang: bir guruh misol yig'adi, ikkinchisi sinaydi, uchinchisi jadval yuritadi.
- **Yosh va rozilik.** Xizmat Google'niki. Darsdan oldin maktabingiz qoidasi va ota-onalar roziligini hal qiling. O'quvchi yuzini suratga olish kerak emas.
- **Baholash.** Model aniqligi uchun emas, sinov jadvali va xulosa uchun ball qo'ying.
