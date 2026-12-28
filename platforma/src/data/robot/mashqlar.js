// «Virtual robototexnika» kursining kichik mashqlari (5–8-sinf). Har dars bitta ko'nikma:
//   body  — qisqa tushuntirish (markdown)
//   guess — simulyatordan oldingi taxmin: { q, options, answer, why }
//   task, hints, field — simulyator topshirig'i (maydonlar: simulyator/mashqlar.js)
//   extra — topshiriqdan keyin o'zgartirib ko'rish; real — haqiqiy to'plami borlar uchun
export const MASHQ = {
  s1: {
    id: 's1', type: 'sim', title: "Birinchi amaliyot: marrada to'xtash", minutes: 10, field: 'marra',
    body: `Robotni yurgizish uchun ikki xil blok bor va ularning farqi muhim.

- **Rul bilan yurish: rul … quvvat …** motorlarni *yoqadi* va shu zahoti keyingi blokka o'tadi. Robot qachon to'xtashini bu blok bilmaydi.
- **Rul … quvvat … bilan … soniya yurish** motorlarni yoqadi, shuncha vaqt kutadi va o'zi to'xtatadi.

Birinchi blokdan foydalansangiz, undan keyin **… soniya kutish** va **Motorlarni to'xtatish** kerak bo'ladi. Aks holda dastur bir lahzada tugaydi va robot joyidan deyarli qimirlamaydi.`,
    guess: {
      q: "Dasturda faqat bitta blok bor: «Rul bilan yurish: rul 0, quvvat 50». Undan keyin hech narsa yo'q. Robot nima qiladi?",
      options: ["Devorgacha yuradi", "Bir metr yurib to'xtaydi", "Deyarli joyida qoladi", "Orqaga yuradi"], answer: 2,
      why: "Dastur motorlarni yoqadi va shu zahoti tugaydi. Dastur tugagach motorlar o'chadi. Yurish davom etishi uchun kutish bloki kerak.",
    },
    task: "Robot yashil MARRA zonasiga borib to'xtashi va u yerda 1 soniya turishi kerak. Vaqt: 40 soniya.",
    hints: [
      "Eng oson yo'l — bitta blok: «Rul … quvvat … bilan … soniya yurish». Rul 0 bo'lsa, robot to'g'ri yuradi.",
      "Avval 50% quvvat va 3 soniya bilan sinang. Robot MARRAgacha qancha yetmaganini xabarda ko'rasiz.",
      "50% quvvatda robot sekundiga 20 sm yuradi, MARRA o'rtasigacha esa taxminan 1 metr bor.",
    ],
    extra: "Xuddi shu ishni ikkinchi yo'l bilan bajaring: «Rul bilan yurish», «… soniya kutish» va «Motorlarni to'xtatish». Keyin kutish blokini olib tashlang va nima bo'lishini kuzating.",
    real: "Haqiqiy EV3 da «Move Steering» blokining «On» va «On for Seconds» rejimlari aynan shu ikki blokka to'g'ri keladi.",
  },
  s2: {
    id: 's2', type: 'sim', title: 'Dasturdagi xatoni topish', minutes: 10, field: 'xato',
    body: `Dasturchi vaqtining katta qismi yangi kod yozishga emas, xatoni topishga ketadi. Buning tartibi bor:

1. **Ishga tushiring** va robot *nima qilganini* aytib bering.
2. Robot *nima qilishi kerak edi* — shuni solishtiring.
3. Farq **qaysi blokda** boshlanganini toping. Shu yerda **Qadam-baqadam** rejimi yordam beradi: dastur har blokdan oldin to'xtaydi, bajariladigan blok yoritiladi.
4. **Bittadan** tuzating va qayta sinang. Birdaniga ikki joyni o'zgartirsangiz, qaysi biri yordam berganini bilmaysiz.`,
    guess: {
      q: "Robot chapga burilishi o'rniga o'ngga burildi. Xatoni avval qayerdan qidirasiz?",
      options: ["Burilish blokidagi sonning ishorasidan", "Yurish vaqtidan", "Motor quvvatidan", "Sensor portidan"], answer: 0,
      why: "Burilish blokida musbat son o'ngga, manfiy son chapga buradi. Tomon teskari bo'lsa, birinchi gumon — ishora.",
    },
    task: "Muharrirda tayyor dastur turibdi, unda 2 ta xato bor. Ularni topib tuzating: robot chizilgan yo'l bo'ylab yurib, MARRAda to'xtashi kerak.",
    hints: [
      "Dasturni «Qadam-baqadam» rejimida ishga tushiring. Birinchi blok to'g'ri ishlaydimi? Ikkinchisi-chi?",
      "Birinchi xato: robot MARRAga teskari tomonga buriladi.",
      "Ikkinchi xato: oxirgi yo'l 60 sm. 40% quvvatda (sekundiga 16 sm) bunga necha soniya kerak?",
    ],
    extra: "Do'stingiz uchun topshiriq tuzing: to'g'ri dasturga bitta xato kiriting va uni topishini so'rang.",
  },
  s3: {
    id: 's3', type: 'sim', title: "Tezlikni o'lchash: vaqtdan masofaga", minutes: 15, field: 'tezlik',
    body: `Robotga «90 sm yur» deb aytib bo'lmaydi: blokda faqat vaqt bor. Demak, masofani vaqtga o'zimiz aylantiramiz.

**1-qadam. O'lchash.** Robotni aniq vaqt yurgizib, qancha yo'l bosganini chizg'ichdan o'qiymiz. Masalan, 3 soniyada 48 sm. «Ustdan» ko'rinishida chizg'ich aniqroq ko'rinadi.

**2-qadam. Tezlik.** Tezlik = masofa ÷ vaqt = 48 ÷ 3 = **16 sm/s**.

**3-qadam. Hisoblash.** Endi istalgan masofa uchun: vaqt = masofa ÷ tezlik. 80 sm uchun 80 ÷ 16 = **5 soniya**.

| Quvvat | Tezlik |
| --- | --- |
| 40% | 16 sm/s |
| 50% | 20 sm/s |
| 100% | 40 sm/s |

Taxmin qilib o'nta urinish qilgandan ko'ra, bitta o'lchov va bitta bo'lish amali tezroq natija beradi.`,
    guess: {
      q: "Jadvalga qarab ayting: 30% quvvatda tezlik qancha bo'ladi?",
      options: ["6 sm/s", "10 sm/s", "12 sm/s", "15 sm/s"], answer: 2,
      why: "Jadvalda quvvat va tezlik bir xil marta o'zgaradi: 100% da 40 sm/s, demak har 10% ga 4 sm/s to'g'ri keladi. 30% uchun 12 sm/s.",
    },
    task: "Quvvatni 30% dan oshirmasdan yurib, startdan roppa-rosa 90 sm da (±3 sm) to'xtang. Avval o'lchang, keyin hisoblang.",
    hints: [
      "30% quvvatda 2 soniya yurib, robot g'ildiragi chizg'ichning qaysi belgisida to'xtaganini qarang.",
      "Tezlik = masofa ÷ vaqt. Keyin 90 ni shu tezlikka bo'ling.",
      "30% quvvatda tezlik 12 sm/s: 90 ÷ 12 = ?",
    ],
    extra: "20% quvvatda ham 90 sm da to'xtang. Vaqt necha marta uzaydi?",
    real: "Haqiqiy robotda tezlik batareya zaryadi va g'ildirak o'lchamiga bog'liq, shuning uchun uni har safar o'zingiz o'lchang.",
  },
  s4: {
    id: 's4', type: 'sim', title: 'Oldinga 60 sm va orqaga', minutes: 10, field: 'orqaga',
    body: `Orqaga yurish uchun robotni burish shart emas: **quvvat manfiy** bo'lsa, g'ildiraklar teskari aylanadi. Bu musobaqada ko'p kerak bo'ladi: robot yukni qo'yib, burilmasdan orqaga chekinadi.

Burilmasdan qaytishning yana bir foydasi bor. Har burilish kichik xato qo'shadi, burilish bo'lmasa xato ham kamroq yig'iladi.`,
    guess: {
      q: "Robot 40% quvvatda 3 soniya oldinga yurdi. Aynan startga qaytishi uchun qaysi blok kerak?",
      options: ["Quvvat 40, 3 soniya", "Quvvat −40, 3 soniya", "Quvvat −40, 6 soniya", "Quvvat 40, −3 soniya"], answer: 1,
      why: "Tezlik va vaqt bir xil bo'lsa, masofa ham bir xil bo'ladi. Faqat yo'nalish teskari: buni quvvat ishorasi hal qiladi. Vaqt manfiy bo'lolmaydi.",
    },
    task: "Qizil chiziqqacha 60 sm yuring, keyin burilmasdan orqaga qaytib STARTda to'xtang. Chiziqdan ko'pi bilan 6 sm o'tish mumkin.",
    hints: [
      "Ikkita bir xil blok yetarli: «Rul … quvvat … bilan … soniya yurish».",
      "40% quvvatda tezlik 16 sm/s. 60 ÷ 16 = ?",
      "Ikkinchi blokda faqat quvvatning ishorasi o'zgaradi.",
    ],
    extra: "Oldinga 40% quvvatda, orqaga 20% quvvatda yurib qayting. Ikkinchi vaqtni qanday topasiz?",
  },
  s5: {
    id: 's5', type: 'sim', title: 'Burilishning ikki usuli', minutes: 15, field: 'ikki-burilish',
    body: `Ikki g'ildirakli robot ikki xil buriladi.

**Joyida burilish.** G'ildiraklar qarama-qarshi aylanadi: rul 100 yoki −100, yoxud «Giroskop bo'yicha … ° burilish» bloki. Robot joy egallamaydi, tor yerda qulay.

**Yoy bo'ylab burilish.** Ikkala g'ildirak ham oldinga aylanadi, lekin biri sekinroq: rul 10 dan 50 gacha. Robot to'xtamasdan, silliq buriladi va vaqt yutadi.

Yoyning kattaligi rulga bog'liq. Simulyatordagi robot uchun:

| Rul | Yoy radiusi |
| --- | --- |
| ±10 | 54 sm |
| ±25 | 18 sm |
| ±50 | 6 sm (bitta g'ildirak to'xtab turadi) |

Rul qancha katta bo'lsa, yoy shuncha kichik.`,
    guess: {
      q: "Robot 18 sm radiusli yoy bilan yarim aylana yasadi. Yangi yo'li eskisidan qancha uzoqda bo'ladi?",
      options: ["9 sm", "18 sm", "27 sm", "36 sm"], answer: 3,
      why: "Yarim aylananing ikki uchi orasidagi masofa diametrga teng: 2 × 18 = 36 sm.",
    },
    task: "Ustunni yoy bo'ylab aylanib o'ting (joyida burilmasdan), MARRAga boring va u yerda joyida 180° burilib to'xtang.",
    hints: [
      "Yo'l to'rt qism: to'g'ri 80 sm, chapga yarim aylana, to'g'ri 80 sm, joyida 180° burilish.",
      "Chapga yoy uchun rul −25. Yarim aylana 40% quvvatda ≈ 4,7 soniya davom etadi.",
      "Vaqt o'rniga giroskopdan ham foydalansa bo'ladi: rul −25 bilan yurib, giroskop −180 bo'lguncha kuting.",
    ],
    extra: "Yoyni rul −10 bilan bajaring. Robot qayerga boradi va nega MARRAga tusha olmaydi?",
    real: "Haqiqiy robotda yoy radiusi g'ildiraklar orasidagi masofaga bog'liq: oraliq keng bo'lsa, yoy ham kengayadi.",
  },
  s6: {
    id: 's6', type: 'sim', title: "Uchburchak va oltiburchak: takrorlash", minutes: 15, field: 'kopburchak',
    body: `Kvadratda to'rtta bir xil qism bor edi: tomon va burilish. Boshqa muntazam ko'pburchaklarda ham shunday, faqat soni va burchagi o'zgaradi.

Robot shaklni to'liq aylanib, yana boshlang'ich tomonga qarasa, jami **360°** burilgan bo'ladi. Shuning uchun:

**bitta burilish = 360 ÷ tomonlar soni**

| Shakl | Tomon | Burilish |
| --- | --- | --- |
| Uchburchak | 3 | 120° |
| Kvadrat | 4 | 90° |
| Oltiburchak | 6 | ? |

Ko'p adashiladigan joy: teng tomonli uchburchakning *ichki* burchagi 60°, robot esa *tashqi* burchakka, ya'ni 120° ga buriladi. Chunki u to'g'ri ketayotgan yo'lidan buriladi.`,
    guess: {
      q: "Oltiburchakda robot har burchakda necha gradusga burilishi kerak?",
      options: ["120°", "60°", "90°", "36°"], answer: 1,
      why: "360 ÷ 6 = 60°.",
    },
    task: "Avval tomoni 40 sm uchburchakni chapga burilib, keyin tomoni 25 sm oltiburchakni o'ngga burilib aylanib chiqing. «… marta takrorlash» blokidan foydalaning.",
    hints: [
      "Ikkita takrorlash bloki kerak: biri 3 marta, ikkinchisi 6 marta.",
      "Har birining ichida ikki blok bo'ladi: vaqt bo'yicha yurish va giroskop bo'yicha burilish.",
      "40% quvvatda 40 sm uchun 2,5 soniya, 25 sm uchun ≈ 1,56 soniya. Uchburchakda burilish −120°, oltiburchakda 60°.",
    ],
    extra: "Tomonlar sonini 12 ga, tomonni 10 sm ga o'zgartiring. Yo'l qaysi shaklga o'xshab qoldi?",
  },
  s7: {
    id: 's7', type: 'sim', title: "Ustunlar orasidan ilon izi", minutes: 20, field: 'ilon',
    body: `Bu topshiriqda bitta to'g'ri javob yo'q: yo'lni o'zingiz rejalaysiz. Muhandislar avval qog'ozda chizadi, keyin dastur yozadi.

**Rejalash tartibi:**

1. Robot o'tadigan nuqtalarni belgilang. Maydonda ular halqa bilan ko'rsatilgan.
2. Nuqtalarni to'g'ri kesmalar bilan tutashtiring.
3. Har kesma uchun ikki sonni yozing: **burilish burchagi** va **uzunlik**.
4. Uzunlikni vaqtga aylantiring: 40% quvvatda vaqt = sm ÷ 16.

Robotning eni ham bor: markazi ustundan kamida 10 sm uzoqda o'tsin, aks holda yoni bilan tegib ketadi.`,
    guess: {
      q: "Robot birinchi kesmada 26° o'ngga qaragan. Keyingi kesma to'g'ri yo'nalishdan 44° chapga ketadi. Robot necha gradus burilishi kerak?",
      options: ["18° chapga", "44° chapga", "70° chapga", "26° chapga"], answer: 2,
      why: "Avval 26° qaytib to'g'ri yo'nalishga keladi, keyin yana 44° chapga: 26 + 44 = 70°.",
    },
    task: "Birinchi ustunni pastdan, ikkinchisini yuqoridan, uchinchisini yana pastdan aylanib o'tib, MARRAga yeting. Ustunga tegsangiz, urinish tugaydi.",
    hints: [
      "Bir yo'la hammasini yozmang. Avval birinchi halqagacha yetib boring, keyin keyingi kesmani qo'shing.",
      "Birinchi kesma: o'ngga 26°, 50 sm. Ikkinchi va uchinchi kesmalar 63 sm dan.",
      "Burilishlar ketma-ketligi: 26°, −70°, 89°, −84°. Oxirgi kesma 35 sm.",
    ],
    extra: "Vaqtni qisqartirib ko'ring: quvvatni 60% ga oshirsangiz, soniyalarni qanday o'zgartirasiz?",
  },
  s8: {
    id: 's8', type: 'sim', title: 'Avtoparkovka', minutes: 15, field: 'parkovka',
    body: `Zamonaviy mashinalar o'zi parkovka qiladi. Ularning dasturi ham bosqichlarga bo'lingan: joyni top → yonidan o't → buril → orqaga kir → to'xta.

Orqa bilan kirishning sababi bor: chiqishda haydovchi yo'lni ko'rib turadi. Robotda ham shunday, uning sensorlari oldinda.

Bu yerda aniqlik muhim. Yo'lda 5 sm xato bo'lsa, robot joy o'rtasiga emas, mashinaga qarab orqaga yuradi. Shuning uchun bosqichlarni birma-bir sozlang.`,
    guess: {
      q: "Robot o'ng tomonga qarab yuribdi, parkovka joyi yo'lning o'ng (pastki) tomonida. Orqa bilan kirish uchun qaysi tomonga buriladi?",
      options: ["O'ngga 90°", "Chapga 90°", "O'ngga 180°", "Burilmaydi"], answer: 1,
      why: "Orqasi joyga qarashi kerak, demak oldi teskari tomonga, ya'ni chapga buriladi.",
    },
    task: "Ikki mashina orasidagi P joyiga orqa bilan kiring: oxirida robotning oldi yo'lga qarab tursin. Mashinalarga tegmang.",
    hints: [
      "Uch bosqich: P ro'parasigacha yurish, burilish, orqaga yurish.",
      "P ning o'rtasigacha 100 sm bor. 40% quvvatda 100 ÷ 16 = 6,25 soniya.",
      "Burilish −90°, keyin manfiy quvvat bilan ≈ 42 sm orqaga.",
    ],
    extra: "Parkovkadan chiqib, startga qaytadigan qismini ham qo'shing.",
  },
  s9: {
    id: 's9', type: 'sim', title: "Masofa sensori: devordan 15 sm da to'xtash", minutes: 15, field: 'devor',
    body: `Shu paytgacha robot ko'r edi: hamma narsani oldindan hisoblab qo'ydik. Devor boshqa joyga ko'chsa, dastur ishlamay qoladi. **Sensor** robotga atrofni o'lchash imkonini beradi.

**Masofa sensori** (4-port) oldindagi to'siqqacha necha santimetr qolganini aytadi. Asosiy naqsh uch blokdan iborat:

1. **Rul bilan yurish** — motorlarni yoqamiz.
2. **… bo'lguncha kutish** — shart bajarilguncha kutamiz: masofa sensori < 15.
3. **Motorlarni to'xtatish**.

Bu yerda «… soniya yurish» emas, aynan «Rul bilan yurish» kerak: qancha yurishni vaqt emas, sensor hal qiladi.

Robot bir zumda to'xtamaydi, 40% quvvatda yana 1–2 sm siljiydi. Bu **inersiya**.`,
    guess: {
      q: "Dasturda «masofa < 15 bo'lguncha kutish» yozilgan. Quvvat 40% o'rniga 100% bo'lsa, robot devordan qancha narida to'xtaydi?",
      options: ["Roppa-rosa 15 sm", "15 sm dan uzoqroqda", "15 sm dan yaqinroqda", "To'xtamaydi"], answer: 2,
      why: "Tezlik katta bo'lsa, robot shart bajarilgandan keyin ham ko'proq siljiydi va devorga yaqinroq boradi. Sinab ko'ring: farq 3 sm dan oshadi.",
    },
    task: "Devorga yaqinlashib, undan 15 sm (±3 sm) narida to'xtang. Devor har ishga tushirishda boshqa joyda bo'ladi.",
    hints: [
      "«… bo'lguncha kutish» blokiga Mantiq bo'limidagi solishtirish blokini qo'ying: chapda masofa sensori, belgi <, o'ngda son.",
      "Kutish blokidan oldin «Rul bilan yurish», keyin «Motorlarni to'xtatish» turishi kerak.",
      "Robot juda yaqin borsa, quvvatni kamaytiring yoki sondagi 15 ni 16 qiling.",
    ],
    extra: "Quvvatni 20, 40, 80, 100 qilib, har safar oxirgi masofani yozib boring. Tezlik ikki marta oshsa, siljish ham ikki marta oshadimi?",
    real: "EV3 ultratovush sensori 3 sm dan yaqin to'siqni aniq o'lchay olmaydi, yumshoq mato esa tovushni yutadi.",
  },
  s10: {
    id: 's10', type: 'sim', title: 'Tegish sensori: tegib qaytish', minutes: 10, field: 'tegish',
    body: `**Tegish sensori** (1-port) eng sodda sensor: faqat ikki javob beradi — *bosilgan* yoki *bosilmagan*. Shuning uchun uni shart o'rniga to'g'ridan-to'g'ri qo'yish mumkin, solishtirish bloki kerak emas:

**[tegish sensori 1 bosilgan] bo'lguncha kutish**

Robot changyutgichlar ham shunday ishlaydi: old bamper devorga tegadi, robot orqaga chekinadi va buriladi. Chekinish muhim: devorga taqalib turgan robot burilsa, burchagi devorga ishqalanadi.`,
    guess: {
      q: "Tegish sensori bilan masofa sensorining asosiy farqi nima?",
      options: ["Tegish sensori to'siqqa yetgandagina xabar beradi", "Tegish sensori masofani aniqroq o'lchaydi", "Masofa sensori faqat devorni ko'radi", "Farqi yo'q"], answer: 0,
      why: "Masofa sensori to'siqni oldindan ko'radi, tegish sensori esa faqat tekkanda biladi. Buning evaziga u juda ishonchli: noto'g'ri o'lchov bo'lmaydi.",
    },
    task: "Devorga tekkuncha yuring, keyin taxminan 20 sm orqaga chekinib to'xtang. Devor har safar boshqa joyda.",
    hints: [
      "Yurish va kutish naqshi oldingi darsdagidek, faqat shart boshqa: tegish sensori bosilgan.",
      "Tekkandan keyin motorlarni to'xtating, so'ng manfiy quvvat bilan vaqt bo'yicha yuring.",
      "40% quvvatda 20 sm uchun 20 ÷ 16 = 1,25 soniya.",
    ],
    extra: "Qaytgandan keyin 180° burilib, orqadagi devorga ham tegib keladigan qiling.",
  },
  s11: {
    id: 's11', type: 'sim', title: "Rang sensori: chiziqqacha yurish", minutes: 10, field: 'chiziqqacha',
    body: `**Rang sensori** (3-port) robotning old qismida, pastga qarab turadi. U ostidagi sirtning rangini aytadi: qora, oq, qizil, sariq, yashil yoki ko'k.

Musobaqa maydonlarida qora chiziq «bu yerda to'xta» belgisi bo'lib xizmat qiladi. Vaqt bilan hisoblangan yo'lda har metrda bir-ikki santimetr xato yig'iladi; chiziqni ko'rib to'xtagan robotda esa xato **noldan boshlanadi**.

Diqqat: sensor robot markazidan 8 sm oldinda. Sensor chiziqda bo'lganda g'ildiraklar hali chiziqqa yetmagan bo'ladi.`,
    guess: {
      q: "Sensor chiziqni ko'rdi va robot to'xtadi. G'ildiraklarni chiziq ustiga olib kelish uchun nima qilinadi?",
      options: ["Yana 8 sm oldinga yuriladi", "8 sm orqaga yuriladi", "180° buriladi", "Hech narsa: ular chiziqda"], answer: 0,
      why: "Sensor g'ildiraklardan 8 sm oldinda. G'ildiraklar chiziqqa kelishi uchun shuncha oldinga yurish kerak. Aniq burilishdan oldin shunday qilinadi.",
    },
    task: "Oldinga yurib, rang sensori qora chiziqni ko'rganda to'xtang. Chiziq har safar boshqa joyda.",
    hints: [
      "Sensorlar bo'limidan «rang sensori 3 qora rangni ko'rsa» blokini oling.",
      "Uni «… bo'lguncha kutish» ichiga qo'ying, oldiga «Rul bilan yurish», keyiniga «Motorlarni to'xtatish».",
      "Robot chiziqdan o'tib ketsa, quvvatni kamaytiring.",
    ],
    extra: "Chiziqda to'xtagach, yana 8 sm yurib 90° buriling. G'ildiraklar aynan chiziq ustida burilganini kuzating.",
    real: "Haqiqiy sensor xona yorug'ligiga sezgir: musobaqadan oldin u shu maydonning oq va qora joyida sozlanadi.",
  },
  s12: {
    id: 's12', type: 'sim', title: "Har rangga o'z buyrug'i", minutes: 15, field: 'ranglar',
    body: `Omborlardagi robotlar poldagi belgilarga qarab yuradi: bir belgi «buril», boshqasi «to'xta» degani. Biz ham shunday kelishuv tuzamiz:

| Rang | Buyruq |
| --- | --- |
| Qizil | O'ngga 90° |
| Yashil | Chapga 90° |
| Ko'k | To'xtash |

Bu maydonda ranglar tartibi doim bir xil: qizil, yashil, ko'k. Shuning uchun dastur ketma-ket yoziladi: *qizilgacha yur, buril, yashilgacha yur, buril, ko'kkacha yur, to'xta*. Bir xil naqsh uch marta takrorlanadi.

Tartib oldindan noma'lum bo'lsa, robot «agar qizil bo'lsa…» deb o'zi tanlashi kerak. Buni keyingi modulda o'rganasiz.`,
    guess: {
      q: "Robot qizilda to'xtab, o'ngga burildi va yana yurdi. Nega u darhol yana «qizil»ni ko'rib to'xtab qolmaydi?",
      options: ["Sensor bir rangni ikki marta ko'rmaydi", "Dastur endi yashilni kutyapti", "Qizil belgi o'chib ketadi", "Robot juda tez yuradi"], answer: 1,
      why: "Dastur ketma-ket bajariladi: qizilni kutish tugagan, endi navbat yashilni kutishda. Boshqa ranglar bu paytda e'tiborga olinmaydi.",
    },
    task: "Qizilda o'ngga, yashilda chapga buriling, ko'kda to'xtang. Ranglar orasidagi masofa har safar boshqacha.",
    hints: [
      "Avval faqat qizilgacha bo'lgan qismini yozib sinang: yurish, kutish, to'xtash, 90° burilish.",
      "Tayyor qismni nusxalang (Ctrl+C va Ctrl+V, Mac'da Cmd) va rang bilan burchakni o'zgartiring.",
      "Burilishdan oldin motorlarni to'xtatish shart, aks holda robot belgidan o'tib ketadi.",
    ],
    extra: "Har belgida ekranga rang nomini chiqaring: qayerda xato bo'lganini topish osonlashadi.",
  },
  s13: {
    id: 's13', type: 'sim', title: "Giroskop bilan to'g'ri yurish", minutes: 20, field: 'togri',
    body: `Haqiqiy robotda ikki motor hech qachon mutlaqo bir xil bo'lmaydi. Rul 0 bo'lsa ham, robot sekin-asta bir tomonga og'adi. Bu mashqdagi robotning **o'ng motori 6% sustroq**, shuning uchun u o'ngga og'adi.

Giroskop og'ishni ko'rsatadi: o'ngga og'sa qiymat musbat, chapga og'sa manfiy. Demak, og'ishni doim teskari tomonga tuzatib turish mumkin:

\`\`\`
rul = giroskop × (−2)
\`\`\`

- Robot 5° o'ngga og'di: rul = −10, robot chapga qaytadi.
- Robot 3° chapga og'di: rul = −3 × −2 = 6, robot o'ngga qaytadi.
- Og'ish yo'q: rul = 0.

Hisob bir marta emas, **Doimo takrorlash** ichida sekundiga o'nlab marta bajariladi. O'lchash → hisoblash → tuzatish: bu **teskari aloqa** deyiladi. Dron, avtopilot va giroskuter ham shu tamoyilda ishlaydi.`,
    guess: {
      q: "Formulada −2 o'rniga +2 yozilsa nima bo'ladi?",
      options: ["Robot to'g'ri yuradi", "Robot to'xtab qoladi", "Hech narsa o'zgarmaydi", "Og'ish tobora kuchayadi"], answer: 3,
      why: "Robot o'ngga og'sa, rul ham o'ngga buriladi va og'ishni kuchaytiradi. Teskari aloqada ishora xatosi eng ko'p uchraydigan xato.",
    },
    task: "Giroskop yordamida robotni to'g'rilab, yo'lak devorlariga tegmasdan yashil zonaga yeting.",
    hints: [
      "Avval giroskopsiz yurgizib ko'ring va robot qayerda devorga tegishini kuzating.",
      "«Doimo takrorlash» ichiga «Rul bilan yurish» qo'ying. Rul o'rniga Matematika bo'limidan ko'paytirish blokini joylang.",
      "Ko'paytirishning chap tomonida giroskop burchagi, o'ng tomonida −2. Quvvat 40.",
    ],
    extra: "−2 o'rniga −0,5 va −10 ni sinang. Qaysi birida robot sekin qaytadi, qaysi birida titraydi?",
    real: "Haqiqiy giroskop yoqilgan paytda robot qimirlamay turishi kerak, aks holda qiymat o'z-o'zidan suriladi.",
  },
  s14: {
    id: 's14', type: 'sim', title: "Taymer: noma'lum masofani o'lchash", minutes: 15, field: 'taymer',
    body: `Robotda chizg'ich yo'q, lekin **taymer** bor: u dastur boshlangandan beri o'tgan vaqtni soniyada ko'rsatadi. Tezlikni bilsak, vaqtdan masofani topamiz:

**masofa = tezlik × vaqt**

40% quvvatda tezlik 16 sm/s. Robot 5 soniya yurgan bo'lsa, 16 × 5 = 80 sm.

Bu safar javobni robotning o'zi hisoblaydi va **ekranga chiqarish** bloki bilan ko'rsatadi. Blok ichiga tayyor son emas, *hisob* qo'yiladi: taymer × 16.

Vaqtni qachon o'qish muhim. Taymer to'xtamaydi, shuning uchun natijani robot to'xtagan zahoti ekranga chiqaring.`,
    guess: {
      q: "Robot chiziqda to'xtadi, keyin 2 soniya kutdi va shundan keyin taymer × 16 ni ekranga chiqardi. Natija qanday bo'ladi?",
      options: ["To'g'ri", "32 sm ko'p", "32 sm kam", "Ikki baravar ko'p"], answer: 1,
      why: "Taymer kutish paytida ham sanaydi: ortiqcha 2 soniya × 16 = 32 sm qo'shilib qoladi.",
    },
    task: "Qora chiziqqacha 40% quvvatda yurib to'xtang va bosib o'tilgan masofani (sm) ekranga chiqaring. Xato 4 sm dan oshmasin.",
    hints: [
      "Birinchi qismi tanish: yurish, qora chiziqqacha kutish, to'xtatish.",
      "Ekran bo'limidagi «ekranga chiqarish» blokidan «Salom!» o'rniga ko'paytirish blokini qo'ying.",
      "Ko'paytirish: chapda «taymer, soniya», o'ngda 16.",
    ],
    extra: "Quvvatni 60% ga o'zgartiring. Formuladagi 16 o'rniga nima yoziladi?",
  },
  // ---------- 4-modul: qaror qabul qilish ----------
  s15: {
    id: 's15', type: 'sim', title: "Agar va aks holda: rangga qarab yo'l tanlash", minutes: 15, field: 'yol-tanlash',
    body: `Shu paytgacha dastur har safar bir xil bloklarni bajarardi. **Agar … unda … aks holda** bloki robotga tanlash imkonini beradi:

- shart **rost** bo'lsa, «unda» qismidagi bloklar bajariladi;
- shart **yolg'on** bo'lsa, «aks holda» qismi bajariladi.

Ikkalasidan har doim faqat bittasi ishlaydi. Keyin dastur blokdan pastga davom etadi.

Shart blok bajarilayotgan *bir lahzada* tekshiriladi. Shuning uchun robot avval belgi ustiga kelib to'xtashi, keyin rangni o'qishi kerak.

Belgini topishda uning rangi hali noma'lum. Oq maydonda yorug'lik ≈ 100%, har qanday rangli belgida esa ancha past. Demak, «yorug'lik < 60 bo'lguncha kutish» qizilda ham, yashilda ham to'xtatadi.`,
    guess: {
      q: "«Agar» bloki dasturning eng boshida, robot hali oq maydonda turganda qo'yildi: agar qizil bo'lsa, o'ngga, aks holda chapga. Belgi qizil. Robot qayoqqa buriladi?",
      options: ["Chapga", "O'ngga", "Burilmaydi", "Belgiga yetgach, o'ngga"], answer: 0,
      why: "Shart faqat bir marta, robot oq ustida turganda tekshirildi. Oq — qizil emas, demak «aks holda» ishladi. «Agar» bloki rangni kutib turmaydi.",
    },
    task: "Belgi qizil bo'lsa, o'ngga burilib A zonasida, yashil bo'lsa, chapga burilib B zonasida to'xtang. Dastur ikki xil belgida ketma-ket sinaladi, orada uni o'zgartirib bo'lmaydi.",
    hints: [
      "Tartib: yurish → belgigacha kutish → to'xtatish → agar / aks holda → zonagacha yurish.",
      "«Agar» ichiga faqat farq qiladigan ish kiradi: 90° yoki −90° burilish. Zonagacha yurish ikkalasida bir xil, uni «agar»dan keyin bir marta qo'ying.",
      "Burilgandan keyin zonagacha 50 sm bor. 40% quvvatda (16 sm/s) bu ≈ 3,1 soniya.",
    ],
    extra: "Shartni «qizil» o'rniga «yashil» bilan yozing. Dastur to'g'ri ishlashi uchun yana nimani almashtirish kerak?",
    real: "Haqiqiy EV3 da bu blok «Switch» deb ataladi. Xona yorug'ligi qiymatlarni o'zgartiradi, shuning uchun 60 chegarasini o'z maydoningizda o'lchab tanlang.",
  },
  s16: {
    id: 's16', type: 'sim', title: "To'siqdan qochish", minutes: 15, field: 'tosiq',
    body: `Robot changyutgich xonaning xaritasini bilmasdan ham yuradi. Eng sodda usuli: *oldinda joy bormi?* degan savolni to'xtovsiz berish.

Buning uchun «agar» bloki **Doimo takrorlash** ichiga qo'yiladi:

- to'siq yaqin → to'xtash va burilish;
- aks holda → oldinga yurish.

Takrorlash sekundiga o'nlab marta aylanadi, ya'ni robot qarorni har lahzada yangilaydi. Bunday dastur **reaktiv** deyiladi: unda yo'l emas, *qoida* yozilgan. To'siqlar qayerda turganini bilish shart emas.

Yurish uchun aynan «Rul bilan yurish» kerak. «… soniya yurish» bloki bajarilayotganda dastur kutib turadi va masofani tekshirmaydi.`,
    guess: {
      q: "Takrorlash ichida «agar masofa < 20 bo'lsa, buril, aks holda 3 soniya yur» deb yozildi. To'siqqacha 30 sm bor, robot sekundiga 16 sm yuradi. Nima bo'ladi?",
      options: ["20 sm da buriladi", "Joyida turib qoladi", "Orqaga qaytadi", "To'siqqa uriladi"], answer: 3,
      why: "3 soniyada robot 48 sm yurmoqchi bo'ladi, shu vaqt ichida shart tekshirilmaydi. 30 sm dagi to'siqqa urilib ketadi.",
    },
    task: "30 soniya davomida hech narsaga tegmasdan yuring va kamida 250 sm yo'l bosing. To'siqlar har safar boshqa joyda bo'ladi.",
    hints: [
      "Doimo takrorlash → agar masofa sensori < 20: motorlarni to'xtatish, −90° burilish; aks holda: rul bilan yurish.",
      "250 sm ni 30 soniyada bosish uchun o'rtacha tezlik 8,3 sm/s dan yuqori bo'lsin. Burilishlarga ham vaqt ketadi, 40% quvvat yetadi.",
      "Robot burilayotganda tegib ketsa, chegarani biroz kattaroq qiling: robotga burilish uchun joy kerak.",
    ],
    extra: "−90 o'rniga tasodifiy son qo'ying (Matematika bo'limida bor), masalan −120 dan −60 gacha. Robotning yo'li qanday o'zgaradi?",
    real: "Haqiqiy ultratovush sensori yumshoq matoni va qiya turgan yuzani yomon ko'radi: tovush qaytib kelmaydi. Sinov uchun qattiq va tekis to'siq tanlang.",
  },
  s17: {
    id: 's17', type: 'sim', title: "O'zgaruvchi: chiziqlarni sanash", minutes: 20, field: 'sanash',
    body: `**O'zgaruvchi** — nomi bor xotira katagi. Robot unga son yozib qo'yadi va keyin o'qiydi. Masalan, \`sanoq\` nomli katak nechta chiziqdan o'tganini saqlaydi.

1. **O'zgaruvchilar** bo'limida «O'zgaruvchi yaratish…» ni bosib, nom bering.
2. Boshida **sanoq = 0** qiling.
3. Har chiziqda **sanoq ni 1 ga o'zgartirish** bloki uning qiymatini bittaga oshiradi.

Asosiy qiyinchilik — bitta chiziqni bir marta sanash. Chiziqning eni 3,5 sm, robot uning ustida taxminan 0,2 soniya bo'ladi, dastur esa shu vaqtda bir necha marta aylanib ulguradi. Shuning uchun chiziqni *ikki hodisa* deb qaraymiz: **qoraga kirish** va **oqqa chiqish**. Sanagandan keyin oq rang ko'ringuncha kutiladi.`,
    guess: {
      q: "Takrorlash ichida faqat ikki blok bor: «qora bo'lguncha kutish» va «sanoq ni 1 ga o'zgartirish». Oqqa chiqish kutilmaydi. Robot birinchi chiziqqa kirdi. Nima bo'ladi?",
      options: ["sanoq 1 bo'ladi", "sanoq o'zgarmaydi", "sanoq shu chiziqning o'zida 3 ga yetadi", "sanoq har chiziqda 2 ga oshadi"], answer: 2,
      why: "Robot hali qora ustida, demak «qora bo'lguncha kutish» darhol tugaydi va sanoq yana oshadi. Uchala sanoq bitta chiziqda hisoblanib ketadi.",
    },
    task: "Uchinchi chiziqda to'xtang, undan 10 sm dan ko'p o'tib ketmang. Oraliqlar har safar boshqacha, dastur 2 marta ketma-ket sinaladi.",
    hints: [
      "Boshida sanoq = 0 va «Rul bilan yurish». Keyin: sanoq = 3 bo'lgunga qadar takrorlash. «toki» yozuvini «gacha takrorlash»ga almashtiring.",
      "Takrorlash ichida uchta blok: qora bo'lguncha kutish, sanoq ni 1 ga o'zgartirish, oq bo'lguncha kutish.",
      "Takrorlashdan keyin motorlarni to'xtating. Uchinchi chiziq sanalgach, robot oqqa chiqib to'xtaydi — bu 10 sm ichida.",
    ],
    extra: "Oxiriga «ekranga chiqarish: sanoq» blokini qo'shing. Keyin «oq bo'lguncha kutish»ni olib tashlab, robot qayerda to'xtashini va ekranda qaysi son chiqishini solishtiring.",
  },
  s18: {
    id: 's18', type: 'sim', title: "O'z bloki: uch joydan namuna olish", minutes: 20, field: 'namuna-olish',
    body: `Robot uchta bekatda aynan bir xil ish qiladi: buriladi, kiradi, chiqadi, qaytib buriladi. Bekatlar orasidagi masofa esa har xil, shuning uchun oddiy «takrorlash» to'g'ri kelmaydi.

Yechim — takrorlanadigan ishni **o'z blokingizga** yig'ish:

1. **O'z bloklarim** bo'limidan «yangi blok» ni maydonga qo'ying. U start blokiga ulanmaydi, alohida turadi.
2. Nomiga bosib, ma'noli nom bering: \`namuna\`.
3. Ichiga to'rtta blokni joylang.
4. Endi bo'limda «namuna» bloki paydo bo'ladi. Uni dasturning kerakli joylariga qo'ying.

Dasturchilar buni **funksiya** deydi. Foydasi ikkita: dastur qisqa va tushunarli bo'ladi, xato esa bitta joyda tuzatiladi.`,
    guess: {
      q: "«namuna» blokining ichini to'ldirdingiz, lekin uni asosiy dasturning hech bir joyiga qo'ymadingiz. Robot nima qiladi?",
      options: ["Bir marta namuna oladi", "Uch marta namuna oladi", "Dastur xato beradi", "Namuna olmaydi"], answer: 3,
      why: "Ta'rif — bu ko'rsatma, xolos. Blok asosiy dasturda chaqirilgandagina bajariladi.",
    },
    task: "Yo'l bo'ylab yuring va har bekatda o'ngga 25 sm kirib, yo'lga qaytib chiqing. Takrorlanadigan ishni o'z blokingizga yig'ing. Vaqt: 90 soniya.",
    hints: [
      "«namuna» ichida: 90° burilish, 25 sm oldinga, 25 sm orqaga (quvvat −40), −90° burilish.",
      "Bekatlargacha masofalar: 35, 50 va 60 sm. 40% quvvatda tezlik 16 sm/s: masofani 16 ga bo'ling.",
      "Asosiy dastur: yurish, namuna, yurish, namuna, yurish, namuna. Hammasi bo'lib 6 ta blok.",
    ],
    extra: "Kirish chuqurligini 25 sm dan 20 sm ga o'zgartiring. Nechta joyni tuzatdingiz? Funksiyasiz dasturda nechta bo'lardi?",
    real: "EV3 dasturida bu «My Block» deb ataladi, Pythonda esa def bilan yoziladi. «Python (ko'rish)» oynasida o'z blokingiz qanday ko'rinishini tekshiring.",
  },
  s19: {
    id: 's19', type: 'sim', title: 'Qorovul robot', minutes: 20, field: 'qorovul',
    body: `Robot maydon o'rtasida turibdi, yaqin atrofda bitta buyum bor. Uning qayerdaligi noma'lum. Bu yerda ikki qaror birga ishlaydi:

- **Izlash:** oldinda yaqin narsa bo'lmasa, joyida sekin aylanamiz.
- **Yaqinlashish:** ko'rinsa, unga qarab yuramiz.
- **Tugatish:** 15 sm qolganda to'xtaymiz.

Izlash chegarasini tanlash muhim. Maydon devorlari ham sensorga ko'rinadi: markazdan eng yaqin devorgacha sensor 50 sm dan ko'proq o'lchaydi. Chegara 45 sm bo'lsa, robot devorni emas, buyumni «ko'radi».

Avval sekin aylanadigan dasturni ishonchli qiling, tezlikni keyin oshirasiz: sekin harakatda xatoni kuzatish oson.`,
    guess: {
      q: "Izlash chegarasi 45 o'rniga 200 qilib qo'yildi. Dastur boshlanganda robot nima qiladi?",
      options: ["Joyida aylanaveradi", "Buyumni tezroq topadi", "Oldidagi devorga qarab yuradi", "Darhol to'xtaydi"], answer: 2,
      why: "Devor ham 200 sm dan yaqin, shuning uchun «ko'rindi» sharti boshidayoq rost bo'ladi va robot buyum o'rniga devorga yo'l oladi.",
    },
    task: "Buyumni toping, unga yaqinlashib 5–20 sm narida to'xtang. Buyumga tegmang. Uning joyi har safar o'zgaradi, dastur 2 marta ketma-ket sinaladi.",
    hints: [
      "Tashqi blok: «masofa < 15 gacha takrorlash». Undan keyin motorlarni to'xtatish.",
      "Takrorlash ichida: agar masofa < 45 bo'lsa — rul 0, quvvat 25; aks holda — rul 100, quvvat 10.",
      "Robot buyumdan burilib o'tib ketsa, aylanish quvvatini kamaytiring. Chetga og'sa ham, «aks holda» uni qayta izlashga qaytaradi.",
    ],
    extra: "Aylanish quvvatini 10 dan 40 ga ko'taring va vaqtni solishtiring. Bizda 17,7 soniya o'rniga taxminan 9 soniya chiqdi. Quvvatni yana oshirsangiz-chi?",
    real: "Haqiqiy ultratovush sensori nur emas, keng konus bilan o'lchaydi: buyumni ertaroq ko'radi, lekin uning aniq yo'nalishini bilmaydi.",
  },
  // ---------- 5-modul: chiziq bo'ylab yurish ----------
  s20: {
    id: 's20', type: 'sim', title: 'Ikki holatli usul va uning kamchiligi', minutes: 15, field: 'ikki-holat',
    body: `Proporsional formuladan oldin eng sodda usulni sinab ko'ramiz. U faqat ikki holatni biladi:

- **qora** (yorug'lik < 50) → o'ngga buril;
- **oq** (aks holda) → chapga buril.

Robot chiziqning o'ng chetida turadi va qora bilan oq orasida ilon izi bo'lib yuradi. U hech qachon to'g'ri yurmaydi, chunki «to'g'ri yur» degan holat yo'q.

Rul qiymati — bu usulning yagona sozlamasi. Biz shu maydonda 30% quvvat bilan o'lchadik:

| Rul | Natija |
| --- | --- |
| ±15 | burilishda chiziqdan chiqib ketdi |
| ±30 | 24,5 soniya |
| ±60 | 42,8 soniya, kuchli silkinish |

Kichik rul keskin burilishga yetmaydi, katta rul esa vaqtni tebranishga sarflaydi. Bitta son ikkalasiga ham mos kelmaydi — usulning kamchiligi shu.`,
    guess: {
      q: "Rul ±100 qilib qo'yildi, ya'ni robot joyida buriladi. Nima bo'ladi?",
      options: ["Deyarli joyida qoladi", "Eng tez yetib boradi", "Chiziqdan chiqib ketadi", "Faqat to'g'ri qismlarda sekinlashadi"], answer: 0,
      why: "Rul ±100 da g'ildiraklar qarama-qarshi aylanadi: robot goh o'ngga, goh chapga buriladi, lekin oldinga siljimaydi.",
    },
    task: "«Agar / aks holda» bloki bilan chiziq chetidan yurib, uning oxirigacha yeting. Vaqt: 60 soniya.",
    hints: [
      "Doimo takrorlash ichiga bitta «agar / aks holda» bloki kiradi.",
      "Shart: rang sensori yorug'ligi < 50. Rost bo'lsa — rul 30, aks holda — rul −30. Quvvat ikkalasida 30.",
      "Robot boshqa tomonga ketsa, rul ishoralarini tekshiring: u chiziqning o'ng chetida yuradi.",
    ],
    extra: "Quvvatni 50 ga ko'tarib, ±30 va ±60 rul bilan vaqtni solishtiring. Natijalarni daftarga yozing, keyingi darslarda proporsional usul bilan taqqoslaysiz.",
  },
  s21: {
    id: 's21', type: 'sim', title: 'Koeffitsient tanlash: tez va barqaror', minutes: 20, field: 'tezkor',
    body: `Proporsional formulada bitta son hal qiluvchi: **rul = (50 − yorug'lik) × k**. Bu **k** — koeffitsient. U xatoga qanchalik kuchli javob berishni belgilaydi.

Biz shu aylanani 65% quvvatda har xil k bilan o'tkazdik:

| k | Natija |
| --- | --- |
| 0,1 | burilishda chiziqdan chiqib ketdi |
| 0,3 | 17,0 s |
| 0,6 | 16,3 s |
| 1,2 | 16,4 s |
| 2,5 | 16,9 s |
| 5 | 19,2 s, kuchli silkinish |

Eng yaxshi qiymat o'rtada. Muhimi, u **quvvatga bog'liq**: tezroq yursangiz, robot xatoni tuzatishga ulgurmaydi va eski k yaramay qolishi mumkin.

**Tajriba qoidasi:** bir vaqtda faqat bitta sonni o'zgartiring va har natijani yozib boring.`,
    guess: {
      q: "65% quvvatda k = 0,3 yetarli edi. Quvvatni 80% ga ko'tarib, k ni o'zgartirmasak, nima bo'ladi?",
      options: ["Aylana tezroq o'tiladi", "Robot kuchli silkinadi", "Hech narsa o'zgarmaydi", "Burilishda chiziqdan chiqib ketadi"], answer: 3,
      why: "Tezlik oshgani uchun burilishga kamroq vaqt qoladi, 0,3 esa juda yumshoq javob beradi. Tezlik oshganda koeffitsientni ham qayta tanlash kerak.",
    },
    task: "Chiziq bo'ylab bir aylanani 15 soniyadan tez o'ting. Quvvatni ham, koeffitsientni ham tajriba bilan toping.",
    hints: [
      "Oldingi aylana dasturidan boshlang: doimo takrorlash ichida rul = (50 − yorug'lik) × k.",
      "65% quvvatda eng yaxshi natija 16,3 s edi. Demak, quvvat bundan yuqori bo'lishi shart.",
      "Quvvatni 80 qiling va k ni 0,6 dan 2,5 gacha sinab ko'ring.",
    ],
    extra: "Rekord o'rnating: 100% quvvatda qaysi k bilan aylana to'liq o'tiladi? Natijalarni k va vaqt ustunli jadvalga yozing.",
    real: "Haqiqiy robotda g'ildirak sirpanadi va batareya quvvati kamayib boradi. Shuning uchun jamoalar koeffitsientni musobaqa kuni, o'sha maydonda qayta tekshiradi.",
  },
  s22: {
    id: 's22', type: 'sim', title: 'Kesishmada burilish', minutes: 20, field: 'kesishma',
    body: `Chiziqli yo'lda uchta kesishma bor, buriladigani esa har safar boshqa. Uni yo'l yonidagi **yashil belgi** ko'rsatadi — musobaqa maydonlarida ham shunday belgilar ishlatiladi.

Masala uch bosqichga bo'linadi:

1. **Belgigacha** chiziq bo'ylab yurish — «… gacha takrorlash».
2. **Burilish.** Rang sensori robotning old qismida, burilish markazi esa g'ildiraklar orasida. Belgini ko'rgan zahoti burilsangiz, robot kesishmaga yetmay buriladi. Avval biroz oldinga siljing.
3. **Yangi chiziq bo'ylab** oxirigacha yurish — endi doimo takrorlash.

Har bosqichni alohida sinang: avval faqat birinchisini, u ishlagach, ikkinchisini qo'shing.`,
    guess: {
      q: "Nega 1-bosqichda «Doimo takrorlash» yaramaydi?",
      options: ["U chiziqni ko'rmaydi", "Undan keyingi bloklar hech qachon bajarilmaydi", "U juda sekin ishlaydi", "U faqat bir marta aylanadi"], answer: 1,
      why: "Doimo takrorlash tugamaydi, shuning uchun burilish blokiga navbat kelmaydi. Tugash sharti bor takrorlash kerak.",
    },
    task: "Yashil belgi turgan kesishmada chapga burilib, chiziq oxiridagi yashil zonaga yeting. Belgi har safar boshqa kesishmada, dastur 2 marta ketma-ket sinaladi.",
    hints: [
      "«rang sensori yashil rangni ko'rsa» gacha takrorlash, ichida — proporsional yurish (quvvat 30, k = 1,2).",
      "Belgidan keyin: motorlarni to'xtatish, 40% quvvatda 0,5 soniya oldinga, −90° burilish.",
      "Oxirida yana proporsional yurish, bu safar «Doimo takrorlash» ichida.",
    ],
    extra: "Proporsional yurish dasturda ikki marta qaytarildi. Uni «chiziq» nomli o'z blokingizga aylantiring: ichida takrorlashsiz, faqat bitta yurish bloki bo'lsin.",
  },
  s23: {
    id: 's23', type: 'sim', title: 'Uzilgan chiziq', minutes: 20, field: 'uzilgan',
    body: `Musobaqa trassalarida chiziq ba'zan uzilib qoladi. Oddiy proporsional dastur bunday joyda adashadi: sensor to'liq oqni ko'radi va formula robotni «chiziqqa qaytarishga» urinadi. Chiziq esa u yerda yo'q, robot aylanib ketadi.

Dasturga **uchinchi holat** kerak: «chiziq umuman ko'rinmayapti».

- Chiziq chetida yorug'lik odatda 50 atrofida o'zgaradi.
- Uzilgan joyda u deyarli 100 bo'ladi.

Demak, yorug'lik juda baland bo'lsa, robot hech narsani tuzatmay to'g'ri yuradi, aks holda chiziqni odatdagidek kuzatadi. Uzilish qisqa (8–10 sm) bo'lgani uchun robot narigi tomonda chiziqni yana topadi.`,
    guess: {
      q: "Robot uzilishga keldi, yorug'lik 100. Formula: rul = (50 − yorug'lik) × 1,2. Oddiy dastur robotni qayoqqa buradi?",
      options: ["Burmaydi, rul 0", "O'ngga, rul 60", "Chapga, rul −60", "Orqaga yuradi"], answer: 2,
      why: "(50 − 100) × 1,2 = −60: robot chapga keskin buriladi. Chiziq topilmagani uchun shu burilish davom etaveradi va robot aylanib qoladi.",
    },
    task: "Uchta uzilishdan o'tib, MARRAgacha yeting. Uzilish joylari har safar o'zgaradi. Vaqt: 60 soniya.",
    hints: [
      "Doimo takrorlash → agar yorug'lik > 90: rul 0, quvvat 30; aks holda: proporsional yurish.",
      "«Aks holda» ichida tanish formula: rul = (50 − yorug'lik) × 1,2, quvvat 30.",
      "Robot uzilishga qiyshiq kirsa, narigi tomonni topolmaydi. Quvvatni oshirmang, k ni 0,6 qilib ko'ring.",
    ],
    extra: "To'g'ri yurish o'rniga rul −5 qo'yib, k = 0,6 va k = 1,2 bilan sinang. Bizda birinchisi o'tdi, ikkinchisi yo'q: kichkina o'zgarish ham sinovni talab qiladi.",
    real: "Haqiqiy sensorda oq maydon 100 emas, ko'pincha 60–80 ko'rsatadi. Avval oq va qorani o'lchang, chegarani oqqa yaqin qilib tanlang.",
  },
  // ---------- 6-modul: labirint ----------
  s24: {
    id: 's24', type: 'sim', title: "Noma'lum labirint: o'ng qo'l qoidasi", minutes: 25, field: 'nomalum',
    body: `Oldingi labirintda burilishlar oldindan ma'lum edi. Endi labirint har safar boshqacha, faqat katak o'lchami bir xil: 40 sm.

**O'ng qo'l qoidasi:** labirintda o'ng qo'lingizni devordan uzmay yursangiz, chiqishga yetasiz. Bu devorlari bir-biriga ulangan labirintlarda ishlaydi — bizniki shunday.

Masofa sensori faqat oldinga qaraydi, shuning uchun robot har katakda «boshini buradi»:

1. **O'ngga** 90° buriladi va qaraydi.
2. Yo'l yopiq bo'lsa, **chapga** 90° buriladi va yana qaraydi. Yo'l ochilguncha shunday davom etadi.
3. Ochiq tomonga **bitta katak** yuradi.

Shu uch qadam doimo takrorlanadi. Robot xaritani bilmaydi va eslab qolmaydi, qoidaning o'zi uni chiqishga olib boradi.`,
    guess: {
      q: "Robot boshi berk katakka kirib qoldi: oldi, o'ngi va chapi yopiq. Qoida bo'yicha u nima qiladi?",
      options: ["Abadiy aylanadi", "Orqasiga burilib, kelgan yo'lidan chiqadi", "To'xtab qoladi", "Devorga uriladi"], answer: 1,
      why: "O'ngga burilib tekshiradi, keyin uch marta chapga buriladi: old, chap, orqa. Orqa tomon ochiq, chunki o'sha yerdan kelgan.",
    },
    task: "Devorlarga tegmasdan yashil MARRAga yeting. Dastur 2 xil labirintda ketma-ket sinaladi, har biriga 120 soniya.",
    hints: [
      "Doimo takrorlash ichida uchta qism: 90° burilish; «masofa > 25 gacha takrorlash» ichida −90° burilish; bitta katak yurish.",
      "Nega 25? Devor shu katakning chetida bo'lsa, sensor undan ancha kam ko'rsatadi. Qo'shni katak ochiq bo'lsa, ko'proq.",
      "Katak 40 sm. 50% quvvatda tezlik 20 sm/s, demak roppa-rosa 2 soniya.",
    ],
    extra: "Qoidani chap qo'lga almashtiring: faqat ikki ishorani o'zgartirish yetadi. Qaysi qoida tezroq yetib boradi va nega bu labirintga bog'liq?",
    real: "Haqiqiy robotda har katakda ozgina xato yig'iladi. Jamoalar oldinda devor bo'lganda unga qarab masofani to'g'rilab oladi.",
  },
  // ---------- 7-modul: musobaqa ----------
  s25: {
    id: 's25', type: 'sim', title: 'Mini-Sumo: ringda qolish va hujum', minutes: 25, field: 'sumo',
    body: `Mini-Sumoda robot raqiblarni ringdan surib chiqaradi, o'zi esa ichkarida qoladi. Ring qora, cheti oq.

Dasturda uchta qoida bor va ularning **tartibi** muhim:

1. **Himoya.** Oq chegara ko'rindi → orqaga qaytib burilish.
2. **Hujum.** Raqib yaqin → katta quvvat bilan oldinga.
3. **Izlash.** Ikkalasi ham bo'lmasa → joyida aylanish.

Buning uchun «agar» blokiga yana bitta shart qo'shiladi: blokdagi ⚙ belgisini bosing va oynachada **«aks holda agar»** qismini ichkariga torting. Shartlar yuqoridan pastga tekshiriladi, birinchi rosti bajariladi, qolganlari o'tkazib yuboriladi.`,
    guess: {
      q: "Hujum birinchi, himoya ikkinchi shart qilib qo'yildi. Robot raqibni chetga surib bordi va oq chegaraga chiqdi, raqib hali oldida. Nima bo'ladi?",
      options: ["Raqib bilan birga ringdan chiqib ketadi", "Orqaga qaytadi", "Joyida aylanadi", "To'xtaydi"], answer: 0,
      why: "Raqib yaqin, birinchi shart rost, demak himoya tekshirilmaydi ham. Eng muhim qoida eng yuqorida turishi kerak.",
    },
    task: "90 soniya ichida 3 ta to'q sariq blokni ringdan surib chiqaring, o'zingiz oq chegaradan tashqariga chiqib ketmang.",
    hints: [
      "Himoya: yorug'lik > 65 bo'lsa, quvvat −55 bilan 1,1 soniya orqaga, keyin 125° burilish.",
      "Hujum: masofa < 42 bo'lsa, rul 0, quvvat 75. Chegarani kattalashtirsangiz, robot ringdan chiqib bo'lgan bloklarga ham hujum qiladi.",
      "Izlash: rul 100, quvvat 28. Uchala qoida «Doimo takrorlash» ichida turadi.",
    ],
    extra: "Vaqtni qisqartiring: hujum va izlash quvvatini bittadan o'zgartirib, har urinish natijasini yozib boring. Namuna dastur 12,5 soniyada bajargan.",
    real: "Haqiqiy musobaqada raqib ham harakatlanadi. Qoidalar tartibi o'sha-o'sha qoladi: avval ringda qolish, keyin hujum.",
  },
  s26: {
    id: 's26', type: 'sim', title: 'Yakuniy missiya: ombor roboti', minutes: 40, field: 'ombor',
    body: `Bu topshiriqda kursning hamma qismi uchrashadi: chiziq, rang, shart, burilish, masofa va o'z bloklari. Yechimni birdaniga yozmang.

## 1. Rejalash

Ishni bosqichlarga bo'ling va qog'ozga yozing:

1. chiziq bo'ylab rangli kodgacha yurish;
2. rangga qarab o'ngga yoki chapga burilish;
3. yukni zonaga itarish va orqaga chekinish;
4. START tomonga burilib, uyga qaytish.

## 2. Bajarish

Har bosqichni qo'shganingizda dasturni ishga tushiring. Oldingi bosqich ishonchli ishlamasa, keyingisiga o'tmang.

## 3. Izohlash

Kamida bitta bosqichni o'z blokingizga ajrating va unga ishni aytib turadigan nom bering: \`yukni itar\`, \`uyga\`. Dasturingizni begona odam o'qiganda ham tushunsin.`,
    guess: {
      q: "Robot qizil kodda 90° o'ngga burilib, yukni itardi va orqaga qaytdi. START orqa tomonda. Uyga qarab turish uchun yana qancha burilishi kerak?",
      options: ["−90°", "180°", "90°", "0°"], answer: 2,
      why: "Boshida START robotning orqasida, ya'ni 180° da. 90° allaqachon burilgan, yana 90° o'ngga qoldi. Ko'k tomonda esa xuddi shu ish −90° bilan bajariladi.",
    },
    task: "Kodgacha yuring. Kod qizil bo'lsa, o'ngdagi yukni qizil zonaga, ko'k bo'lsa, chapdagi yukni ko'k zonaga itaring, keyin STARTga qaytib to'xtang. Dastur 2 xil kodda ketma-ket sinaladi, kamida bitta o'z bloki ishlatilsin.",
    hints: [
      "Kodgacha: «qizil yoki ko'k» gacha takrorlash (Mantiq bo'limidagi «va» blokini «yoki»ga almashtiring), ichida proporsional yurish. Keyin to'xtatish.",
      "«yukni itar»: 40% quvvatda 2,6 soniya oldinga, keyin −40% bilan 2,6 soniya orqaga. Bu blok ikkala tomonda ham bir xil.",
      "«uyga»: rul 0, quvvat 40, masofa sensori < 12 bo'lguncha kutish, to'xtatish. START devor yonida turibdi.",
    ],
    extra: "Dasturingizni sinfdoshingizga ko'rsating va har blok nima uchun kerakligini og'zaki tushuntiring. U savol bergan joyni soddalashtiring yoki nomini aniqlashtiring.",
    real: "Haqiqiy to'plamda ham shu maydonni yasash mumkin: qora izolenta, ikki xil rangli qog'oz va ikkita yengil quti yetadi. Vaqt va burchaklarni o'zingizning robotingizda qayta o'lchang.",
  },
};
