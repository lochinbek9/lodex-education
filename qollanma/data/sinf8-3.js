// 8-sinf · 3-modul (17–24-darslar): Simsiz aloqa (Bluetooth, ESP32 Wi-Fi IoT), AI ga kirish va Bitiruv Loyihasi
window.QOLLANMA.grades[8].lessons.push(
  {
    n: 17, mod: 3, t: "UART protokoli va HC-05 Bluetooth moduli: Smartfondan simsiz boshqariluvchi mashina",
    goal: "O'quvchilar ketma-ket ma'lumot uzatish protokoli (**UART: `TX ↔ RX`**) va **HC-05 / HC-06 Bluetooth** modulini Arduino mashinasiga ulab, smartfon ekranidagi tugmalar orqali real vaqtda boshqariladigan RC-rover yaratadi.",
    out: ["`TX` (uzatuvchi) har doim qarshi tomonning `RX` (qabul qiluvchi) oyog'iga krest shaklida ulanishini tushuntiradi", "`<SoftwareSerial.h>` kutubxonasi yordamida USB portni band qilmasdan Bluetooth buyruqlarini o'qiydi", "`switch (buyruq)` operatori bilan `'F', 'B', 'L', 'R', 'S'` va tezlik rejimlarini dasturlaydi"],
    need: ["2WD Arduino roboti, HC-05 yoki HC-06 Bluetooth moduli, 1 kΩ va 2 kΩ rezistorlar (RX kuchlanish bo'lgichi), smartfon (yoki Tinkercad Serial Monitor imitatsiyasi)"],
    plan: [["6", "Orzu ro'yobga chiqadi: O'zimiz yig'gan mashinani o'z telefonimizdan Bluetooth orqali poyga mashinasidek haydaymiz!"], ["10", "UART oltin qoidasi (`TX → RX`, `RX → TX`), 3.3V mantiq himoyasi va `SoftwareSerial bt(12, 13);`."], ["21", "Amaliyot: HC-05 ni ulash, telefon bilan juftlash (`PIN: 1234`) va 8 yo'nalishli + farali smartfon-mashina!"], ["4", "«Juftini top» o'yini."], ["4", "Poyga sinovi va test."]],
    tips: ["**2 ta eng muhim amaliy sir:** 1) Agar HC-05 ni `Pin 0 (RX)` va `Pin 1 (TX)` ga ulasangiz, kompyuterdan USB orqali kod yuklayotganda xato beradi! `SoftwareSerial bt(12, 13);` ishlatsangiz kod yuklashda sim sug'urish shart emas! 2) Tinkercad da HC-05 bo'lmasa ham, `Serial.available()` va `Serial.read()` orqali klaviaturadan `'F', 'B', 'L', 'R', 'S'` yuborib 100% bir xil kodni sinash mumkin!", "HC-05 `RX` oyog'i 3.3V mantiqda ishlagani uchun `1kΩ + 2kΩ` rezistorli kuchlanish bo'lgich ulash modul umrini uzaytiradi."],
    pt: "Amaliy ish: «Smartfon-pultli Bluetooth Rover»",
    steps: [
      "HC-05 modulini joylashtiring: `VCC → 5V`, `GND → GND`, modulning **`TXD` oyog'ini Arduino `Pin 12` (RX)** ga, modulning **`RXD` oyog'ini (bo'lgich orqali) Arduino `Pin 13` (TX)** ga ulang.",
      "`#include <SoftwareSerial.h>` va `SoftwareSerial bt(12, 13);` deb e'lon qilib, `setup()` da `bt.begin(9600);` yozing.",
      "`loop()` ichida: `if (bt.available()) { char c = bt.read(); ... }` blokini oching.",
      "`switch (c)` orqali harflarni harakatga bog'lang: `'F'` → `tank(tezlik, tezlik)`, `'B'` → `tank(-tezlik, -tezlik)`, `'L'` → `tank(-tezlik, tezlik)`, `'R'` → `tank(tezlik, -tezlik)`, `'S'` → `toxta()`!",
      "Qo'shimcha funksiyalar: `'W'` — old LED faralarni yoqish, `'w'` — o'chirish, `'V'` — pyezo-signal (klakson), `'1'..'9'` — `tezlik` ni o'zgartirish!",
      "Smartfonda Bluetooth ilovasidan `HC-05` ga ulaning (miltillash sekinlashadi!) va mashinangizni haydang!"
    ],
    extra: ["Aloqa uzilib qolsa mashina devorga borib urilmasligi uchun **«Deadman Switch / Heartbeat»**: agar `500 ms` ichida yangi buyruq kelmasa avtomatik `toxta()` chaqirilsin!", "Diagonal yurish buyruqlarini (`'G'` — oldinga-chapga, `'I'` — oldinga-o'ngga) ham qo'shing."],
    ask: [
      ["Nima uchun Bluetooth modulning `TX` oyog'i Arduinoning `TX` oyog'iga emas, `RX` oyog'iga ulanadi?", "`TX` (Transmit — gapiruvchi og'iz) gapirganda qarshi tomonning `RX` (Receive — eshituvchi qulog'i) tinglashi kerak!"],
      ["`9600` soni (`bt.begin(9600)`) nimani anglatadi?", "Bod tezligi (Baud rate) — sekundiga 9600 bit tezlikda ma'lumot almashish; ikkala tomon tezligi bir xil bo'lishi shart."],
      ["HC-05 modulidagi qizil chiroq tez-tez miltillab turishi va sekin (2 soniyada 1 marta) miltillashi nimani bildiradi?", "Tez miltillash — ulanish kutyapti; sekin miltillash — telefonga muvaffaqiyatli ulandi!"],
      ["Tinkercad Circuits da Bluetooth moduli bo'lmasa ushbu dasturni qanday tekshiramiz?", "`bt` o'rniga standart `Serial` Monitor oynasidan `'F'`, `'L'`, `'R'`, `'S'` harflarini yuborib — protokol 100% bir xil!"]
    ],
    quiz: [
      ["UART aloqasida `TX` va `RX` qisqartmalari nimani bildiradi?", "Transmit (uzatish) va Receive (qabul qilish)", "Top va Right", "Temperature va X-ray"],
      ["USB dasturlash portiga xalaqit bermasdan ixtiyoriy pinlarda seriyali port ochuvchi kutubxona qaysi?", "<SoftwareSerial.h>", "<Servo.h>", "<Math.h>"],
      ["HC-05 yoki HC-06 modullarining standart juftlash paroli (PIN-kodi) odatda necha bo'ladi?", "1234 yoki 0000", "999999", "Parolsiz"],
      ["C++ da bitta o'zgaruvchining ko'plab aniq harf qiymatlarini (`'F'`, `'B'`, `'L'`, `'R'`) tekshirish uchun eng toza operator qaysi?", "switch (c) { case 'F': ... break; }", "while (true)", "pinMode"],
      ["Bluetooth aloqasi uzoqlashib uzilib qolganda xavfsiz mashina nima qilishi kerak?", "Taymer (`millis`) orqali signal to'xtaganini sezib motorlarni to'xtatishi kerak", "Maksimal tezlikda ketaverishi kerak", "Farani sindirishi kerak"]
    ],
    game: {
      type: "memory",
      title: "Bluetooth RC-Mashina Buyruqlar Protokoli",
      desc: "Belgi/atamani uning vazifasi bilan juftlang:",
      pairs: [
        ["TX → RX, RX → TX", "Krest (kesishma) ulanish qoidasi"],
        ["'F' (Forward)", "Oldinga yurish buyrug'i"],
        ["'B' (Backward)", "Orqaga qaytish buyrug'i"],
        ["'S' (Stop)", "Motorlarni to'xtatish"],
        ["bt.available()", "Yangi bayt/harf kelganini tekshirish"],
        ["9600 baud", "Standart ma'lumot uzatish tezligi"]
      ]
    },
    topic: [
      { e: "📱", h: "Har bir tugma ortida oddiy bitta harf yotadi!", p: "Telefoningizdagi chiroyli rul va gaz tugmali Bluetooth ilovasi aslida hech qanday sehr qilmaydi: siz «Oldinga» tugmasini bosib turganingizda u havodan sekundiga 10 marta oddiy `'F'` harfini (ASCII kod 70) yuboradi, barmog'ingizni olganingizda `'S'` yuboradi!", q: "O'zimiz ham MIT App Inventor da shunday telefon ilovasi yasay olamizmi?", a: "Ha! Bloklar yordamida 15 daqiqada o'z ismingiz yozilgan Android pult ilovasini yasash mumkin!" },
      { e: "🛡", h: "3.3V va 5V kuchlanish bo'lgichi", p: "Arduino `5V` signal chiqaradi, ko'p simsiz chiplar (HC-05, ESP8266/ESP32) esa `3.3V` mantiqda ishlaydi. Ikki dona rezistor (`1 kΩ` va `2 kΩ`) `5V` ni aniq `3.33V` ga tushirib beradi: $5\text{V} \times \frac{2}{1+2} = 3.33\text{V}$!", q: "Modulning `TX` oyog'idan Arduinoning `RX` iga bo'lgich kerakmi?", a: "Yo'q, chunki Arduino 3.3V kirish signalini bemalol `HIGH` deb tushunadi!" }
    ],
    prog: [{ t: "Bluetooth Buyruq Dekoderi", b: ["s:if (bt.available()) {", "v:  char c = bt.read();", "o:  if (c == 'F') tank(v, v);", "o:  else if (c == 'S') toxta();", "s:}"] }],
    video: [["fJWR7dBuc18", "Arduino Serial aloqa va masofadan boshqaruv asoslari"], ["dyjo_ggEtVU", "L298N orqali mashina harakatini boshqarish"]],
    yq: "Arduino Bluetooth RC car HC-05 L298N smartphone tutorial",
    hw: ["`'0'` dan `'9'` gacha kelgan belgini C++ da songa aylantirish formulasini (`int daraja = c - '0'; tezlik = map(daraja, 0, 9, 0, 255);`) tahlil qilib keling!"]
  },
  {
    n: 18, mod: 3, t: "ADAS va Gibrid boshqaruv: Inson pulti + Avtopilot xavfsizlik assistenti",
    goal: "O'quvchilar zamonaviy avtomobillardagi **ADAS (Haydovchiga yordam berish tizimi)** ni o'z Bluetooth mashinasida yaratadi: haydovchi telefondan oldinga haydab devorga uraman desa ham, robot o'zi avto-tormoz bosadi va bir tugma bilan avtopilot rejimiga o'tadi!",
    out: ["Qo'lda boshqaruv (`MANUAL`) va mustaqil avtopilot (`AUTO`) rejimlarini `'X'`/`'x'` tugmasi orqali almashtiradi", "Haydovchi `'F'` bosib turgan bo'lsa ham `masofa < 18 sm` yoki jarlik ko'ringanda oldinga yurishni bloklaydi (AEB — Autonomous Emergency Braking)", "Orqaga qaytayotganda parktronik tovush signalini va masofa telemetriyasini telefonga teskari yuboradi (`bt.println`)"],
    need: ["Bluetooth + HC-SR04 + TCRT5000 o'rnatilgan 2WD Arduino roboti, smartfon"],
    plan: [["6", "Hayotiy savol: Zamonaviy mashinada haydovchi chalg'ib qolib oldindagi to'siqqa qarab gaz bossa, mashina nima qiladi? **AEB (Avtomatik favqulodda tormozlash)** o'zi tormozni bosadi!"], ["10", "Ikki tomonlama aloqa (`bt.read()` + `bt.println(masofa)`) va Gibrid holatlar arxitekturasi (`bool avtopilot = false;`)."], ["21", "Amaliyot: «Urilmas Bluetooth Mashina» — o'qituvchi qo'liga pultni berib, ko'zni yumib devorga haydashga urinib ko'rish sinovi!"], ["4", "«Saralash» o'yini."], ["4", "Muhokama va test."]],
    tips: ["Darsning kulminatsiyasi: o'quvchi telefon pultida `'F'` (Oldinga) tugmasini barmog'ini uzmay bosib turadi — mashina devorga tez kelib, 18 sm qolganda haydovchi gaz bosib turganiga qaramay «bip-bip!» deb taqqa to'xtaydi, lekin `'B'` (Orqaga) yoki `'L'/'R'` bosilsa bemalol qaytadi! Bu haqiqiy zamonaviy avtosanoat injeneriyasidir!", "`bt.print(\"Masofa: \"); bt.println(masofa);` orqali telefon ekranidagi terminalga jonli ma'lumot qaytarishni ko'rsating."],
    pt: "Amaliy ish: «ADAS Xavfsizlik Assistentli Smart-Rover»",
    steps: [
      "17-darsdagi Bluetooth kodiga `bool avtopilot = false;` global bayrog'ini qo'shing.",
      "Telefondan `'X'` harfi kelsa `avtopilot = true;` (Chiziq/Radar avtonom rejimi!), `'x'` kelsa `avtopilot = false; toxta();` (Qo'l pulti rejimi!).",
      "Qo'l rejimida `'F'` buyrug'ini qabul qilishda **AEB filtrini** qo'ying: `if (c == 'F') { if (masofaSm() > 18) tank(v, v); else { toxta(); bt.println(\"DIQQAT: TO'SIQ!\"); } }`!",
      "**Doimiy fon nazorati (`loop` boshida):** agar mashina oldinga ketayotgan bo'lsa-yu (`joriyHarakat == 'F'`), masofa `< 18 sm` ga tushsa darhol `toxta()` va signal chal!",
      "Har `500 ms` da (`millis()` bilan) telefonga `bt.print(\"D=\"); bt.print(masofa); bt.println(\"sm\");` telemetriyasini uzatib turing!"
    ],
    extra: ["Orqaga (`'B'`) yurayotganda orqa parktronik yoki burilish chiroqlarini miltillating.", "3 xil rejim yarating: `'1'` — Qo'l pulti, `'2'` — Chiziq bo'ylab avtopilot, `'3'` — Erkin radar-sayohat!"],
    ask: [
      ["ADAS va AEB qisqartmalari avtomobilsozlikda nimani anglatadi?", "ADAS — Haydovchiga yordamchi ilg'or tizimlar; AEB — Avtonom favqulodda tormozlash tizimi."],
      ["Nima uchun AEB faqat `'F'` bosilgan lahzada emas, `loop()` ning har aylanishida ham masofani tekshirib turishi shart?", "Chunki haydovchi uzoqroqda `'F'` ni bir marta bosib qo'ygan bo'lsa, mashina yurib kelib devorga yaqinlashganini fon tekshiruvigina ushlaydi!"],
      ["AEB ishlaganda nima uchun `'F'` (oldinga) taqiqlanadi, lekin `'B'`, `'L'`, `'R'` ruxsat etilgan qoladi?", "Haydovchi xavfli joydan orqaga tisarilib yoki yon tomonga burilib chiqib keta olishi uchun!"],
      ["Robotdan telefonga datchik ma'lumotlarini qaytarib yuborish fanda nima deb ataladi?", "Telemetriya (masofaviy o'lchov ma'lumotlarini uzatish)!"]
    ],
    quiz: [
      ["Haydovchi xatosiga qaramay mashinani to'siqqa urilishdan avtomatik to'xtatib qoluvchi tizim nima?", "AEB (Avtonom favqulodda tormozlash)", "MP3 pleyer", "Konditsioner"],
      ["Robotdan smartfon ekraniga masofa va batareya ko'rsatkichlarini uzatish nima deyiladi?", "Telemetriya", "Kompilyatsiya", "Kavsharlash"],
      ["Bluetooth orqali telefonga matn yuborish uchun qaysi buyruq ishlatiladi?", "bt.println(\"Xabar\");", "bt.read();", "pinMode()"],
      ["`bool avtopilot = false;` o'zgaruvchisini teskari holatga o'girish qanday yoziladi?", "avtopilot = !avtopilot;", "avtopilot = 255;", "delete avtopilot;"],
      ["Marsdagi rover Yerdan buyruq kelguncha 15 daqiqa signal kechikishida jarlikka tushib ketmasligi uchun nimaga tayanadi?", "Bortdagi mahalliy avtopilot xavfsizlik tizimiga!", "Faqat operator joystigiga", "Tasodifga"]
    ],
    game: {
      type: "sort",
      title: "Qo'l boshqaruvimi, ADAS yordamchisimi yoki To'liq Avtopilotmi?",
      desc: "Vaziyat qaysi boshqaruv darajasiga mos kelishini toping:",
      cats: ["🕹 Oddiy Qo'l pulti", "🛡 ADAS Xavfsizlik assistenti", "🤖 To'liq Avtopilot"],
      items: [
        ["Operator qayerga bossa mashina devor bo'lsa ham borib uriladi", 0],
        ["Operator haydaydi, lekin 18 sm da mashina o'zi avariya tormozini bosadi", 1],
        ["Inson tegmasdan robot o'zi chiziq va radar bilan manzilga boradi", 2],
        ["Orqaga haydayotganda masofani telefonga bip-bip qilib ko'rsatadi", 1],
        ["Hech qanday datchiksiz oddiy o'yinchoq mashina", 0],
        ["WRO musobaqasida startdan keyin mustaqil missiya bajaruvchi EV3", 2]
      ]
    },
    topic: [
      { e: "🚘", h: "Haydovchisiz mashinalarning 5 ta darajasi (SAE Levels 0–5)", p: "0-daraja — datchiksiz oddiy mashina; 1–2-daraja — kruiz-kontrol va AEB (siz bugun yasadigiz!); 3–4-daraja — shahar avtopiloti; 5-daraja — rulsiz va pedalsiz to'liq avtonom robotaksi!", q: "Bugun ko'chadagi yangi mashinalarning ko'pchiligi nechanchi darajada?", a: "1 va 2-darajada (ADAS assistentlari bilan)!" },
      { e: "🛰", h: "Kosmik Telemetriya", p: "Raketa uchayotganda Yerdagi parvoz markazi ekranlarida tezlik, harorat va burchak sonlari oqib turadi — bu telemetriya oqimidir.", q: "Telemetriyani har 1 ms da tinmay yuborsa nima bo'ladi?", a: "Bluetooth kanali to'lib qolib buyruqlar kechikadi — har 300–500 ms da yuborish optimal!" }
    ],
    prog: [{ t: "ADAS AEB Himoya Qatlami", b: ["o:if (avtopilot) { avtonomYur(); }", "o:else if (buyruq == 'F' && masofaSm() < 18) {", "b:  toxta();", "p:  bt.println(\"TO'SIQ!\");", "o:}"] }],
    video: [["ZejQOX69K5M", "How To Mechatronics: HC-SR04 ultratovush sensori va Arduino"]],
    yq: "Arduino bluetooth car with automatic obstacle stop ADAS",
    hw: ["Telemetriya qatoriga chap va o'ng chiziq datchiklari holatini ham qo'shib (`D=24sm | L=0 | R=1`) formatlash kodini yozib keling."]
  },
  {
    n: 19, mod: 3, t: "ESP32 mikrokontrolleri: Ikki yadroli quvvat, Wi-Fi va zamonaviy IoT",
    goal: "O'quvchilar Arduino Uno dan keyingi zamonaviy sanoat standarti — **ESP32** mikrokontrolleri imkoniyatlari (240 MGts, ichki Wi-Fi + Bluetooth, 12-bit ADC, 3.3V mantiq) hamda Wokwi simulyatorida ESP32 ni dasturlash bilan tanishadi.",
    out: ["Arduino Uno va ESP32 texnik ko'rsatkichlarini (tezlik, xotira, Wi-Fi/BLE, kuchlanish) taqqoslaydi", "Wokwi simulyatorida (yoki Arduino IDE da) ESP32 ga C++ va MicroPython da dastur yuklaydi", "ESP32 ning `3.3V` mantiq kuchlanishi va `12-bit` analog o'qish (`0..4095`) xususiyatini qo'llaydi"],
    need: ["Kompyuterlar, Wokwi onlayn simulyatori (`wokwi.com` — ESP32), namoyish uchun ESP32 DevKit platasi"],
    plan: [["7", "Taqqoslash jadvali: Arduino Uno (16 MGts, 2 KB xotira, Wi-Fi yo'q) vs **ESP32** (240 MGts — 15 barobar tez!, 520 KB xotira, ichida Wi-Fi va Bluetooth bor, narxi esa deyarli bir xil!)."], ["10", "ESP32 dagi 3 ta muhim farq: 1) `3.3V` mantiq (5V kirish berilmaydi!); 2) `analogRead` 1023 emas, **`4095`** gacha; 3) Istalgan deyarli har bir pin PWM bera oladi!"], ["20", "Amaliyot: Wokwi simulyatorida ESP32 + Ultratovush + Servo + OLED/Serial tizimini qurish va Wi-Fi tarmog'iga ulanish!"], ["4", "«Saralash» o'yini: Arduino Uno yoki ESP32?"], ["4", "Savol-javob va test."]],
    tips: ["Kutubxona bo'limimizda (`#/resurslar`) keltirilgan bepul **Wokwi.com** simulyatori ESP32 va virtual Wi-Fi ni brauzerda hech narsa o'rnatmasdan 2 soniyada ishga tushiradi!", "Qiziq fakt: ESP32 ni ham Arduino C++ tilida, ham 1-modulda o'rgangan **MicroPython** tilida dasturlash mumkin!"],
    pt: "Amaliy ish: «Wokwi da Birinchi ESP32 IoT Stansiyasi»",
    steps: [
      "`wokwi.com` saytida yangi **ESP32** loyihasini oching (C++ Arduino yoki MicroPython).",
      "ESP32 ga LED (`GPIO 2`), Potensiometr (`GPIO 34`) va HC-SR04 masofa sensorini ulang.",
      "`analogRead(34)` qiymatini Serial Monitorga chiqarib burab ko'ring: maksimal qiymat `1023` emas, **`4095`** ekaniga guvoh bo'ling!",
      "`#include <WiFi.h>` kutubxonasini chaqirib, Wokwi virtual Wi-Fi tarmog'iga ulaning: `WiFi.begin(\"Wokwi-GUEST\", \"\");`.",
      "`while (WiFi.status() != WL_CONNECTED)` siklida kutib, ulangach `Serial.println(WiFi.localIP());` orqali robotingiz olgan IP-manzilni ekranga chiqaring!"
    ],
    extra: ["ESP32 dagi sensorli pin (`touchRead(T0)`) qanday qilib oddiy bitta sim uchini barmoq tekkizishga sezgir sensorli tugmaga aylantirishini tekshirib ko'ring!", "Internetdagi vaqt serveridan (`NTP`) Toshkent aniq vaqtini (`UTC+5`) ESP32 ga qabul qilib oling."],
    ask: [
      ["ESP32 mikrokontrollerining Arduino Uno dan eng asosiy 3 ta ustunligi nima?", "1) Ichida tayyor Wi-Fi va Bluetooth bor; 2) Protsessori ~15 barobar tez (240 MGts, 2 yadroli); 3) Xotirasi ~250 barobar katta!"],
      ["ESP32 pinlari necha Volt mantiqiy kuchlanishda ishlaydi va nimadan ehtiyot bo'lish kerak?", "`3.3V` mantiqda ishlaydi — kirish pinlariga to'g'ridan-to'g'ri `5V` signal yuborish pinni kuydirishi mumkin!"],
      ["ESP32 da `analogRead()` qanday oraliqda son qaytaradi va nega?", "`0` dan `4095` gacha (`12-bit`: $2^{12} = 4096$), ya'ni Arduino Uno (`0..1023`) dan 4 barobar aniqroq o'lchaydi!"],
      ["IoT qisqartmasi nimani anglatadi?", "Internet of Things — Buyumlar interneti (qurilma va robotlarning internet orqali ma'lumot almashishi)."]
    ],
    quiz: [
      ["Ichida Wi-Fi va Bluetooth o'rnatilgan zamonaviy ikki yadroli mikrokontroller qaysi?", "ESP32", "ATmega328P (standart Uno)", "L298N"],
      ["ESP32 da `analogRead()` ning maksimal qiymati nechaga teng?", "4095 (12-bit)", "255", "100"],
      ["ESP32 ning mantiqiy ish kuchlanishi necha Volt?", "3.3 V", "12 V", "220 V"],
      ["ESP32 ni qaysi dasturlash tillarida kodlash mumkin?", "Ham C/C++ (Arduino IDE), ham MicroPython tilida!", "Faqat HTML da", "Faqat Paint da"],
      ["Wi-Fi tarmog'iga ulangan har bir qurilmaga beriladigan noyob manzil raqami nima deyiladi?", "IP-manzil (masalan, 192.168.1.45)", "Pochta indeksi", "PIN-kod"]
    ],
    game: {
      type: "sort",
      title: "Arduino Uno (ATmega328) yoki ESP32?",
      desc: "Texnik xususiyat qaysi plataga tegishli ekanini toping:",
      cats: ["🟦 Klassik Arduino Uno", "🚀 Zamonaviy ESP32"],
      items: [
        ["Ichida tayyor Wi-Fi va Bluetooth 4.2/BLE mavjud", 1],
        ["5V mantiq va 10-bit analog o'qish (0..1023)", 0],
        ["240 MGts ikki yadroli protsessor va 520 KB RAM", 1],
        ["3.3V mantiq va 12-bit analog o'qish (0..4095)", 1],
        ["16 MGts va faqat 6 ta PWM (~) pini bor", 0],
        ["Oddiy boshlang'ich 5V datchiklarni to'g'ridan-to'g'ri o'rganish uchun qulay", 0]
      ]
    },
    topic: [
      { e: "🌐", h: "Aqlli uy va IoT inqilobi", p: "Dunyodagi millionlab aqlli rozetkalar, ob-havo stansiyalari, Telegram-bot orqali suv nasosini yoquvchi issiqxona tizimlari va Wi-Fi kamerali mini-robotlar ichida Espressif kompaniyasining mitti ESP32 chipi ishlaydi!", q: "ESP32-CAM modulida qo'shimcha yana nima bor?", a: "2 megapikselli mitti videokamera — jonli videoni Wi-Fi orqali uzata oladi!" },
      { e: "⚡", h: "Ikki yadro (Dual-Core) kuchi", p: "ESP32 ning 1-yadrosi Wi-Fi va veb-sahifani uzluksiz yuritib tursa, 2-yadrosi bir vaqtning o'zida hech qanday tutilishsiz motor PID-regulyatorini boshqara oladi!", q: "Wokwi simulyatori haqiqiy ESP32 kodini o'zgartirmay ishlatadimi?", a: "Ha, Wokwi da yozilgan kod haqiqiy ESP32 platasiga to'g'ridan-to'g'ri yuklanadi!" }
    ],
    prog: [{ t: "ESP32 Wi-Fi Ulanish", b: ["y:#include <WiFi.h>", "s:WiFi.begin(ssid, pass);", "o:while (WiFi.status() != WL_CONNECTED) delay(200);", "p:Serial.println(WiFi.localIP());"] }],
    video: [["xPlN_Tk3VLQ", "DroneBot Workshop: ESP32 bilan tanishuv"]],
    yq: "ESP32 tutorial for beginners Arduino Wokwi WiFi",
    hw: ["Uyingizda yoki maktabda ESP32 va Wi-Fi yordamida qanday foydali IoT qurilma qilish mumkinligi haqida 1 ta g'oya yozib keling (masalan: tuproq namligini Telegramga yuboruvchi guldon!)."]
  },
  {
    n: 20, mod: 3, t: "Wi-Fi Veb-pult va Telemetriya: Brauzerdan boshqariladigan IoT Robot",
    goal: "O'quvchilar ESP32 ni Wi-Fi kirish nuqtasi (`Access Point` — o'z Wi-Fi tarmog'ini tarqatuvchi robot!) va **HTTP Veb-server** sifatida sozlab, hech qanday ilova o'rnatmasdan istalgan telefon yoki noutbuk brauzeridan robotni boshqarishni o'rganadi.",
    out: ["ESP32 da `WiFi.softAP(\"RoboCar_8A\", \"12345678\")` orqali shaxsiy Wi-Fi tarmog'ini yaratadi", "`WebServer server(80)` yordamida `/forward`, `/left`, `/right`, `/stop` URL yo'nalishlarini dasturlaydi", "Brauzer ekranida jonli datchik ko'rsatkichlari va boshqaruv tugmalari bor veb-pult hosil qiladi"],
    need: ["ESP32 (Wokwi simulyatorida yoki real 2WD ESP32 shassisida), smartfon yoki noutbuk brauzeri"],
    plan: [["6", "Ajoyib ustunlik: Bluetooth uchun iPhone/Android ga alohida dastur qidirish kerak edi. Agar robotning O'ZI Wi-Fi tarqatsa va `192.168.4.1` manzilida o'z saytini ochib bersa-chi?! Har qanday qurilmadan ishlaydi!"], ["10", "HTTP so'rov qanday ishlaydi: tugma bosilganda brauzer `/forward` manziliga murojaat qiladi → ESP32 `oldinga()` funksiyasini bajaradi!"], ["21", "Amaliyot: ESP32 Veb-pult va Masofa/Yorug'lik telemetriya panelini yaratib brauzerda sinash!"], ["4", "«Juftini top» o'yini."], ["4", "Kiberxavfsizlik (Wi-Fi paroli!) suhbati va test."]],
    tips: ["Dala yoki musobaqa zalida internet va router bo'lmasligi mumkin! Shuning uchun ESP32 ni uy Wi-Fi iga emas, **`softAP` (Access Point)** rejimida ishlatishni o'rgating: robot o'zi `Robo_Guruh1` degan Wi-Fi tarqatadi, telefon unga ulanib Chrome/Safari da `http://192.168.4.1` ni ochadi — tamom!", "**Kiberxavfsizlik qoidasi:** Wi-Fi parolsiz ochiq qoldirilsa, zalda o'tirgan boshqa o'quvchi `192.168.4.1/left` yozib sizning robotingizni olib qochib ketishi mumkin! Kamida 8 belgili parol qo'yishni o'rgating."],
    pt: "Amaliy ish: «Brauzerdan boshqariluvchi Wi-Fi Veb-Rover»",
    steps: [
      "ESP32 da `#include <WiFi.h>` va `#include <WebServer.h>` kutubxonalarini chaqiring hamda `WebServer server(80);` yarating.",
      "`setup()` ichida shaxsiy Wi-Fi nuqtasini oching: `WiFi.softAP(\"Robo_Guruh1\", \"robo2026\");` (`IP: 192.168.4.1`).",
      "Asosiy sahifa `/` uchun 5 ta katta HTML tugma (`Oldinga`, `Chapga`, `To'xta`, `O'ngga`, `Orqaga`) va joriy `masofaSm()` qiymatini qaytaruvchi `boshSahifa()` funksiyasini ulang.",
      "Marshrutlarni bog'lang: `server.on(\"/f\", [](){ oldinga(190); javobBer(); });`, xuddi shunday `/b`, `/l`, `/r`, `/s`!",
      "`server.begin();` bilan serverni yoqing va `loop()` ichida `server.handleClient();` chaqirib turing.",
      "Brauzerdan ulanib tugmalarni bosing — robot Wi-Fi orqali bo'ysunadi va sahifada oldindagi masofani ko'rsatadi!"
    ],
    extra: ["HTML ichiga `<input type='range' min='0' max='255'>` polzunok (slider) qo'shib, `/speed?v=180` orqali robot tezligini brauzerdan silliq o'zgartiring!", "ADAS avto-tormoz himoyasini Wi-Fi robotga ham ulang."],
    ask: [
      ["`Station (STA)` va `Access Point (AP)` Wi-Fi rejimlarining farqi nimada?", "`STA` da ESP32 mavjud uy/maktab routeriga ulanadi; `AP` da esa ESP32 ning o'zi router kabi Wi-Fi tarmog'i tarqatadi!"],
      ["ESP32 `softAP` rejimida standart bo'yicha qaysi IP-manzilga ega bo'ladi?", "`192.168.4.1` manziliga."],
      ["Nima uchun robotning Wi-Fi tarmog'iga kuchli parol qo'yish shart?", "Begona foydalanuvchilar ruxsatsiz ulanib robot boshqaruvini egallab olmasligi (kiberxavfsizlik) uchun!"],
      ["Bluetooth pultga qaraganda Wi-Fi Veb-pultning qanday qulayliklari bor?", "Maxsus ilova o'rnatilmaydi (iPhone, Android, noutbuk brauzerida birdek ochiladi), masofasi uzoqroq va hatto videokamera tasvirini uzata oladi!"]
    ],
    quiz: [
      ["Veb-serverlar standart bo'yicha qaysi HTTP port raqamida ishlaydi?", "80-portda", "1-portda", "9600-portda"],
      ["ESP32 o'zi mustaqil Wi-Fi tarqatishi uchun qaysi funksiya chaqiriladi?", "WiFi.softAP(nomi, parol);", "analogRead()", "Servo.attach()"],
      ["WPA2 Wi-Fi paroli ishlashi uchun u kamida nechta belgidan iborat bo'lishi shart?", "Kamida 8 ta belgidan!", "1 ta harfdan", "Parol bo'lmaydi"],
      ["`loop()` ichida brauzerdan kelgan so'rovlarni tinglab turuvchi buyruq qaysi?", "server.handleClient();", "delay(10000);", "Serial.end();"],
      ["`http://192.168.4.1/stop` manzilidagi `/stop` qismi nima deb ataladi?", "URL yo'li (endpoint / route)", "IP-manzil", "MAC-manzil"]
    ],
    game: {
      type: "memory",
      title: "IoT va Wi-Fi Veb-Robot Atamalari",
      desc: "Tushuncha va uning vazifasini juftlang:",
      pairs: [
        ["WiFi.softAP()", "Robotning o'zidan Wi-Fi tarqatish"],
        ["192.168.4.1", "ESP32 AP standart IP-manzili"],
        ["WebServer(80)", "Brauzer so'rovlarini qabul qiluvchi server"],
        ["/forward, /stop", "Harakat buyrug'i URL yo'llari"],
        ["WPA2 parol (8+ belgi)", "Robotni begona ulanishdan himoyalash"]
      ]
    },
    topic: [
      { e: "🛰", h: "Full-Stack Robototexnika!", p: "E'tibor bering: siz bitta kichkina loyihada ham **Elektronika** (motor drayveri), ham **Backend** (C++ veb-server), ham **Frontend** (HTML tugmalar), ham **Tarmoq** (`IP / HTTP`) bilimlarini birlashtirdingiz! Zamonaviy IT va muhandislik aynan shu chorrahada tutashadi.", q: "Agar ESP32-CAM ishlatsak veb-sahifa o'rtasiga nimani joylash mumkin?", a: "Robotning «ko'zi»dan kelayotgan jonli video oqimni (FPV kamera)!" }
    ],
    prog: [{ t: "ESP32 Veb-Server Marshruti", b: ["s:WiFi.softAP(\"Robo8\", \"robo2026\");", "p:server.on(\"/f\", [](){ tank(190,190); });", "p:server.on(\"/s\", [](){ toxta(); });", "o:server.handleClient();"] }],
    video: [["YWnTYl4Br-E", "ESP32: veb-sahifadan boshqariladigan robot mashina"]],
    yq: "ESP32 WiFi robot car web server softAP tutorial",
    hw: ["Veb-pult sahifangiz dizaynini qog'ozda chizing: qanday tugmalar va qanday datchik ko'rsatkichlari ekranda turgani qulay?"]
  },
  {
    n: 21, mod: 3, t: "Kompyuter ko'rishi (Computer Vision) va AI robototexnikaga kirish",
    goal: "O'quvchilar oddiy rang datchigi bilan **Aqlli kamera (AI Vision: HuskyLens / ESP32-CAM / OpenCV)** orasidagi farqni tushunib, kamera tasviridagi obyekt koordinatasi (`x, y, width`) orqali nishonni kuzatuvchi proporsional algoritmni dasturlaydi.",
    out: ["Tasvir piksellar matritsasi ekanini va obyekt markazi (`x_markaz`) qanday topilishini tushuntiradi", "Oddiy datchik bilan AI Vision kamerasining imkoniyatlarini (yuz, QR-kod, yo'l belgisi, chiziq burchagi) solishtiradi", "Kamera topgan obyektning `x` koordinatasiga qarab robotni proporsional buruvchi Python algoritmini tuzadi"],
    need: ["Kompyuterlar (Python / 3D Simulyator), veb-kamera yoki rasm slaydlar, ixtiyoriy: HuskyLens / ESP32-CAM"],
    plan: [["7", "Taqqoslash: EV3 rang datchigi poldagi atigi **1 ta nuqtani** ko'rar edi. Kamera esa bir lahzada **300 000 ta nuqtani** (pikselni) ko'rib, oldindagi to'pni, QR-kodni yoki «STOP» yo'l belgisini taniydi!"], ["10", "Kamera koordinata tizimi: Ekran eni `0..320` piksel, markaz `160`! Agar qizil to'p `x = 240` da bo'lsa, robot qayerga va qancha burilishi kerak? Yana o'sha qadrdon P-regulyator: `rul = (x - 160) * 0.4`!"], ["20", "Amaliyot: Python da obyekt kuzatuvchi («To'p ortidan yuruvchi darvozabon/kuchukcha») algoritmini yozish va sinash!"], ["4", "«Saralash» o'yini."], ["4", "Bitiruv loyihasi mavzularini e'lon qilish!"]],
    tips: ["O'quvchilarga ajoyib bog'liqlikni ko'rsating: 7-sinfda chiziq uchun yozgan `rul = (50 - nur) * kp` formulamiz kompyuter ko'rishida ham XUDDI SHUNDAY ishlaydi! Kadr kengligi `320` piksel bo'lsa markaz `160`: to'p markazdan o'ngda (`x = 220`) bo'lsa `xato = 220 - 160 = +60` → o'ngga buril; to'p kattaligi (`width`) kichik bo'lsa uzoqda → oldinga yur, katta bo'lsa yaqin keldi → to'xta!", "Kelgusi 3 ta dars yillik Bitiruv Loyihasiga bag'ishlanishini e'lon qilib, jamoalarni shakllantiring."],
    pt: "Amaliy ish: «AI Kamera Obyekt Kuzatuvchisi (Visual Servoing)»",
    steps: [
      "Kadr o'lchamini `W = 320, H = 240` deb oling: kadrning ideal o'rtasi `MARKAZ_X = 160`, maqsadli obyekt kengligi `NISHON_W = 80` piksel.",
      "Python da `visual_kuzat(x, w)` funksiyasini yozing (`x` — kamera ko'rgan to'p markazi, `w` — to'pning kadrdagi eni).",
      "Gorizontal burilish xatosini hisoblang: `rul = (x - 160) * 0.45`.",
      "Masofa xatosini hisoblang: to'p uzoqda bo'lsa kichik ko'rinadi (`w < 80`), yaqinlashsa kattalashadi (`quvvat = (80 - w) * 0.8`).",
      "Agar to'p kadrda yo'q bo'lsa (`w == 0`) → sekin joyida aylanib qidir (`steer(100, 25)`).",
      "Turli sinov qiymatlarida (`x=50, w=30`; `x=160, w=80`; `x=290, w=110`) funksiyangiz qanday `rul` va `quvvat` chiqarishini tekshiring!"
    ],
    extra: ["«STOP» belgisi, «O'ngga burilish» belgisi va «Tezlik 20» yo'l belgilarini taniganda mashina nima qilishi kerakligini `if/elif` jadvalida yozing!", "3D Simulyatorning «Rangni topish» maydonini «pastga qaragan 1 pikselli kamera» sifatida tahlil qiling."],
    ask: [
      ["Raqamli kamera tasviri qanday mayda katakchalardan tashkil topadi?", "Piksellardan (har bir pikselning o'z Qizil, Yashil va Ko'k — `RGB` yorqinlik soni bor)!"],
      ["Kengligi 320 piksel bo'lgan kadrda obyekt `x = 60` koordinatada ko'rinsa, u markazdan qaysi tomonda turibdi?", "Chap tomonda (`60 < 160`), demak robot chapga burilishi kerak!"],
      ["Kamera masofa datchigisiz to'p uzoqlashgani yoki yaqinlashganini nimaga qarab bilib oladi?", "To'pning kadrdagi piksellar kengligi (`width` / yuzasi) ga qarab: yaqin kelsa katta, uzoqlashsa kichik ko'rinadi!"],
      ["HuskyLens yoki OpenMV kabi «AI Vision» datchiklari Arduino ga natijani qanday uzatadi?", "Murakkab rasmni o'z protsessorida qayta ishlab, Arduino ga UART/I2C orqali tayyor `(id, x, y, w, h)` sonlar paketini yuboradi!"]
    ],
    quiz: [
      ["Kamera tasviri orqali robot harakatini boshqarish texnologiyasi nima deb ataladi?", "Kompyuter ko'rishi (Computer Vision / Visual Servoing)", "Tishli reduktor", "Om qonuni"],
      ["`320 × 240` o'lchamli kadrning gorizontal markazi (`MARKAZ_X`) nechaga teng?", "160", "320", "0"],
      ["Kadrda bir xil to'pning eni `25 piksel` dan `95 piksel` ga kattalashsa bu nimani anglatadi?", "To'p kameraga ancha yaqinlashdi!", "To'p rangi o'zgardi", "Kamera o'chib qoldi"],
      ["Python tilida kompyuter ko'rishi uchun eng mashhur ochiq kutubxona qaysi?", "OpenCV (`cv2`)", "Turtle", "Random"],
      ["RoboCup Junior Soccer (Robotlar futboli) musobaqasida robotlar to'q sariq to'pni va darvozani nima bilan topadi?", "Kamera / IR-ko'rish datchiklari va kompyuter ko'rishi algoritmi bilan!", "Faqat tasodifiy yurib", "Ovozdan"]
    ],
    game: {
      type: "sort",
      title: "Oddiy datchik yetarlimi yoki AI Kamera kerakmi?",
      desc: "Vazifani yechish uchun qaysi texnologiya mos kelishini ajrating:",
      cats: ["📟 Oddiy Datchik (IR / Ultratovush)", "📷 Kompyuter ko'rishi (AI Kamera)"],
      items: [
        ["Yo'ldagi «STOP» va «40 km/s» yo'l belgilarini o'qib tanish", 1],
        ["Pol ustidagi bitta qora lentani kuzatib yurish", 0],
        ["Inson yuzini tanib eshik qulfini ochish (Face ID)", 1],
        ["Devor bilan oradagi 15 sm masofani aks-sadoda o'lchash", 0],
        ["Ombor qutisi ustidagi QR-kodni o'qib manzilini bilish", 1],
        ["Bamper devorga urilganini mexanik sezish", 0]
      ]
    },
    topic: [
      { e: "👁‍🗨", h: "Piksel matritsasi va Sun'iy neyron tarmoqlar", p: "Kompyuter rasmga qaraganda «mushuk»ni emas, millionlab `0..255` sonlar jadvalini ko'radi. Sun'iy neyron tarmoqlar minglab misollarda o'qitilib, shu sonlar ichidan yuz, mashina, yo'l chizig'i yoki pishgan mevani millisoniyada ajratib oladi!", q: "O'zbekistonda kompyuter ko'rishi qayerlarda ishlatilmoqda?", a: "Yo'l harakati xavfsizligi radar-kameralarida, FaceID turniketlarda va saralash zavodlarida!" }
    ],
    prog: [{ t: "Visual Servoing (Kamera P-regulyatori)", b: ["r:rul = (obyekt.x − 160) * 0.45", "r:quvvat = (80 − obyekt.width) * 0.8", "b:robot.steer(rul, quvvat)"] }],
    video: [["iPkRTvaDkQs", "Zamonaviy robotlar va sun'iy intellekt texnologiyalari (o'zbek tilida)"]],
    yq: "HuskyLens OpenCV object tracking robot tutorial",
    hw: ["Jamoangiz bilan 8-sinf Bitiruv Loyihasi mavzusini tanlang va loyiha pasporti (nomi, qanday muammoni yechishi, kerakli qismlar ro'yxati) ni qoralama qilib keling!"]
  },
  {
    n: 22, mod: 3, t: "Bitiruv Muhandislik Loyihasi (1-bosqich): Texnik topshiriq (TZ), Sxema va Dizayn",
    goal: "O'quvchilar haqiqiy muhandislik byurosi uslubida jamoaviy **Bitiruv Loyihasi** ustida ish boshlaydi: muammoni belgilaydi, Texnik Topshiriq (TZ), 3D korpus/mexanika chizmasi, elektr ulanish sxemasi va algoritm blok-sxemasini yaratadi.",
    out: ["Aniq hayotiy muammoni yechuvchi robototexnik tizim konsepsiyasini (EV3 Python yoki Arduino/ESP32 asosida) ishlab chiqadi", "Jamoa rollarini (Mexanik/3D dizayner, Sxemotexnik, Dasturchi-algoritmchi) taqsimlaydi", "Simulyator yoki Tinkercad da loyihaning dastlabki ishchi prototipini sinovdan o'tkazadi"],
    need: ["EV3 va/yoki Arduino/ESP32 to'plamlari, kompyuterlar (3D Simulyator, Tinkercad, Wokwi), A3 loyiha plakat qog'ozlari"],
    plan: [["8", "Loyiha yo'nalishlari tanlovi: 1) **Aqlli Qutqaruv / Kuryer Roveri**; 2) **Olimpiada WRO/FLL/Sumo Chempioni (EV3 Python)**; 3) **ADAS / Wi-Fi Telemetriyali IoT Mashina**; 4) **Ekologik Saralovchi Robot**."], ["12", "Texnik Topshiriq (TZ) va blok-sxema tuzish: quvvat manbai, port/pin xaritasi va xavfsizlik."], ["20", "1-prototipni yig'ish: shassi/mexanika va elektron sxema bazasini ishga tushirish."], ["5", "Ustoz bilan har bir jamoaning texnik ko'rigi (Design Review)."]],
    tips: ["Muhandislarning oltin maqolini eslating: *«Yetti marta o'lchab (chizib), bir marta kavsharla!»* Pinlar jadvali qog'ozga yozilmasdan turib sim ulagan jamoa albatta pin mojarosiga (`Servo` vs `PWM`, `TX/RX`) uchraydi. Avval 10 daqiqada A4/A3 varaqda aniq pin va port xaritasini tuzdiring!", "Har bir jamoaning g'oyasi real 2 ta darsda tugallanadigan hajmda (`MVP — Minimal hayotiy mahsulot`) bo'lishini nazorat qiling."],
    pt: "Loyiha ishi: «Muhandislik Pasporti va 1-Prototip»",
    steps: [
      "Jamoangiz (2–3 kishi) bilan loyiha nomini va u yechadigan hayotiy muammoni yozing.",
      "**Pin / Port xaritasini** jadval qilib to'ldiring — barcha motor va datchiklar mojarosiz joylashganini tekshiring.",
      "**Mexanik konstruktor:** shassi, datchik kronshteynlari (yoki Tinkercad 3D korpus qismi) va manipulyatorni yig'ishni boshlang.",
      "**Sxemotexnik va Dasturchi:** simulyatorda (3D Simulyator / Tinkercad / Wokwi) dasturning bazaviy modul funksiyalarini yozing.",
      "Dars oxirida bazaviy harakat ishlayotganini («g'ildiraklar aylandi va asosiy datchik o'qildi!») ustozga namoyish qiling."
    ],
    extra: ["Tinkercad 3D da robotingiz uchun jamoa logotipi tushirilgan old shildik yoki datchik qopqog'ini modellang.", "Loyihangizning iqtisodiy smetasini (qismlar taxminiy narxini) hisoblab chiqing!"],
    ask: [
      ["Texnik topshiriq (TZ) nima uchun loyiha boshida tuziladi?", "Jamoaning barcha a'zolari yakuniy natija qanday bo'lishini bir xil tushunishi va sim/pin xatolarining oldini olish uchun."],
      ["MVP (Minimum Viable Product) tushunchasi nimani anglatadi?", "Eng asosiy funksiyasi to'liq va ishonchli ishlaydigan birinchi tayyor talqin — bezak va qo'shimchalar undan keyin qo'shiladi!"],
      ["Pin xaritasi tuzilmasa qanday xatolar chiqishi mumkin?", "Bir xil pinga ikki qurilma ulanishi yoki PWM kerak joyga oddiy pin tushib qolishi."],
      ["Keyingi 23-darsda asosiy e'tiborni nimaga qaratamiz?", "To'liq integratsiya, sinov va barcha xatolarni tuzatishga (Debugging)!"]
    ],
    quiz: [
      ["Loyihaning maqsadi, qismlari va ishlash talablari yozilgan hujjat nima deyiladi?", "Texnik topshiriq (TZ)", "Tanaffus jadvali", "Kafolat xati"],
      ["Avval asosiy ishlaydigan yadroni qurib, keyin qo'shimcha bezak qo'shish yondashuvi nima?", "MVP (Minimal hayotiy mahsulot)", "Teskari kodlash", "Tasodifiy yig'ish"],
      ["Jamoada mexanik shassini yig'ayotgan paytda dasturchi vaqtdan unumli foydalanib nima qiladi?", "Simulyatorda funksiyalar va algoritmni oldindan yozib tekshiradi!", "Bekor o'tiradi", "Detallarni yashiradi"],
      ["Sxema va kod o'rtasidagi bog'lanish hujjati nima deb ataladi?", "Pinout / Portlar xaritasi", "Musiqa notasi", "Rasm albomi"],
      ["Muhandislik loyihasida muvaffaqiyatning yarmi nimaga bog'liq?", "To'g'ri rejalashtirish va puxta arxitekturaga!", "Faqat chiroyli stiker yopishtirishga", "Eng katta batareya qo'yishga"]
    ],
    game: {
      type: "order",
      title: "Haqiqiy Muhandislik Loyihasi Bosqichlari",
      desc: "Startap va muhandislik jamoalarining ishlash tartibini belgilang:",
      steps: [
        "Muammoni o'rganish va Texnik Topshiriq (TZ) tuzish",
        "Mexanik chizma, elektr sxema va Pin/Port xaritasini loyihalash",
        "Shassi yig'ish va modulli kod funksiyalarini alohida-alohida yozish",
        "Qismlarni birlashtirish (Integratsiya) va sinovdan o'tkazish (Debugging)",
        "Yakuniy ko'rgazmada himoya qilish (Demo Day / Pitch)"
      ]
    },
    topic: [
      { e: "📋", h: "Startap madaniyati maktab partasidan boshlanadi", p: "Boston Dynamics, DJI va Tesla muhandislari ham har yangi robotni aynan doskadagi talablar ro'yxati, vazn-quvvat balansi va MVP prototipidan boshlaydi.", q: "Agar rejadagi 5 ta funksiyadan 3 tasi a'lo ishlayotgan bo'lsa-yu, vaqt kam qolsa nima to'g'ri?", a: "Mavjud 3 ta funksiyani 100% bexato darajaga yetkazish — chala ishlaydigan 5 tadan ancha ustun!" }
    ],
    prog: [{ t: "22-dars Rejasi", b: ["y:📋 TZ va Pin xaritasi", "g:🔩 Shassi bazasi", "v:💻 Asosiy funksiyalar", "p:✅ 1-Prototip harakatda!"] }],
    video: [["97eQI2vxcYs", "Robototexnika va muhandislik loyihasini rejalashtirish (o'zbek tilida)"]],
    yq: "engineering design process robotics project middle school",
    hw: ["Taqdimot nutqingiz uchun 3 ta asosiy savolga javob tayyorlang: «Muammo nima?», «Robotimiz uni qanday yechadi?», «Ichida qanday texnologiya ishlatdik?»."]
  },
  {
    n: 23, mod: 3, t: "Bitiruv Loyihasi (2-bosqich): Integratsiya, Sinov va Debugging",
    goal: "O'quvchilar loyihaning mexanik, elektron va dasturiy qismlarini yaxlit tizimga birlashtirib, tizimli **Debugging** (xatolarni izlab topish), kalibrlash va ko'rgazma oldi bosh repetitsiyasini o'tkazadi.",
    out: ["Har bir datchik va motorni alohida «Unit-test» orqali, so'ng umumiy algoritmda tekshiradi", "Kabellarni mustahkam va tartibli yig'ib, quvvat barqarorligini ta'minlaydi", "2 daqiqalik aniq va ishonchli loyiha taqdimoti (Pitch) repetitsiyasini o'tkazadi"],
    need: ["Jamoalarning loyiha robotlari, multimetr, zaxira kabellar va akkumulyatorlar, poligon"],
    plan: [["5", "Status-uchrashuv (Stand-up): Har jamoa 30 soniyada kecha nimani bitirgani va bugun qanday muammoni yechishini aytadi."], ["25", "Integratsiya va Debugging ustaxonasi: Kalibrlash, PID/tezlik sozlash, simlarni mahkamlash."], ["10", "Bosh repetitsiya (Dry Run): Kamida 3 marta ketma-ket to'liq sinov va 90 soniyalik nutq mashqi!"], ["5", "Akkumulyatorlarni ertangi «RoboFest Expo» uchun quvvatlagichga qo'yish va jihozlarni tekshirish."]],
    tips: ["Muhandislik hazili, lekin haqiqat: *«Alohida ishlagan ikki qism birlashtirilganda birinchi marta ishlamasligi — tabiat qonuni!»* Sababi ko'pincha oddiy: bo'shab qolgan jumper simi, quvvati tushgan batareya yoki kalibrlanmagan datchik. O'quvchilarga xatoni **Serial Monitor / EV3 Ekran** orqali bosqichma-bosqich izlashni o'rgating!", "Ertaga ko'rgazmada kutilmagan texnik nosozlik bo'lib qolsa ko'rsatish uchun har bir jamoadan ishlayotgan robotini telefoniga 20 soniyalik zaxira videoga ham olib qo'yishni tavsiya qiling!"],
    pt: "Amaliy ish: «Tizim Integratsiyasi va Stress-Test»",
    steps: [
      "**1-qadam (Elektr va Mexanik tekshiruv):** G'ildiraklar erkin aylanayotganini, barcha `GND` lar ulanganini va birorta jumper sim silkinganda chiqib ketmasligini tekshiring.",
      "**2-qadam (Datchiklar diagnostikasi):** Asosiy kodni yoqishdan oldin datchik qiymatlarini ekranga/Serial Monitorga chiqarib ko'ring — barchasi haqiqiy son qaytaryaptimi?",
      "**3-qadam (Stress-test):** Loyihani poligonda ketma-ket **5 marta** ishga tushiring; kamida 4 tasida barqaror ishlashiga erishish uchun tezlik va chegaralarni mayin sozlang.",
      "**4-qadam (Estetika va Xavfsizlik):** Osilib turgan simlarni yig'ishtiring, korpusni mustahkamlang.",
      "**5-qadam (Pitch mashqi):** Jamoadagi har bir ishtirokchi o'z qismini (mexanika, elektronika, dastur) 40 soniyadan tushuntirib mashq qilsin!"
    ],
    extra: ["Loyiha uchun 1 varaq «Texnik Pasport» (blok-sxema, ulanish jadvali va QR-kod) tayyorlab stend oldiga qo'ying!", "Qo'shni jamoaga «Tashqi sinovchi» (QA tester) sifatida yordam berib fikr almashing."],
    ask: [
      ["«Unit-test» (birlik sinovi) robototexnikada nimani anglatadi?", "Katta murakkab dasturni yozishdan oldin har bir motorni va har bir datchikni alohida kichik kod bilan tekshirib olishni!"],
      ["Robot stolda qo'lda ko'targanda a'lo ishlaydi-yu, polga qo'yganda yurmay yoki qayta yuklanib qolsa sababi nima?", "Polda g'ildirakka yuk tushganda motor ko'p tok tortadi va zaif batareyada kuchlanish cho'kib ketadi — akkumulyatorni to'liq quvvatlash kerak!"],
      ["Jumper simlari harakat vaqtida silkinib uzilib qolmasligi uchun nima qilinadi?", "Qisqich tasma (styajka), qog'oz lenta yoki vintli klemniklar bilan mahkamlanadi."],
      ["Yaxshi muhandislik taqdimoti (Pitch) qanday 3 qismdan iborat bo'ladi?", "1) Muammo va dolzarblik; 2) Jonli namoyish (Demo); 3) Texnik arxitektura va xulosa!"]
    ],
    quiz: [
      ["Har bir modulni umumiy tizimga qo'shishdan oldin alohida-alohida tekshirish usuli nima?", "Unit testing (Birlik sinovi)", "Formatlash", "Arxivlash"],
      ["Arduino kodida datchik va o'zgaruvchi qiymatlarini kompyuter ekraniga chiqarib xato qidirish vositasi qaysi?", "Serial Monitor / Serial Plotter", "Paint", "Kalkulyator"],
      ["Ko'rgazma oldidan akkumulyatorlar qachon quvvatlagichga qo'yilishi kerak?", "Bir kun oldin oldindan to'liq quvvatlab, zaxira komplekt ham tayyorlab qo'yiladi!", "Taqdimotga 1 daqiqa qolganda", "Quvvatlanmaydi"],
      ["Stress-testning maqsadi nima?", "Robot faqat 1 marta tasodifan emas, ketma-ket ko'p marta barqaror ishlashini tekshirish", "Robotni sindirib ko'rish", "Shinalarni bo'yash"],
      ["Jamoaviy taqdimotda kim gapirishi to'g'ri?", "Jamoaning barcha a'zolari o'zi bajargan qismni navbat bilan tushuntirishi!", "Faqat bitta o'quvchi, qolganlar jim turishi", "Hech kim gapirmasligi"]
    ],
    game: {
      type: "memory",
      title: "Nosozlik va uning Sababi (Hardware Debugging)",
      desc: "Kuzatilgan muammoni uning eng ehtimoliy texnik sababi bilan juftlang:",
      pairs: [
        ["Motor stolda aylanadi, polda Arduino o'chib yonadi", "Batareya zaryadi kam (kuchlanish cho'kyapti)"],
        ["L298N ga signal boryapti, lekin motor jim", "Umumiy GND ulanmagan yoki ENA jamperi yo'q"],
        ["Servo qo'shilgach 9 va 10-pin PWM ishlamay qoldi", "Servo.h Timer1 ni band qilgan (5, 6-pinga o'tkazing)"],
        ["HC-05 ga kod yuklanmay xato beryapti", "0 va 1 (RX/TX) pinlar band (SoftwareSerial ishlating)"],
        ["EV3 burchagi robot tursa ham o'z-o'zidan o'syapti", "Gyro drift (qimirlatmay kabelni qayta taqing)"]
      ]
    },
    topic: [
      { e: "🔍", h: "Tizimli Debugging — vahima qilmaslik san'ati", p: "Tajribali injener «Ishlamayapti!» demaydi — u zanjirni o'rtasidan ikkiga bo'lib tekshiradi: quvvat bormi? Datchik son ko'rsatyaptimi? Shart ichiga kiryaptimi? Motor piniga signal chiqyaptimi? Shu 4 savol 5 daqiqada har qanday nosozlikni fosh etadi!", q: "Multimetrning «uzluksizlik» (prozvonka / bip) rejimi nimani tekshiradi?", a: "Sim ichidan uzilib ketmaganini va kontakt borligini ovoz bilan bildiradi!" }
    ],
    prog: [{ t: "Debugging Tekshiruv Zanjiri", b: ["y:1. Quvvat va GND?", "s:2. Datchik qiymati?", "o:3. Algoritm sharti?", "b:4. Drayver va Motor!"] }],
    video: [["RrgmcE8mX0Q", "Algoritm va tizimdagi xatolarni tahlil qilish (Khan Academy O'zbek)"]],
    yq: "robotics hardware software debugging tips arduino ev3",
    hw: ["Ertaga — katta bayram: **8-sinf «RoboFest Expo» Bitiruv Himoyasi!** Loyihangiz va nutqingizni shay holda keling!"]
  },
  {
    n: 24, mod: 3, t: "8-sinf Katta Bitiruv Himoyasi («RoboFest Expo») va Kelajak Muhandisligi",
    goal: "O'quvchilar «RoboFest Expo» yillik muhandislik ko'rgazmasida o'z avtonom / IoT robot loyihalarini namoyish etib himoya qiladi hamda maktab robototexnika zanjirining (1–8-sinf) to'liq bitiruvchisi sifatida katta IT va muhandislik yo'nalishlariga yo'llanma oladi.",
    out: ["Ishchi robot prototipini jonli namoyish etib, uning arxitekturasi va kodini (Python / C++) professional himoya qiladi", "Hakamlar va tomoshabinlarning texnik savollariga asosli javob beradi", "Keyingi rivojlanish yo'nalishlarini (ROS, Sun'iy intellekt, Embedded STM32/ESP32, Xalqaro olimpiadalar) belgilab oladi"],
    need: ["Tayyor jamoa robotlari, poligon va stendlar, proyektor, hakamlar baholash varaqasi va Bitiruv Sertifikatlari!"],
    plan: [["5", "«RoboFest Expo» tantanali ochilishi va stendlarni so'nggi tekshiruvi."], ["24", "Loyihalar himoyasi va Jonli Demo: har bir jamoaga 3 daqiqa taqdimot + 1 daqiqa savol-javob!"], ["6", "Mehmonlar va o'quvchilar stendlarni aylanib robotlarni sinab ko'rishi («Open Demo Zone»)."], ["5", "Yakuniy Katta Muhandislik Viktorinasi."], ["5", "G'olib nominatsiyalar va 8-sinf Bitiruv Sertifikatlarini tantanali topshirish!"]],
    tips: ["Ushbu dars — 1-sinfdan 8-sinfgacha bo'lgan ulkan 192 darslik ta'lim sayohatining tojidir! Ko'rgazmaga maktab rahbariyati, informatika/fizika o'qituvchilari va kichik sinf o'quvchilarini taklif eting — 8-sinf bitiruvchilarini ko'rgan kichkintoylarda kuchli havas uyg'onadi!", "O'quvchilarga o'z loyiha kodlarini va sxemalarini **GitHub** portfoliolariga joylab borishni tavsiya qiling — bu kelajakda universitet grantlari va IT kompaniyalarda oltin hujjat bo'ladi!"],
    pt: "Katta Ko'rgazma: «RoboFest Expo — Kelajak Muhandislari»",
    steps: [
      "Stendingizga robotingizni, texnik pasport varag'ini va kompyuterdagi kod/telemetriya oynasini joylashtiring.",
      "**Taqdimot (3 daqiqa):** 1) Jamoa va loyiha maqsadi; 2) Jonli namoyish — robotning avtonom yoki Wi-Fi/Bluetooth ishlashi; 3) Arxitektura (EV3 Python PID/FSM yoki Arduino/ESP32 C++ sxemasi).",
      "Hakamlar va tengdoshlaringizning texnik savollariga aniq dalillar bilan javob bering.",
      "Do'stlaringiz loyihalarini qo'llab-quvvatlang va eng qiziqarli muhandislik yechimiga ovoz bering.",
      "Faxriy Bitiruv Sertifikatingizni qabul qilib oling!"
    ],
    extra: ["Loyihangiz haqida 1 daqiqalik qisqa video-obzor va kodli maqola tayyorlab GitHub portfoliongizga joylang!", "Maktab to'garagida kichik sinf (1–4-sinf) jamoalariga yordamchi kichik-mentor (Junior Mentor) bo'lib tajriba ulashing!"],
    ask: [
      ["8-sinf davomida egallagan eng kuchli dasturiy va muhandislik qurollaringiz qaysilar bo'ldi?", "EV3 MicroPython, to'liq PID-regulyator, Holatlar avtomati (FSM), L298N H-ko'prik fizikasi, apparat uzilishlari (`Interrupt`), Bluetooth ADAS va ESP32 Wi-Fi IoT veb-serverlari!"],
      ["Zamonaviy robototexnika muhandisi qaysi 3 ta fanning tutashgan nuqtasida ishlaydi?", "Mexanika (konstruksiya va 3D), Elektronika (sxemotexnika va mikrokontrollerlar) hamda Dasturlash (algoritmlar va AI) — bu uchlik **Mexatronika** deb ataladi!"],
      ["Loyihangizni kelajakda haqiqiy mahsulotga aylantirish uchun unga yana nima qo'shgan bo'lardingiz?", "O'quvchilarning kelajak muhandislik qarashlari (masalan: quyosh batareyasi, sanoat korpusi, AI kamera, mobil ilova)."],
      ["Oldinda sizni qanday nufuzli tanlov va sohalar kutmoqda?", "WRO, FIRST (FLL / FTC), RoboCup, Teknofest, Robocontest hamda Mexatronika, Avtomatlashtirish, Embedded va AI muhandisligi!"]
    ],
    quiz: [
      ["Mexanika, Elektronika va Dasturlash fanlarining yagona muhandislik sohasiga birlashuvi nima deb ataladi?", "Mexatronika va Robototexnika", "Botanika", "Geografiya"],
      ["Yuqori darajali sun'iy intellekt va sanoat robotlarida eng keng qo'llaniladigan operatsion tizim/freymvork nima?", "ROS (Robot Operating System — Python va C++ da ishlaydi!)", "MS Word", "Notepad"],
      ["Dasturchi va muhandis o'z loyihalari kodi va tarixini jamlab boradigan xalqaro platforma qaysi?", "GitHub", "Kalkulyator", "Budilnik"],
      ["8-sinfda biz ham Python, ham C++ tilini amalda qo'lladik — ularning uyg'unligi nimada?", "Python tez algoritm va AI uchun, C++ esa mikrokontroller va real-vaqt motor boshqaruvi uchun eng kuchli juftlikdir!", "Ikkalasi bir-biriga zid", "Faqat bittasi ishlaydi"],
      ["Haqiqiy muhandisning eng muhim fazilati nima?", "Uzluksiz o'rganish, muammoga yechim topish va jamoa bilan insoniyatga foyda keltirish!", "Xato qilishdan qo'rqib hech narsa qilmaslik", "Tayyor narsani buzish"]
    ],
    game: {
      type: "memory",
      title: "1-sinfdan 8-sinfgacha: Katta Robototexnika Yo'li!",
      desc: "Bosib o'tgan barcha bosqichlarimizni faxr bilan juftlang:",
      pairs: [
        ["1–3-sinf: WeDo 2.0 & Scratch", "Ilk mexanizmlar, datchiklar va vizual algoritmlar"],
        ["4–5-sinf: Tinkercad 3D & Bloklar", "3D korpus muhandisligi va ilk elektron sxemalar"],
        ["6-sinf: Arduino Uno & C++", "Om qonuni, PWM, sensorlar va matnli kodlash"],
        ["7-sinf: MINDSTORMS EV3", "Enkoder, Giroskop, P-regulyator va WRO/FLL"],
        ["8-sinf: Python PID, 2WD & ESP32 IoT", "Olimpiada kodi, H-ko'prik, ADAS va Wi-Fi Veb-robot!"]
      ]
    },
    topic: [
      { e: "🎓", h: "192 Darslik Buyuk Muhandislik Yo'li!", p: "Tasavvur qiling: oddiy g'ishtchalarni bog'lashdan boshlangan yo'l bugun PID-regulyatorlar, apparat uzilishlari, sun'iy ko'rish va o'z Wi-Fi serveriga ega avtonom robotlargacha yetib keldi! Siz endi shunchaki foydalanuvchi emas — yangi texnologiyalar yaratuvchisisiz!", q: "Keyingi qadam: ROS, STM32 va AI!", a: "Olg'a, O'zbekistonning kelajak muhandislari va ixtirochilari!" }
    ],
    prog: [{ t: "Kelajak Muhandisi Formulasi", b: ["y:🧱 Mexanika & 3D", "b:⚡ Elektronika & IoT", "v:🐍 Python & C++", "p:🚀 Kelajak Ixtirochisi!"] }],
    video: [["T-ck1XoxrtQ", "World Robot Olympiad (WRO): WRO Learn loyihasi e'loni"], ["iPkRTvaDkQs", "Zamonaviy robotlar ko'rgazmasi (o'zbek tilida)"]],
    yq: "Teknofest FIRST Robotics Competition autonomous robots showcase",
    hw: ["O'z Bitiruv loyihangiz kodi va fotosuratlarini shaxsiy portfoliongizga saqlab qo'ying — yangi ixtirolar sari oq yo'l!"]
  }
);
