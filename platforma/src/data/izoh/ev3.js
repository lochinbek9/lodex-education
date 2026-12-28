// «MINDSTORMS EV3 va Python» darslarining «Tushunmadim» izohlari (tuzilishi — robot.js boshida)
export default {
  p1: {
    oddiy: `EV3 blokini shaxsiy kompyuter deb oling. Karnay va monitor — **chiqish** qurilmalari: kompyuter ularga buyruq beradi. Klaviatura va sichqoncha — **kirish** qurilmalari: ular kompyuterga xabar beradi. Robotda motorlar chiqishga (A–D), sensorlar kirishga (1–4) ulanadi.

Python qatorini shunday o'qing:

\`robot.move_for(0, 50, 2)\`

- **robot** — kim bajaradi;
- nuqtadan keyin **move_for** — nima qiladi;
- qavsda — qanday: rul 0, quvvat 50, vaqt 2 soniya. Qiymatlar **tartibi** muhim: Python ularni nomidan emas, o'rnidan taniydi.

\`robot = Robot(left=Port.B, right=Port.C)\` qatori esa robotni yaratib, unga nom beradi. Bu qatorsiz pastdagi buyruqlar kimga aytilayotgani noma'lum.`,
    xato: [
      ["`robot.move_for(2, 0, 50)`: vaqt birinchi yozilgan", "Python buni «rul 2, quvvat 0, 50 soniya» deb tushunadi va robot 50 soniya joyida turadi. Tartib: rul, quvvat, soniya."],
      ["`steer` va `move_for` bir xil deb o'ylanadi", "`steer` motorni yoqib, darhol keyingi qatorga o'tadi. `move_for` esa vaqt tugaguncha kutadi va motorni o'zi o'chiradi."],
      ["`Port.3` yoki `Port.4` deb yoziladi", "Sensor portlari oldida S harfi bor: `Port.S3`, `Port.S4`. Motorlarniki esa harfning o'zi: `Port.B`."],
    ],
  },
  p3: {
    oddiy: `Funksiyani **telefondagi tez terish** deb oling. Bir marta «2 — buvim» deb sozlab qo'yasiz. Sozlash paytida qo'ng'iroq bo'lmaydi. Keyin 2 ni bossangiz, butun raqam o'zi teriladi.

- \`def tomon():\` va uning ostidagi qatorlar — sozlash. Robot hali qimirlamaydi.
- \`tomon()\` — tugmani bosish. Aynan shu yerda robot bitta tomonni yurib, buriladi.

\`for i in range(4):\` esa «tugmani 4 marta bos» degani. Avval \`tomon()\`ni bir marta chaqirib sinang: robot birinchi burchakda to'g'ri tomonga qarasa, siklga soling.`,
    xato: [
      ["Dastur tugadi, robot esa qimirlamadi", "Funksiya e'lon qilingan, lekin chaqirilmagan. Yoki qavssiz yozilgan: `tomon` emas, `tomon()` kerak."],
      ["«Chekinish (otstup) xatosi 5-qatorda: bu yerda chekinishli (4 bo'shliq bilan) blok bo'lishi kerak»", "`def` yoki `for` ostidagi qator chapga taqalib qolgan. Uning oldiga 4 ta bo'sh joy qo'ying."],
      ["«Nom topilmadi 4-qatorda: 'tomon' nomi aniqlanmagan (o'zgaruvchi yoki funksiya yaratilmagan)»", "Funksiya chaqirilgan joyda hali yaratilmagan. `def` qismi uni chaqiradigan qatordan yuqorida turishi kerak."],
      ["Robot kvadratdan tashqariga ketdi", "Yo'l chapga aylanadi: `robot.turn(-90)`."],
    ],
  },
  p4: {
    oddiy: `\`while\` sikli — zinadan tushayotganda «hali pog'ona bormi?» deb tekshirish. Bor ekan, yana bir qadam tashlaysiz. Tugagan zahoti to'xtaysiz. Nechta pog'ona borligini oldindan bilish shart emas.

\`while masofa.distance() > 12:\` — «devorgacha 12 sm dan ko'p **ekan**, davom et». Shart **davom etish** uchun yoziladi, to'xtash uchun emas. Bloklardagi «… bo'lguncha kutish» esa aksincha, to'xtash shartini so'rardi. Shuning uchun belgi teskari: u yerda <, bu yerda >.

**Gyro Straight** formulasidagi \`xato = 0 - gyro.angle()\` — «qancha og'dim va qaysi tomonga». Robot 5° o'ngga og'sa, xato −5 bo'ladi, rul chapga buriladi.`,
    xato: [
      ["To'xtash sharti `while` ga ko'chiriladi: `while masofa.distance() < 12:`", "Boshida masofa katta, shart yolg'on, sikl bir marta ham ishlamaydi. `while` ga davom etish sharti yoziladi."],
      ["`masofa` va `masofa.distance()` adashtiriladi", "`masofa` — sensorning o'zi, son emas. O'lchangan son `masofa.distance()` dan olinadi."],
      ["Masofa siklgacha bir marta o'lchab qo'yiladi: `d = masofa.distance()`", "`d` o'zi yangilanmaydi. Yangi o'lchov uchun sikl shartida har safar `masofa.distance()` chaqirilsin."],
    ],
  },
  p5: {
    oddiy: `Labirintda bir xil ish qaytariladi: **devorgacha yur, to'xta, buril**. Farqi faqat burilish tomonida. Funksiya qavsidagi so'z — aynan o'sha farq uchun qoldirilgan bo'sh joy.

\`def koridor(burchak):\` ni blanka deb tasavvur qiling: «devorgacha yur va \_\_\_ gradusga buril». \`koridor(-90)\` desangiz, bo'sh joyga −90 yoziladi, \`koridor(90)\` desangiz — 90.

Endi butun yo'l to'rtta songa aylanadi: −90, −90, 90, 90. \`for\` shu ro'yxatdan sonlarni birma-bir olib, funksiyaga beradi. Oxirgi burilishdan keyin yana bitta yo'lak qoladi, uni unutmang.`,
    xato: [
      ["«Port xatosi 4-qatorda: 3-portda rang sensori ulangan, masofa sensori emas. Masofa sensori 4-portda: koddagi portni Port.S4 ga o'zgartiring.»", "Xabar sababini ham, tuzatishini ham aytyapti: `DistanceSensor(Port.S4)`."],
      ["Robot to'rtinchi burilishdan keyin to'xtadi", "Oxirgi yo'lak uchun yurish yo'q. Sikldan keyin devorgacha yurishni yana bir marta yozing."],
      ["Robot birinchi devorda to'xtab, qimirlamay qoldi", "`robot.stop()` siklning ichida yoki burilish yozilmagan. `stop` va `turn` `while` bilan bir xil chekinishda, undan pastda turadi."],
    ],
  },
  p7: {
    oddiy: `Mashinani devorga taqab qo'yayotgan haydovchini kuzating. Uzoqda tez keladi, yaqinlashgan sari tormoz bosadi: faqat **masofaga** emas, **qanchalik tez yaqinlashayotganiga** ham qaraydi.

- **P** qismi — masofa: chiziqdan qancha uzoq bo'lsa, shuncha kuchli burish.
- **D** qismi — yaqinlashish tezligi: xato tez kamayayotgan bo'lsa, rulni oldindan bo'shatish.

Misol: oldingi xato 30, hozirgisi 20. Robot chiziqqa qaytyapti, \`xato - eski_xato\` = −10. P o'ngga burmoqchi (+), D esa minus qo'shib, uni yumshatadi. Robot chiziqdan o'tib ketmaydi.

D ishlashi uchun oldingi xatoni eslab qolish kerak, shuning uchun \`eski_xato\` degan o'zgaruvchi bor.`,
    xato: [
      ["«D qismi robotni tezlashtiradi»", "Aksincha, u burilishni yumshatadi. Tezlikni `quvvat` qatori belgilaydi."],
      ["`eski_xato = xato` hisobdan oldin yoziladi", "Unda ikkala son bir xil bo'ladi, farq doim 0, D umuman ishlamaydi. Bu qator siklning eng oxirida turadi."],
      ["`abs` ning vazifasi tushunarsiz", "U minusni olib tashlaydi. Robot chapga og'sa ham, o'ngga og'sa ham sekinlashishi kerak, shuning uchun faqat og'ish **kattaligi** muhim."],
    ],
  },
  p8: {
    oddiy: `Dasturni uch bosqichda quring va har bosqichni ishga tushirib ko'ring:

1. **Faqat P.** \`rul = 1.3 * xato\`, quvvat 30. Robot sekin, lekin aylanani bosib o'tishi kerak.
2. **D ni qo'shing.** \`eski_xato\`ni sikldan **oldin** 0 qiling, sikl oxirida yangilang. Yurish silliqroq bo'ladi.
3. **Dinamik tezlik.** Faqat endi quvvatni formulaga almashtiring.

Birdan hammasini yozsangiz va robot chiqib ketsa, sabab uch joyning istalgan birida bo'lishi mumkin. Bosqichma-bosqich yozganda esa u doim oxirgi qo'shgan qatoringizda.`,
    xato: [
      ["«Nom topilmadi 9-qatorda: 'eski_xato' nomi aniqlanmagan (o'zgaruvchi yoki funksiya yaratilmagan)»", "Birinchi aylanishda oldingi xato hali yo'q. `while` dan oldin `eski_xato = 0` yozing."],
      ["Robot kuchli silkinib yuryapti", "`eski_xato = xato` qatori yo'q. Farq o'rniga xatoning o'zi qo'shilib, rul uch barobar kuchayib ketadi. Aylanani o'tishi mumkin, lekin sekinroq."],
      ["Robot START yonida aylanib olib, teskari tomonga ketdi", "Ayirish teskari. To'g'risi: `50 - rang.reflection()`."],
    ],
  },
  p9: {
    oddiy: `Oldingi darsdagi dastur bu yerda ham ishlaydi, faqat sonlarini moslash kerak. Kiyimni boshqa odamga moslagandek: bichim o'sha, o'lcham boshqa.

Uchta son bor va har birining o'z «shikoyati» bor:

- keskin burilishda chiqib ketsa — **kp** kichik: 1.2 dan yuqoriga oshiring;
- chiziq atrofida chayqalsa — **kd** ni oshiring;
- ikkalasi ham joyida bo'lsa-yu, baribir ulgurmasa — **tezlikni** (36) kamaytiring.

Har safar bitta sonni o'zgartiring va natijasini yozib boring. 120 soniya ko'p vaqt, shoshilish shart emas.`,
    xato: [
      ["Robot birinchi keskin burilishda chiqib ketib, doira bo'ylab aylanyapti", "kp kichik. 0.6 bilan robot bu burilishga ulgurmaydi, 1.45 bilan esa ulguradi."],
      ["Burilishda robot deyarli to'xtab qoldi", "`abs(xato)` oldidagi son juda katta, quvvat nolga yaqinlashgan. xato 50 bo'lganda quvvat necha chiqishini hisoblab ko'ring."],
      ["Bir tomonga burilishda sekinlashadi, ikkinchi tomonga esa tezlashadi", "`abs` unutilgan. Manfiy xatoda minus minusga ko'payib, quvvat ortib ketadi. To'g'risi: `36 - abs(xato) * 0.25`."],
    ],
  },
  p10: {
    oddiy: `Bu dastur ikki savolga javob beradi: «qizilga yetdimmi?» va «yetmagan bo'lsam, chiziqdan qanday chiqib ketmayman?». Birinchisi — sikl **sharti**, ikkinchisi — sikl **ichi**.

\`!=\` belgisi «teng emas» degani. \`while rang.color() != Color.RED:\` — «rang qizil **emas** ekan, davom et». Yo'lda sariq, yashil va ko'k ham uchraydi, ular uchun ham shart rost, robot to'xtamaydi.

Bitta sensor ikki ish qiladi: \`rang.color()\` rang nomini, \`rang.reflection()\` esa yorug'lik sonini beradi.`,
    xato: [
      ["Robot umuman yurmadi", "Shartda `==` yozilgan. Boshida rang qizil emas, sikl darhol tugaydi. `!=` kerak."],
      ["Sonni rang bilan solishtirish: `rang.reflection() != Color.RED`", "Yorug'lik soni hech qachon rang nomiga teng bo'lmaydi, robot qizildan ham o'tib ketadi. Rang uchun `rang.color()` ishlating."],
      ["`Color.Red` yoki `Color.red` yozilgan, dastur «Atribut topilmadi» deydi", "Rang nomlari to'liq katta harf bilan yoziladi: `Color.RED`."],
    ],
  },
  p11: {
    oddiy: `Avval kod emas, **xarita** chizing. Maydonni qog'ozga tushiring: robot, uchta yuk, baza. Har yuk uchun robot turishi kerak bo'lgan nuqtani belgilang — u yukning bazaga **teskari** tomonida bo'ladi, chunki robot faqat itara oladi.

Keyin yo'lni gap bilan yozing: «orqaga chekin, o'ngga buril, 40 sm yur, chapga buril…». Har gap — bitta Python qatori: burilish \`robot.turn\`, yurish \`robot.move_for\`.

O'rtadagi yuk robot bilan bir chiziqda, burilishsiz itariladi. Shu bitta yukni ishlatib oling, keyin qolganiga o'ting.`,
    xato: [
      ["Burilganda bazadagi yuk chiqib ketdi", "Avval orqaga chekining: `robot.move_for(0, -45, 1.5)`. Shundan keyin buriling."],
      ["Yuk itarilayotganda yonga sirg'aldi", "Robot yuk markaziga to'g'ri kelmagan. Itarishdan oldingi yurishni bir necha santimetrga o'zgartiring."],
      ["«Vaqt tugadi: 120 s ichida bajarilmadi (bazada 1/3 ta yuk)»", "Qo'shimcha kutishlarni olib tashlang, bo'sh yurishda quvvatni oshiring. Itarishda esa sekinroq yuring."],
    ],
  },
  p11b: {
    oddiy: `Svetofor oldidagi haydovchi savollarni muhimligiga qarab beradi: «Qizilmi? — to'xtayman. Yo'q bo'lsa, oldinda piyoda bormi? — kutaman. U ham yo'q bo'lsa — ketaman». Birinchi «ha»da qolgan savollar berilmaydi.

\`if … elif … else\` ham shunday ishlaydi. \`elif\` — «aks holda, agar». Robotda tartib:

1. \`if\` — ostimda oq chegarami? → orqaga qochish;
2. \`elif\` — raqib yaqinmi? → hujum;
3. \`else\` — aylanib qidirish.

Hammasi \`while True:\` ichida, chunki vaziyat har lahzada o'zgaradi.`,
    xato: [
      ["«Robot ringdan chiqib ketdi! Oq chiziqda orqaga qaytish shartini tekshiring.»", "Chegara tekshiruvi birinchi bo'lsin va orqaga yurish quvvati manfiy bo'lsin: `robot.move_for(0, -55, 1.1)`."],
      ["`elif` o'rniga uchta alohida `if` yozilgan", "Unda hamma shart har safar tekshiriladi va oxirgi buyruq oldingisini bekor qiladi. Bitta zanjir kerak: `if`, `elif`, `else`."],
      ["`tegish.pressed` qavssiz yozilgan", "Bu sensordan so'rash emas, funksiyaning o'zi: Python uni doim «rost» deb hisoblaydi, robot esa qidirish qismiga hech qachon yetib bormaydi. `tegish.pressed()` yozing."],
    ],
  },
};
