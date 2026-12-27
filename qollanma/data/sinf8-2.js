// 8-sinf · 2-modul (9–16-darslar): Arduino Mobil Robotlar Muhandisligi (2WD / L298N)
window.QOLLANMA.grades[8].lessons.push(
  {
    n: 9, mod: 2, t: "Mobil Arduino roboti energetikasi: Akkumulyatorlar va «Umumiy GND» oltin qoidasi",
    goal: "O'quvchilar nima uchun DC motorlarni bevosita Arduino Uno piniga ulab bo'lmasligini, Li-Ion 18650 akkumulyatorlar ketma-ket ulanishini (7.4V) hamda sxemotexnikadagi #1 oltin qoida — **Umumiy Yer (`Common GND`)** ni o'rganadi.",
    out: ["Arduino pini maksimal 20–40 mA berishini, TT-motor esa 200–800 mA tok tortishini tushuntiradi", "Ikki dona 3.7V Li-Ion 18650 akkumulyatordan 7.4V quvvat olish va kalit (switch) ulash sxemasini chizadi", "Tinkercad Circuits da tashqi batareya + Arduino o'rtasida `Common GND` ni to'g'ri bog'laydi"],
    need: ["Kompyuterlar (Tinkercad Circuits), namoyish uchun: 2WD Arduino shassisi, 2×18650 ushlagich, Arduino Uno"],
    plan: [["7", "Muhim muhandislik savoli: Motorni to'g'ridan-to'g'ri Arduino `Pin 9` va `GND` ga ulasak nima bo'ladi? Arduino mikrosxemasi kuyib ketadi! Nega?"], ["10", "Energetika arxitekturasi: Kuch zanjiri (7.4V–9V motorlar uchun) va Mantiq zanjiri (5V Arduino va datchiklar uchun) hamda **Umumiy GND** siri!"], ["20", "Amaliyot: Tinkercad Circuits da Arduino + Tashqi Batareya + Kalit + Voltmetr bilan kuchlanishlarni o'lchash."], ["4", "«Saralash» o'yini: Xavfsizmi yoki Xavflimi?"], ["4", "Batareya texnika xavfsizligi va test."]],
    tips: ["**Li-Ion 18650 xavfsizligi:** Qizil (`+`) va qora (`-`) sim uchlari bir-biriga qisqa tutashsa (short circuit), Li-Ion akkumulyator bir soniyada qizib simni eritib yuboradi! Har doim batareyani eng oxirida, sxema tekshirilgach va kalit `OFF` turganda joylashtirish qoidasini o'rnating!", "**Common GND** ni tushuntiring: agar batareya minusi (`GND`) bilan Arduino `GND` si bitta sim orqali birlashtirilmasa, Arduino yuborgan 5V signal drayverga nisbatan «havoda osilib» qoladi va motor umuman qimirlamaydi!"],
    pt: "Amaliy ish: «Ikki konturli Robot Elektr Stansiyasi»",
    steps: [
      "Tinkercad Circuits da yangi sxema oching: `Arduino Uno`, `9V Battery` (yoki `4×AA / 2×18650`), `Slide Switch` (kalit) va `Multimeter` oling.",
      "Batareyaning musbat (`+`) qutbini kalitning o'rta oyog'iga ulang; kalitning chiqish oyog'idan Arduino `Vin` piniga (7–12V kirish) qizil sim torting.",
      "Batareyaning manfiy (`-`) qutbidan Arduino `GND` piniga qora sim torting — **Umumiy GND** hosil bo'ldi!",
      "Multimetrni kuchlanish (`V`) rejimida avval `Vin` va `GND` orasiga (~9V / 7.4V), keyin Arduino `5V` va `GND` orasiga (barqaror `5.0V`!) ulab tekshiring.",
      "Haqiqiy 2WD shassida batareya qutisi va yoqish-o'chirish tugmasi qanday joylashganini ko'zdan kechiring."
    ],
    extra: ["Kondensator (`100 µF`) quvvat relsiga parallel ulanganda motor start olgandagi kuchlanish «cho'kishi» (voltage drop) dan Arduinoni qanday himoya qilishini sinang!", "Ketma-ket (kuchlanish qo'shiladi: `3.7V + 3.7V = 7.4V`) va parallel (sig'im mA·soat qo'shiladi) ulanish farqini chizing."],
    ask: [
      ["Nima uchun TT-reduktorli motorni to'g'ridan-to'g'ri Arduino raqamli piniga ulash man etiladi?", "Arduino pini atigi 20–40 mA tok bera oladi, motor esa yuk ostida 500 mA dan ortiq tok tortib mikrokontrollerni kuydiradi."],
      ["Ikki dona 3.7V li 18650 akkumulyator ketma-ket ulansa umumiy kuchlanish necha Volt bo'ladi?", "`3.7V + 3.7V = 7.4V` (to'liq quvvatlanganda `8.4V` gacha!)."],
      ["«Umumiy GND» (Common Ground) qoidasi nimani talab qiladi?", "Tashqi motor akkumulyatorining manfiy (`-`) qutbi bilan Arduino `GND` pini albatta o'zaro ulangan bo'lishi shart!"],
      ["Arduino `Vin` piniga necha Voltdan necha Voltgacha kuchlanish berish ruxsat etilgan?", "7V dan 12V gacha (ichki stabilizator uni barqaror 5V ga tushirib beradi)."]
    ],
    quiz: [
      ["Li-Ion akkumulyatorning `+` va `-` simlarini bevosita bir-biriga tekkizish nimaga olib keladi?", "Xavfli qisqa tutashuv va qizib ketishga!", "Batareya zaryad oladi", "Chiroq yonadi"],
      ["Motor drayveri ishlashi uchun tashqi batareya va Arduino o'rtasida qaysi chiziq umumiy bo'lishi shart?", "GND (manfiy / yer chizig'i)", "5V va 9V birlashtiriladi", "USB port"],
      ["Arduino Uno raqamli pini xavfsiz bera oladigan tok miqdori taxminan qancha?", "20 mA (maksimal 40 mA)", "10 Amper", "5000 mA"],
      ["Motor start olganda Arduino o'z-o'zidan qayta yuklanib (reset bo'lib) ketsa sababi nima?", "Batareya zaiflashib kuchlanish tushib ketgan (Voltage drop)", "Kod juda qisqa", "LED rangi yashil"],
      ["Sxema yig'ayotganda yoki sim almashtirayotganda quvvat kaliti qanday holatda turishi shart?", "OFF (o'chirilgan) va USB uzilgan holatda!", "ON (yoqilgan) holatda", "Farqi yo'q"]
    ],
    game: {
      type: "sort",
      title: "Elektr xavfsizligi: To'g'rimi yoki Xatomi?",
      desc: "Har bir ulanish muhandislik qoidasiga to'g'ri yoki xavfli ekanini tanlang:",
      cats: ["✅ To'g'ri muhandislik yechimi", "⚡ Xavfli / Xato ulanish"],
      items: [
        ["Batareya GND va Arduino GND ni o'zaro birlashtirish", 0],
        ["Katta DC motorni to'g'ridan-to'g'ri Arduino 8-piniga ulash", 1],
        ["Sxemani avval kalit o'chiq holda tekshirib, keyin yoqish", 0],
        ["Arduino 5V piniga to'g'ridan-to'g'ri 12V akkumulyator ulash", 1],
        ["7.4V akkumulyatorni Vin yoki drayver quvvat kirishiga berish", 0],
        ["Batareyaning qizil va qora simlarini yalang'och birga burash", 1]
      ]
    },
    topic: [
      { e: "🔋", h: "18650 — Elektromobillar va Robotlar yuragi", p: "`18650` raqami batareya o'lchamini bildiradi: diametri `18 mm`, uzunligi `65 mm`! Tesla elektromobillaridan tortib noutbuk va o'quv robotlarigacha aynan shu yuqori quvvatli litiy-ion elementlar qo'llaniladi.", q: "Oddiy 9V «Krona» batareyasi nega 2 motorli mashinaga yaramaydi?", a: "Uning kuchlanishi 9V bo'lsa ham, tok berish kuchi juda kam — mashina 2 daqiqada to'xtab qoladi!" },
      { e: "🌍", h: "Nega «Umumiy Yer» (Common GND) shunchalik muhim?", p: "Balandlik har doim dengiz sathidan (0 metrdan) o'lchanganidek, elektr kuchlanishi ham `GND` (0 Volt) ga nisbatan o'lchanadi. Ikki qurilmaning «nol nuqtasi» birlashtirilmasa, ular bir-birining signalini tushunmaydi!", q: "5V pin bilan 12V simni adashib birlashtirib yuborsa nima bo'ladi?", a: "Arduino bir lahzada kuyadi — faqat `GND` lar birlashtiriladi, musbatlar emas!" }
    ],
    prog: [{ t: "Xavfsiz Quvvat Sxemasi", b: ["y:🔋 7.4V (2×18650)", "g:🔘 Kalit (Switch)", "b:⚡ Drayver VCC + Arduino Vin", "s:⚫ Umumiy GND!"] }],
    video: [["fJWR7dBuc18", "Paul McWhorter: Arduino Uno va elektr zanjirlarini xavfsiz ulash"]],
    yq: "Arduino robot power supply 18650 common ground tutorial",
    hw: ["Ish daftaringizga 2×18650 batareya, kalit, Arduino Uno va umumiy GND chizmasini qizil (`+`) va qora (`-`) ranglarda chizib keling."]
  },
  {
    n: 10, mod: 2, t: "H-ko'prik (H-Bridge) fizikasi va L298N / L293D motor drayveri",
    goal: "O'quvchilar DC motorni ham oldinga, ham orqaga aylantirish va tezligini boshqarish imkonini beruvchi **H-ko'prik (H-Bridge)** sxemasi hamda **L298N / L293D** motor drayverini C++ da dasturlashni o'rganadi.",
    out: ["4 ta kalitdan iborat H-ko'prik qanday qilib motor qutblarini teskari almashtirishini tushuntiradi", "`IN1`, `IN2` yo'nalish pinlari va `ENA` (`PWM ~`) tezlik pinini C++ da boshqaradi", "Tinkercad Circuits da L293D / L298N orqali ikkita reduktorli motorni boshqaruvchi sxema yig'adi"],
    need: ["Kompyuterlar (Tinkercad Circuits: `Arduino Uno` + `L293D` + `2×Hobby Gearmotor`), namoyish uchun real `L298N` moduli"],
    plan: [["7", "Topishmoq: Qo'lda batareya simlarini almashtirmasdan, dasturdagi `HIGH` va `LOW` orqali motorni qanday qilib teskari aylantiramiz? «H» harfi shaklidagi ko'prik kashfiyoti!"], ["10", "L298N / L293D kirish jadvali: `IN1=HIGH, IN2=LOW` (Oldinga), `IN1=LOW, IN2=HIGH` (Orqaga), `LOW/LOW` (To'xtash) va `ENA` (`analogWrite 0..255`)."], ["20", "Amaliyot: Tinkercad Circuits da 2 ta sariq TT-motorni drayverga ulab C++ da oldinga, orqaga va silliq tezlashishda aylantirish!"], ["4", "«Juftini top» o'yini."], ["4", "Savol-javob va test."]],
    tips: ["Doskaga katta **«H»** harfini chizib, o'rtadagi chiziqqa Motorni (`M`), to'rtta oyog'iga 4 ta kalitni (`S1, S2, S3, S4`) qo'ying! Диагонал bo'yicha `S1+S4` yopilsa tok chapdan o'ngga oqadi; `S2+S3` yopilsa o'ngdan chapga oqadi! O'quvchilar nega bu modul «H-Bridge» deyilishini bir qarashda tushunib oladi!", "Muhim eslatma: `ENA` va `ENB` tezlik pinlari Arduino Uno ning faqat to'lqin belgili **`PWM (~)`** pinlariga (`3, 5, 6, 9, 10, 11`) ulanishi shart!"],
    pt: "Amaliy ish: «H-Ko'prik va Ikki Motor Boshqaruvi»",
    steps: [
      "Tinkercad Circuits da `Arduino Uno`, `Breadboard`, `L293D` mikrosxemasi (L298N ning egizagi!), `2×Hobby Gearmotor` va `9V/6V Battery` joylashtiring.",
      "Drayverning mantiqiy quvvatiga Arduino `5V`, motor quvvatiga tashqi batareya `+`, hamda `GND` oyoqlariga umumiy `GND` ulang.",
      "Chap motorni drayverning chap chiqishlariga, boshqaruv pinlarini esa Arduino ga ulang: `ENA → Pin 5 (~)`, `IN1 → Pin 6`, `IN2 → Pin 7`.",
      "O'ng motorni drayverning o'ng tomoniga ulang: `ENB → Pin 10 (~)`, `IN3 → Pin 8`, `IN4 → Pin 9`.",
      "`setup()` da barcha 6 ta pinni `OUTPUT` deb e'lon qiling.",
      "`loop()` da `digitalWrite(6, HIGH); digitalWrite(7, LOW); analogWrite(5, 200);` yozib motorni 2 soniya oldinga, keyin `LOW/HIGH` bilan `120` tezlikda orqaga aylantiring!"
    ],
    extra: ["`for (int v = 0; v <= 255; v += 5)` sikli yordamida motorni xuddi poyezd kabi 0 dan maksimal tezlikkacha silliq tezlashtirib ko'ring!", "Real L298N modulidagi qizil radiator (sovutgich) va `ENA/ENB` ustidagi kichik «jamper» (qopqoqcha) vazifasini o'rganing."],
    ask: [
      ["Nima uchun motor boshqaruv sxemasi «H-ko'prik» deb ataladi?", "4 ta tranzistor-kalit va o'rtadagi motor chizmada inglizcha «H» harfi shaklini hosil qilgani uchun!"],
      ["`IN1 = HIGH` va `IN2 = HIGH` (ikkalasi bir xil) berilsa motor aylanadimi?", "Yo'q! Motorning ikkala oyog'ida bir xil kuchlanish bo'lib potensial farqi `0` bo'ladi va motor elektr tormozlanib to'xtaydi!"],
      ["L298N dagi `ENA` piniga nima uchun `analogWrite(ENA, 180)` beriladi va u qaysi oraliqda ishlaydi?", "PWM orqali motor aylanish tezligini `0` (to'xtagan) dan `255` (100% maksimal) gacha boshqarish uchun!"],
      ["Haqiqiy L298N modulida `ENA` ustidagi qora plastik jamper olib tashlanmasa tezlik o'zgaradimi?", "Yo'q! Jamper turgan bo'lsa motor faqat 100% maksimal tezlikda aylanadi; PWM ulash uchun jamper yechib olinadi!"]
    ],
    quiz: [
      ["DC motorning aylanish yo'nalishini elektr yo'li bilan o'zgartiruvchi asosiy sxema nima?", "H-ko'prik (H-Bridge)", "Fotorezistor", "Om qonuni"],
      ["`analogWrite(ENA, 255)` buyrug'i motorni qanday tezlikda aylantiradi?", "100% maksimal tezlikda", "50% o'rtacha tezlikda", "To'xtatib qo'yadi"],
      ["Arduino Uno da `ENA` va `ENB` tezlik pinlarini qaysi pinlarga ulash SHART?", "Yonida `~` belgisi bor PWM pinlariga (3, 5, 6, 9, 10, 11)", "Faqat A0 va A5 ga", "GND va Reset ga"],
      ["`IN1 = LOW`, `IN2 = HIGH` holati `IN1 = HIGH`, `IN2 = LOW` ga nisbatan nima qiladi?", "Motorni qarama-qarshi (orqaga) yo'nalishda aylantiradi", "Arduinoni o'chiradi", "Tezlikni 2 marta oshiradi"],
      ["L298N mikrosxemasi orqasidagi qora metall plastinka (radiator) nima vazifa bajaradi?", "Katta tok o'tganda ajraladigan issiqlikni havoga tarqatib sovutadi", "Wi-Fi signal ushlaydi", "Ovoz chiqaradi"]
    ],
    game: {
      type: "memory",
      title: "L298N Drayver Boshqaruv Jadvali",
      desc: "Pin holatlari va motor harakatini juftlang:",
      pairs: [
        ["IN1=HIGH, IN2=LOW", "Motor oldinga aylanadi"],
        ["IN1=LOW, IN2=HIGH", "Motor teskari (orqaga) aylanadi"],
        ["IN1=LOW, IN2=LOW", "Motor erkin to'xtaydi"],
        ["analogWrite(ENA, 128)", "50% o'rtacha tezlik (PWM)"],
        ["analogWrite(ENA, 255)", "100% maksimal tezlik"],
        ["PWM (~) pinlar", "3, 5, 6, 9, 10, 11-pinlar"]
      ]
    },
    topic: [
      { e: "🌉", h: "Drayver — Miya va Mushak orasidagi tarjimon", p: "Arduino Uno — nozik «miya», u zaif 5V signal bilan gapiradi. L298N drayveri esa bu zaif buyruqni eshitib, akkumulyatordan katta kuchni motorlarga yo'naltiruvchi «kuchaytiruvchi mushak boshqaruvchisi»dir!", q: "Zamonaviy kichik robotlarda L298N o'rniga yana qaysi zamonaviy drayver ko'p ishlatiladi?", a: "TB6612FNG yoki DRV8833 — ular kamroq qiziydi va energiyani kam yo'qotadi!" },
      { e: "〰️", h: "PWM (Kenglik-impuls modulyatsiyasi) qanday ishlaydi?", p: "Arduino kuchlanishni 2.5V qilib pasaytirmaydi: u sekundiga ~500 marta quvvatni juda tez yoqib-o'chiradi! Yarim vaqt yoqig'liq bo'lsa (`128`), motor inersiya bilan 50% tezlikda silliq aylanadi.", q: "`analogWrite(ENA, 40)` kabi juda kichik son berilsa nega motor g'uvillab joyidan aylanmay qolishi mumkin?", a: "Ichki tishli reduktor ishqalanishini yengish uchun kamida `70–90` boshlang'ich PWM kerak bo'ladi!" }
    ],
    prog: [{ t: "C++ Motor Drayveri Boshqaruvi", b: ["y:pinMode(ENA, OUTPUT);", "b:digitalWrite(IN1, HIGH);", "b:digitalWrite(IN2, LOW);", "g:analogWrite(ENA, 200);", "o:delay(2000);"] }],
    video: [["dyjo_ggEtVU", "DroneBot Workshop: L298N motor drayverini Arduino ga ulash va C++ kodi"]],
    yq: "Arduino L298N L293D motor driver tutorial Tinkercad",
    hw: ["Chap motor oldinga, o'ng motor esa teskari aylanishi uchun `IN1, IN2, IN3, IN4` pinlariga qanday `HIGH/LOW` qiymatlar berilishini jadval qilib yozing."]
  },
  {
    n: 11, mod: 2, t: "2WD Shassi C++ harakat kutubxonasi: Modulli funksiyalar",
    goal: "O'quvchilar har safar 6 qator `digitalWrite/analogWrite` yozmaslik uchun C++ tilida universal `motorniBoshqar(chapTezlik, ongTezlik)` (`-255..+255`) funksiyasini yaratib, 2WD Arduino shassisini to'liq manevr qildiradi.",
    out: ["Manfiy son berilganda motorni teskari, musbat son berilganda oldinga aylantiruvchi universal C++ funksiyasini yozadi", "`oldinga()`, `orqaga()`, `chapga()`, `ongga()`, `toxta()` funksiyalar to'plamini tuzadi", "Haqiqiy (yoki virtual) 2WD mashinada «8» va «Kvadrat» figuralarini bajaradi"],
    need: ["Kompyuterlar (Tinkercad Circuits / Arduino IDE) va 2WD Arduino robot shassisi"],
    plan: [["6", "EV3 Python dagi `robot.tank(chap, ong)` qanday qulay edi-a? Bugun xuddi o'shanday funksiyani Arduino C++ da o'z qo'limiz bilan yaratamiz!"], ["10", "Manfiy son mantiqi C++ da: `if (tezlik >= 0)` → oldinga va `analogWrite(tezlik)`, `else` → orqaga va `analogWrite(-tezlik)`!"], ["21", "Amaliyot: Universal `tank(int chap, int ong)` funksiyasini yozish va mashinani 5 xil manevrda sinash!"], ["4", "«Tartibga sol» o'yini."], ["4", "Chap va o'ng motor tezligi farqini kalibrlash muhokamasi."]],
    tips: ["Ushbu bitta `void tank(int chap, int ong)` funksiyasi keyingi BARCHA 8-sinf darslarining asosiy poydevori bo'ladi! O'quvchilar bu funksiyani o'z shablon fayliga saqlab qo'ysin.", "Haqiqiy arzon sariq TT-motorlarning biri ikkinchisidan 5–10% tezroq aylanishi tabiiy: dasturda `ong * 0.94` kabi kichik tuzatish koeffitsienti bilan mashina to'ppa-to'g'ri yurishini ko'rsating!"],
    pt: "Amaliy ish: «O'zimizning Arduino Tank() Kutubxonamiz»",
    steps: [
      "Oldingi darsdagi 2 motorli sxemani oching va pin konstantalarini tepada e'lon qiling (`const int ENA = 5, IN1 = 6, IN2 = 7, ENB = 10, IN3 = 8, IN4 = 9;`).",
      "`void chapMotor(int v)` funksiyasini yozing: `v = constrain(v, -255, 255);` agar `v >= 0` bo'lsa `IN1=HIGH, IN2=LOW, analogWrite(ENA, v);` aks holda `IN1=LOW, IN2=HIGH, analogWrite(ENA, -v);`.",
      "Xuddi shunday `void ongMotor(int v)` va ikkalasini birlashtiruvchi `void tank(int chap, int ong)` funksiyasini yozing!",
      "Tayyor yuqori funksiyalarni qo'shing: `void toxta() { tank(0, 0); }`, `void oldinga(int v) { tank(v, v); }`.",
      "`loop()` ichida sinang: `tank(200, 200)` (oldinga) → `tank(180, -180)` (joyida o'ngga burilish) → `tank(-180, -180)` (orqaga) → `toxta()`!",
      "Haqiqiy 2WD shassiga yuklab: agar mashina g'ildiragi teskari aylansa, koddagi `IN1` va `IN2` raqamini o'zaro almashtirib qo'ying (simlarni sug'urish shart emas!)."
    ],
    extra: ["EV3 kabi `void steer(int rul, int quvvat)` funksiyasini ham C++ da yozib ko'ring!", "Silliq tormozlash funksiyasi `silliqToxta()` qo'shing."],
    ask: [
      ["C++ dagi `constrain(v, -255, 255)` funksiyasi nimadan himoya qiladi?", "Agar hisob-kitobda `300` yoki `-400` chiqib ketsa, uni xavfsiz `-255..255` chegarasida kesib beradi!"],
      ["Agar `v = -180` bo'lsa, nega `analogWrite(ENA, -v)` deb minus qo'yib yuboriladi?", "Chunki `analogWrite` faqat musbat `0..255` son qabul qiladi (`-(-180) = +180`)!"],
      ["Mashinani yig'gach «oldinga» buyrug'ida o'ng g'ildirak orqaga aylansa, otvyortka bilan simni yechmasdan qanday tuzatiladi?", "Koddagi `IN3` va `IN4` pin raqamlarining o'rnini almashtirib qo'yish kifoya — 5 soniyalik dasturiy yechim!"],
      ["Ikki xil TT-motor bir xil `200` qiymatda har xil aylansa mashina qiyshiq ketadi — qanday to'g'rilaymiz?", "Tezroq aylanayotgan motorga tuzatish koeffitsienti (masalan, `0.92`) ko'paytiriladi."]
    ],
    quiz: [
      ["C++ da qiymat qaytarmaydigan funksiya qaysi kalit so'z bilan boshlanadi?", "void", "def", "return"],
      ["`constrain(320, -255, 255)` natijasi nechaga teng bo'ladi?", "255", "320", "-255"],
      ["`tank(-150, 150)` buyrug'i 2WD mashinani qayerga harakatlantiradi?", "Turgan joyida chapga buradi", "To'g'ri oldinga yurgizadi", "To'xtatadi"],
      ["`tank(200, 100)` buyrug'ida mashina qanday harakat qiladi?", "Oldinga yurib silliq yoy bo'ylab o'ngga qayriladi", "Joyida to'xtaydi", "Orqaga ketadi"],
      ["Simlarni qayta ulamasdan dastur orqali motor qutbini to'g'rilash qaysi qatorni o'zgartirish bilan bitadi?", "`IN1` va `IN2` pin konstantalarini almashtirish bilan", "USB simni almashtirish bilan", "Batareyani yechish bilan"]
    ],
    game: {
      type: "order",
      title: "Universal chapMotor(int v) mantiqi",
      desc: "C++ funksiyasi qatorlarini to'g'ri tartibda joylashtiring:",
      steps: [
        "void chapMotor(int v) funksiyasini ochish",
        "v = constrain(v, -255, 255); bilan chegaralash",
        "if (v >= 0) bo'lsa IN1=HIGH, IN2=LOW va analogWrite(ENA, v)",
        "else bo'lsa IN1=LOW, IN2=HIGH va analogWrite(ENA, -v)"
      ]
    },
    topic: [
      { e: "🧰", h: "HAL — Hardware Abstraction Layer", p: "Muhandislikda pastki darajadagi murakkab pin va registrlarni yashirib, ustidan qulay `tank(chap, ong)` funksiyasini yaratish **Apparat abstraksiyasi qatlami (HAL)** deyiladi! Endi chiziq yoki radar kodi yozayotganda `IN1/IN2` haqida umuman o'ylamaymiz!", q: "Kelajakda L298N ni TB6612 drayveriga almashtirsak koddagi nechta joy o'zgaradi?", a: "Faqat `chapMotor/ongMotor` ichidagi 4 qator o'zgaradi — qolgan barcha algoritmlar o'zgarishsiz ishlaydi!" },
      { e: "🔧", h: "Dasturiy tuzatish > Mexanik qayta yig'ish", p: "Tajribali robototexnik har bir teskari ulangan motor uchun shassini buzib o'tirmaydi: kod boshidagi konfiguratsiyada ishorani o'zgartirib, 10 daqiqa vaqtni yutadi.", q: "`const int` bilan oddiy `int` ning farqi nima?", a: "`const` qiymati tasodifan dastur o'rtasida o'zgarib ketmaydi va xotirani tejaydi." }
    ],
    prog: [{ t: "Universal C++ Harakat Funksiyasi", b: ["v:void tank(int chap, int ong) {", "b:  chapMotor(chap);", "b:  ongMotor(ong);", "v:}"] }],
    video: [["dyjo_ggEtVU", "2WD Arduino shassisi va L298N harakat funksiyalari"]],
    yq: "Arduino 2WD robot car L298N C++ functions tutorial",
    hw: ["`tank()` funksiyasidan foydalanib, mashina yulduzcha yoki sakkizlik traektoriya chizadigan `loop()` dasturini daftarda yozing."]
  },
  {
    n: 12, mod: 2, t: "TCRT5000 infraqizil datchiklar bilan Chiziqdan yuruvchi Arduino robot",
    goal: "O'quvchilar Arduino mobil robotlarida eng ko'p qo'llaniladigan **TCRT5000** optik infraqizil chiziq datchiklari juftligini (chap va o'ng datchik) ulab, qora lenta ustida avtonom harakatlanuvchi mashina yaratadi.",
    out: ["TCRT5000 datchigidagi ko'k (uzatgich IR LED) va qora (fototranzistor) ko'zchalar qanday ishlashini biladi", "Modul ustidagi mitti buragich (potensiometr) orqali sezgirlikni kalibrlaydi", "Ikki datchikli jadval (`0-0`, `1-0`, `0-1`, `1-1`) asosida chiziq bo'ylab yurish va chorrahada to'xtash C++ kodini yozadi"],
    need: ["2WD Arduino roboti, 2 dona TCRT5000 chiziq moduli (yoki Tinkercad da fotodiod/tugma imitatsiyasi), qora izolyatsiya lentasi"],
    plan: [["6", "EV3 da 1 ta katta rang datchigi bor edi; Arduino mashinalarida esa arzon va juda tez ishlaydigan mitti **TCRT5000** juftligi chiziqni ikki chetidan «quchoqlab» oladi!"], ["10", "TCRT5000 fizikasi: Infraqizil (IR) nur va 4 ta kombinatsiya jadvali (`Oq-Oq` → oldinga, `Qora-Oq` → chapga, `Oq-Qora` → o'ngga, `Qora-Qora` → Chorraha/Stop!)."], ["21", "Amaliyot: Datchiklarni otvyortka bilan kalibrlash va 2WD mashinani qora trassada yurgizish!"], ["4", "«Juftini top» o'yini: 4 kombinatsiya jadvali."], ["4", "Sinov poygasi va test."]],
    tips: ["Ko'zga ko'rinmas infraqizil nurni telefon kamerasi orqali ko'rsating (ko'pchilik smartfon kameralarida TCRT5000 ning ko'k diodi binafsharang bo'lib yonib turgani ko'rinadi — o'quvchilar lol qoladi!).", "Modul ustidagi ko'k kvadrat potensiometrni kichik otvyortka bilan burab, oq qog'ozda yashil indikator LED yonishi va qora lentada o'chishiga erishishni amalda o'rgating."],
    pt: "Amaliy ish: «Qo'sh datchikli IR Line Follower»",
    steps: [
      "Ikkita TCRT5000 datchigini shassi oldiga poldan 6–10 mm balandlikda, orasi qora lenta enidan biroz kengroq (~2.5 sm) qilib o'rnating.",
      "Har ikki datchikning `VCC → 5V`, `GND → GND`, chiqish pinlarini esa `CHAP_IR → Pin 2`, `ONG_IR → Pin 3` ga ulang.",
      "Mashinani yoqib (motorlarni vaqtincha uzib), datchiklarni oq va qora sirtga qo'yib potensiometr vintini chirog'i aniq almashadigan nuqtaga sozlang.",
      "`loop()` ichida o'qing: `int chap = digitalRead(2); int ong = digitalRead(3);` (ko'p modullarda `1 (HIGH)` = Qora chiziq, `0 (LOW)` = Oq sirt).",
      "4 ta holatni yozing: `if (chap == 0 && ong == 0) tank(150, 150);` `else if (chap == 1 && ong == 0) tank(-80, 160);` `else if (chap == 0 && ong == 1) tank(160, -80);` `else tank(0, 0);`!",
      "Mashinani qora chiziq ustiga qo'ying (chiziq ikki datchik o'rtasiga tushsin) va avtonom poygani boshlang!"
    ],
    extra: ["Datchikning `A0` (analog) oyoqlaridan foydalanib Arduino da ham `xato = analogRead(A0) - analogRead(A1)` proporsional P-regulyator yozing!", "Ko'ndalang qora chiziqlarni (`chap == 1 && ong == 1`) sanab, 3-stansiyada 2 soniya yo'lovchi oladigan «Avtobus» dasturini tuzing."],
    ask: [
      ["TCRT5000 datchigidagi ikki ko'zchaning vazifasi nima?", "Ko'kimtir shaffofi ko'zga ko'rinmas infraqizil (IR) nur yuboradi, qora ko'zcha esa sirtdan qaytgan IR nurni qabul qiladi."],
      ["Ikki datchik qora chiziqning ikki yonida (oq sirtda) ketayotganda chap datchik qora chiziqqa tegsa mashina qayerga burilishi kerak?", "Chapga! Chunki mashina o'ngga chiqib ketgan va chiziq uning chap datchigi ostiga kelgan."],
      ["Ikkala datchik ham bir vaqtda qora rangni ko'rsa (`1` va `1`) bu nimani bildiradi?", "Mashina ko'ndalang chorrahaga yoki finish stop-chizig'iga yetib kelganini!"],
      ["Nima uchun quyosh nuri to'g'ridan-to'g'ri tushib turgan deraza yonida IR datchik adashishi mumkin?", "Quyosh nurida ham kuchli tabiiy infraqizil nurlar bor — shuning uchun datchiklar shassi soyasida pastroq o'rnatiladi!"]
    ],
    quiz: [
      ["TCRT5000 datchigi qaysi turdagi nur yordamida ishlaydi?", "Infraqizil (IR) nur", "Rentgen nuri", "Tovush to'lqini"],
      ["Modul ustidagi mitti ko'k vintli detal (potensiometr) nima uchun kerak?", "Oq va qora sirtni ajratish sezgirligi chegarasini sozlash uchun", "Motor tezligini oshirish uchun", "Ovoz balandligi uchun"],
      ["Ikki datchikli chiziq robotida qora lenta datchiklarga nisbatan qayerda turadi (startda)?", "Chap va o'ng datchiklarning o'rtasida", "Robotning tepasida", "1 metr oldinda"],
      ["C++ tilida mantiqiy «VA» (`AND`) operatori qanday yoziladi?", "&&", "||", "=="],
      ["Analog P-regulyator qilish uchun TCRT5000 ning `D0` emas, qaysi oyog'i Arduino `A0/A1` ga ulanadi?", "A0 (Analog Output) oyog'i", "GND oyog'i", "VCC oyog'i"]
    ],
    game: {
      type: "memory",
      title: "Ikki IR Datchikli Chiziq Mantiqi (0 = Oq, 1 = Qora)",
      desc: "Datchik kombinatsiyasini mashina harakati bilan juftlang:",
      pairs: [
        ["Chap = 0, O'ng = 0", "Chiziq o'rtada → To'g'ri oldinga!"],
        ["Chap = 1, O'ng = 0", "Chap chiziqqa tegdi → Chapga buril!"],
        ["Chap = 0, O'ng = 1", "O'ng chiziqqa tegdi → O'ngga buril!"],
        ["Chap = 1, O'ng = 1", "Ko'ndalang finish chizig'i → To'xta!"],
        ["Potensiometr vinti", "Sezgirlikni otvyortkada kalibrlash"]
      ]
    },
    topic: [
      { e: "👁", h: "Infraqizil olam", p: "Televizor pulti va TCRT5000 datchigi inson ko'zi ko'rmaydigan ~940 nanometr to'lqin uzunligidagi infraqizil nurda ishlaydi. Qora bo'yoq yoki ko'mir kukunli qora izolyatsiya lentasi bu nurni yutadi, oq sirt esa qaytaradi.", q: "Qora flomaster bilan chizilgan ba'zi chiziqlarni nega IR datchik «oq» deb o'ylashi mumkin?", a: "Ba'zi arzon siyohlar ko'zga qora ko'rinsa ham infraqizil nurni qaytaradi — qora izolyatsiya lentasi (izolenta) yoki lazer printer bosmasi eng ishonchlidir!" },
      { e: "🏎", h: "5 ta yoki 8 ta datchikli poyga line-followerlari", p: "Respublika Robocontest va RoboRace musobaqalarida maktab va talaba jamoalari oldiga 8 ta IR datchikli massiv (QTR-8A) o'rnatilgan mitti mashinalarda sekundiga 2–3 metr tezlikda poyga qiladi!", q: "Ko'p datchik nimaga yordam beradi?", a: "Robot chiziqdan necha millimetr uzoqlashganini juda keng diapazonda aniq o'lchab, PID-regulyatorga uzatadi!" }
    ],
    prog: [{ t: "C++ Ikki Datchikli Kuzatuvchi", b: ["s:int L = digitalRead(2), R = digitalRead(3);", "o:if (!L && !R) tank(150, 150);", "o:else if (L && !R) tank(-80, 160);", "o:else if (!L && R) tank(160, -80);", "o:else tank(0, 0);"] }],
    video: [["dyjo_ggEtVU", "Differensial yuritmali Arduino mashinani dasturlash"], ["fJWR7dBuc18", "Arduino datchiklar va C++ shartlari"]],
    yq: "Arduino line follower robot TCRT5000 L298N tutorial",
    hw: ["Agar datchik qorada `0`, oqda `1` beradigan teskari mantiqli modul bo'lsa, koddagi 4 ta `if` sharti qanday o'zgarishini yozib keling."]
  },
  {
    n: 13, mod: 2, t: "Servo-radarli (SG90 + HC-SR04) to'siqlarni aylanib o'tuvchi avtonom robot",
    goal: "O'quvchilar HC-SR04 ultratovush masofa datchigini SG90 servomotori ustiga («aylanuvchi bo'yin») o'rnatib, yo'lda to'siq chiqqanda o'ng va chap masofani solishtirib ochiq tomonga buriluvchi aqlli Arduino rover yaratadi.",
    out: ["`<Servo.h>` kutubxonasi va `masofaOlcha()` funksiyasini birgalikda C++ da qo'llaydi", "Servo o'rnatishda `90°` oldinga, `20°` o'ngga, `160°` chapga qarashini mexanik markazlashtiradi", "Chap va o'ng masofani o'lchab (`chapSm > ongSm`), kengroq yo'lakni tanlovchi algoritm tuzadi"],
    need: ["2WD Arduino roboti (yoki Tinkercad Circuits), SG90 mikroservo, HC-SR04 ultratovush sensori"],
    plan: [["6", "Qiyoslash: EV3 robotimizda masofa datchigi qimirlamas edi — atrofni ko'rish uchun butun robot burilardi. Agar datchikni mitti servomotor ustiga o'rnatsak-chi? Robot joyida turib «boshini» chap-o'ngga burib qaraydi!"], ["10", "Pin mojarosi siri (`Servo.h` kutubxonasi Uno da `Pin 9` va `Pin 10` dagi PWM ni band qilib qo'yishi — drayverni `Pin 5` va `Pin 6` ga ulash!) va skanerlash algoritmi."], ["21", "Amaliyot (Tinkercad va/yoki 2WD shassi): Servo-radarni markazlashtirish va to'siqdan qochuvchi mashina kodini sinash!"], ["4", "«Tartibga sol» o'yini."], ["4", "Muhokama va test."]],
    tips: ["**Oltin texnik sir (99% yangi o'rganuvchilar qiynaladigan joy!):** Arduino Uno da standart `<Servo.h>` kutubxonasi yoqilishi bilan `Timer1` band bo'ladi va **`Pin 9` hamda `Pin 10` da `analogWrite()` (PWM) ISHLAMAY QOLADI!** Shuning uchun L298N tezlik pinlari (`ENA, ENB`) albatta **`Pin 5` va `Pin 6`** (yoki `3` va `11`) ga ulanishi shartligini o'ргаting — bu haqiqiy tajriba darsidir!", "HC-SR04 datchigini servo shoxchasiga qotirishdan oldin servoga `bo_yin.write(90);` berib o'rta nuqtasiga keltirib oling!"],
    pt: "Amaliy ish: «Boshini burib yo'l topuvchi Aqlli Rover»",
    steps: [
      "SG90 servomotorni Arduino `Pin 11` ga ulang, `bo_yin.write(90)` buyrug'ini yuklab, servo o'rtaga kelgach ustiga HC-SR04 datchigini to'g'ri oldinga qaratib mahkamlang!",
      "HC-SR04 ning `Trig → A0`, `Echo → A1` oyoqlariga ulang (eslatma: Arduino da `A0..A5` pinlari oddiy raqamli pin sifatida ham a'lo ishlaydi!).",
      "`int masofaSm()` funksiyasini yozing (`pulseIn(ECHO, HIGH, 25000) * 0.034 / 2`; agar `0` qaytsa `250` deb oling!).",
      "`loop()` ichida: agar oldindagi `masofaSm() > 22` bo'lsa → `tank(155, 155)` bilan oldinga yur!",
      "To'siq `< 22 sm` bo'lsa: `toxta()` → `orqaga(150); delay(300); toxta();`.",
      "Endi atrofga qara: `bo_yin.write(20); delay(400); int ong = masofaSm();` → `bo_yin.write(160); delay(450); int chap = masofaSm();` → `bo_yin.write(90);`!",
      "`if (chap > ong)` bo'lsa chapga buril, `else` bo'lsa o'ngga buril va yo'lda davom et!"
    ],
    extra: ["Agar ham o'ng (`< 18 sm`), ham chap (`< 18 sm`) boshi berk burchak bo'lsa, robot 180° ga to'liq orqaga qayrilib chiqib ketsin!", "Pyezo-buzzer qo'shib radar chap-o'ngga qaraganda R2-D2 robotidek ovoz effektlarini bering."],
    ask: [
      ["Nima uchun Arduino Uno da `<Servo.h>` ishlatilganda motor drayveri `ENA/ENB` pinlarini `9` va `10` ga ulab bo'lmaydi?", "`Servo.h` kutubxonasi `Timer1` taymerini egallab olib, `9` va `10`-pinlardagi `analogWrite` PWM funksiyasini o'chirib qo'yadi!"],
      ["HC-SR04 ni servo ustiga o'rnatishdan oldin nega avval `servo.write(90)` yuklab olinadi?", "Datchik qiyshiq qotirilib, `0°` yoki `180°` da korpusga urilib qolmasligi — aniq o'rta nuqtani topish uchun!"],
      ["`pulseIn(ECHO, HIGH, 25000)` dagi uchinchi parametr (`25000` mikrosoniya) nima beradi?", "Oldinda devor yo'q bo'lsa dastur 1 soniya qotib kutib qolmasdan 25 millisoniyada davom etishini (`timeout`) ta'minlaydi!"],
      ["`servo.write(160)` buyrug'idan so'ng nima uchun `delay(400)` kutish qo'yiladi?", "Servomotor mexanik ravishda 160 gradusga yetib borguncha kutish uchun — darhol o'lchansa burilmasdan oldingi masofani o'qib qo'yadi!"]
    ],
    quiz: [
      ["Arduino Uno da `A0..A5` analog pinlarini `digitalWrite` va `digitalRead` bilan raqamli pin sifatida ishlatish mumkinmi?", "Ha, to'liq raqamli pin sifatida ham ishlaydi!", "Yo'q, kuyib ketadi", "Faqat chiroq uchun"],
      ["Servo-bo'yin `90°` da to'g'ri oldinga qarasa, `20°` va `160°` qaysi tomonlarga qaraydi?", "Ikki yon (o'ng va chap) tomonlarga", "Polga va shiftga", "Faqat orqaga"],
      ["`if (chapMasofa > ongMasofa)` sharti rost bo'lsa robot qayerga burilgani ma'qul?", "Chap tomonga, chunki u yoqda bo'sh joy kengroq!", "Devorga qarab", "O'chib qoladi"],
      ["HC-SR04 dagi masofa hisoblash formulasida tovush tezligi taxminan qancha olinadi?", "0.034 sm/mikrosoniya (340 m/s)", "300 000 km/s", "1 m/s"],
      ["SG90 mikroservosi qancha kuchlanishdan quvvat oladi?", "4.8V – 5V dan", "220V dan", "0.5V dan"]
    ],
    game: {
      type: "order",
      title: "Servo-radar to'siqdan qochish algoritmi",
      desc: "To'siqqa uchragan roverning harakat tartibini joylashtiring:",
      steps: [
        "Oldindagi masofa 22 sm dan kamayganini aniqlab darhol to'xtash",
        "Xavfsiz burilish uchun biroz orqaga chekinish",
        "Servoni o'ngga (20°) burib ongMasofa ni o'lchash",
        "Servoni chapga (160°) burib chapMasofa ni o'lchash va 90° ga qaytarish",
        "Qaysi tomonda masofa kattaroq bo'lsa o'sha tomonga burilib yo'lda davom etish"
      ]
    },
    topic: [
      { e: "📡", h: "Radar va LiDAR evolyutsiyasi", p: "Siz yasagan aylanuvchi ultratovush skaneri — zamonaviy robot-changyutgichlar va avtopilot mashinalar tomidagi aylanuvchi lazer **LiDAR** minorasining kichik ukasidir! LiDAR soniyasiga 10 marta aylanib butun xona 3D xaritasini chizadi.", q: "Servo-bo'yinni `0°` dan `180°` gacha `15°` qadam bilan aylantirib o'lchasak nima hosil bo'ladi?", a: "12 nuqtali yarim-doira radar xaritasi!" },
      { e: "⚠️", h: "Mikrokontroller resurslari — Taymerlar", p: "Arduino Uno protsessori (ATmega328P) ichida atigi 3 ta apparat taymeri bor (`Timer0`, `Timer1`, `Timer2`). Qaysi kutubxona qaysi taymerni ishlatishini bilish — havaskor bilan haqiqiy injenerning farqidir!", q: "`Timer0` nimaga javob beradi?", a: "`delay()` va `millis()` vaqt funksiyalariga hamda 5 va 6-pinlar PWM iga!" }
    ],
    prog: [{ t: "Servo-radar qaror qabul qilishi", b: ["g:bo_yin.write(20); delay(400); ong = masofa();", "g:bo_yin.write(160); delay(450); chap = masofa();", "g:bo_yin.write(90);", "o:if (chap > ong) chapgaBuril(); else onggaBuril();"] }],
    video: [["ZejQOX69K5M", "How To Mechatronics: HC-SR04 ultratovush sensori va Arduino"], ["kUHmYKWwuWs", "DroneBot Workshop: SG90 Servomotorni Arduino bilan boshqarish"]],
    yq: "Arduino obstacle avoiding robot L298N servo HC-SR04 tutorial",
    hw: ["Tinkercad Circuits da sxemangizni sinab, ikkala yo'l ham `< 20 sm` yopiq bo'lganda 180° orqaga qayrilish (`else if`) tarmog'ini qo'shing."]
  },
  {
    n: 14, mod: 2, t: "Optik enkoder va Aparat uzilishlari (`attachInterrupt`): masofani aniq sanash",
    goal: "O'quvchilar oddiy Arduino TT-motoriga teshikli disk va optokuplordan iborat **Tezlik/Masofa enkoderini** o'rnatib, C++ dagi **Apparat uzilishlari (`attachInterrupt`)** yordamida g'ildirak qadamlarini bitta ham o'tkazmay sanashni o'rganadi.",
    out: ["20 tirqishli enkoder diski 1 to'liq aylanishda 20 ta impuls berishini hisoblaydi", "Nima uchun `delay()` bor dasturda oddiy `digitalRead` impulslarni yo'qotib qo'yishini va `attachInterrupt` qanday yechim bo'lishini tushuntiradi", "`volatile long qadamlar` o'zgaruvchisi orqali Arduino mashinasini aniq santimetrga yurgizadi"],
    need: ["Kompyuterlar (Tinkercad Circuits / Arduino IDE), 2WD shassi va tirqishli optik enkoder datchigi (LM393 Speed Sensor)"],
    plan: [["7", "Muammo: EV3 motori ichida tayyor enkoder bor edi, arzon sariq Arduino motorida esa u yo'q! Mashinamiz 50 sm aniq yurishi uchun g'ildirak aylanishini qanday sanaymiz?"], ["10", "Teshikli qora g'ildirakcha + Optik datchik hamda **Interrupt (Uzilish)** tushunchasi: telefon jiringlaganda kitob o'qishni to'xtatib javob berish!"], ["20", "Amaliyot: `Pin 2` va `Pin 3` ga apparat uzilishini bog'lab (`attachInterrupt`), aniq 100 ta impuls (5 marta g'ildirak aylanishi) yurib to'xtaydigan mashina!"], ["4", "«Juftini top» o'yini."], ["4", "Savol-javob va test."]],
    tips: ["**Interrupt** ni hayotiy misolda tushuntiring: Eshik qo'ng'irog'i bo'lmasa har 5 soniyada borib eshik teshigidan qaraysiz (`digitalRead` — `polling`); qo'ng'iroq bo'lsa bemalol kitob o'qiysiz va kimdir kelsagina qo'ng'iroq sizni chaqiradi (`Interrupt`)! Hatto `delay(1000)` ishlab turgan paytda ham Interrupt impulslarni orqa fonda bitta qoldirmay sanayveradi!", "Arduino Uno da faqat **`Pin 2` va `Pin 3`** tashqi apparat uzilishini (`INT0`, `INT1`) qo'llab-quvvatlashini eslatib o'ting!"],
    pt: "Amaliy ish: «Arduino Enkoder va Aniq Masofa»",
    steps: [
      "Motorning ichki o'qiga 20 teshikli qora diskni kiydiring va U-shaklli optik enkoder datchigini disk tirqishlari uning o'rtasidan o'tadigan qilib mahkamlang.",
      "Chap enkoder chiqishini **`Pin 2`**, o'ng enkoder chiqishini **`Pin 3`** ga ulang.",
      " Kod boshida `volatile long chapSanoq = 0, ongSanoq = 0;` deb e'lon qiling (`volatile` — uzilish ichida o'zgaradigan o'zgaruvchi uchun majburiy kalit so'z!).",
      "Juda qisqa uzilish funksiyalarini yozing: `void sanashChap() { chapSanoq++; }` va `void sanashOng() { ongSanoq++; }`.",
      "`setup()` ichida ulang: `attachInterrupt(digitalPinToInterrupt(2), sanashChap, RISING);`.",
      "Endi `yurQadam(long nishon)` funksiyasini yozing: `chapSanoq = 0; ongSanoq = 0;` va `while (chapSanoq < nishon)` siklida ikkala g'ildirak sanoqlari farqini tenglashtirib (`xato = chapSanoq - ongSanoq`) mashinani ipdek to'g'ri yurgizing!"
    ],
    extra: ["Har 1 soniyada (`millis()` yordamida) nechta impuls o'tganini hisoblab, Serial Monitorda g'ildirakning aylanish tezligini (`RPM`) chiqaring!", "G'ildirak diametri 65 mm (`C ≈ 20.4 sm`) va disk 20 teshikli bo'lsa, 1 ta impuls necha santimetrga tengligini (`~1.02 sm`) hisoblang!"],
    ask: [
      ["20 ta tirqishi bor enkoder diski g'ildirak 3 marta to'liq aylanganda nechta `RISING` impulsi beradi?", "`20 × 3 = 60` ta impuls!"],
      ["Nima uchun Arduino Uno da enkoderlar aynan `Pin 2` va `Pin 3` ga ulanadi?", "Chunki Uno (ATmega328P) da faqat `2` va `3`-pinlarda tashqi apparat uzilishi (`Hardware Interrupt`) mavjud!"],
      ["Uzilish funksiyasi (`ISR`) ichiga `delay(500)` yoki uzun `Serial.println` yozish mumkinmi?", "Mutlaqo yo'q! Uzilish funksiyasi mikrosoniyada tugaydigan juda qisqa (`sanoq++`) bo'lishi shart!"],
      ["Chap va o'ng enkoder sanoqlarini solishtirish (`chapSanoq - ongSanoq`) qanday muammoni hal qiladi?", "Ikki motor har xil kuchda bo'lsa ham ularni bir xil masofa bosishga majbur qilib, mashinani to'ppa-to'g'ri olib boradi!"]
    ],
    quiz: [
      ["Asosiy dasturni bir lahzaga to'xtatib, tashqi hodisani darhol qayta ishlash mexanizmi nima deyiladi?", "Apparat uzilishi (Hardware Interrupt)", "Cheksiz kutish", "Qisqa tutashuv"],
      ["Arduino Uno da tashqi `attachInterrupt` qaysi pinlarda ishlaydi?", "Faqat 2 va 3-pinlarda", "Faqat A4 va A5 da", "13-pinda"],
      ["Uzilish funksiyasi ichida o'zgartiriladigan global o'zgaruvchi oldiga qaysi C++ so'zi yoziladi?", "volatile", "static", "string"],
      ["`RISING` rejimi uzilishni qaysi paytda chaqiradi?", "Signal `LOW` (0V) dan `HIGH` (5V) ga ko'tarilgan lahzada", "Signal o'zgarmay turganda", "Arduino o'chirilganda"],
      ["65 mm g'ildirak (`aylanasi ≈ 20 sm`) va 20 teshikli diskda 100 sm yurish uchun taxminan nechta impuls kerak?", "100 ta impuls (1 impuls ≈ 1 sm!)", "5 ta impuls", "10 000 ta impuls"]
    ],
    game: {
      type: "memory",
      title: "Optik Enkoder va Interrupt tushunchalari",
      desc: "C++ atamasi va uning ma'nosini juftlang:",
      pairs: [
        ["attachInterrupt()", "Pinga tezkor uzilish funksiyasini bog'lash"],
        ["Pin 2 va Pin 3", "Arduino Uno dagi apparat uzilish pinlari"],
        ["volatile long", "Uzilish ichida o'zgaruvchi xavfsiz tur"],
        ["RISING", "0V dan 5V ga ko'tarilish lahzasi"],
        ["20 tirqishli disk", "1 aylanishda 20 impuls (≈ 1 sm aniqlik)"]
      ]
    },
    topic: [
      { e: "⚡", h: "EV3 siri ochildi!", p: "7-sinfda biz EV3 servomotorining ichida enkoder bor degan edik — bugun siz oddiy motorga optik disk va `attachInterrupt` qo'shib, o'z qo'lingiz bilan haqiqiy servomotor tizimini qurdingiz!", q: "Sichqoncha g'ildirakchasi (scroll wheel) ichida ham xuddi shunday teshikli disk bormi?", a: "Ha! Ko'plab kompyuter sichqonchalari g'ildiragida aynan optik enkoder aylanishni sanaydi!" },
      { e: "⏱", h: "`millis()` va `Interrupt` — professional Arduino ustunlari", p: "Boshlovchilar hamma narsani `delay()` bilan yozadi va robot «kar-soqov» bo'lib qoladi. `millis()` va `attachInterrupt()` esa bir vaqtda ham enkoder sanash, ham masofa o'lchash, ham chiroq miltillatish imkonini beradi!", q: "`millis()` Arduino yoqilgandan beri vaqtni qaysi birlikda qaytaradi?", a: "Millisoniyada (`1 soniya = 1000 ms`)." }
    ],
    prog: [{ t: "C++ Apparat Uzilishi (Interrupt)", b: ["v:volatile long sanoq = 0;", "v:void isr() { sanoq++; }", "y:attachInterrupt(digitalPinToInterrupt(2), isr, RISING);", "o:while (sanoq < 100) tank(160, 160);", "b:toxta();"] }],
    video: [["dyjo_ggEtVU", "DC motor tezligi, PWM va g'ildirak aylanishini nazorat qilish"]],
    yq: "Arduino motor encoder LM393 attachInterrupt robot distance",
    hw: ["Agar enkoder diski 20 emas, 40 ta tirqishga ega bo'lsa, g'ildirak 2.5 marta aylanganda nechta impuls hosil bo'lishini va aniqlik qanday oshishini hisoblang."]
  },
  {
    n: 15, mod: 2, t: "Jarlikdan saqlanish (Anti-drop) va Ko'p datchikli xavfsizlik matritsasi",
    goal: "O'quvchilar stol ustidan tushib ketmaydigan («jarlik detektori» — stol chetida qaytgan nur yo'qolishi) hamda oldindagi to'siqdan qochadigan ko'p bosqichli himoya tizimini `millis()` yordamida `delay()` siz dasturlaydi.",
    out: ["TCRT5000 datchigini stol qirrasini sezuvchi «jarlik datchigi» sifatida sozlaydi", "`millis()` taymeri yordamida robot harakatini bloklamasdan signal chirog'ini miltillatadi", "Jarlik cheti va old to'siqni ustuvorlik bo'yicha qayta ishlovchi gibrid C++ kod yozadi"],
    need: ["2WD Arduino roboti (`TCRT5000` + `HC-SR04` + `LED/Buzzer`), Tinkercad Circuits"],
    plan: [["6", "Savol: Robot-changyutgich 2-qavatdagi zinapoya boshiga kelib qolganda qanday qilib pastga qulab tushmay orqaga qaytadi?"], ["10", "Jarlik fizikasi (stol bor = nur qaytadi, bo'shliq/jarlik = nur qaytib kelmaydi!) va `millis()` bilan bloklanmaydigan (non-blocking) kod."], ["21", "Amaliyot: Stol ustidan tushib ketmaydigan va yo'ldagi to'siqlarni aylanib yuradigan «Stol Qo'riqchisi» roboti!"], ["4", "«Saralash» o'yini."], ["4", "Sinov va test."]],
    tips: ["**Stol sinovida ehtiyotkorlik:** Datchik ilk marta tekshirilayotganda mashina tezligini past (`110–130` PWM) qiling va o'quvchilar stol chetida qo'llarini tutib xavfsiz sug'urtalab tursin!", "Jarlikda nima bo'lishini tushuntiring: oq yoki och jigarrang stol yuzasidan IR nur qaytadi (`0`), stol tugab pastda 75 sm bo'shliq boshlanganda esa nur havoga ketib qaytmaydi (`1` — xuddi qora chiziq kabi)!"],
    pt: "Amaliy ish: «Jarlikdan qo'rqmas Stol Tadqiqotchisi»",
    steps: [
      "Chap va o'ng TCRT5000 datchiklarini shassining eng oldingi burchaklariga (g'ildiraklardan oldinroq!) pastga qaratib mahkamlang.",
      "Stol yuzasida datchik `0`, stol chetidan havoga chiqarilganda esa `1` berishini tekshiring.",
      "`millis()` orqali har `300 ms` da holat LED chirog'ini `delay()` ishlatmasdan miltillatib turuvchi `chiroqYangila()` funksiyasini yozing.",
      "`loop()` da **1-ustuvor shart (Jarlik!):** `if (chapJarlik == 1 || ongJarlik == 1)` → darhol `tank(-160, -160); delay(350);` va ichkariga buril!",
      "**2-ustuvor shart (Old to'siq):** `else if (masofaSm() < 18)` → to'xtab ochiq tomonga buril!",
      "**3-holat:** `else` → mo'tadil tezlikda (`tank(125, 125)`) stolni tadqiq qil!"
    ],
    extra: ["Agar faqat chap datchik jarlikni ko'rsa o'ngga, faqat o'ng datchik ko'rsa chapga, ikkalasi baravar ko'rsa 180° orqaga qaytsin!", "Buzzer qo'shib jarlik chetida qisqa xavotirli «trevoga» signalini chiqaring."],
    ask: [
      ["Nima uchun jarlik datchiklari g'ildirak orqasida emas, g'ildirakdan ancha oldinda turishi shart?", "G'ildirak stol qirrasidan tushib ketmasidan oldin datchik bo'shliqni sezib tormozlashga ulgurishi uchun!"],
      ["Stol chetidagi bo'shliqda nega TCRT5000 datchigi xuddi qora rangdagi kabi natija beradi?", "Har ikki holatda ham yuborilgan infraqizil nur datchikka qaytib kelmaydi (qora yutadi, bo'shliqda esa qaytaradigan sirt yo'q)!"],
      ["C++ da mantiqiy «YOKI» (`OR`) operatori qanday yoziladi?", "`||` (ikki tik chiziq: `chap == 1 || ong == 1`)."],
      ["`delay(1000)` ishlatilgan paytda mashina stol chetiga kelib qolsa nima yuz beradi?", "1 soniya tugamaguncha Arduino datchikni o'qimaydi va mashina stoldan tushib ketadi — shuning uchun asosiy yurishda `delay()` qo'yilmaydi!"]
    ],
    quiz: [
      ["Robot-changyutgichning pastki old qismidagi zinapoyadan tushib ketishdan saqlovchi datchiklar nima deyiladi?", "Cliff sensors (Jarlik datchiklari)", "Wi-Fi antenna", "Mikrofon"],
      ["C++ tilida `chap == 1 || ong == 1` sharti qachon rost bo'ladi?", "Chap YOKI o'ng (yoki ikkalasi ham) 1 ga teng bo'lganda", "Faqat ikkalasi 0 bo'lganda", "Hech qachon"],
      ["Dasturni to'xtatib qo'ymasdan vaqt oraliqlarini hisoblash uchun `delay()` o'rniga qaysi funksiya ishlatiladi?", "millis()", "pinMode()", "setup()"],
      ["Jarlik datchigi ishlaganda mashinaning eng birinchi harakati nima bo'lishi kerak?", "Darhol to'xtab, tezda orqaga (xavfsiz zonaga) chekinish", "Tezlikni oshirib oldinga yurish", "2 soniya o'ylab turish"],
      ["Qora rangli mat stol ustida oddiy IR jarlik datchigi qanday muammoga duch keladi?", "Qora stol ham nurni qaytarmagani uchun butun stolni «jarlik» deb o'ylashi mumkin!", "Tez yurib ketadi", "Chiroq yonib ketadi"]
    ],
    game: {
      type: "sort",
      title: "Bloklovchi (delay) yoki Bloklamaydigan (millis) kod?",
      desc: "Yondashuv qaysi turga kirishini ajrating:",
      cats: ["⚡ Non-blocking (millis / Interrupt)", "🐢 Blocking (delay kutish)"],
      items: [
        ["Chiroq miltillayotganda ham jarlik datchigi har millisoniyada tekshiriladi", 0],
        ["Chiroq yoqilib delay(2000) turganda robot datchiklarni ko'rmay qoladi", 1],
        ["Enkoder impulslari attachInterrupt bilan orqa fonda sanaladi", 0],
        ["Uzun musiqa tugamaguncha motorlar javob bermay turadi", 1]
      ]
    },
    topic: [
      { e: "🧹", h: "Zamonaviy Robot-changyutgich ichida nima bor?", p: "Uyingizdagi dumaloq changyutgich tagini ag'darib ko'rsangiz, old chetida 4–6 ta kichik qoramtir derazachalarni ko'rasiz — bular aynan siz bugun dasturlagan infraqizil jarlik datchiklaridir!", q: "Qora gilamda adashmaslik uchun qimmat changyutgichlar nimadan foydalanadi?", a: "Nur burchagi emas, nurning qaytish vaqtini o'lchovchi lazer **ToF (Time-of-Flight)** datchiklaridan!" },
      { e: "⏱", h: "`millis()` shabloni", p: "`if (millis() - oxirgiVaqt >= 300) { oxirgiVaqt = millis(); ledHolat = !ledHolat; digitalWrite(LED, ledHolat); }` — bu 4 qator har bir Arduino dasturchisi yoddan bilishi shart bo'lgan oltin shablondir!", q: "`!ledHolat` ifodasi nima qiladi?", a: "`HIGH` bo'lsa `LOW` ga, `LOW` bo'lsa `HIGH` ga teskari almashtiradi!" }
    ],
    prog: [{ t: "Jarlik + To'siq Himoyasi", b: ["o:if (chapIR || ongIR) { tank(-160,-160); delay(350); buril(); }", "o:else if (masofaSm() < 18) { radarBilanBuril(); }", "o:else { tank(125, 125); chiroqMillis(); }"] }],
    video: [["ZejQOX69K5M", "How To Mechatronics: HC-SR04 ultratovush sensori va Arduino"]],
    yq: "Arduino edge avoiding cliff sensor robot tutorial",
    hw: ["Ertangi 16-dars 2-modul yakuniy loyihasi («Avtonom Qutqaruvchi Rover») uchun chiziq va servo-radarni qanday birlashtirish rejasini tuzib keling."]
  },
  {
    n: 16, mod: 2, t: "2-modul loyihasi: «Avtonom Qutqaruvchi Rover» (Chiziq + Radar + Detur)",
    goal: "O'quvchilar 2-modulda o'rgangan barcha Arduino mobil robot texnologiyalarini (L298N drayver, TCRT5000 chiziq datchiklari, HC-SR04+SG90 radar va enkoder/taymer) birlashtirib, yo'ldagi qulagan to'siqni aylanib o'tib yana chiziqqa qaytuvchi qutqaruvchi mashina yaratadi!",
    out: ["Chiziq bo'ylab yurish va ultratovush orqali to'siqni aniqlashni bitta C++ dasturida birlashtiradi", "Chiziq ustidagi to'siqni chetlab o'tib (`detur` manevri), qora chiziqni qayta topib davom etadi", "2-modul yakuniy texnik sinovidan muvaffaqiyatli o'tadi"],
    need: ["To'liq yig'ilgan 2WD Arduino roboti (yoki Tinkercad Circuits majmuaviy sxemasi), poligon va to'siq qutisi"],
    plan: [["5", "WRO va RoboRace klassik oliy topshirig'i: Qora yo'l o'rtasiga «qoya toshi» qulagan! Oddiy robot to'xtab qoladi, Qutqaruvchi Rover esa toshni chetlab o'tib yana yo'liga tushib oladi!"], ["22", "Jamoaviy dasturlash va sozlash: Chiziq kuzatish + `< 16 sm` to'siqni ko'rish + `aylanibOt()` funksiyasi!"], ["10", "Poligonda jonli namoyish va bellashuv!"], ["4", "«Tartibga sol» o'yini."], ["4", "2-modul sarhisobi va 3-modul (Bluetooth + ESP32 Wi-Fi!) anonsi."]],
    tips: ["`aylanibOt()` manevrini juda aniq qadamlarga bo'lib bering: 1) O'ngga ~60° buril; 2) Yoy bo'ylab (`chap motor tezroq, o'ng motor sekinroq: tank(170, 95)`) to'siq atrofidan aylanib yur — toki datchiklardan biri yana qora chiziqni ko'rguncha (`while (!chapIR && !ongIR)`)! Yoy bo'ylab aylanish to'rtburchak chetlab o'tishdan 2 barobar oson va ishonchli ishlaydi!"],
    pt: "Loyiha: «To'siqni aylanib chiziqqa qaytuvchi Rover»",
    steps: [
      "2WD mashinangizning barcha ulanishlarini tekshiring: `L298N` motorlar, `2 ta TCRT5000` old pastda, `HC-SR04` oldinda.",
      "Asosiy `loop()` ichida avval `masofaSm()` ni tekshiring (har 50 ms da o'lchash tezlikni oshiradi).",
      "Agar `masofa < 16 sm` bo'lsa → `aylanibOt()` funksiyasini chaqiring!",
      "`void aylanibOt()` ichida: `toxta();` signal bering → o'ngga `65°` buriling → 0.4 soniya chiziqdan uzoqlashing → so'ng `while (digitalRead(CHAP_IR) == 0 && digitalRead(ONG_IR) == 0)` siklida chapga egilgan yoy (`tank(110, 175)`) chizib yuring!",
      "Datchik qora chiziqni tutishi bilan sikl tugaydi: biroz o'ngga rostlanib, odatiy chiziq kuzatishga qayting!",
      "Poligonda chiziq ustiga quti qo'yib, rover qutiga tegmasdan uni chetlab yana chiziqqa tushib ketishini namoyish eting!"
    ],
    extra: ["Servo-radar yordamida to'siqning chap yoki o'ng tomoni ochiqligini tekshirib, qaysi tomon ochiq bo'lsa o'sha yondan aylanib o'tadigan qiling!", "Ikki ketma-ket to'siqdan o'tishni sinab ko'ring."],
    ask: [
      ["To'siqni aylanib o'tishda nima uchun vaqt bo'yicha emas, `while (!chapIR && !ongIR)` (qora chiziq ko'ringuncha) yoy chizish ishonchliroq?", "Chunki trassa burilgan joyda ham robot chiziq qayerda ekanini datchigi bilan o'zi topib oladi!"],
      ["Nima uchun o'ngga burilgach darhol datchikni tekshirmasdan avval `0.4 soniya` oldinga yurib olinadi?", "Datchik hali eski chiziq ustidan chiqib ulgurmagan bo'lsa, o'sha zahoti «chiziqni topdim!» deb erta to'xtab qolmasligi uchun!"],
      ["2-modulda yig'gan Arduino mashinamiz qaysi asosiy elektron modullardan tashkil topdi?", "Arduino Uno, 2×18650 quvvat bloki, L298N motor drayveri, 2×TT motor + enkoder, TCRT5000 IR datchiklar va SG90 + HC-SR04 servo-radar!"],
      ["3-modulda ushbu mashinamizga qanday yangi imkoniyat qo'shamiz?", "Bluetooth (HC-05) va ESP32 Wi-Fi orqali smartfondan simsiz boshqaruv hamda veb-telemetriya!"]
    ],
    quiz: [
      ["Chiziq ustidagi to'siqni aylanib o'tib yana chiziqqa qaytish manevri musobaqalarda qanday ataladi?", "Obstacle Avoidance / Detour (To'siqni chetlab o'tish)", "Kalibrlash", "Qisqa tutashuv"],
      ["Yoy bo'ylab chapga qayrilib yurish uchun g'ildirak tezliklari qanday beriladi?", "O'ng g'ildirak tezligi chap g'ildirakdan kattaroq (`tank(100, 175)`)", "Ikkalasi 0", "Chap g'ildirak tezroq"],
      ["`masofaSm()` ni har siklda emas, `millis()` bilan har 50 ms da o'lchashning foydasi nima?", "`pulseIn` kutishi chiziq datchiklarini o'qishni sekinlashtirib qo'ymaydi!", "Batareya og'irlashadi", "LED o'chadi"],
      ["2WD robotning uchinchi tayanch g'ildiragi (caster wheel) chang bo'lib qisilib qolsa nima kuzatiladi?", "Mashina burilishda qiynaladi va traektoriyadan og'adi", "Dastur o'chib ketadi", "Kuchlanish oshadi"],
      ["Arduino Uno ning C++ dasturi kompilyatsiya qilingach qaysi xotiraga yoziladi?", "Flash xotiraga (quvvat o'chirilganda ham dastur saqlanib qoladi!)", "Faqat ekranga", "Batareya ichiga"]
    ],
    game: {
      type: "order",
      title: "Chiziqdagi to'siqni chetlab o'tish (Detur) qadamlari",
      desc: "Manevr bosqichlarini to'g'ri ketma-ketlikda tizing:",
      steps: [
        "Chiziq bo'ylab ketayotib 16 sm oldinda to'siq borligini sezish va to'xtash",
        "O'ng tomonga ~65° burilib chiziq ustidan chetga chiqish",
        "Chapga qayrilgan silliq yoy (tank 110, 175) bilan to'siqni aylanib yurish",
        "IR datchik qora chiziqni qayta ko'rguncha yoyni davom ettirish",
        "Chiziq topilgach rostlanib, odatiy chiziq kuzatish rejimiga qaytish"
      ]
    },
    topic: [
      { e: "🚗", h: "Avtopilot mashinalarda «Lane Change» (Polosa almashtirish)", p: "Zamonaviy Tesla va Waymo avtopilotlari yo'lda to'xtab qolgan yuk mashinasini ko'rganda yon bo'lak bo'shligini radar bilan tekshiradi, silliq yoy chizib quvib o'tadi va kamera yordamida yana o'z yo'l chizig'iga qaytadi — xuddi bugungi roveringiz kabi!", q: "Haqiqiy yo'lda burilishdan oldin mashina yana qanday chiroqni yoqadi?", a: "Burilish ko'rsatkichi («povorotnik») miltillovchi chirog'ini!" }
    ],
    prog: [{ t: "Gibrid Chiziq + Detur", b: ["o:if (masofa < 16) aylanibOt();", "o:else chiziqBoylabYur();"] }],
    video: [["ZejQOX69K5M", "How To Mechatronics: HC-SR04 ultratovush sensori va Arduino"], ["dyjo_ggEtVU", "L298N orqali avtonom aylanib o'tish manevri"]],
    yq: "Arduino line follower with obstacle avoidance detour",
    hw: ["Smartfoningizga keyingi dars uchun bepul «Serial Bluetooth Terminal» yoki «Arduino Bluetooth Car» ilovasini (ustoz tavsiyasi bilan) o'rnatib tayyorlang."]
  }
);
