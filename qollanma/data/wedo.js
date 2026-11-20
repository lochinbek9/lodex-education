// LEGO WeDo 2.0 bo'yicha mentorlar uchun o'zbekcha spravochnik (sahifa: #/wedo).
// Matnlar o'zimiz yozgan; LEGO hujjatlaridan nusxa emas. Rasmiy hujjatlarga havolalar "Resurslar" bo'limida.
//   Bo'lim turlari:
//     cards — mavzu kartochkalari  { e, h, p, q?, a? }
//     box   — sarlavha + ro'yxat   { h, list: [...] }
//     steps — raqamli qadamlar     { h, steps: [...] }
//     blocks — blok jadvali        { h, rows: [{ b: "g:Blok nomi", d: "tushuntirish" }] }
//              rang kodi: y — boshlash, o — kutish/takrorlash/datchik, g — motor va chiroq, r — ekran va tovush
//     faq   — muammo → yechim      { h, items: [{ q, a: [...] }] }
//     check — belgilanadigan ro'yxat { h, id, list: [...] }  (belgilar brauzerda saqlanadi)
//     links — tashqi hujjatlar     { h, items: [{ t: nomi, d: tavsif, url, note? }] }
//   Matnda `blok nomi` yozilsa, blok ko'rinishida chiqadi.
window.QOLLANMA.wedo = {
  title: "LEGO WeDo 2.0 spravochnigi",
  intro: "Mentorlar uchun qisqa qo'llanma: to'plamdagi qismlar, Smarthub'ni ulash, dastur bloklari, Scratch bilan ishlash, tez-tez uchraydigan muammolar va darsni tashkil etish.",
  tabs: [
    {
      id: "jihozlar", icon: "🧱", title: "Jihozlar",
      parts: [
        {
          k: "cards", cards: [
            { e: "🟦", h: "Smarthub — robotning «miyasi»", p: "Dasturni planshet yoki kompyuterdan simsiz (Bluetooth) oladi va motor hamda datchiklarga yetkazadi. Unda 2 ta port (motor yoki datchik ulanadi), yashil yoqish tugmasi va rangli chiroq bor. Ikki dona AA batareya yoki maxsus akkumulyator bilan ishlaydi.", q: "Nega Smarthub'ga sim bilan kompyuter ulanmaydi?", a: "U kompyuter bilan faqat Bluetooth orqali bog'lanadi; simli ulanish yo'q." },
            { e: "⚙️", h: "O'rta motor", p: "Ikki tomonga aylanadi, quvvatini dasturda o'zgartirish mumkin. G'ildirak, parrak, qo'l yoki tishli g'ildiraklarni harakatga keltiradi. Smarthub'ning istalgan portiga ulanadi.", q: "Motor teskari aylanayotgan bo'lsa nima qilinadi?", a: "Dasturda yo'nalishni almashtirish kerak — `Motor u tomonga` blokini ishlatish." },
            { e: "👀", h: "Harakat datchigi", p: "Oldidagi narsagacha bo'lgan masofa o'zgarishini sezadi: narsa yaqinlashdi, uzoqlashdi yoki masofa o'zgardi. Taxminan 15 sm gacha bo'lgan masofada yaxshi ishlaydi.", q: "Datchik 1 metrdagi devorni sezadimi?", a: "Yo'q — u yaqin masofa uchun. Narsa datchikka yaqinroq bo'lishi kerak." },
            { e: "↗️", h: "Egilish datchigi", p: "Qaysi tomonga qiyshayganini sezadi: oldinga, orqaga, chapga, o'ngga, egilmagan holat yoki istalgan tomonga silkinish. Boshqaruv pulti yoki «aqlli» model yasashda qo'l keladi.", q: "Egilish datchigini qayerga o'rnatish kerak?", a: "O'quvchi qo'lda ushlab qiyshaytiradigan yoki model bilan birga egiladigan joyga." },
            { e: "🧩", h: "Mexanik detallar", p: "G'isht va plastinalar — modelning tanasi. O'q va vtulka — aylanadigan qismlar. Tishli g'ildirak, shkiv, tasma va chervyak — harakatni uzatadi va tezlik/kuchni o'zgartiradi. To'plamda jami 280 ga yaqin detal bor.", q: "Tasma tishli g'ildirakdan nimasi bilan farq qiladi?", a: "Tasma sirpanishi mumkin — yuk og'ir bo'lsa model sinmaydi; tishli g'ildirak esa aniq va kuchli uzatadi." },
          ],
        },
        {
          k: "box", h: "Batareya bo'yicha qoidalar", list: [
            "Smarthub ikki dona AA (LR6) batareya yoki maxsus WeDo 2.0 akkumulyatori bilan ishlaydi.",
            "Yangi va eski batareyani aralashtirib qo'ymang — eski batareya tezroq tugaydi va oqishi mumkin.",
            "Dars tugagach Smarthub'ni o'chiring: yoqilgan holda qolsa, batareya ertasi kungacha tugab qolishi mumkin.",
            "Uzoq dam olish (ta'til) oldidan batareyalarni chiqarib qo'ying.",
            "Akkumulyatorlar ishlatilsa, ularni darsdan bir kun oldin quvvatlang va zaxira AA batareya ham tayyor turing.",
          ],
        },
      ],
    },
    {
      id: "ulash", icon: "📶", title: "Ulash",
      parts: [
        {
          k: "steps", h: "Smarthub'ni WeDo 2.0 ilovasiga ulash", steps: [
            "Qurilmada (planshet yoki kompyuter) Bluetooth yoqilganini tekshiring.",
            "WeDo 2.0 ilovasini oching va istalgan loyihani yoki bo'sh dasturni oching.",
            "Ulanish oynasini oching (ekrandagi ulanish belgisi).",
            "Smarthub'dagi yashil tugmani bosing — chiroq oq rangda miltillaydi, ya'ni Smarthub ulanishni kutyapti.",
            "Ro'yxatda paydo bo'lgan Smarthub'ni tanlang. Ulanganda chirog'i miltillashdan to'xtaydi va doimiy yonadi.",
            "Motor yoki datchikni Smarthub portiga ulang — ilova ularni o'zi aniqlaydi.",
          ],
        },
        {
          k: "box", h: "Sinfda ko'p Smarthub bo'lsa", list: [
            "Har bir Smarthub'ga ilovada nom bering (masalan, «Guruh-3») va xuddi shu raqamli stiker yopishtiring — guruhlar bir-birining robotiga ulanib qolmaydi.",
            "Har bir qurilma faqat o'z guruhining Smarthub'iga ulanadi; ulanishdan oldin nomini tekshirtiring.",
            "Bir vaqtda hamma birdan ulanmasin: guruhlarni navbat bilan ulash xatolarni kamaytiradi.",
            "Ilova Smarthub dasturini yangilashni taklif qilsa, buni darsdan oldin, mentor o'zi bajarsin — yangilash vaqtida Smarthub'ni o'chirmang.",
          ],
        },
        {
          k: "box", h: "Qaysi qurilmalarda ishlaydi", list: [
            "WeDo 2.0 ilovasi: planshetlar va kompyuterlar uchun (ilova do'koni yoki LEGO Education saytidan yuklanadi).",
            "Scratch 3.0: WeDo 2.0 kengaytmasi orqali, kompyuterda Scratch Link dasturi bilan («Scratch bilan» bo'limiga qarang).",
            "Qurilmada Bluetooth 4.0 (Bluetooth Low Energy) bo'lishi shart. Eski kompyuterlarda tashqi Bluetooth adapter kerak bo'lishi mumkin.",
          ],
        },
      ],
    },
    {
      id: "bloklar", icon: "🧩", title: "Bloklar",
      parts: [
        {
          k: "box", h: "Dastur qanday o'qiladi", list: [
            "WeDo 2.0 dasturi chapdan o'ngga, blokma-blok bajariladi.",
            "Har bir dastur `Boshlash` blokidan boshlanadi; unga ulanmagan bloklar bajarilmaydi.",
            "Bloklar rangi bo'yicha guruhlangan: sariq — boshlash, to'q sariq — kutish va takrorlash, yashil — motor va chiroq, qizil — ekran va tovush.",
            "Ekrandagi bloklar nomi ilova tiliga bog'liq; quyida ularning vazifasi o'zbekcha tushuntirilgan.",
          ],
        },
        {
          k: "blocks", h: "Asosiy bloklar", rows: [
            { b: "y:Boshlash", d: "Dasturni ishga tushiradi. Bir loyihada bir nechta boshlash bloki bo'lishi mumkin — ular parallel ishlaydi." },
            { b: "y:Tugma bosilganda", d: "Klaviaturadagi tanlangan tugma bosilganda dasturni boshlaydi — robotni qo'lda boshqarish uchun qulay." },
            { b: "o:Kutish", d: "Belgilangan vaqt yoki datchikdan signal kelguncha kutadi (masalan, narsa yaqinlashguncha)." },
            { b: "o:Takrorlash", d: "Ichidagi bloklarni cheksiz, belgilangan marta yoki datchik signaligacha takrorlaydi." },
            { b: "g:Motor shu tomonga", d: "Motor aylanish yo'nalishini belgilaydi (soat strelkasi bo'yicha)." },
            { b: "g:Motor u tomonga", d: "Teskari yo'nalish — model orqaga yursin yoki boshqa tomonga aylansin desak." },
            { b: "g:Motor quvvati", d: "Aylanish tezligi. Kichik qiymat — sekin va aniq, katta qiymat — tez." },
            { b: "g:Motor … soniya", d: "Motorni belgilangan vaqt aylantirib, keyin o'zi to'xtatadi." },
            { b: "g:Motorni to'xtatish", d: "Motorni darhol to'xtatadi." },
            { b: "g:Chiroq", d: "Smarthub chirog'i rangini o'zgartiradi — signal yoki «svetofor» loyihalari uchun." },
            { b: "r:Tovush", d: "Qurilmada tovush chaladi; o'quvchilar o'z ovozini yozib olishi ham mumkin." },
            { b: "r:Ekran", d: "Ilova ekranida rasm, matn yoki son ko'rsatadi; hisoblagich yasash uchun qo'shish/ayirish bloklari bilan ishlatiladi." },
            { b: "o:Datchik qiymati", d: "Harakat yoki egilish datchigi holatini kutish va shartlarda ishlatish uchun." },
          ],
        },
        {
          k: "cards", cards: [
            { e: "💡", h: "Tushuntirish uchun o'xshatish", p: "Dastur — oshpaz retsepti: qadamlar tartib bilan bajariladi. `Takrorlash` — «qorishtirishni 5 marta qaytar», `Kutish` — «suv qaynaguncha kut».", q: "Agar `Kutish` blokini olib tashlasak nima bo'ladi?", a: "Robot keyingi buyruqqa darhol o'tadi — harakatlar juda tez yoki bir-biriga qo'shilib ketadi." },
          ],
        },
      ],
    },
    {
      id: "scratch", icon: "🐱", title: "Scratch bilan",
      parts: [
        {
          k: "steps", h: "WeDo 2.0 ni Scratch 3.0 ga ulash", steps: [
            "Kompyuterga Scratch Link dasturini o'rnating (scratch.mit.edu saytidagi WeDo kengaytmasi sahifasida havola bor) va uni ishga tushiring.",
            "Kompyuterda Bluetooth yoqilganini tekshiring.",
            "Scratch muharririda chap pastdagi «Kengaytma qo'shish» tugmasini bosing va «LEGO Education WeDo 2.0» ni tanlang.",
            "Smarthub'dagi yashil tugmani bosing va Scratch oynasida chiqqan ro'yxatdan uni tanlab ulang.",
            "Bloklar palitrasida WeDo bloklari paydo bo'ladi — motor, chiroq, masofa va egilish bloklari.",
          ],
        },
        {
          k: "blocks", h: "Scratch'dagi asosiy WeDo bloklari", rows: [
            { b: "g:motorni … soniya yoqish", d: "Motorni belgilangan vaqt aylantiradi (inglizcha: turn motor on for … seconds)." },
            { b: "g:motor quvvatini … ga o'rnatish", d: "Tezlik 0 dan 100 gacha (set motor power to …)." },
            { b: "g:motor yo'nalishini o'rnatish", d: "Shu tomonga / u tomonga / teskari (set motor direction …)." },
            { b: "g:chiroq rangini … ga o'rnatish", d: "Smarthub chirog'i rangi son bilan beriladi (set light color to …)." },
            { b: "y:masofa < … bo'lganda", d: "Narsa yaqinlashganda skript boshlanadi (when distance < …)." },
            { b: "y:… tomonga egilganda", d: "Egilish datchigi qiyshayganda skript boshlanadi (when tilted …)." },
            { b: "o:masofa", d: "Harakat datchigi qiymati — shartlarda va o'zgaruvchilarda ishlatiladi (distance)." },
          ],
        },
        {
          k: "box", h: "Maslahatlar", list: [
            "Scratch interfeysi tilini o'zgartirsangiz, blok nomlari ham o'zgaradi — yuqoridagi inglizcha nomlar orqali topish mumkin.",
            "Scratch Link ishlamay turganda WeDo kengaytmasi Smarthub'ni topmaydi — avval Scratch Link oynasi ochiqligini tekshiring.",
            "Scratch'da robot sahnadagi personaj bilan birga ishlaydi: masalan, egilish datchigi bilan o'yindagi qahramonni boshqarish.",
          ],
        },
      ],
    },
    {
      id: "muammolar", icon: "🛠", title: "Muammolar",
      parts: [
        {
          k: "faq", h: "Tez-tez uchraydigan muammolar va yechimlar", items: [
            { q: "Smarthub ro'yxatda ko'rinmayapti", a: ["Qurilmada Bluetooth yoqilganini tekshiring.", "Smarthub'dagi yashil tugmani qayta bosing — chiroq miltillashi kerak.", "Smarthub boshqa qurilmaga ulanib qolmaganini tekshiring (masalan, qo'shni guruh planshetiga).", "Batareyalarni almashtirib ko'ring."] },
            { q: "Smarthub o'zi o'chib qolyapti", a: ["Batareya zaif bo'lishi mumkin — yangisiga almashtiring.", "Uzoq vaqt ulanmay turgan Smarthub quvvatni tejash uchun o'chadi — yashil tugmani qayta bosing."] },
            { q: "Motor aylanmayapti", a: ["Motor simi portga oxirigacha kirganini tekshiring.", "Dasturda motor quvvati 0 emasligini tekshiring.", "Motorni boshqa portga ulab ko'ring yoki boshqa motor bilan almashtiring — nosoz detalni topish uchun.", "Mexanizm qisilib qolmaganini tekshiring: o'q va tishli g'ildiraklar erkin aylanishi kerak."] },
            { q: "Model yurmayapti, motor esa aylanyapti", a: ["Tishli g'ildiraklar bir-biriga tegib turganini tekshiring.", "Tasma bo'sh bo'lsa, sirpanib ketadi — tarangroq qiling.", "O'q vtulka bilan mahkamlanganmi? Aks holda g'ildirak o'q ustida bekorga aylanadi."] },
            { q: "Harakat datchigi ishlamayapti", a: ["Narsani datchikka yaqinroq olib keling — u yaqin masofa uchun mo'ljallangan.", "Datchik «ko'zlari» oldida to'siq (masalan, detal) yo'qligini tekshiring.", "Dasturda to'g'ri datchik bloki va holat tanlanganini tekshiring."] },
            { q: "Robot boshqa guruhning buyrug'ini bajaryapti", a: ["Smarthub'lar nomini va stikerlarni tekshiring — guruhlar adashib boshqa Smarthub'ga ulangan.", "Hamma qurilmani uzib, guruhlarni navbat bilan qayta ulang."] },
          ],
        },
      ],
    },
    {
      id: "dars", icon: "🧑‍🏫", title: "Darsni tashkil etish",
      parts: [
        {
          k: "links", h: "Rasmiy hujjat (inglizcha)", items: [
            { t: "LEGO Education WeDo 2.0 Introduction", note: "PDF · 29 bet", url: "https://le-www-live-s.legocdn.com/wedo/pdfs/introduction/introduction-en-us-v1.pdf", d: "LEGO'ning o'qituvchilar uchun kirish qo'llanmasi. Sinfni boshqarish — 25–28-betlarda: to'plamlarni tayyorlash, darsdan oldin o'qituvchi tayyorgarligi va guruhdagi rollar. Loyiha bosqichlari va 45 daqiqalik darslarni rejalashtirish — 6–8-betlarda." },
          ],
        },
        {
          k: "box", h: "Guruhlar", list: [
            "Bir to'plamga 2 nafar o'quvchi — eng qulay variant: biri yig'adi, ikkinchisi yo'riqnomani o'qiydi, keyingi darsda almashadi.",
            "3 nafardan ko'p bo'lsa, kimdir chetda qoladi — har biriga rol bering: yig'uvchi, dasturchi, sinovchi.",
            "Har bir guruh doim bir xil to'plam bilan ishlasin — detal yo'qolsa, kim javobgar ekani aniq bo'ladi.",
          ],
        },
        {
          k: "box", h: "Vaqt taqsimoti (45 daqiqalik dars)", list: [
            "5 daqiqa — mavzu va bugungi model bilan tanishuv.",
            "20 daqiqa — yig'ish va dasturlash.",
            "10 daqiqa — sinov, takomillashtirish, natijani boshqalarga ko'rsatish.",
            "5 daqiqa — savol-javob.",
            "5 daqiqa — to'plamni yig'ishtirish (buni hech qachon qisqartirmang).",
          ],
        },
        {
          k: "check", id: "dars-oldi", h: "Darsdan oldin", list: [
            "Batareyalar tekshirildi, zaxira batareyalar tayyor",
            "Planshet/kompyuterlar quvvatlangan, Bluetooth yoqilgan",
            "WeDo 2.0 ilovasi yoki Scratch Link ishlayapti",
            "Smarthub'lar nomlangan va raqamli stiker yopishtirilgan",
            "Bugungi model bir marta mentor tomonidan yig'ib ko'rilgan",
          ],
        },
        {
          k: "check", id: "dars-keyin", h: "Darsdan keyin", list: [
            "Modellar qismlarga ajratildi (keyingi dars davom etmasa)",
            "Detallar saralash idishidagi o'z joyiga qo'yildi",
            "Har bir to'plamdagi motor, datchiklar va Smarthub joyida",
            "Smarthub'lar o'chirildi",
            "Yo'qolgan yoki singan detallar yozib olindi",
          ],
        },
        {
          k: "cards", cards: [
            { e: "🔎", h: "Yo'qolgan detallarni kamaytirish", p: "To'plam qopqog'iga ichidagi asosiy detallar ro'yxatini (rasm bilan) yopishtiring. Dars oxirida guruh «motor — bor, datchiklar — bor, Smarthub — bor» deb o'zi tekshiradi.", q: "Kichik detallar (vtulka, o'q) qayerda ko'p yo'qoladi?", a: "Stol chetida va polda — yig'ish maydoniga laganda yoki qopqoqni qo'yib ishlash yordam beradi." },
          ],
        },
      ],
    },
  ],
};
