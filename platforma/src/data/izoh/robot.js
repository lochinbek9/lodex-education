// «Virtual robototexnika» darslarining «Tushunmadim» izohlari.
//   oddiy — shu mavzuning boshqa misol bilan, soddaroq bayoni (markdown)
//   xato  — [o'quvchi ko'radigan belgi, sababi va tuzatish]. Simulyator xabarlari so'zma-so'z keltiriladi:
//           xabar matni o'zgarsa (simulyator/app.js), shu yer ham yangilanadi (scripts/check-izoh.mjs aytadi)
export default {
  l1: {
    oddiy: `Uchuvchi samolyotga chiqishdan oldin trenajyorda mashq qiladi: boshqaruv haqiqiydek, xatoning esa zarari yo'q. Virtual robot ham shunday trenajyor.

Robotni uch qismga bo'lib ko'ring:

- **Motorlar** — harakat qiladigan qism. Ular buyruq oladi.
- **Sensorlar** — o'lchaydigan qism. Ular buyruq olmaydi, aksincha, dasturga xabar beradi: «oldinda 30 sm», «pastda qora».
- **Dastur** — qaror qiladigan qism: sensordan kelgan xabarga qarab motorga buyruq beradi.

**Port** — sim ulanadigan raqamli uya. Dastur sensorni nomidan emas, uyasining raqamidan topadi: «4-portdan so'ra» degani masofa sensoridan so'ra deganidir.`,
    xato: [
      ["«Sensor to'siqni ko'rsa, robot o'zi to'xtaydi»", "Yo'q. Sensor faqat o'lchaydi. To'xtash buyrug'ini dasturga siz yozasiz."],
      ["Harfli va raqamli portlar adashtiriladi", "Harflar (B, C) — motorlar, raqamlar (1–4) — sensorlar."],
      ["«Bu kompyuter, demak robot birdan to'xtaydi»", "Virtual robot ham asta tezlanadi va asta to'xtaydi. Bir-ikki santimetr siljish — dastur xatosi emas, fizika."],
    ],
  },
  l2: {
    oddiy: `Dasturni poyezd deb tasavvur qiling. **▶ Dastur boshlanganda** — lokomotiv, qolgan bloklar — vagonlar. Lokomotivga ulangan vagonlar ketma-ket harakatlanadi, chetda turgani esa joyida qoladi.

Bloklar yuqoridan pastga, bittadan bajariladi: birinchisi tugamaguncha ikkinchisiga navbat kelmaydi.

**Qadam-baqadam** rejimi shu navbatni sekinlashtirib ko'rsatadi: har blokdan oldin dastur to'xtaydi va siz tugmani bosgandan keyingina davom etadi.`,
    xato: [
      ["Blok maydonda turibdi, lekin bajarilmayapti", "U start blokidan boshlangan zanjirga ulanmagan. Blokni zanjir ostiga yaqinlashtiring, o'zi yopishadi. Butun zanjirni surganda u ham birga siljisa, demak ulangan."],
      ["Robot birinchi blokdayoq turib qoldi", "«Qadam-baqadam» yoqilgan bo'lishi mumkin. «Keyingi qadam»ni (yoki N tugmasini) bosing yoki rejimni o'chiring."],
      ["W A S D tugmalari ishlamayapti", "Dastur ishlab turganda robotni qo'lda boshqarib bo'lmaydi. Avval dasturni to'xtating."],
    ],
  },
  s1: {
    oddiy: `Ikki xil chiroqni solishtiring. Birinchisi oddiy: tugmani bosdingiz, o'chirmaguningizcha yonadi. Ikkinchisi taymerli: 5 soniyadan keyin o'zi o'chadi.

- **Rul bilan yurish** — oddiy chiroq. U motorni yoqadi, xolos.
- **Rul … quvvat … bilan … soniya yurish** — taymerli chiroq.

Yana bir qoida bor: **dastur tugasa, motorlar ham o'chadi**. Shuning uchun birinchi blokning o'zi yetmaydi: motor yonadi-yu, dastur shu zahoti tugab, uni o'chiradi. Orasiga kutish qo'yilsa, robot aynan kutish davomida yuradi.`,
    xato: [
      ["«Dastur motorlarni yoqdi-yu, darhol tugadi»", "«Rul bilan yurish»dan keyin kutish bloki yo'q. «… soniya kutish» qo'shing yoki «… soniya yurish» blokiga o'ting."],
      ["«Dastur tugadi, lekin «MARRA» chegarasigacha yana 30 sm bor»", "Avval robot qayerda turganiga qarang. MARRAga yetmagan bo'lsa, vaqtni oshiring, o'tib ketgan bo'lsa, kamaytiring. 50% quvvatda har 20 sm — 1 soniya."],
      ["Robot MARRA tomonga emas, yoy bo'ylab ketdi", "Rul 0 emas. To'g'ri yurish uchun u aynan 0 bo'lishi kerak."],
    ],
  },
  s2: {
    oddiy: `Yo'lda kalitingizni yo'qotdingiz deylik. Butun shaharni qidirmaysiz: qayerda oxirgi marta qo'lingizda bo'lganini eslaysiz va o'sha joydan boshlaysiz.

Dasturda ham shunday. Har blokdan keyin o'zingizga ikki savol bering:

1. Robot hozir qayerda va qaysi tomonga qarab turishi **kerak**?
2. U aslida qayerda turibdi?

Javoblar mos kelsa, bu blok to'g'ri, keyingisiga o'ting. Birinchi mos kelmagan blok — xato joyi. Undan keyingi bloklarga hali qaramang: ular noto'g'ri joydan boshlanyapti, shuning uchun baribir g'alati ko'rinadi.`,
    xato: [
      ["Bitta xatoni tuzatdingiz, robot baribir yetib bormadi", "Dasturda ikki xato bor. Tuzatganingizni qaytarib qo'ymang: yo'l endi boshqacha bo'ldimi, shunga qarang va keyingi blokni tekshiring."],
      ["Robot to'g'ri tomonga burildi, lekin yo'lda qoldi", "Oxirgi yurish vaqti 60 sm ga yetmaydi. Vaqtni hisoblang: masofa ÷ tezlik."],
      ["Ko'p joyni o'zgartirib, chalkashib ketdingiz", "«Dastlabki dastur» tugmasi dars boshidagi dasturni qaytaradi. Shundan keyin faqat bittadan o'zgartiring."],
    ],
  },
  l4: {
    oddiy: `Rulni burchak deb emas, **ichki g'ildirak qancha sekinlashishi** deb tushuning. Quvvat 40 bo'lganda g'ildiraklar shunday aylanadi:

| Rul | Chap | O'ng | Robot |
| --- | --- | --- | --- |
| 0 | 40 | 40 | to'g'ri |
| 25 | 40 | 20 | o'ngga silliq |
| 50 | 40 | 0 | o'ng g'ildirak atrofida |
| 100 | 40 | −40 | joyida |

Ikki kishi qo'l ushlashib yuryapti deylik: o'ngdagisi sekinlashsa, ikkalasi ham o'ngga burilib ketadi. Robot ham xuddi shunday: u **sekinroq g'ildirak tomonga** buriladi.`,
    xato: [
      ["«Rul 90 — 90 gradusga burilish»", "Rul gradus emas. U faqat g'ildiraklar tezligining farqini belgilaydi. Aniq burchak uchun «Giroskop bo'yicha … ° burilish» bloki bor."],
      ["«Quvvat 40 — 40 sm»", "Quvvat — tezlik. Masofa vaqtga ham bog'liq: 40% quvvatda 1 soniyada 16 sm, 2 soniyada 32 sm."],
      ["«Quvvat −40 sekinroq yurish degani»", "Minus sekinlikni emas, yo'nalishni bildiradi: robot xuddi shu tezlikda orqaga yuradi."],
    ],
  },
  s3: {
    oddiy: `Velosipedda 2 soniyada 10 metr yurdingiz. Demak, 1 soniyada 5 metr. Endi 30 metr uchun qancha vaqt kerak? 30 ichida nechta 5 bor — 6 ta, ya'ni 6 soniya. Hammasi shu, robotda faqat sonlar boshqa.

Formula yodingizda qolmasa, savolni so'z bilan ayting: **«1 soniyada shuncha yursa, 90 sm ga necha soniya ketadi?»** Bu doim bo'lish amali.

Yana bir usul bor, u o'lchov xatosini ham tuzatadi: yangi vaqt = eski vaqt × kerakli masofa ÷ yurilgan masofa.`,
    xato: [
      ["Vaqt juda katta chiqdi, masalan 1080 soniya", "Bo'lish o'rniga ko'paytirgansiz. Javobni doim taxmin bilan solishtiring: 90 sm yo'l bir necha soniyada bosiladi."],
      ["«Quvvat 30% dan oshib ketdi»", "Bu topshiriqda quvvat 30 dan oshmasligi kerak. Quvvatni o'zgartirsangiz, tezlikni qaytadan o'lchang: eski vaqt endi to'g'ri kelmaydi."],
      ["«Dastur tugadi, lekin «90 sm belgisi» chegarasigacha yana 27 sm bor»", "Tasodifiy son qo'ymang. Robot necha santimetr yurganini chizg'ichdan o'qing va vaqtni shu o'lchovdan hisoblang."],
    ],
  },
  s4: {
    oddiy: `Yo'lakda yuz qadam oldinga yurdingiz, keyin burilmasdan, orqangiz bilan yuz qadam qaytdingiz. Aynan boshlagan joyingizda turasiz, chunki qadamlar soni ham, uzunligi ham bir xil edi.

Robotda «qadam uzunligi» — quvvat, «qadamlar soni» — vaqt. Ikkalasi bir xil qolsa, masofa ham bir xil. O'zgaradigan yagona narsa — yo'nalish, uni quvvat oldidagi **minus** belgilaydi.`,
    xato: [
      ["«Bu topshiriqda robot burilmasligi kerak»", "Dasturda burilish bloki bor yoki rul 0 emas. Orqaga qaytish uchun burilish shart emas, manfiy quvvat yetadi."],
      ["«Robot qizil chiziqdan juda uzoqqa o'tib ketdi»", "Birinchi yurish vaqti katta. 60 sm uchun vaqtni tezlikdan hisoblang."],
      ["Robot oldinga yurdi, lekin orqaga qaytmadi", "Minusni vaqtga qo'ygansiz. Manfiy vaqt bo'lmaydi, robot bu blokni o'tkazib yuboradi. Minus quvvatda turadi."],
    ],
  },
  s5: {
    oddiy: `Avtomobil joyida burila olmaydi: burilish uchun oldinga yurishi kerak, izi esa yoy bo'ladi. Tank esa zanjirlarini qarama-qarshi aylantirib, joyida burila oladi. Bizning robot ikkalasini ham biladi:

- rul 10–50 — «avtomobil»: ikkala g'ildirak oldinga, biri sekinroq;
- rul 100 yoki giroskop bloki — «tank».

Yoyda burilish burchagini **vaqt** belgilaydi: qancha uzoq yursangiz, shuncha ko'p burilasiz. Yarim aylana — bu 180° burilish, shuning uchun vaqt o'rniga giroskopga qarab to'xtash ham mumkin.`,
    xato: [
      ["«Yoy bo'ylab o'tishda robot joyida burilmasligi kerak»", "Ustunni aylanishda giroskop bloki yoki rul 100 ishlatilgan. Joyida burilish faqat MARRAda, eng oxirida kerak. Yoy boshqa tomonga ketib, robot MARRAga bormasdan burilsa ham shu xabar chiqadi."],
      ["Robot ustundan teskari tomonga ketdi", "Yo'l chapga buriladi, demak rul manfiy bo'lishi kerak."],
      ["Yoydan keyin robot qiyshiq ketdi", "Yarim aylana to'liq chiqmagan yoki oshib ketgan. Giroskop panelda −180 ga yaqin sonni ko'rsatishi kerak, vaqtni shunga qarab to'g'rilang."],
      ["«Dastur tugadi, lekin robot kerakli tomonga qaramayapti: farq 180°»", "MARRAga yetgach, joyida 180° burilish qolib ketgan."],
    ],
  },
  l6: {
    oddiy: `Hovlini aylanib chiqyapsiz: to'g'ri yurdingiz, burchakda burildingiz, yana to'g'ri… To'rt tomonda ham aynan bir xil ish. Kvadrat uchun ham faqat ikkita ish kerak: **bitta tomon** va **bitta burilish**. Qolgani — shu juftlikni 4 marta qaytarish.

Avval takrorlashsiz, faqat bir tomon va bir burilishni sinang. Robot birinchi burchakda to'g'ri tomonga qarab tursa, shu ikki blokni «… marta takrorlash» ichiga soling.`,
    xato: [
      ["Robot maydonning pastiga, kvadratdan tashqariga ketdi", "Burilish musbat. Yo'l chapga buriladi, demak −90° kerak."],
      ["Robot bir tomonga to'rt marta yurib, uzoqlashib ketdi", "Burilish bloki takrorlashning ichida emas, ostida turibdi. Ikkala blok ham «bajar» qismida bo'lsin."],
      ["Robot 3 ta tomondan keyin to'xtadi", "Start ham oxirgi nuqta. Unga qaytish uchun to'rtinchi tomon ham kerak: takrorlash soni 4."],
      ["Dastur tugadi, xabar esa chiqmadi", "Bu maydonda natija vaqt tugaganda aytiladi. Kutib o'tirmang: dasturni tuzatib, qayta ishga tushiring."],
    ],
  },
  s6: {
    oddiy: `Uyingizni aylanib chiqib, yana eshik oldiga keldingiz va boshidagidek bir tomonga qarab turibsiz. Uy qanday shaklda bo'lmasin, siz jami **bir marta to'liq aylandingiz**: 360°. Bu burilish burchaklarga teng bo'linadi.

Uchburchakda nega 60° emas, 120°? Robot tomon bo'ylab kelib, burchakda turibdi va oldinga qaragan. Uchburchakning ichki burchagi 60°, lekin robot oldinga ketayotgan yo'nalishidan deyarli orqaga burilishi kerak: 180 − 60 = 120°.`,
    xato: [
      ["«Dastur tugadi, lekin robot 2-nuqtaga yetib bormadi»", "Uchburchakda burilish 120° emas yoki o'ngga burilgan. Uchburchak chapga aylaniladi: −120°."],
      ["Uchburchakdan keyin robot oltiburchakni bir necha marta chizdi", "Ikkinchi takrorlash birinchisining ichiga tushib qolgan. Ular ustma-ust emas, ketma-ket turishi kerak."],
      ["«Robot vazifani bajardi, lekin dasturda «takrorlash» ishlatilmagan»", "Yo'l to'g'ri. Endi bir xil bloklarni «… marta takrorlash» ichiga yig'ing."],
    ],
  },
  s7: {
    oddiy: `Do'stingizga telefonda yo'l tushuntiryapsiz: «o'ngga burilib 50 qadam yur, keyin chapga burilib 63 qadam yur». Robotga ham xuddi shunday aytiladi: har kesma uchun **burilish** va **uzunlik**.

Eng qiyini — burilish burchagi. U xaritadagi tomondan emas, **robot hozir qarab turgan tomondan** hisoblanadi. Robot 26° o'ngga qarab tursa va endi 44° chapga qarashi kerak bo'lsa, avval 26° qaytadi, keyin yana 44° buriladi: jami 70°.`,
    xato: [
      ["«Robot to'siqqa tegib ketdi» — ikkinchi kesmada", "Ko'pincha burilishda 70° o'rniga 44° yoziladi. Robotning hozirgi yo'nalishini ham hisobga oling."],
      ["Birinchi ustundan o'tdi, uchinchisida adashdi", "Xato yig'ilib boradi: 5° xato 63 sm yo'lda 5 sm dan ko'proq siljish beradi. Dastlabki kesmalarni halqa o'rtasiga aniqlashtiring, keyin davom eting."],
      ["To'rt kesmani birdan yozdingiz va qayeri xatoligini bilmayapsiz", "Oxirgi bloklarni zanjirdan ajratib qo'ying va kesmalarni bittadan qaytarib ulang."],
    ],
  },
  s8: {
    oddiy: `Bu topshiriq uchta oson ishdan iborat: to'g'ri yurish, burilish, orqaga yurish. Qiyinligi — ular **bir-biriga bog'liq**: birinchisidagi xato oxirigacha saqlanadi.

Qo'lingizga kichik mashinacha yoki o'chirg'ich oling va stolda xuddi shu harakatni bajaring. Joyga orqa bilan kirish uchun oldi qayoqqa qarashi kerakligini darrov ko'rasiz.

Keyin dasturni ham shunday bosqichlab quring: faqat birinchi blokni ishga tushiring va robot P ro'parasida to'xtaganini tekshiring.`,
    xato: [
      ["«Robot to'siqqa tegib ketdi»", "Robot P ning o'rtasiga to'g'ri kelmagan, orqaga yurganda mashinaga tegdi. Birinchi yurish vaqtini aniqlang."],
      ["«Dastur tugadi, lekin robot kerakli tomonga qaramayapti: farq 180°»", "Robot joyga oldi bilan kirgan. Burilish tomonini almashtiring va oxirgi quvvatni manfiy qiling."],
      ["«Dastur tugadi, lekin «parkovka joyi» chegarasigacha yana 5 sm bor»", "Orqaga yurish vaqtini ozgina o'zgartiring. Robot joyga chuqur kirib ketganmi yoki yetmaganmi — oldin shunga qarang."],
    ],
  },
  s9: {
    oddiy: `Qorong'i xonada devor tomon yuryapsiz. «Besh qadam yuraman» desangiz, devor yaqinroq bo'lib qolishi mumkin. Qo'lingizni oldinga cho'zib yursangiz, devor qayerdaligi muhim emas: qo'lingiz tegsa, to'xtaysiz. Masofa sensori — ana shu cho'zilgan qo'l.

Ko'pchilik **«kutish»** so'zida adashadi. «… bo'lguncha kutish» robotni to'xtatmaydi: motorlar yoqilgan, robot yurib boryapti, faqat *dastur* keyingi blokka o'tmay turibdi. Shuning uchun tartib shunday: yoqish → kutish → o'chirish.`,
    xato: [
      ["Robot umuman qimirlamadi, oxirida vaqt tugadi", "«Motorlarni to'xtatish» kutish blokidan oldin turibdi yoki motorlar yoqilmagan. Robot turgan joyida devor yaqinlashishini kutib qolgan."],
      ["«Dastur motorlarni yoqdi-yu, darhol tugadi»", "Solishtirish belgisi teskari. «masofa > 15» boshidayoq rost, kutish darhol tugaydi. Devorga yaqinlashishni kutish uchun < kerak."],
      ["«Dastur tugadi, lekin devorgacha 11.7 sm qoldi, kerakli masofa 12–18 sm»", "Robot shart bajarilgandan keyin ham siljiydi. Quvvatni kamaytiring yoki sharti biroz oldinroq bajariladigan qilib, sonni kattalashtiring."],
    ],
  },
  s10: {
    oddiy: `Eshik qo'ng'irog'i ikki holatni biladi: bosilgan yoki bosilmagan. Tegish sensori ham shunday. U «necha santimetr qoldi» demaydi, faqat «tegdim» deydi.

Shuning uchun solishtirish bloki kerak emas. Masofa sensorida savol «son 15 dan kichikmi?» edi, bu yerda esa sensorning o'zi tayyor javob: **ha** yoki **yo'q**. Uni «… bo'lguncha kutish» blokiga to'g'ridan-to'g'ri qo'yasiz.`,
    xato: [
      ["«Dastur tugadi, lekin tegish sensori devorga tegmadi»", "Robot devorgacha yetib bormagan. Yurishni vaqt bilan emas, tegish sensorini kutish bilan tugating."],
      ["Robot devorga tegib, o'sha yerda qoldi", "Tekkandan keyingi yurishda quvvat manfiy emas yoki chekinish bloki yo'q."],
      ["«Dastur tugadi, lekin devorgacha 32.0 sm qoldi, kerakli masofa 15–25 sm»", "Juda uzoq chekindi. 40% quvvatda 1 soniya — 16 sm."],
    ],
  },
  s11: {
    oddiy: `Ko'zingiz bog'langan, oyog'ingiz yalang. Gilamdan sovuq polga chiqqaningizni oyog'ingiz bilan darrov sezasiz va to'xtaysiz. Rang sensori ham pastga qaragan: ostidagi rang almashganini sezadi.

Dastur devor darsidagi bilan bir xil uch blok: yoqish → kutish → o'chirish. Faqat kutiladigan narsa boshqa. «Oldinda yaqin narsa» o'rniga «pastda qora rang».`,
    xato: [
      ["Robot chiziqdan o'tib, maydon chetigacha ketdi", "Blokda boshqa rang tanlangan. Kutilayotgan rang aynan «qora» ekanini tekshiring."],
      ["«Dastur motorlarni yoqdi-yu, darhol tugadi»", "Kutish o'rniga «agar» bloki qo'yilgan yoki kutish umuman yo'q. «Agar» rangni kutib turmaydi, bir marta tekshirib, o'tib ketadi."],
      ["«Dastur tugadi, lekin «qora chiziq» chegarasigacha rang sensoridan yana 40 sm bor»", "Yurish vaqt bilan yozilgan. Chiziq har safar boshqa joyda, shuning uchun soniyani emas, rangni kuting."],
    ],
  },
  s12: {
    oddiy: `Do'stingiz sizga shunday dedi: «Do'kongacha bor, o'ngga buril. Maktabgacha bor, chapga buril. Bog'da to'xta». Do'kon va maktab orasi necha qadamligini aytmadi, lekin baribir topib borasiz: har safar **keyingi belgini** kutasiz.

Dastur ham uch bo'lakdan iborat va ular deyarli bir xil: yur → shu rangni kut → to'xta → buril. Bo'laklar orasida faqat ikki narsa almashadi: **qaysi rang** va **qaysi tomon**.`,
    xato: [
      ["Robot qizilda burildi va o'sha yerda qoldi, oxirida vaqt tugadi", "Burilishdan keyin yana «Rul bilan yurish» kerak. Burilish bloki tugagach, motorlar to'xtagan bo'ladi, dastur esa yashilni kutib turibdi."],
      ["Robot birinchi belgidan to'xtamay o'tdi", "Birinchi kutishda qizil emas, boshqa rang tanlangan. Bo'lak nusxalanganda rang almashtirilmay qolishi ko'p uchraydi."],
      ["Yashilda yana o'ngga burildi", "Nusxada burchak ham 90 bo'lib qolgan. Yashil — chapga, ya'ni −90."],
    ],
  },
  s13: {
    oddiy: `Velosipedda to'g'ri yo'lda ketyapsiz. Rulni qimirlatmay ushlab tursangiz ham, asta-sekin chetga og'asiz. Shuning uchun beixtiyor doim ozgina tuzatib turasiz: o'ngga og'dingizmi — chapga burasiz. Og'ish katta bo'lsa, ko'proq burasiz.

Formula aynan shu odatni yozadi: **rul = giroskop × (−2)**.

- Son (2) — qanchalik kuchli tuzatish.
- Minus — «teskari tomonga».

Bir marta tuzatish yetmaydi: o'ng motor doim sust, robot yana og'averadi. Shuning uchun formula «Doimo takrorlash» ichida turadi.`,
    xato: [
      ["Robot biroz yurib, bir joyda aylanib qoldi", "Minus tushib qolgan. Rul og'ishni tuzatish o'rniga kuchaytiryapti: robot qancha og'sa, shuncha qattiqroq o'sha tomonga buriladi."],
      ["Robot formulasi bor bo'lsa ham, giroskopsiz yurgandek sekin og'di", "Formula takrorlashning ichida emas. Dastur boshida giroskop 0 edi, rul ham bir marta 0 deb hisoblandi va shundayligicha qoldi."],
      ["Ko'paytirish bloki quvvat o'rniga tushib qolgan", "Giroskop 0 bo'lgani uchun quvvat ham 0 chiqadi va robot joyidan qo'zg'almaydi. Formula **rul** joyida turadi, quvvat esa oddiy son: 40."],
    ],
  },
  s14: {
    oddiy: `Mashina bir xil tezlikda, soatiga 60 km yuryapti. Soatga qaraysiz: 2 soat o'tibdi. Demak, 120 km yurdingiz, yo'l belgisiga qarash shart emas. Robot ham shunday hisoblaydi: tezlikni (16 sm/s) oldindan biladi, vaqtni taymerdan oladi va ko'paytiradi.

Taymer — dastur boshlanganda yurgizilgan sekundomer, u hech qachon to'xtamaydi. Shuning uchun unga robot to'xtagan **zahoti** qarash kerak. Kechiksangiz, turib o'tgan vaqt ham «yurgan» bo'lib hisoblanadi.`,
    xato: [
      ["«Dastur tugadi, lekin ekranga son chiqarilmadi»", "«Ekranga chiqarish» ichida matn turibdi. Matn o'rniga ko'paytirish blokini qo'ying."],
      ["Ekrandagi son haqiqiy masofadan ancha katta", "Natija kech o'qilgan: to'xtash va ekranga chiqarish orasida kutish bor. Uni olib tashlang."],
      ["Ekranda 5 yoki 6 kabi kichik son chiqdi", "Bu soniya, santimetr emas: taymer 16 ga ko'paytirilmagan."],
      ["Hisob to'g'ri, natija esa baribir xato", "Quvvat 40% emas. 16 sm/s faqat 40% quvvat uchun to'g'ri."],
    ],
  },
  s15: {
    oddiy: `Svetoforga yaqinlashyapsiz. «Yashil bo'lsa o'taman, aks holda to'xtayman» degan qaroringiz bor. Uni uydan chiqayotganda emas, **svetofor oldida** qabul qilasiz: uyda turib chiroqni ko'rib bo'lmaydi.

«Agar» bloki ham shunday. U kutib turmaydi: navbat kelgan lahzada bir marta qaraydi va darhol yo'l tanlaydi. Shuning uchun avval robotni belgi ustiga olib borib to'xtating, keyin so'rang.

Yana bir nozik joy: belgining rangi noma'lum, demak «qizilgacha kut» deb bo'lmaydi. Lekin oq pol tugaganini yorug'likdan bilsa bo'ladi.`,
    xato: [
      ["Robot belgiga yetmasdan, boshidayoq burildi", "«Agar» bloki yurish va kutishdan oldin turibdi. U oq polni ko'rib, «aks holda»ni tanlagan."],
      ["Yashil belgida robot to'xtamay o'tib ketdi", "«Qizil bo'lguncha kutish» yozilgan. Yashil belgida bu shart hech qachon bajarilmaydi. Yorug'lik < 60 bo'lguncha kuting."],
      ["1-sinov o'tdi, 2-sinovda robot boshqa zonaga bordi", "Dastur aslida tanlamayapti: ikkala tarmoqda ham bir xil burilish turibdi yoki «aks holda» bo'sh."],
    ],
  },
  s16: {
    oddiy: `Ko'chada telefonga qarab yuradigan odamni tasavvur qiling: 3 soniya ekranga qaraydi, keyin boshini ko'taradi. Shu 3 soniya ichida oldidan ustun chiqsa, uriladi. Ko'zini yo'ldan uzmagan odam esa ustunni o'z vaqtida ko'radi.

- «… soniya yurish» — telefonga qarab yurish: dastur shuncha vaqt sensorni tekshirmaydi.
- «Rul bilan yurish» takrorlash ichida — har lahzada yo'lga qarab yurish.

Bu yerda yo'l oldindan yozilmaydi. Faqat qoida bor: «yaqin bo'lsa buril, bo'lmasa yur».`,
    xato: [
      ["«Robot to'siqqa tegib ketdi»", "«Aks holda» ichida «… soniya yurish» turibdi yoki chegara juda kichik. «Rul bilan yurish»ga o'ting, chegarani 20 atrofida qoldiring."],
      ["Robot joyida aylanyapti, yo'l bosmayapti", "Solishtirish belgisi teskari yoki ikkala tarmoq almashib qolgan: yo'l ochiq bo'lganda ham buriladi."],
      ["«Vaqt o'tdi, lekin robot 30 soniyada 180 sm yo'l bosdi, kamida 250 sm kerak»", "Robot xavfsiz, lekin sekin. Quvvatni biroz oshiring yoki chegarani kamaytiring, shunda kamroq buriladi."],
    ],
  },
  s17: {
    oddiy: `Turniketdan o'tayotgan odamlarni sanayapsiz: har odamga daftarga bitta chiziqcha qo'yasiz. **O'zgaruvchi** — o'sha daftar: robot unga yozadi, o'chirib qaytadan yozadi va kerak bo'lsa o'qiydi.

Bitta odam turniketda ikki soniya tursa, unga ikkita chiziqcha qo'ymaysiz: u **chiqib ketishini** kutasiz, keyin keyingisini sanaysiz. Robot chiziqda ham shunday qiladi: qorani ko'rdi → sanadi → **oqqa chiqishini kutdi** → keyingi qorani qidirdi.`,
    xato: [
      ["«Dastur tugadi, lekin «3-chiziq» chegarasigacha rang sensoridan yana 58 sm bor» — robot birinchi chiziqda to'xtagan", "Oqqa chiqishni kutish yo'q. Robot bitta chiziqni uch marta sanab yuborgan."],
      ["Robot uchinchi chiziqda to'xtamay ketaverdi", "«sanoq = 0» takrorlashning ichida turibdi va har safar hisobni o'chiradi. U dasturda bir marta, eng boshida kerak."],
      ["«Dastur motorlarni yoqdi-yu, darhol tugadi»", "Takrorlash blokida «toki» tanlangan. «sanoq = 3» boshida yolg'on, shuning uchun takrorlash bir marta ham bajarilmadi. «gacha takrorlash»ga almashtiring."],
    ],
  },
  s18: {
    oddiy: `Oshpazga har safar «guruchni yuv, suv sol, qaynat…» deb aytib o'tirmaysiz. Bir marta retsept yozib, unga «palov» deb nom berasiz. Keyin faqat «palov» deysiz.

- Retseptni **yozish** — «yangi blok»ning ichini to'ldirish. Shu paytda hech narsa pishmaydi.
- Retseptni **aytish** — tayyor «namuna» blokini dasturga qo'yish. Ish aynan shunda bajariladi, har qo'yganda bir marta.

Retsept tugaganda robot yo'lga qaytgan va yana oldinga qarab turgan bo'lishi kerak. Shunda uni istalgan bekatda ishlatsa bo'ladi.`,
    xato: [
      ["Robot faqat yo'l bo'ylab yurdi, hech qayerga kirmadi", "Blokning ta'rifi bor, lekin u asosiy dasturga qo'yilmagan. Bo'limdan «namuna» blokini olib, har yurishdan keyin joylang."],
      ["Birinchi bekat to'g'ri, keyin robot yo'ldan chiqib ketdi", "O'z blokingiz oxirida −90° burilish yo'q. Robot yo'lga emas, bekatga qaraganicha qolgan."],
      ["«Robot vazifani bajardi, lekin dasturda «o'z bloki» ishlatilmagan»", "Yo'l to'g'ri. Endi uch marta qaytarilgan to'rt blokni bitta o'z blokingizga ko'chiring."],
    ],
  },
  s19: {
    oddiy: `Qorong'ida fonar bilan narsa qidiryapsiz. Joyingizda sekin aylanasiz, fonar nuri biror narsaga tushsa, o'sha tomonga yurasiz. Nur chetga chiqib ketsa, yana aylanib topasiz.

Robot buni har lahzada bitta savol bilan hal qiladi: **«yaqinda biror narsa bormi?»** Bor bo'lsa — oldinga, yo'q bo'lsa — aylanish.

Fonar nuri uzoqdagi devorga ham tushadi. Shuning uchun «yaqin» deganda necha santimetrni tushunishimiz muhim: 45 sm dan narisini robot e'tiborga olmaydi, aks holda devorga qarab ketadi.`,
    xato: [
      ["Robot buyumga emas, devorga qarab ketdi", "Izlash chegarasi juda katta. Devorgacha 50 sm dan ko'p, demak chegara undan kichik bo'lishi kerak: 45."],
      ["Robot aylanib qidirmasdan, to'g'ri yurib ketdi", "«Unda» va «aks holda» qismlari almashib qolgan. Buyum yaqin bo'lsa — oldinga, bo'lmasa — aylanish."],
      ["«Dastur tugadi, lekin devorgacha 2.1 sm qoldi, kerakli masofa 5–20 sm»", "Takrorlashni tugatadigan son juda kichik. Robot to'xtaguncha ham biroz siljiydi, 15 sm yetarli zaxira beradi."],
    ],
  },
  l7: {
    oddiy: `Ko'zingizni yumib, devorga kaftingizni tekkizib yuryapsiz. Kaftingiz qattiq bosilsa, devordan sal uzoqlashasiz, uzilib qolsa, yaqinlashasiz. Shunday qilib devorni ko'rmasdan ham uning yonidan yurasiz. Robot uchun «kaft» — yorug'lik soni, «devor» — chiziqning cheti.

Nega chet, o'rtasi emas? O'rtada sensor qorani ko'radi, chapga og'sa ham, o'ngga og'sa ham bir xil qora yoki oq ko'rinadi. Chetda esa qaysi tomonga og'gani darrov bilinadi: qorayyaptimi yoki oqaryaptimi.

50 — tenglik nuqtasi: yarmi qora, yarmi oq. Undan qancha uzoqlashsak, rul shuncha kuchli buriladi.`,
    xato: [
      ["«Formuladagi 50 — quvvat»", "Bu biz ushlab turmoqchi bo'lgan yorug'lik. Quvvat formulada yo'q, u blokda alohida yoziladi."],
      ["«Sensor chiziqning o'rtasida yurishi kerak»", "O'rtada robot qaysi tomonga og'ganini bilmaydi. U chiziqning chetida yuradi."],
      ["«1,2 — hamma robot uchun to'g'ri son»", "Yo'q. U tezlik va robotga bog'liq, shuning uchun tajriba bilan tanlanadi."],
    ],
  },
  s20: {
    oddiy: `Dushda ikkita jo'mrak bor, lekin faqat to'liq ochib yoki to'liq yopib bo'ladi. Suv sovuq — issig'ini ochasiz, qaynoq bo'lib ketdi — yopasiz, yana muzlab ketdi. O'rtacha iliq suv hech qachon chiqmaydi, faqat u yoqdan-bu yoqqa sakraysiz.

Ikki holatli usul shunday: robot «ozgina buril» deyishni bilmaydi. Faqat o'ngga 30 yoki chapga 30. Shuning uchun u ilon izi bo'lib yuradi. Bu dastur xatosi emas, usulning o'zi shunday.`,
    xato: [
      ["Robot START yonida doira bo'ylab aylanyapti", "Ikkala tarmoqda ham rul bir xil ishorali. Qorani ko'rsa o'ngga (30), oqni ko'rsa chapga (−30) burilishi kerak."],
      ["«Dastur motorlarni yoqdi-yu, darhol tugadi»", "«Agar» bloki «Doimo takrorlash» ichida emas, tekshiruv faqat bir marta bajarildi."],
      ["Robot joyida titrab, oldinga yurmayapti", "Rul 100 ga yaqin. Bunda u oldinga yurmasdan, faqat buriladi. Rulni 30 atrofiga tushiring."],
    ],
  },
  l8: {
    oddiy: `Dasturning hammasi bitta takrorlash va uning ichidagi bitta yurish blokidan iborat. Qiyin joyi — rul o'rniga formula yig'ish. Uni ichkaridan tashqariga quring:

1. Avval ayirish bloki: chapida **50**, o'ngida **rang sensori: yorug'lik**.
2. Keyin ko'paytirish bloki: chapiga tayyor ayirish blokini **butunligicha** soling, o'ngiga **1,2**.
3. Ko'paytirish blokini «Rul bilan yurish»ning rul joyiga qo'ying.

Sensor 50 ni ko'rsa, natija 0 — to'g'ri yuradi. Qoraysa, natija musbat — o'ngga, oqarsa, manfiy — chapga.`,
    xato: [
      ["Robot START yonida aylanib olib, chiziq bo'ylab teskari tomonga ketdi", "Ayirish teskari yig'ilgan: yorug'lik − 50. To'g'risi: 50 − yorug'lik."],
      ["Robot chiziqqa qaramay, bir tomonga ketib qoldi", "Yurish bloki takrorlash ichida emas: rul bir marta hisoblangan va shundayligicha qolgan."],
      ["Robot butun yo'l bo'yi kuchli silkinib yuryapti", "Koeffitsient katta. 1,2 atrofidan boshlang, 12 yozilib qolmaganini tekshiring."],
    ],
  },
  s21: {
    oddiy: `Mashina rulini tasavvur qiling. Ba'zisi juda «yumshoq»: ko'p aylantirsangiz ham mashina sekin buriladi. Ba'zisi juda «sezgir»: sal tegsangiz, bir chetdan ikkinchi chetga uloqtiradi. **k** — shu sezgirlik.

Sekin yurganda yumshoq rul ham yetadi, chunki tuzatishga vaqt bor. Tez yurganda esa burilish birdan keladi va kuchliroq javob kerak.

Shuning uchun ikki sonni birga qidiramiz: avval quvvatni oshirasiz, robot chiqib ketsa, k ni biroz ko'tarasiz.`,
    xato: [
      ["«Vaqt tugadi: 15 s ichida bajarilmadi» — robot chiziqda edi", "Quvvat yetmaydi. 65% da eng yaxshi natija ham 16,3 s, undan yuqori kerak."],
      ["«Vaqt tugadi: 15 s ichida bajarilmadi» — robot burilishda chiqib ketgan", "Endi quvvatni emas, k ni o'zgartiring: u shu tezlik uchun kichik."],
      ["Ikkala sonni birga o'zgartirdingiz va natija yomonlashdi", "Qaysi biri ta'sir qilganini bilib bo'lmaydi. Birini qoldirib, ikkinchisini o'zgartiring va natijani yozib boring."],
    ],
  },
  s22: {
    oddiy: `Notanish ko'chada yuryapsiz, sizga «yashil belgi turgan muyulishda chapga buril» deyishdi. Uch ish bor: belgini ko'rguncha yurish, burilish, yangi ko'chada davom etish.

Belgini ko'rdingiz, lekin muyulishning o'ziga hali bir qadam bor. O'sha zahoti burilsangiz, ko'chaga emas, devorga qarab qolasiz. Robotda ham shunday: sensor g'ildiraklardan 8 sm oldinda. Avval ozgina oldinga yurib, g'ildiraklarni kesishmaga olib kelish kerak.`,
    xato: [
      ["Robot kesishmadan burilmay o'tib ketdi", "Birinchi bosqich «Doimo takrorlash» ichida. U tugamaydi, burilishga navbat kelmaydi. «Yashil rangni ko'rsa» gacha takrorlashdan foydalaning."],
      ["Robot yashilda teskari tomonga burildi", "Tarmoqlar chap tomonda, burilish −90° bo'lishi kerak."],
      ["Burildi, lekin yangi chiziqda yurmadi", "Burilishdan keyin chiziqni kuzatish yana kerak: birinchi takrorlash allaqachon tugagan."],
    ],
  },
  s23: {
    oddiy: `Zinadan panjarani ushlab tushyapsiz, bir joyda panjara uzilib qolgan. Qo'lingiz bilan uni yon tomondan qidira boshlasangiz, muvozanatni yo'qotasiz. To'g'risi — ikki qadam to'g'ri tushish, panjara yana boshlanadi.

Oddiy formula «panjarani yon tomondan qidiradi»: to'liq oqni ko'rib, chapga keskin buriladi. Unga bitta qoida qo'shamiz: **hammasi oq bo'lsa, tuzatma, to'g'ri yur**.

Oddiy yurishda ham sensor oqroq joyga chiqib turadi. Shuning uchun chegara yuqori, 90 atrofida: qoida faqat chiziq umuman yo'q bo'lganda ishlasin.`,
    xato: [
      ["Robot uzilishga yetib, orqaga burilib ketdi", "«Yorug'lik > 90» sharti yo'q yoki tarmoqlar almashib qolgan. Robot oq joyda chiziqni chapdan qidirib, kelgan yo'liga qaytyapti."],
      ["Robot uzilishda katta doira bo'ylab ketdi", "Uzilish tarmog'ida rul 0 emas. U yerda faqat to'g'ri yurish kerak."],
      ["Shart bor, robot esa baribir orqaga qaytyapti", "Chegara 100 yoki undan katta. Sensor 100 dan ortiq ko'rsatmaydi, shuning uchun shart hech qachon rost bo'lmaydi."],
    ],
  },
  l9: {
    oddiy: `**Masofa sensori** — ko'z o'rnidagi ruletka: oldinga qarab, necha santimetr bo'sh joy borligini aytadi. Oldinda hech narsa topmasa, 255 deydi. Bu «255 sm» emas, «ko'rinmayapti» degani.

**Giroskop** — robot ichidagi kompas kabi, lekin shimolni bilmaydi. U faqat boshidan beri qancha burilganini **qo'shib boradi**: o'ngga 90, keyin yana o'ngga 90 — 180 ko'rsatadi. Chapga 90 qaytsa — yana 90.

Nega burilishda vaqt emas, giroskop? Vaqt — «taxminan shuncha aylandim», giroskop — «aynan shuncha burildim».`,
    xato: [
      ["«Giroskop har burilishdan keyin o'zi nolga qaytadi»", "Yo'q, u yig'ib boradi. Nolga qaytarish uchun alohida blok bor."],
      ["«Giroskop bo'yicha 90° burilish» robotni 90 raqamiga buradi", "Bu blok hozirgi holatdan yana 90° buradi. Giroskopda allaqachon 90 bo'lsa, 180 bo'ladi."],
      ["«Masofa robot markazidan o'lchanadi»", "Sensor old tomonda. Robotning orqasi va yonidagi narsalarni u ko'rmaydi."],
    ],
  },
  l10: {
    oddiy: `Bu labirintda yo'l oldindan ma'lum: uchta uzun yo'lak bor, oralarida ikki martadan burilish. Uni «devorgacha yur, buril» degan bitta gap bilan aytsa bo'ladi, faqat burilish tomoni almashadi: chap, chap, o'ng, o'ng.

Qog'ozga labirintni chizing va barmog'ingizni yurgizing. Har burchakda to'xtab, o'zingizni robot o'rniga qo'ying: **siz qaragan tomonga nisbatan** qayoqqa burilasiz? Xaritada pastga ketayotgan robotning o'ngi sizning chapingizda bo'ladi — adashish shu yerda boshlanadi.`,
    xato: [
      ["Robot devorga taqalib qoldi", "Burilish tomoni noto'g'ri yoki «to'xtatish»dan keyin burilish yo'q. Ketma-ketlikni barmog'ingiz bilan tekshiring."],
      ["Burildi, lekin yurmadi", "Har burilishdan keyin «Rul bilan yurish» qayta kerak: burilish bloki motorlarni to'xtatadi."],
      ["Burilgan zahoti yana burildi", "Solishtirish belgisi teskari: «masofa > 12» deyarli doim rost. Devorga yaqinlashishni kutish uchun < kerak."],
    ],
  },
  s24: {
    oddiy: `Chiroq o'chgan notanish uyda chiqishni qidiryapsiz. Eng ishonchli yo'l — o'ng kaftni devorga qo'yib, uzmasdan yurish. Eshik o'ngda bo'lsa, kaftingiz bo'shliqqa tushadi va o'sha tomonga burilasiz. Boshi berk joyga kirsangiz, devor bo'ylab aylanib, o'zingiz chiqib ketasiz.

Robotning yonida sensor yo'q, shuning uchun u «kaft» o'rniga boshini buradi. Har katakda tartib bir xil: **o'ng → old → chap → orqa**. Ochiq birinchi tomonga yuradi. Eng avval o'ngga 90° buriladi, keyin yopiq bo'lsa, chapga 90° dan qaytib boradi.`,
    xato: [
      ["«Robot to'siqqa tegib ketdi» — bir necha katakdan keyin", "Katak masofasi aniq emas. 40 sm yurish uchun quvvat va vaqt mos bo'lsin: 50% da 2 soniya, 40% da 2,5 soniya."],
      ["Robot yopiq tomonga yurdi", "«Yo'l ochiq» sharti faqat bir marta tekshirilgan. «Agar» emas, «masofa > 25» gacha takrorlash kerak: ikki yoki uch marta burilishga to'g'ri keladi."],
      ["«Robot to'siqqa tegib ketdi» — birinchi yurishdayoq", "Belgi teskari. Takrorlash yo'l **ochiq** bo'lguncha (masofa > 25) davom etadi, yopiq bo'lguncha emas."],
    ],
  },
  l12: {
    oddiy: `Dastur oddiy aylanadagi bilan bir xil, yo'l esa qiyinroq: burilishlar keskin va ikki tomonga. Keng yo'lda rulni sal burish yetadi, tor ko'chada esa **qattiqroq** burish kerak. Robotda burish kuchi — koeffitsient.

Shuning uchun avval koeffitsientni 1,2 atrofida oling va quvvatni 30% qoldiring. Robot trassani bir marta sekin bo'lsa ham to'liq o'tsin: vaqt yetarli, 120 soniya. Tezlikni keyin oshirasiz.`,
    xato: [
      ["Robot birinchi keskin burilishda chiqib ketdi va aylanib qoldi", "Koeffitsient kichik: 0,6 oddiy aylanaga yetadi, bu trassaga esa yetmaydi. 1,2 qilib ko'ring."],
      ["Robot chiziqni kuzatmay, bitta doira bo'ylab yuribdi", "Yurish bloki «Doimo takrorlash» ichida emas. Rul bir marta hisoblangan va shundayligicha qolgan."],
      ["Robot chiziqdan chiqdi, vaqt esa hali ketyapti", "Kutmang, dasturni to'xtating. Qaysi burilishda chiqqanini eslab qoling: tuzatish o'sha joy uchun kerak."],
    ],
  },
  l13: {
    oddiy: `Avtobusda ketyapsiz va o'z bekatingizda tushishingiz kerak. Boshqa bekatlar ham o'tadi, lekin siz faqat bittasini kutasiz. Unga yetguncha — o'tirib ketish, yetganda — tushish.

Dasturda «o'tirib ketish» — chiziq bo'ylab yurish, «bekat» — qizil rang. **«… gacha takrorlash»** aynan shunday ishlaydi: shart bajarilguncha ichidagini qaytaradi, bajarilgach, pastdagi blokka o'tadi.`,
    xato: [
      ["Robot qizildan ham o'tib ketdi", "«Doimo takrorlash» ishlatilgan yoki boshqa rang tanlangan. Doimo takrorlash hech qachon tugamaydi, to'xtatishga navbat kelmaydi."],
      ["Robot joyidan deyarli qimirlamay to'xtadi", "Takrorlashda «toki» tanlangan: boshida qizil yo'q, demak takrorlash bajarilmadi. «gacha takrorlash»ga almashtiring."],
      ["Robot sariq yoki yashil belgida to'xtadi", "Shartda o'sha rang tanlanib qolgan. Belgilar ketma-ketligi: sariq, yashil, ko'k, qizil."],
    ],
  },
  l14: {
    oddiy: `Robotning qo'li yo'q, yukni ko'tara olmaydi, faqat oldi bilan itaradi. Qorni kurak bilan surganni eslang: to'g'ri sursangiz, qor kurak oldida turadi, keskin bursangiz, chetdan to'kilib qoladi.

Demak, har yuk uchun reja bir xil: yukning **orqasiga** o'tish → bazaga qarab turish → to'g'ri itarish → orqaga chekinish. Yuk, robot va baza bir chiziqda bo'lsa, burilish kerak bo'lmaydi.

Uchta yukni birdan rejalamang. O'rtadagisi oson, shundan boshlang.`,
    xato: [
      ["Yuk yo'lda yonga sirg'alib ketdi", "Itarayotganda burilgansiz yoki yuk robot o'rtasiga to'g'ri kelmagan. Avval buriling, keyin iting."],
      ["Yuk bazaga kirdi, keyin yana chiqib ketdi", "Robot chekinmasdan burilgan va yukni turtib chiqargan. Avval manfiy quvvat bilan orqaga yuring."],
      ["«Vaqt tugadi: 120 s ichida bajarilmadi (bazada 1/3 ta yuk)»", "Dastur to'g'ri yo'lda, faqat tugamagan. Ikkinchi yuk uchun yo'lni chizing: burilish, yurish, burilish, itarish."],
    ],
  },
  s25: {
    oddiy: `Hovuz bo'yida to'p o'ynayapsiz. Uchta qoidangiz bor, lekin birinchisi — suvga yiqilmaslik. To'p qanchalik yaqin bo'lmasin, chetga kelib qolsangiz, avval orqaga qaytasiz.

«Agar … aks holda agar … aks holda» shu tartibni saqlaydi. Robot savollarni **yuqoridan pastga** beradi va birinchi «ha»da to'xtaydi:

1. Chetdamanmi? → orqaga.
2. Raqib yaqinmi? → hujum.
3. Hech biri emas → aylanib qidirish.

Tartibni almashtirsangiz, bloklar o'sha-o'sha, robot esa boshqacha o'ylaydi.`,
    xato: [
      ["«Robot ringdan chiqib ketdi!»", "Hujum sharti himoyadan yuqorida yoki orqaga qaytish quvvati manfiy emas. Oq chegara tekshiruvi eng birinchi bo'lsin."],
      ["Robot raqibni surib chiqardi, keyin ham o'sha tomonga intilaverdi", "Hujum chegarasi katta: robot ringdan tashqaridagi blokni ham ko'ryapti. 42 atrofida qoldiring."],
      ["«Aks holda agar» qismi topilmayapti", "«Agar» blokidagi ⚙ belgisini bosing va ochilgan oynachada «aks holda agar»ni «agar» ichiga torting."],
    ],
  },
  s26: {
    oddiy: `Katta ish oldida qo'rqmaslikning yo'li — uni maydalash. Oshxonani ta'mirlayotgan usta ham hamma ishni birdan boshlamaydi: avval sim, keyin suvoq, keyin bo'yoq. Har birini tekshirib, keyingisiga o'tadi.

Bu missiyada yangi blok yo'q, hammasini alohida darslarda bajargansiz:

- kodgacha yurish — «Rangni topish» darsi;
- tanlash — «Agar va aks holda» darsi;
- itarish va chekinish — «Oldinga 60 sm va orqaga» darsi;
- uyga qaytish — «Devordan 15 sm da to'xtash» darsi.

Qaysi bosqichda to'xtab qolsangiz, o'sha darsni ochib, dasturingizga qarang.`,
    xato: [
      ["Robot rangli koddan to'xtamay o'tib ketdi", "Shartda «va» turibdi. Rang bir paytda ham qizil, ham ko'k bo'lolmaydi. «Yoki»ga almashtiring."],
      ["Yuk joyida, robot esa START tomonga qaytmadi", "Itargandan keyingi burilish noto'g'ri. Qizil tomonda yana 90°, ko'k tomonda yana −90° kerak, shunda robot orqasiga qaraydi."],
      ["«2-sinov: …» xabari chiqdi", "Birinchi rangda hammasi to'g'ri, xato ikkinchi rang tarmog'ida. Ikki tarmoqni yonma-yon qo'yib solishtiring: burilishlarning ishorasi teskari bo'lishi kerak."],
    ],
  },
  l15: {
    oddiy: `Bloklar va Python — bitta fikrning ikki xil yozuvi. «Rul bilan yurish: rul 0, quvvat 40» bloki Pythonda \`robot.steer(0, 40)\` bo'ladi: avval **kim** (robot), keyin **nima qilsin** (steer), qavsda **qanday** (0 va 40).

Blokning «ichi» esa qator boshidagi bo'sh joy bilan ko'rsatiladi. \`while True:\` ostida 4 ta bo'sh joy bilan yozilgan hamma qator — takrorlash ichida.

O'rganishning eng oson yo'li: o'zingizning ishlagan dasturingizni «Python (ko'rish)»da oching va har blokni o'z qatori bilan juftlang.`,
    xato: [
      ["Takrorlash ichidagi qator bo'sh joysiz yozilgan", "Python uni takrorlash ichida deb bilmaydi va xato beradi. Har ichki qator oldida 4 ta bo'sh joy bo'lsin."],
      ["\`Robot\` va \`robot\` adashtirildi", "Python katta-kichik harfni farqlaydi. \`Robot\` — robot turi, \`robot\` — siz yaratgan aniq robot."],
      ["1,2 vergul bilan yozildi", "Pythonda kasr nuqta bilan yoziladi: \`1.2\`. Vergul esa ikki alohida sonni ajratadi."],
    ],
  },
};
