// 7-sinf · 3 oylik dastur · 12 hafta × 2 dars = 24 dars (har biri 45 daqiqa)
// Asosiy yo'nalishlar: LEGO MINDSTORMS Education EV3 (45544), EV3 Classroom blokli dasturlash,
//   datchiklar, WRO/FLL musobaqa asoslari, Pybricks MicroPython hamda brauzerdagi 3D Robot Simulyatori.
// prog rang kodi: y — hodisa/boshlash (sariq), o — takrorlash/kutish/shart (to'q sariq), b — yurish/rul/tank (ko'k),
//   g — alohida motor/mexanizm (yashil), s — datchik/enkoder (havorang), p — ekran/chiroq/tovush (binafsha),
//   r — matematika/mantiq (qizil), v — o'zgaruvchi va Mening blokim (qizg'ish)
window.QOLLANMA.grades[7] = {
  title: "7-sinf · LEGO MINDSTORMS EV3 va Simulyator",
  desc: "12–13 yoshli o'quvchilar uchun: LEGO MINDSTORMS Education EV3 (45544) konstruktori, Technic mexanikasi, servomotorlar va 4 xil datchik, proporsional algoritmlar, WRO/FLL musobaqa topshiriqlari, Pybricks Python asoslari hamda o'zbekcha 3D Robot Simulyatori.",
  stats: [["12", "hafta"], ["24", "dars"], ["45", "daqiqa"], ["3", "modul"]],
  modules: [
    {
      id: 1,
      color: "m1",
      title: "1-modul. MINDSTORMS EV3 asoslari, mexanika va aniq harakat",
      weeks: "1–4-hafta",
      desc: "EV3 Intelligent Brick, kirish (1–4) va chiqish (A–D) portlari, Driving Base shassisi, katta va o'rta servomotorlar, Rul/Tank boshqaruvi hamda g'ildirak matematikasi.",
      progNote: "Rang kodi: sariq — boshlash, ko'k — yurish (B+C), yashil — qo'shimcha motor (A/D), to'q sariq — sikl/kutish/shart, havorang — datchiklar, binafsha — ekran/tovush/chiroq, qizg'ish — Mening blokim."
    },
    {
      id: 2,
      color: "m2",
      title: "2-modul. EV3 Datchiklari (Sensors) va avtonom algoritmlar",
      weeks: "5–8-hafta",
      desc: "Tegish, Ultratovush, Giroskop va Rang/yorug'lik datchiklari, labirintdan chiqish hamda qora chiziq bo'ylab releli va proporsional (P) harakatlanish.",
      progNote: "Rang kodi: sariq — boshlash, ko'k — harakat, to'q sariq — kutish va takrorlash, havorang — datchik o'lchovi, qizil — matematik formula."
    },
    {
      id: 3,
      color: "m3",
      title: "3-modul. Musobaqa robototexnikasi (WRO / FLL) va EV3 Python",
      weeks: "9–12-hafta",
      desc: "Mening bloklarim (My Blocks), parallel jarayonlar, WRO va FLL musobaqa missiyalari, EV3 MicroPython (Pybricks), Mini-Sumo va yakuniy chempionat.",
      progNote: "Rang kodi: sariq — boshlash, qizg'ish — Mening blokim va o'zgaruvchi, ko'k — harakat, havorang — sensorlar, yashil — manipulyator."
    }
  ],
  lessons: [
    {
      n: 1, mod: 1, t: "LEGO MINDSTORMS EV3 bilan tanishuv: Aqlli blok, portlar va Technic tizimi",
      goal: "O'quvchilar LEGO MINDSTORMS Education EV3 (45544) to'plami tarkibi, EV3 Intelligent Brick kompyuteri, kirish (1–4) va chiqish (A–D) portlari qoidasi hamda Technic detallar tizimi bilan tanishadi.",
      out: ["EV3 Brick menyusi, tugmalari va Port View oynasidan foydalana oladi", "Datchik portlari (1–4) bilan motor portlarini (A–D) bexato ajratadi", "Technic balka uzunligini modulda o'lchaydi hamda qora va kulrang shtiftlarning farqini ko'rsatadi"],
      need: ["LEGO MINDSTORMS EV3 (45544) to'plami (har 2–3 o'quvchiga 1 ta) yoki kompyuterda 3D Robot Simulyatori"],
      plan: [["7", "Kirish: MINDSTORMS tarixi va nega EV3 butun dunyo WRO/FLL musobaqalarining asosiy platformasi ekani."], ["10", "EV3 Brick bilan tanishuv: yoqish, 4 ta menyu yorlig'i, `1–4` (datchik) va `A–D` (motor) portlari oltin qoidasi."], ["20", "Amaliy ish: Technic detallarni saralash, motor va datchiklarni ulab `Port View` da jonli tekshirish."], ["4", "«Saralash» o'yini: Motor portimi yoki Datchik portimi?"], ["4", "Savol-javob va to'plamni tartibli yig'ishtirish."]],
      tips: ["Birinchi darsdanoq qat'iy qoida o'rnating: «Harflar (`A, B, C, D`) — HArakat (motorlar), Raqamlar (`1, 2, 3, 4`) — Razvedka (datchiklar)».", "RJ12 kabellarini sug'urayotganda simdan tortmaslik, balki mitti plastik tilchani bosib chiqarishni amalda ko'rsating.", "Agar sinfda EV3 to'plami kam bo'lsa, o'quvchilarning yarmi yuqori menyudagi «Simulyator ↗» ni ochib portlar paneli bilan ishlaydi, keyin almashadi."],
      pt: "Amaliy ish: «EV3 razvedkasi va Port View sinovi»",
      steps: [
        "EV3 qutisini oching va saralash lotogidagi Technic detallarni ko'zdan kechiring: 7, 11 va 15 teshikli balkalarni sanab toping.",
        "Qora shtift (friction pin) va och kulrang shtift (frictionless pin) orqali ikkita balkani ulab, qaysi biri qattiq, qaysi biri erkin aylanishini sinang.",
        "EV3 Brick o'rta tugmasini bosib yoqing va yashil chiroq yonguncha kuting.",
        "Katta motorni `B` portga, Rang datchigini `3` portga, Ultratovush datchigini `4` portga RJ12 kabeli bilan «chiq» etguncha ulang.",
        "EV3 ekranida o'ng tugmani bosib 3-yorliq — `Port View` bo'limiga o'ting.",
        "Katta motor g'ildiragini qo'lda aylantirib, ekranda gradus o'zgarishini kuzating; qo'lingizni Ultratovush datchigiga yaqinlashtirib santimetr o'lchovini tekshiring.",
        "Dars oxirida `Back` tugmasini bosib, quvvat belgisi ustida `✓` ni tanlab EV3 ni xavfsiz o'chiring."
      ],
      extra: ["3D Simulyatorni ochib, o'ng paneldagi «Sensorlar va portlar» bo'limida sensor portlarini almashtirib ko'ring.", "Lotokdagi eng katta (40 tishli) va eng kichik (8 tishli) tishli g'ildiraklarni topib, tishlar nisbatini hisoblang."],
      ask: [
        ["EV3 Brick dagi `1, 2, 3, 4` va `A, B, C, D` portlarining vazifasi nimadan iborat?", "`1–4` portlarga faqat datchiklar (kirish), `A–D` portlarga faqat motorlar (chiqish) ulanadi."],
        ["Technic balka uzunligi qanday aniqlanadi?", "Undagi dumaloq teshiklar sonini sanash (yoki maxsus o'lchov o'qi bilan solishtirish) orqali."],
        ["Qora va och kulrang biriktiruvchi shtiftlar nimasi bilan farq qiladi?", "Qora shtift detallarni qimirlamaydigan qilib qattiq ushlaydi, kulrang shtift esa erkin aylanish imkonini beradi."],
        ["Kompyuter ulamasdan turib datchik ishlayotganini qanday tekshirish mumkin?", "EV3 Brick menyusining 3-yorlig'idagi `Port View` oynasi orqali."]
      ],
      quiz: [
        ["LEGO MINDSTORMS EV3 da motorlar qaysi portlarga ulanadi?", "A, B, C, D portlariga", "1, 2, 3, 4 portlariga", "PC USB portiga"],
        ["EV3 da datchiklarni kompyutersiz tekshirish menyusi nima deb ataladi?", "Port View", "Bluetooth Setup", "Brick Name"],
        ["Ikki balkani qimirlamaydigan (mustahkam) biriktirish uchun kamida nechta qora shtift kerak?", "2 ta qora shtift", "1 ta kulrang shtift", "Shtift kerak emas"],
        ["EV3 yuklanib bo'lib, ishlashga tayyor bo'lganda tugma atrofidagi chiroq qaysi rangda yonadi?", "Yashil", "Qizil", "Umuman o'chadi"],
        ["Standart kelishuv bo'yicha chap va o'ng yurish g'ildiraklari qaysi portlarga ulanadi?", "B va C portlarga", "1 va 2 portlarga", "Faqat A portga"]
      ],
      game: {
        type: "sort",
        title: "Qaysi portga ulaymiz?",
        desc: "Har bir EV3 qismini to'g'ri portlar guruhiga ajrating:",
        cats: ["Kirish portlari (1, 2, 3, 4)", "Chiqish portlari (A, B, C, D)"],
        items: [
          ["Katta servomotor (Large Motor)", 1],
          ["Rang va yorug'lik datchigi (Color Sensor)", 0],
          ["O'rta servomotor (Medium Motor)", 1],
          ["Ultratovush masofa datchigi", 0],
          ["Giroskop datchigi (Gyro Sensor)", 0],
          ["Tegish datchigi (Touch Sensor)", 0],
          ["Chap va o'ng g'ildirak motorlari", 1]
        ]
      },
      topic: [
        { e: "🦾", h: "MINDSTORMS — o'yinchoq emas, muhandislik laboratoriyasi", p: "LEGO MINDSTORMS MIT (Massachusets texnologiya instituti) olimlari bilan hamkorlikda yaratilgan. «Mindstorms» nomi professor Seymur Papertning mashhur kitobidan olingan bo'lib, bolalar o'z qo'li bilan haqiqiy avtonom robotlar qurishini anglatadi.", q: "EV3 nomidagi «3» raqami nimani bildiradi?", a: "Bu MINDSTORMS avlodining 3-talqini (RCX → NXT → EV3, ya'ni «Evolution 3»)." },
        { e: "🔌", h: "Kirish va Chiqish arxitekturasi", p: "Har qanday robot «Sezish → O'ylash → Bajarish» zanjirida ishlaydi. Datchiklar (`1–4` portlar) tashqi dunyodan ma'lumot oladi, EV3 Brick o'ylaydi, motorlar (`A–D` portlar) esa harakatni bajaradi.", q: "Agar motor simini `1-port` ga ulasak u aylanadimi?", a: "Yo'q, chunki `1–4` portlarda motor uchun quvvat drayveri yo'q." },
        { e: "🔩", h: "G'ishtsiz mustahkamlik: Technic qonuni", p: "Bitta shtift bilan ulangan balka sharnir kabi aylanib ketadi. Konstruksiya qattiq turishi uchun kamida 2 ta nuqtadan qora shtift bilan mahkamlash yoki to'g'ri burchakli ramka (frame) ishlatish shart.", q: "Erkin aylanuvchi g'ildirak uchun qaysi shtift tanlanadi?", a: "Ishqalanishsiz och kulrang (yoki ko'k silliq) shtift." }
      ],
      prog: [{ t: "EV3 robotining axborot oqimi", b: ["s:1–4 Port: Datchiklar", "y:🧠 EV3 Brick (Dastur)", "b:B+C Port: Yurish motorlari", "g:A/D Port: Manipulyator"] }],
      video: [["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"], ["CsWSDOoxouM", "LEGO Education robototexnika tizimi"]],
      yq: "LEGO Mindstorms Education EV3 45544 introduction overview",
      hw: ["Standart EV3 port jadvalini (`B, C` — g'ildiraklar, `1` — Tegish, `2` — Giroskop, `3` — Rang, `4` — Ultratovush) ish daftariga chizib yod oling."]
    },
    {
      n: 2, mod: 1, t: "Bazaviy ikki g'ildirakli shassi («Driving Base») yig'ish va muvozanat",
      goal: "O'quvchilar ikki yetakchi g'ildirak va po'lat sharchali tayanchdan (caster wheel) iborat klassik differensial robot shassisini («Educator Vehicle») simmetrik yig'ish hamda og'irlik markazini to'g'ri joylashtirishni o'rganadi.",
      out: ["Differensial yurish shassisini chizma asosida xatosiz va simmetrik yig'adi", "Uchinchi tayanch nuqtasi — sharchali rolikning vazifasini tushuntiradi", "Kabellarni g'ildirakka tegmaydigan qilib tartibli ulaydi (`B` — chap, `C` — o'ng)"],
      need: ["LEGO MINDSTORMS EV3 (45544) to'plami, yig'ish sxemasi (Robot Educator Driving Base)"],
      plan: [["5", "Muammo: nima uchun musobaqa robotlarida 4 ta emas, ko'pincha 2 ta motorli g'ildirak + 1 ta silliq sharcha ishlatiladi?"], ["25", "Amaliy yig'ish: Juftlikda «Driving Base» shassisini yig'ish (1-o'quvchi chap modulni, 2-o'quvchi o'ng modulni yig'ib birlashtiradi)."], ["7", "Simlarni ulash (`B` — chap motor, `C` — o'ng motor) va mexanik tekshiruv."], ["4", "«Tartibga sol» o'yini."], ["4", "Yakuniy tekshiruv va xulosa."]],
      tips: ["Juftlikda ishlashda «ko'zguli simmetriya» xatosidan ogohlantiring: chap va o'ng motor kronshteynlari bir xil emas, bir-biriga nisbatan aks (simmetrik) yig'iladi!", "G'ildirak shinasi diskka qiyshiq kiydirilsa, robot yurayotganda chayqaladi — shinani barmoq bilan aylantirib tekshirtiring.", "Yig'ilgan «Driving Base» shassisini keyingi darslar uchun buzmasdan saqlab qo'yish dars vaqtini 20 daqiqaga tejaydi."],
      pt: "Amaliy ish: «Educator Vehicle (Driving Base) shassisini qurish»",
      steps: [
        "Ikkita Katta servomotorni oling va to'g'ri burchakli ramka (5×7 frame) yordamida ularni yonma-yon simmetrik biriktiring.",
        "Orqa tomonga po'lat sharchali tayanch g'ildirak (ball caster) korpusini qora shtiftlar bilan mahkamlang.",
        "Ikkala motor o'qiga uzun qora o'qlarni taqing, kichik vtulka (bush) qo'yib, 56 mm diametrli g'ildiraklarni kiydiring (g'ildirak ramkaga ishqalanmasin!).",
        "EV3 Brick'ni shassi ustiga o'rnating — og'irlik markazi yetakchi g'ildiraklar va sharcha o'rtasida tushsin.",
        "O'rta uzunlikdagi (35 sm) ikkita RJ12 kabelni oling: chap motorni `B` portga, o'ng motorni `C` portga ulang.",
        "Ortiqcha osilib qolgan simlarni ramka ostidan o'tkazib yig'ishtiring — polga yoki shinalarga tegmasin.",
        "EV3 menyusidagi `Motor Control` dasturini yoqib, tugmalar orqali shassini oldinga-orqaga yurgizib ko'ring!"
      ],
      extra: ["Shassi oldiga datchiklar ulash uchun universal bum-kronshteyn qo'shing.", "EV3 Brick'ni oldinga va orqaga surib o'rnatib ko'ring: og'irlik markazi o'zgarganda burilish qanday o'zgaradi?"],
      ask: [
        ["Nima uchun 4 ta oddiy rezina g'ildirakli tank burilishda qiynaladi, 2 g'ildirak + po'lat sharcha esa silliq buriladi?", "4 ta rezina g'ildirak joyida burilganda kuchli yonlama ishqalanish hosil qiladi; po'lat sharcha esa istalgan tomonga qarshiliksiz dumalaydi."],
        ["G'ildirak ramkaga juda qattiq taqalib qolsa nima yuz beradi?", "Ishqalanish ortib, shu tomondagi motor sekin aylanadi va robot qiyshiq yuradi."],
        ["Og'irlik markazi haddan tashqari orqaga tushsa nima bo'ladi?", "Tez start olganda oldingi yetakchi g'ildiraklar yerdan ko'tarilib, havoda sirpanib qoladi."],
        ["Chap motor `C` ga, o'ng motor `B` ga adashib ulansa nima o'zgaradi?", "O'ngga burilish buyrug'i berilganda robot chapga burilib ketadi."]
      ],
      quiz: [
        ["«Driving Base» shassisida po'lat sharchali g'ildirakning vazifasi nima?", "Ishqalanishsiz tayanch bo'lish va erkin burilishni ta'minlash", "Robotni oldinga tortish", "Masofani o'lchash"],
        ["Standart bo'yicha chap va o'ng g'ildirak motorlari qaysi portlarga ulanadi?", "Chap — B, o'ng — C", "Chap — 1, o'ng — 2", "Chap — A, o'ng — D"],
        ["G'ildirak erkin aylanishi uchun disk va balka orasiga nima qo'yiladi?", "Kichik vtulka (bush) yoki bo'shliq", "Yelim", "Qora shtift"],
        ["EV3 menyusidan kompyutersiz motorni tugma bilan aylantirib tekshirish bo'limi qaysi?", "Motor Control", "Brick Info", "Sleep"],
        ["Uzun kabellar g'ildirakka tegib tursa qanday muammo chiqadi?", "G'ildirak tormozlanib, robot traektoriyadan og'ib ketadi", "Batareya o'z-o'zidan quvvat oladi", "Ekran yorqinlashadi"]
      ],
      game: {
        type: "order",
        title: "Driving Base yig'ish ketma-ketligi",
        desc: "Bazaviy robot shassisini to'g'ri yig'ish qadamlarini ketma-ket tanlang:",
        steps: [
          "Ikkita katta servomotorni 5×7 ramkaga simmetrik mahkamlash",
          "Orqa qismga po'lat sharchali tayanch (ball caster) o'rnatish",
          "Motor o'qlariga vtulka va 56 mm g'ildiraklarni erkin aylanadigan qilib taqish",
          "EV3 Brick'ni shassi ustiga muvozanatlab joylashtirish",
          "Chap motorni B portga, o'ng motorni C portga kabel bilan ulash",
          "Motor Control orqali harakatni sinovdan o'tkazish"
        ]
      },
      topic: [
        { e: "🛞", h: "Differensial uzatma siri", p: "Ikki g'ildirakli robotda alohida rul g'ildiragi bo'lmaydi! Ikkala g'ildirak bir xil tezlikda aylansa — to'g'ri yuradi; biri tezroq aylansa — sekin aylanayotgan tomonga buriladi; qarama-qarshi aylansa — turgan joyida aylanadi.", q: "Hayotda qaysi texnika xuddi shunday buriladi?", a: "Zanjirli ekskavatorlar, buldozerlar va nogironlik aravachalari." },
        { e: "⚖️", h: "Og'irlik markazi va barqarorlik", p: "EV3 to'plamidagi eng og'ir qism — bu akkumulyatorli EV3 Brick (~300 gramm). Agar u juda baland o'rnatilsa, tez tormoz berganda robot oldinga umbaloq oshadi; juda orqada bo'lsa — yetakchi g'ildiraklar polni yaxshi tishlamaydi.", q: "Eng optimal og'irlik markazi qayerda bo'lishi kerak?", a: "Pastda va yetakchi g'ildiraklar o'qiga yaqinroq joyda." },
        { e: "🧶", h: "Kabel-menejment madaniyati", p: "Haqiqiy musobaqalarda tartibsiz chiqib turgan sim tufayli ko'plab jamoalar 25×25 sm o'lcham tekshiruvidan o'tolmaydi yoki sim maydon elementiga ilinib qoladi.", q: "Sim ortiqchasini qanday yig'ishtirish to'g'ri?", a: "Keskin bukmasdan, yumshoq halqa qilib Technic ramka yoki shtiftlar orasidan o'tkazish." }
      ],
      prog: [{ t: "Differensial shassi sxemasi", b: ["b:Chap motor (B port)", "y:🧠 EV3 Brick (Markazda)", "b:O'ng motor (C port)", "s:Orqa tayanch: Po'lat sharcha"] }],
      video: [["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"], ["a68_g2IpepU", "Tishli uzatmalar va shassi mexanikasi (o'zbek tilida)"]],
      yq: "LEGO Mindstorms EV3 Educator Vehicle Driving Base building instructions",
      hw: ["3D Robot Simulyatorini ochib, «Bo'sh maydon»da klaviaturadagi `W, A, S, D` tugmalari yordamida robot qanday differensial burilishini kuzating."]
    },
    {
      n: 3, mod: 1, t: "Katta servomotorlar va EV3 Classroom: to'g'ri chiziqli harakat",
      goal: "O'quvchilar EV3 Classroom dasturlash muhiti (va 3D Simulyator) da birinchi dasturni tuzib, robotni aylanishlar (rotations), graduslar (degrees) va soniyalar (seconds) bo'yicha to'g'ri chiziqda harakatlantirishni o'rganadi.",
      out: ["EV3 Classroom da harakat motorlarini (`B+C`) va tezlikni sozlaydi", "Soniya, aylanish va gradus rejimlarining aniqlik farqini amalda isbotlaydi", "`Brake` (tormozlash) va `Coast` (erkin sirpanib to'xtash) rejimlarini farqlaydi"],
      need: ["Driving Base roboti, kompyuter, EV3 Classroom dasturi (yoki 3D Robot Simulyatori)"],
      plan: [["6", "Savol: robotga «3 soniya yur» desak yaxshimi yoki «3 marta g'ildirak aylantir» desakmi? Batareya quvvati bunga qanday ta'sir qiladi?"], ["8", "EV3 Classroom interfeysi: ko'k «Movement» bloklari, `rotations / degrees / seconds` rejimlari."], ["23", "Amaliy tajriba: 50 sm nishon chizig'iga aniq borib to'xtash."], ["4", "«Juftini top» o'yini."], ["4", "Test va muhokama."]],
      tips: ["Polga qog'oz skotch (malyar lentasi) bilan «START» va undan 50 sm uzoqda «MARRA» chizig'i tortib qo'ying — o'quvchilar santimetr aniqligini o'z ko'zi bilan ko'radi!", "1 aylanish = 360 gradus ekanligini doskada soat va g'ildirak rasmi bilan tushuntiring: `0.5 aylanish = 180°`, `2.5 aylanish = 900°`."],
      pt: "Amaliy ish: «Nishon chizig'ida millimetrli to'xtash»",
      steps: [
        "EV3 Classroom (yoki 3D Simulyator) da yangi loyiha oching va robotni USB/Bluetooth orqali ulang.",
        "«Dastur boshlanganda» blokiga ko'k `Harakat motorlarini B va C ga o'rnatish` va `Harakat tezligini 40% ga o'rnatish` bloklarini ulang.",
        "`Oldinga 2 aylanish yurish` blokini qo'shib, robot startdan qancha masofa yurganini chizg'ich bilan o'lchang (standart g'ildirakda ≈ 35.2 sm).",
        "Endi aynan 50 sm masofaga borib to'xtash uchun necha aylanish kerakligini toping (`50 / 17.6 ≈ 2.84 aylanish`) va sinab ko'ring.",
        "Xuddi shu 2.84 aylanishni gradusga o'giring (`2.84 × 360 ≈ 1022°`) va `gradus` rejimida sinang — natija bir xil chiqdimi?",
        "Oxirida robotni xuddi shu tezlikda orqaga qaytarib, START chizig'iga olib keling (`Orqaga 2.84 aylanish`).",
        "To'xtash rejimini `Hold/Brake` va `Coast` qilib solishtiring: 80% katta tezlikda `Coast` qilinsa robot chiziqdan necha santimetr o'tib ketdi?"
      ],
      extra: ["Robot oldinga 50 sm borib, 1 soniya kutsin, so'ng ikki barobar sekin (20% tezlikda) startga qaytsin — qaytgan joyi o'zgardimi?", "3D Simulyatorning «Bo'sh maydon»ida chizg'ich belgilari (`-80 … +80 sm`) bo'yicha aniq `40 sm` yurishni mashq qiling."],
      ask: [
        ["1 ta to'liq aylanish necha gradusga teng?", "360 gradusga (`360°`)."],
        ["Nima uchun musobaqalarda vaqt (`soniya`) bo'yicha yurish tavsiya etilmaydi?", "Batareya zaryadi kamaysa motor sekinlashadi va bir xil 3 soniyada robot kamroq masofa bosib o'tadi."],
        ["Enkoder (rotation sensor) qayerda joylashgan?", "Katta va o'rta servomotorlarning korpusi ichida."],
        ["`Brake` va `Coast` to'xtash rejimlarining farqi nimada?", "`Brake` motorni elektr tormoz bilan darhol qotiradi; `Coast` quvvatni uzadi va robot inersiya bilan sirpanib to'xtaydi."]
      ],
      quiz: [
        ["Motor o'qi 2.5 marta aylanganda necha gradusga burilgan bo'ladi?", "900°", "720°", "250°"],
        ["Batareya quvvati o'zgarsa ham masofani bir xil saqlaydigan rejim qaysi?", "Aylanish (rotations) yoki gradus (degrees)", "Faqat soniya (seconds)", "Tasodifiy vaqt"],
        ["Robotni orqaga yurgizish uchun nima qilish mumkin?", "Yo'nalishni «orqaga» tanlash yoki tezlikni manfiy (-40%) berish", "Datchik portiga ulash", "Ekranni o'chirish"],
        ["Inersiya tufayli chiziqdan o'tib ketmaslik uchun qaysi to'xtash rejimi tanlanadi?", "Brake / Hold position (tormozlash)", "Coast (erkin)", "Float"],
        ["EV3 Classroom da yurish motorlari juftligini boshqaruvchi bloklar qaysi rangda?", "Pushti- binafsha / Moviy «Movement» bo'limida", "Faqat oq rangda", "Yashirin menyuda"]
      ],
      game: {
        type: "memory",
        title: "Aylanish va Gradus juftliklari",
        desc: "Teng qiymatli aylanish va burchaklarni topib juftlang:",
        pairs: [
          ["1 aylanish", "360°"],
          ["0.5 aylanish", "180°"],
          ["0.25 aylanish", "90°"],
          ["2 aylanish", "720°"],
          ["3 aylanish", "1080°"],
          ["Brake rejimi", "Darhol tormozlash"]
        ]
      },
      topic: [
        { e: "🎯", h: "Ichki enkoder — motorning «qadam sanagichi»", p: "Oddiy o'yinchoq motoriga tok bersangiz, qancha aylanganini bilmaydi. EV3 servomotori ichida esa teshikli disk va optik datchik (enkoder) bor — u har 1 gradus aylanishni sanab boradi!", q: "Yarim aylanish necha gradus?", a: "180 gradus." },
        { e: "🔋", h: "Vaqt tuzog'i", p: "Ertalab to'liq quvvatlangan EV3 roboti 50% quvvat bilan 3 soniyada 65 sm yurishi mumkin, kechga borib batareya bo'shashganda esa 52 sm yuradi. Enkoder bo'yicha «3 aylanish» buyrug'i esa batareyadan qat'i nazar g'ildirak to'liq 3 marta aylanguncha ishlaydi.", q: "Soniya rejimi qachon kerak bo'ladi?", a: "Robot devorga tekislanib (taqalib) to'g'rilanishi kerak bo'lganda (masalan, 1 soniya sekin devorga bosish)." },
        { e: "🛑", h: "Inersiya va tormozlash", p: "Tez yugurib kelayotgan odam bir zumda to'xtay olmaganidek, og'ir EV3 roboti ham 100% tezlikda sirpanadi. Aniq manevrlar uchun 30–50% o'rtacha tezlik va `Brake` rejimi eng yaxshi natija beradi.", q: "100% tezlikda start olganda yana qanday xato chiqadi?", a: "G'ildiraklar joyida sirpanib (buksuvat qilib), enkoder yolg'on masofani sanab qo'yadi." }
      ],
      prog: [{ t: "50 sm oldinga borib, startga qaytish", b: ["y:▶ Boshlanganda", "b:Motorlar B+C", "b:Tezlik 40%", "b:↑ Oldinga 2.84 ayl.", "o:⏳ Kutish 1 soniya", "b:↓ Orqaga 2.84 ayl."] }],
      video: [["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"], ["RrgmcE8mX0Q", "Algoritm o'zi nima? (Khan Academy O'zbek)"]],
      yq: "EV3 Classroom tutorial move straight rotations degrees",
      hw: ["Hisoblang: agar robot g'ildiragi 1 aylanishda 17.6 sm yursa, 88 sm masofani bosib o'tish uchun necha aylanish va necha gradus kerak?"]
    },
    {
      n: 4, mod: 1, t: "Burilish turlari: Rul (`Move Steering`) va Tank (`Move Tank`) rejimlari",
      goal: "O'quvchilar ikki g'ildirakli robotni burishning uch xil usulini (yoy bo'ylab silliq burilish, bitta g'ildirak atrofida «pivot» burilish va turgan joyida «spin/tank» burilish) amalda o'zlashtiradi.",
      out: ["Rul (`Steering`: `-100` dan `+100` gacha) qiymatlarining ma'nosini tushuntiradi", "`Move Tank` blokida chap va o'ng motor quvvatlarini mustaqil boshqaradi", "Robotni joyida aniq 90° va 180° ga burish uchun motor aylanishini tajribada topadi"],
      need: ["Driving Base roboti va EV3 Classroom, yoki 3D Robot Simulyatori"],
      plan: [["6", "Namoyish: transport vositalari qanday buriladi — avtomobil ruli va zanjirli tank burilishi."], ["9", "`Steering` shkalasi: `0` (to'g'ri), `25` (yoy), `50` (bitta g'ildirak ustida), `100` (joyida qarama-qarshi)."], ["22", "Amaliy ish: 3 xil burilishni sinash va «U» simon to'siqni aylanib o'tish."], ["4", "«Saralash» o'yini."], ["4", "Savol-javob va xulosa."]],
      tips: ["O'quvchilardagi eng katta anglashilmovchilik: «Robotni 90 gradusga burish uchun `Move Steering` blokiga `90 gradus` yozdim, lekin robot atigi ~45° ga burildi!» Tushuntiring: blokdagi gradus — robot tanasining burchagi emas, **g'ildirak motorining** aylanish burchagidir!", "G'ildiraklar orasidagi masofa (koleya) g'ildirak diametridan taxminan 2 barobar katta bo'lgani uchun, robot 90° burilishi uchun motor taxminan `180°–195°` (`~0.52 aylanish`) aylanishi kerakligini tajribada toptiring."],
      pt: "Amaliy ish: «Uch xil manyovr ustasi»",
      steps: [
        "1-tajriba (**Yoy bo'ylab burilish**): `Rul: 25, Quvvat: 40, 2 aylanish` blokini ishga tushiring — robot katta aylana chizib burilganini kuzating.",
        "2-tajriba (**Pivot — bir g'ildirakda burilish**): `Rul: 50, Quvvat: 40` qiling — o'ng g'ildirak to'xtab, faqat chap g'ildirak aylanishini ko'ring.",
        "3-tajriba (**Spin — joyida burilish**): `Rul: 100, Quvvat: 30` (yoki `Tank: chap 30, o'ng -30`) bering — robot markazi joyidan siljimay buriladi!",
        "Polga krest (`+`) belgisi qo'ying va joyida foydalanib **aniq 90° o'ngga** buriladigan motor aylanish sonini (`0.50` dan `0.55` gacha sinab) toping.",
        "Topilgan qiymatni 2 ga ko'paytirib, robotni orqasiga (**180°**) qayriltirib ko'ring.",
        "Endi maydon o'rtasiga quti (to'siq) qo'ying: robot quti oldiga borsin, o'ngga 90° burilsin, chetlab o'tib, quti orqasidagi marraga yetsin."
      ],
      extra: ["`Tank` bloki yordamida «8» raqami (sakkizlik) traektoriyasini chizadigan dastur tuzing.", "3D Simulyatorning «Bo'sh maydon»ida `Rul bilan yurish` va `Ikki motor` bloklarini solishtirib ko'ring."],
      ask: [
        ["`Rul (Steering)` qiymati `0`, `50` va `100` bo'lganda g'ildiraklar qanday ishlaydi?", "`0` da ikkalasi teng oldinga; `50` da bittasi to'xtab ikkinchisi aylanadi; `100` da ikkalasi qarama-qarshi tomonga teng tezlikda aylanadi."],
        ["Chapga burilish uchun `Rul` qiymati qanday beriladi?", "Manfiy son bilan: `-1` dan `-100` gacha."],
        ["Nega motor `90°` aylantirilsa, robotning o'zi `90°` ga burilmaydi?", "Chunki motor burchagi faqat g'ildirak aylanishini o'lchaydi; robot burilishi g'ildiraklar orasidagi masofaga ham bog'liq."],
        ["Tor labirint ichida `Pivot (50)` burilish qulaymi yoki `Spin (100)` burilishmi?", "`Spin (100)` qulay, chunki robot o'z o'qi atrofida joyidan siljimay buriladi va devorga tegib ketmaydi."]
      ],
      quiz: [
        ["`Move Steering` blokida `Rul = 0` bo'lsa robot qanday harakatlanadi?", "To'ppa-to'g'ri yuradi", "Joyida aylanadi", "To'xtab turadi"],
        ["`Move Tank` blokida `Chap = -40%`, `O'ng = 40%` berilsa robot qayerga buriladi?", "Joyida chapga buriladi", "Joyida o'ngga buriladi", "To'g'ri oldinga yuradi"],
        ["`Rul = 50` rejimida o'ng g'ildirak nima qiladi?", "To'xtab turadi (0% tezlik)", "Ikki barobar tez aylanadi", "Orqaga aylanadi"],
        ["Tor joyda devorga urilmay burilish uchun qaysi usul eng ixcham?", "Spin — g'ildiraklarni qarama-qarshi aylantirish (Rul ±100)", "Katta radiusli yoy (Rul 15)", "Orqaga tez yurish"],
        ["Motor enkoderidagi 90° ko'rsatkichi nimani anglatadi?", "G'ildirak chorak marta aylanganini", "Robot albatta 90° burilganini", "Harorat 90 gradusligini"]
      ],
      game: {
        type: "sort",
        title: "Chapgami, O'nggami yoki To'g'rigami?",
        desc: "Buyruq natijasida robot qaysi tomonga yo'nalishini toping:",
        cats: ["Chapga buriladi", "To'g'ri yuradi", "O'ngga buriladi"],
        items: [
          ["Rul: +50, Quvvat: 40%", 2],
          ["Rul: -100, Quvvat: 30%", 0],
          ["Rul: 0, Quvvat: 60%", 1],
          ["Tank: Chap 50%, O'ng 50%", 1],
          ["Tank: Chap 40%, O'ng -40%", 2],
          ["Tank: Chap 20%, O'ng 60%", 0]
        ]
      },
      topic: [
        { e: "🕹", h: "Steering shkalasi: -100 dan +100 gacha", p: "EV3 rul tizimi juda mantiqiy: 0 — to'g'ri chiziq. Rulni o'ngga (+ tomonga) oshirganingiz sari o'ng g'ildirak sekinlashadi: +50 da o'ng g'ildirak nolga tushadi, +100 da esa chap bilan teng tezlikda teskari aylanadi.", q: "Rul -50 bo'lsa qaysi g'ildirak to'xtaydi?", a: "Chap g'ildirak to'xtab, o'ng g'ildirak oldinga aylanadi." },
        { e: "🔄", h: "Pivot va Spin — qachon qaysi biri?", p: "Spin (Rul ±100) tor yo'laklar va kameralar uchun qulay, lekin ikkita g'ildirak sirpanishi hisobiga xatosi biroz ko'proq bo'lishi mumkin. Pivot (Rul ±50) da esa to'xtab turgan g'ildirak «sirkul ignasi» vazifasini bajaradi va juda barqaror buriladi!", q: "Chiziqdan chiqib ketgan robotni qaytarishda qaysi burilish yumshoqroq?", a: "Kichik Rul qiymatlari (±15 … ±35) bilan silliq yoy chizish." },
        { e: "📐", h: "Nega robot burchagi ≠ motor burchagi?", p: "Robot burilganda g'ildirak robot markazi atrofida aylana chizadi. Bu aylana radiusi (koleya yarmi) g'ildirak radiusidan qancha katta bo'lsa, motor shuncha ko'p gradus aylanishi kerak.", q: "G'ildiraklarni bir-biridan uzoqlashtirib (kengroq) qursak, 90° burilish uchun motor ko'proq aylanadimi yoki kamroq?", a: "Ko'proq aylanadi, chunki burilish aylanasi kattalashadi." }
      ],
      prog: [
        { t: "To'siqni o'ngdan chetlab o'tish", b: ["y:▶ Boshlanganda", "b:↑ Rul 0 · 2 ayl.", "b:↻ Rul 100 · 0.52 ayl.", "b:↑ Rul 0 · 1.5 ayl.", "b:↺ Rul -100 · 0.52 ayl."] }
      ],
      video: [["qPE4YNsTad4", "EV3 Burilishlar va Tekis yurish mexanikasi"], ["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"]],
      yq: "EV3 Classroom turns pivot vs spin move steering tank",
      hw: ["Qog'ozda «П» harfi shaklidagi yo'lak chizib, robot u bo'ylab yurishi uchun kerakli `Rul` va `Aylanish` qadamlarini ketma-ket yozib keling."]
    },
    {
      n: 5, mod: 1, t: "G'ildirak matematikasi va tishli uzatmalar: santimetr aniqligida hisoblash",
      goal: "O'quvchilar aylana uzunligi formulasi ($C = \pi \cdot D$) orqali har qanday g'ildirak uchun aniq aylanishlar sonini hisoblashni hamda tishli uzatmalar (reduktor) tezlik va kuchga qanday ta'sir qilishini o'rganadi.",
      out: ["G'ildirak diametridan 1 aylanish masofasini ($C = 3.14 \times D$) hisoblaydi", "Berilgan masofa ($S$) uchun kerakli aylanishlar sonini ($N = S / C$) formulada topadi", "Tezlashtiruvchi va kuchaytiruvchi tishli uzatma nisbatini yig'ib sinaydi"],
      need: ["EV3 to'plami, chizg'ich, kalkulyator, tishli g'ildiraklar (8, 16, 24, 40 tishli)"],
      plan: [["7", "Tajriba-topishmoq: mentor polga tasodifiy masofaga (masalan, 74 sm) nishon qo'yadi — sinov urinishisiz, bitta hisob bilan kim aniq yetib boradi?"], ["10", "Matematika robototexnikada: g'ildirak shinasi yonidagi yozuv (`56×26`), $C = \pi \cdot D$ va uzatmalar nisbati."], ["20", "Amaliyot: hisob-kitob orqali «Snayper robot» sinovi va ikki xil tishli reduktor yig'ish."], ["4", "«Test» va hisoblash musobaqasi."], ["4", "Xulosa va uyga vazifa."]],
      tips: ["Har bir LEGO shinasining yon devorida uning o'lchami bo'rtma qilib yozilganini ko'rsating! Masalan, standart EV3 shinasi: `56 × 26` — diametri `56 mm` (`5.6 sm`), eni `26 mm`.", "Formulani doskaga katta qilib yozing: `1 aylanish = 5.6 sm × 3.14 ≈ 17.6 sm`. EV3 Classroom dagi `1 aylanishni 17.6 sm ga sozlash` blokini ham ko'rsating — shunda dasturning o'zi santimetrni aylanishga o'giradi!"],
      pt: "Amaliy ish: «Snayper marshruti va kuch reduktori»",
      steps: [
        "Robot g'ildiragi shinasidagi yozuvni o'qing (`56×26`) va aylana uzunligini hisoblang: $C = 3.1416 \times 5.6\text{ sm} \approx 17.6\text{ sm}$.",
        "Mentor belgilagan masofani (masalan, `70.4 sm`) o'lchang va kerakli aylanishni toping: $N = 70.4 / 17.6 = 4.0$ aylanish.",
        "Sinov urinishisiz dasturni birinchi martadanoq ishga tushirib, robot nishonga qanchalik yaqin to'xtaganini tekshiring!",
        "EV3 Classroom da `1 aylanish masofasini 17.6 sm ga o'rnatish` blokini qo'shing va endi `Oldinga 65 sm yurish` deb to'g'ridan-to'g'ri santimetrda buyruq bering.",
        "Alohida 15 teshikli balkada motor o'qiga **8 tishli**, yonidagi o'qqa **40 tishli** g'ildirak o'rnating — kuchaytiruvchi reduktor (5:1) hosil bo'ldi: ikkinchi o'qni barmoq bilan to'xtatish qanchalik qiyinlashganini his qiling!",
        "Endi o'rinlarini almashtiring (yetakchi **40 tishli**, ergashuvchi **8 tishli**) — tezlik 5 barobar oshganini kuzating."
      ],
      extra: ["Kattaroq yoki kichikroq g'ildirak taqilsa, `17.6 sm` o'rniga qanday son kiritilishini hisoblang.", "Chervyakli uzatma (worm gear) yig'ib, nima uchun u «bir tomonlama qulf» (orqaga aylanmaydigan) deb atalishini tekshiring."],
      ask: [
        ["Shinadagi `56 × 26` yozuvi nimani bildiradi?", "G'ildirak diametri 56 millimetr (`5.6 sm`), kengligi esa 26 millimetr."],
        ["Diametri 5.6 sm bo'lgan g'ildirak 1 marta to'liq aylanganda necha santimetr yo'l bosadi?", "$5.6 \times 3.14 \approx 17.6\text{ sm}$."],
        ["8 tishli g'ildirak 24 tishli g'ildirakni aylantirsa, tezlik va kuch qanday o'zgaradi?", "Tezlik 3 barobar kamayadi, lekin aylanish kuchi (moment) 3 barobar ortadi."],
        ["Tepa qiyalikdan tushib ketmaydigan kran ko'targichi uchun qaysi uzatma eng xavfsiz?", "Chervyakli uzatma (worm gear), chunki yuk og'irligi motorni orqaga aylantira olmaydi."]
      ],
      quiz: [
        ["Aylana uzunligini diametr orqali hisoblash formulasi qaysi?", "C = π × D (3.14 × D)", "C = D + 2", "C = D / 2"],
        ["1 aylanishi 17.6 sm bo'lgan robot 35.2 sm yurishi uchun g'ildirak necha marta aylanishi kerak?", "2 aylanish", "5 aylanish", "0.5 aylanish"],
        ["24 tishli yetakchi g'ildirak 8 tishli g'ildirakni aylantirsa, 8 tishli g'ildirak necha barobar tez aylanadi?", "3 barobar tez", "3 barobar sekin", "Bir xil tezlikda"],
        ["Og'ir raqibni itaradigan Sumo roboti uchun qanday uzatma foydaliroq?", "Kichik tishlidan katta tishliga (kuchni oshiruvchi)", "Katta tishlidan kichik tishliga (kuchsiz, tez)", "Umuman g'ildiraksiz"],
        ["π (Pi) sonining taqribiy qiymati nechaga teng?", "3.14", "1.50", "10.0"]
      ],
      game: {
        type: "memory",
        title: "Mexanika va Matematika hisobi",
        desc: "Formula, uzatma va ularning natijalarini juftlang:",
        pairs: [
          ["56 mm g'ildirak (1 ayl.)", "17.6 sm yo'l"],
          ["8 tish → 40 tish", "Kuch 5 marta ortadi"],
          ["40 tish → 8 tish", "Tezlik 5 marta ortadi"],
          ["Chervyakli uzatma", "Orqaga qaytmaydi (qulf)"],
          ["17.6 sm × 3 aylanish", "52.8 sm masofa"],
          ["π (Pi) doimiysi", "≈ 3.14"]
        ]
      },
      topic: [
        { e: "📏", h: "Pi (π) soni musobaqada g'alaba keltiradi", p: "Tajribasiz jamoalar masofani 10 marta taxminiy son yozib sinab topadi va qimmatli vaqtni yo'qotadi. Muhandis jamoa esa chizg'ich bilan masofani o'lchaydi, 17.6 ga bo'ladi va birinchi urinishdayoq nishonga uradi!", q: "Agar g'ildirak diametri 2 barobar kattalashsa, 1 aylanishdagi yo'l qanday o'zgaradi?", a: "U ham roppa-rosa 2 barobar uzayadi." },
        { e: "⚙️", h: "Oltin mexanika qoidasi: Tezlik yoki Kuch", p: "Tishli uzatmada ham tezlikni, ham kuchni bir vaqtda oshirib bo'lmaydi: tezlik necha marta oshsa, kuch shuncha marta kamayadi — xuddi tog' velosipedining uzatmalari kabi!", q: "Tog'ga chiqayotganda velosipedchi qanday uzatmaga o'tadi?", a: "Pedal tez aylanadigan, lekin yengil bosiladigan kuch uzatmasiga." },
        { e: "🔩", h: "Tishli g'ildiraklar qoidasi: O'qlar masofasi", p: "Ikkita LEGO tishli g'ildiragi tishlari bir-biriga silliq tushishi uchun ularning radiuslari yig'indisi balka teshiklari soniga to'g'ri kelishi kerak (masalan: 8 va 24 tishli g'ildiraklar yonma-yon 2 modul masofada ideal tishlashadi).", q: "Tishlar uchi arang tegib tursa nima bo'ladi?", a: "Yuk tushganda «qirs-qirs» etib sirpanib ketadi va tishlarni yeydi." }
      ],
      prog: [{ t: "Aniq santimetrli harakat", b: ["y:▶ Boshlanganda", "b:Motorlar B+C", "b:1 ayl. = 17.6 sm", "b:↑ Oldinga 70.4 sm", "b:■ Tormoz (Brake)"] }],
      video: [["a68_g2IpepU", "Tishli uzatmalar haqida umumiy ma'lumot (o'zbek tilida)"], ["R7CZjpKr7EQ", "Aylanma harakatni uzatish usullari (o'zbek tilida)"]],
      yq: "EV3 wheel circumference distance calculation gears tutorial",
      hw: ["Maydonda START dan 1.05 metr (105 sm) uzoqlikdagi yukka borish uchun 56 mm g'ildirak necha aylanish va necha gradus aylanishi kerakligini hisoblab keling."]
    },
    {
      n: 6, mod: 1, t: "O'rta motor (Medium Motor) va manipulyator: yuk ko'targich va qisqich",
      goal: "O'quvchilar uchinchi motor — O'rta servomotorni (`A` port) Driving Base shassisiga o'rnatib, yukni ushlab olib boruvchi aktiv qisqich/ko'targich (manipulyator) yasash va uni tiqilib qolishdan (stall) himoyalab dasturlashni o'rganadi.",
      out: ["O'rta motorga tishli uzatma orqali tushib-ko'tariluvchi qo'l yoki qisqich o'rnatadi", "Yurish motorlari (`B+C`) va manipulyator motorini (`A`) uyg'unlikda dasturlaydi", "Mexanik cheklovga taqalganda dastur qotib qolmasligi uchun soniya rejimini to'g'ri qo'llaydi"],
      need: ["Driving Base roboti, O'rta servomotor, tishli g'ildiraklar, yengil kubik (yuk)"],
      plan: [["5", "Kirish: G'ildiraklar robotning oyoqlari bo'lsa, qo'llari nima? Sanoat va FLL manipulyatorlari."], ["18", "Konstruksiya: Robot oldiga O'rta motorli ko'targich/ushlagich modulini yig'ib `A` portga ulash."], ["14", "Dasturlash: Yukka borish → ushlash → BAZAga olib kelish → qo'yib yuborish."], ["4", "«Tartibga sol» o'yini."], ["4", "Muhokama: nega ba'zi guruhlarda dastur qisqich yopilgach to'xtab qoldi? (Stall xatosi tahlili)."]],
      tips: ["Darsning eng muhim amaliy siri: O'quvchi `A motorni 360 gradus aylantir` desa, richag polga yoki kubikka 120 gradusdayoq taqalib qoladi! Motor qolgan 240 gradusni aylantira olmay, dastur keyingi qatorga o'tmay qotib turaveradi!", "Yechim sifatida 2 ta professional usulni o'rgating: 1) avval `Port View` da richag qancha gradusga erkin yurishini o'lchash (`masalan, 95°`), yoki 2) ushlagichni `0.6 soniya` vaqt bo'yicha yopish."],
      pt: "Amaliy ish: «Qutqaruvchi manipulyator»",
      steps: [
        "O'rta servomotorni Driving Base shassisining old qismiga gorizontal mahkamlang va simini `A` portga ulang.",
        "Motor o'qiga kichik konussimon (bevel) va tishli g'ildiraklar yordamida pastga-yuqoriga tushuvchi П-simon ramka (qopqon/ushlagich) ulang.",
        "Dastur boshlanganda ramkani yuqoriga ko'tarilgan dastlabki holatga qo'ying.",
        "Startdan 40 sm oldinga kubik (yuk) qo'ying.",
        "Dastur tuzing: robot 40 sm oldinga yursin → to'xtasin → `A` motorni `0.6 soniya` pastga tushirib kubikni qafasga olsin.",
        "So'ng orqaga 180° burilib (yoki orqaga yurib) kubikni BAZAga olib kelsin → `A` motorni `0.6 soniya` yuqoriga ko'tarib yukni bo'shatsin va biroz orqaga chekinsin!"
      ],
      extra: ["Ikkita barmoqli qisqich (claw) mexanizmini ikki dona 24 tishli g'ildirak yordamida yasab ko'ring (biri soat yo'nalishida, ikkinchisi teskari yopiladi!).", "Yukni olgach robot ekranida jilmaygan qiyofa va g'alaba signalini chiqaring."],
      ask: [
        ["O'rta motor katta motordan qaysi ikki jihati bilan farqlanadi?", "O'rta motor yengilroq/ixchamroq va tezroq aylanadi, lekin kuchi katta motornikidan kamroq."],
        ["Nega qisqichni haddan tashqari katta gradusga burish buyrug'i dasturni to'xtatib qo'yadi?", "Qisqich jismga taqalib qolsa belgilangan gradusga yetolmaydi va EV3 o'sha gradus bo'lishini abadiy kutib qoladi."],
        ["Bu tiqilib qolish (stall) muammosini qanday hal qilamiz?", "Harakat burchagini aniq o'lchab kichraytirish yoki motorni vaqt (`0.5–0.8 soniya`) rejimida ishlatish orqali."],
        ["Passiv nasadka bilan aktiv manipulyatorning farqi nima?", "Passiv nasadkada motor bo'lmaydi (masalan, shunchaki old buldozer kuragi), aktiv manipulyatorni esa motor boshqaradi."]
      ],
      quiz: [
        ["EV3 da manipulyator va qisqichlar uchun odatda qaysi motor ishlatiladi?", "O'rta servomotor (Medium Motor, A yoki D port)", "Faqat rang datchigi", "Orqa po'lat sharcha"],
        ["Qisqich kubikni qisgach keyingi blok ishlamay qolsa, sababi nima?", "Motor mexanik taqalib, buyurilgan gradusga yeta olmagan", "Bluetooth uzilgan", "Ekran o'chgan"],
        ["Ikkita tishli g'ildirak yonma-yon ulansa ular qaysi yo'nalishda aylanadi?", "Bir-biriga qarama-qarshi tomonga (qisqich barmoqlari kabi)", "Bir xil tomonga", "Umuman aylanmaydi"],
        ["Musobaqada yukni bazada qoldirib ketish uchun oxirgi qadam nima bo'lishi kerak?", "Manipulyatorni ko'tarib, yukka tegmasdan orqaga chekinish", "Yuk ustiga chiqib olish", "EV3 ni o'chirib qo'yish"],
        ["O'rta motor qaysi portlarga ulanishi mumkin?", "A, B, C yoki D (odatda A yoki D)", "1, 2, 3 yoki 4", "SD karta uyasiga"]
      ],
      game: {
        type: "order",
        title: "Yukni qutqarish algoritmi",
        desc: "Manipulyatorli robot yukni bazaga olib kelish qadamlarini tartiblang:",
        steps: [
          "Manipulyator qo'lini yuqori (ochiq) holatda tayyorlash",
          "Yuk turgan nuqtagacha (40 sm) aniq oldinga borib to'xtash",
          "O'rta motorni 0.6 soniya tushirib yukni qamrab olish",
          "Yuk bilan birga orqaga — BAZA zonasiga qaytish",
          "O'rta motorni yuqoriga ko'tarib yukni bo'shatish",
          "Yukka tegib ketmaslik uchun 10 sm orqaga chekinish"
        ]
      },
      topic: [
        { e: "🦀", h: "Qisqich mexanikasi", p: "Qisqichqasimon tutqichda bitta motor ikkita tishli g'ildirakni qarama-qarshi aylantirib, yukni ikki yondan baravar siqadi. Uchlarga yumshoq rezina detallar qo'yilsa, silliq plastik jism ham sirpanib tushmaydi.", q: "Ustidan tushadigan «qafas» (cage) ushlagich qachon qulayroq?", a: "Yuk biroz chaproq yoki o'ngroq turgan bo'lsa ham keng qafas uni ichiga olib ketaveradi!" },
        { e: "⚠️", h: "Motor tiqilishi (Motor Stall) xavfi", p: "Motor aylanmay tursa-yu, unga katta tok boraversa, motor qiziydi va akkumulyatorni tez tugatadi. Har doim mexanizmning erkin yurish chegarasini qo'lda tekshirib ko'ring.", q: "EV3 Classroom da gradusni oldindan qayerdan bilamiz?", a: "Yuqoridagi jonli port panelida qo'lni pastga-yuqoriga qimirlatib burchak farqini ko'rib olamiz." },
        { e: "🧩", h: "Tez almashtiriladigan nasadkalar (Modular attachments)", p: "FLL musobaqalarida jamoalar 2.5 daqiqa ichida 10 xil topshiriq bajaradi! Ular bolt va shtiftlarni birma-bir yechib o'tirmaydi: butun manipulyatorni 2 soniyada ustidan kiygizib-yechiladigan modul qilib yasaydi.", q: "Bunday modul nimaga ulanadi?", a: "O'rta motor o'qidan chiqarib qo'yilgan tishli muftaga (dog gear)." }
      ],
      prog: [{ t: "Yukni olib kelish dasturi", b: ["y:▶ Boshlanganda", "b:↑ Oldinga 40 sm", "g:A motor ↓ 0.6 soniya", "b:↓ Orqaga 40 sm", "g:A motor ↑ 0.6 soniya", "b:↓ Orqaga 10 sm"] }],
      video: [["sFhFB7Gv_hg", "FLL RePlay (2020): musobaqa maydonini yig'ish"], ["a68_g2IpepU", "Tishli uzatma va richag mexanikasi (o'zbek tilida)"]],
      yq: "EV3 Medium motor attachment grabber lift tutorial",
      hw: ["Uyda qisqich (ikki yondan qisuvchi) va sanchqi-forklift (tagidan ko'taruvchi) mexanizmlarini solishtirib, qaysi yukka qaysi biri qulayligini 2 tadan misol bilan yozing."]
    },
    {
      n: 7, mod: 1, t: "EV3 ekrani, holat chirog'i va tovushlar: «jonli» robot va diagnostika",
      goal: "O'quvchilar EV3 ning LCD ekrani, tugma atrofidagi 3 rangli svetodiod indikatori va tovush generatoridan robot holatini bildirish (diagnostika va interfeys) maqsadida foydalanishni o'rganadi.",
      out: ["EV3 ekraniga matn, datchik qiymati va ko'z ifodalarini chiqaradi", "Harakat bosqichiga mos ravishda Brick chirog'i rangini (yashil, to'q sariq, qizil) o'zgartiradi", "Tovush blokida «tugaguncha kutish» va «darhol davom etish» (`start sound` vs `play sound until done`) farqini qo'llaydi"],
      need: ["Driving Base roboti va EV3 Classroom, yoki 3D Robot Simulyatori (`Ekran` bloklari)"],
      plan: [["5", "Suhbat: Shovqinli musobaqa zalida robot hozir dasturning qaysi qismida ishlayotganini qanday bilib olamiz?"], ["10", "Display, Sound va Brick Status Light bloklari; `until done` va parallel ijro farqi."], ["22", "Amaliy ish: «Maxsus xizmat mashinasi» — chiroq miltillashi, ogohlantiruvchi sirena va ekran indikatsiyasi."], ["4", "«Juftini top» o'yini."], ["4", "Xulosa va test."]],
      tips: ["Eng ko'p uchraydigan kulgili xato: o'quvchi `Ekranda rasm ko'rsat` blokini qo'yadi-yu, undan keyin dastur tugab qoladi — rasm 0.01 soniyada lip etib o'chadi! Ekrandagi yozuv ko'rinib turishi uchun undan keyin harakat yoki `Kutish` bloki bo'lishi shartligini tushuntiring.", "`Play beep until done` qo'yilsa, tovush tugamaguncha robot yurmay turadi; yurib ketayotib signal chalish uchun `Start sound` blokini ishlating."],
      pt: "Amaliy ish: «Aqlli indikatsiyali patrul roboti»",
      steps: [
        "Yangi loyiha oching: startda EV3 chirog'ini **to'q sariq miltillovchi** qiling, ekranga «TAYYORLANMOQDA...» yozuvini chiqaring va 1 soniya kuting.",
        "Yurish boshlanishidan oldin chiroqni **yashil** rangga, ekranni «OLG'A!» yozuviga (yoki quvnoq ko'zlarga) o'tkazing.",
        "`Start sound` (tugashini kutmasdan tovush boshlash) blokini qo'ying va robotni 35 sm oldinga yurgizing — robot ham yurib, ham signal beradi!",
        "Burilish oldidan chiroqni **to'q sariq** rangga o'tkazib, 90° o'ngga buring.",
        "Marraga yetgach harakatni to'xtating, chiroqni **qizil** rangga o'tkazing, ekranda «STOP» belgisini ko'rsating va 2 soniya ushlab turing.",
        "3D Simulyatorda ham `Ekran: ... chiqarish` blokini har bir manevr oldidan qo'shib, ekran panelidagi xabarlar almashinuvini tekshiring."
      ],
      extra: ["EV3 ustidagi Chap va O'ng tugmalar bosilganda turli kuy va ko'z mimikalarini chiqaradigan «interaktiv uy hayvoni» rejimini tuzing.", "Orqaga yurayotganda yuk mashinalari kabi vaqti-vaqti bilan «bip — bip — bip» ogohlantirish signalini bering."],
      ask: [
        ["Nima uchun dasturning eng oxiriga yolg'iz qo'yilgan `Ekranda ko'rsatish` blokini ko'rib bo'lmaydi?", "Dastur shu zahoti yakunlanib, EV3 asosiy menyusiga qaytib ketadi; undan keyin `Kutish` bloki kerak."],
        ["Robot yurayotgan paytda bir vaqtning o'zida musiqa chalishi uchun qaysi tovush bloki tanlanadi?", "`Start sound` (tovushni boshlab, darhol keyingi harakat blokiga o'tadigan blok)."],
        ["EV3 Brick tugmalari atrofidagi chiroq qaysi 3 xil rangda yona oladi?", "Yashil, to'q sariq (sariq-olovrang) va qizil — doimiy yoki miltillovchi holatda."],
        ["Musobaqa robotlarida ekran va chiroq nima uchun juda foydali?", "Datchik nimani ko'rayotganini va dastur qaysi bosqichga kelganini uzoqdan vizual tekshirish (debug qilish) uchun."]
      ],
      quiz: [
        ["EV3 Brick holat chirog'ida qaysi rang MAVJUD EMAS?", "Ko'k / Binafsha", "Yashil", "To'q sariq"],
        ["`Play sound until done` blokidan keyin yurish bloki tursa nima bo'ladi?", "Avval tovush to'liq tugaydi, shundan keyingina robot yuradi", "Tovush va yurish baravar boshlanadi", "Tovush umuman chiqmaydi"],
        ["EV3 LCD ekranining o'lchami qanday?", "178 × 128 pikselli oq-qora ekran", "4K rangli sensorli ekran", "Faqat 2 ta raqamli indikator"],
        ["Dastur tugaganda yozuv ekranda 3 soniya ko'rinib turishi uchun nima qo'shiladi?", "`3 soniya kutish` (Wait 3 seconds) bloki", "`Harakatni to'xtatish` bloki", "`Motor tezligi` bloki"],
        ["Yuk mashinasi orqaga yurganda chiroq va tovush berishi hayotda nima uchun xizmat qiladi?", "Atrofdagilarni xavfsizlik haqida ogohlantirish uchun", "Batareyani tezroq tugatish uchun", "Tezlikni oshirish uchun"]
      ],
      game: {
        type: "memory",
        title: "Indikatsiya va Buyruqlar",
        desc: "Blok va uning robotdagi natijasini juftlang:",
        pairs: [
          ["Yashil chiroq", "Yo'l ochiq — oldinga harakat"],
          ["To'q sariq miltillash", "Ogohlantirish / burilish"],
          ["Qizil chiroq", "To'xtash / xavf aniqlandi"],
          ["Start sound", "Tovush va harakat bir vaqtda"],
          ["Play until done", "Tovush tugashini kutib turadi"],
          ["Wait 3 seconds", "Ekrandagi yozuvni o'chirmay ushlaydi"]
        ]
      },
      topic: [
        { e: "🚦", h: "Vizual diagnostika (Debugging)", p: "Tajribali robototexnik robot chiziqni ko'rganda yashil chiroqni, yo'qotganda qizil chiroqni yoqib qo'yadi. Shunda kompyuterga ulamasdan ham robot qayerda qiynalayotganini bir qarashda tushunadi!", q: "Shovqinli musobaqa zalida nega tovushdan ko'ra chiroq ishonchliroq?", a: "Zalda yuzlab odam shovqinida «bip» ovozi eshitilmay qoladi, yorqin chiroq esa uzoqdan ko'rinadi." },
        { e: "🖥", h: "Piksel koordinatalari", p: "EV3 ekranining yuqori chap burchagi `(0, 0)` nuqtadir: `X` o'ngga qarab `177` gacha, `Y` esa pastga qarab `127` gacha boradi. Bir nechta qatorda datchik qiymatlarini chiqarishda qator raqamini o'zgartirish kifoya.", q: "Agar ikkita yozuvni bir xil qatorga (masalan, 1-qatorga) ustma-ust chiqarsak nima bo'ladi?", a: "Eski yozuv tozalanib yoki ustiga yozilib ketadi." },
        { e: "🎵", h: "Gerts (Hz) va notalar", p: "EV3 da tayyor ovoz fayllaridan tashqari aniq chastotali tovush (masalan, 440 Gerts — birinchi oktava «Lya» notasi) chalish mumkin.", q: "Chastota soni kattalashsa ovoz qanday o'zgaradi?", a: "Ovoz ingichka va baland tonli bo'lib boradi." }
      ],
      prog: [{ t: "Patrul indikatsiyasi zanjiri", b: ["y:▶ Boshlanganda", "p:💡 Yashil chiroq", "p:🖥 Ekran: OLG'A", "p:🔊 Tovushni boshla", "b:↑ Oldinga 35 sm", "p:💡 Qizil chiroq", "p:🖥 Ekran: STOP", "o:⏳ Kutish 2 s"] }],
      video: [["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"], ["CsWSDOoxouM", "LEGO Education boshqaruv bloklari"]],
      yq: "EV3 Classroom display sound brick status light tutorial",
      hw: ["Robot uyg'onib ko'zini ochadigan, atrofga qaraydigan va salomlashadigan 5 qadamli ssenariy tuzib keling."]
    },
    {
      n: 8, mod: 1, t: "1-modul amaliy loyihasi: «Kvadrat marshrut va Avtoparkovka»",
      goal: "O'quvchilar 1-modulda olgan barcha bilimlarini (shassi, enkoder masofasi, aniq 90° burilishlar, takrorlash sikli va indikatsiya) birlashtirib, kvadrat chizish va garajga avtoparkovka qilish musobaqasini bajaradi.",
      out: ["`4 marta takrorlash` sikli yordamida tomoni 50 sm bo'lgan kvadrat bo'ylab yurib startga qaytadi", "3D Simulyatorning «Kvadrat chizish» maydonida avtomatik tekshiruvdan muvaffaqiyatli o'tadi", "Tor «garaj» zonasiga to'siqlarga tegmasdan orqa bilan avtoparkovka qiladi"],
      need: ["Driving Base roboti, maydon lentasi va qutilar, hamda kompyuterda 3D Robot Simulyatori (`Kvadrat chizish` maydoni)"],
      plan: [["5", "Vazifa taqdimoti va baholash mezonlari: aniqlik, kod qisqaligi (sikl) va vaqt."], ["12", "1-bosqich (3D Simulyatorda): «Kvadrat chizish» maydonida 4 ta burchakdan o'tib startga qaytish."], ["18", "2-bosqich (Maydonda): Haqiqiy EV3 robotda 50×50 sm kvadrat va orqa bilan «Garaj»ga parkovka."], ["6", "Jamoalar chiqishi va start nuqtasidan necha santimetr farq qilganini chizg'ich bilan o'lchash!"], ["4", "1-modul sarhisobi va test."]],
      tips: ["Kvadrat marshrutda 8 ta blokni ketma-ket yozgan jamoaga 4 ball, `4 marta takrorlash` siklidan foydalanib atigi 3 ta blok bilan yechgan jamoaga 5 ball bering — bu o'quvchilarni toza kod yozishga o'rgatadi!", "Nima uchun 4 marta burilgandan keyin robot start joyidan 2–4 sm og'ib qolganini birga tahlil qiling: g'ildirak sirpanishi! Bu 2-moduldagi Giroskop darsiga ajoyib qiziqish uyg'otadi!"],
      pt: "Loyiha: «50×50 sm Kvadrat va Orqa bilan Garajga kirish»",
      steps: [
        "Avval 3D Robot Simulyatorini oching va tepadan **«Kvadrat chizish»** maydonini tanlang.",
        "`4 marta takrorlash` bloki ichiga `50 sm oldinga yurish` va `chapga (-90°) burilish` bloklarini joylab, 60 soniya ichida 1 → 2 → 3 → 4 nuqtalardan o'ting.",
        "Endi haqiqiy EV3 robotiga o'ting: $50\text{ sm} / 17.6\text{ sm} = 2.84$ aylanishni va 90° burilish motor qiymatini `4 marta takrorlash` ichiga yozing.",
        "Robotning start nuqtasini bo'r yoki lenta bilan belgilab ishga tushiring; 4 ta tomonni bosib qaytib kelganda startdan necha santimetr xato qilganini o'lchang!",
        "Ikkinchi topshiriq — **Avtoparkovka**: startdan 40 sm oldinga boring, 90° buriling va orqadagi ikki quti orasidagi «garaj»ga tovush signali chalib orqa bilan kirib to'xtang!",
        "Garajga kirib to'xtagach yashil chiroq yoqib, ekranda «PARKED OK!» yozuvini ko'rsating."
      ],
      extra: ["Kvadratdan so'ng xuddi shu mantiq bilan teng tomonli uchburchak yurishni hisoblang (ichki burchak 60°, lekin robot tashqi burchakka — **120°** ga burilishi kerak!).", "Kvadratni eng qisqa vaqtda va chiziqdan chiqmay bosib o'tish bo'yicha rekord o'rnating."],
      ask: [
        ["Kvadrat chizish dasturini siklsiz yozsak 8 ta harakat bloki ketadi, sikl bilan-chi?", "Atigi 1 ta `4 marta takrorlash` va uning ichida 2 ta blok (`yurish` + `burilish`)."],
        ["Teng tomonli uchburchak bo'ylab yurib startga qaytish uchun robot har uchida necha gradusga burilishi shart?", "120° ga (chunki $360^\circ / 3 = 120^\circ$)."],
        ["Nima uchun faqat motor enkoderi bilan 4 marta burilganda kichik burchak xatosi to'planib boradi?", "Pol ishqalanishi va g'ildiraklarning mikro-sirpanishi tufayli."],
        ["Bu burilish xatosini keyingi modulda qaysi datchik yordamida butunlay yo'qotamiz?", "Giroskop datchigi (Gyro Sensor) yordamida!"]
      ],
      quiz: [
        ["Har qanday yopiq ko'pburchak bo'ylab to'liq aylanib chiqqanda robot jami necha gradusga buriladi?", "360°", "180°", "100°"],
        ["Muntazam oltiburchak chizish uchun `6 marta takrorlash` ichida robot necha gradusga buriladi?", "60° (360° ÷ 6)", "90°", "120°"],
        ["50 sm tomonli kvadratning to'liq perimetri necha santimetr?", "200 sm (2 metr)", "100 sm", "250 sm"],
        ["Avtoparkovka paytida garaj devoriga urilmaslik uchun qanday tezlik ma'qul?", "Pastroq va barqaror tezlik (25–35%) hamda Brake rejimi", "100% maksimal tezlik va Coast rejimi", "Tezlik 0%"],
        ["Bir xil qadamlarni qayta-qayta nusxalash o'rniga sikl ishlatishning afzalligi nima?", "Kod qisqa bo'ladi va o'lcham o'zgarsa faqat bitta joy tuzatiladi", "Batareya og'irlashadi", "G'ildirak kattalashadi"]
      ],
      game: {
        type: "grid",
        title: "Avtoparkovka marshruti",
        desc: "To'siqlarga urilmasdan EV3 robotini garajga (🏁) yetkazing:",
        levels: [
          { map: ["S...", ".##.", ".#F.", "...."] },
          { map: ["S..#.", ".#.#.", ".#...", ".###.", "...F."] }
        ]
      },
      topic: [
        { e: "🔁", h: "Tashqi burchak teoremasi robototexnikada", p: "Geometriya darsidagi oltin qoida: robot istalgan muntazam N-burchak chizib o'z joyiga qaytishi uchun har burchakda `360° / N` gradusga burilishi kerak! Kvadrat: 360/4 = 90°, uchburchak: 360/3 = 120°, beshburchak: 360/5 = 72°.", q: "Sakkizburchak chizish uchun har safar necha gradus burilamiz?", a: "360° / 8 = 45 gradus." },
        { e: "📉", h: "Ochiq konturli boshqaruv (Open-loop) chegarasi", p: "Shu paytgacha biz robotni «ko'zi bog'langan» holda — faqat hisob-kitob bilan yurgizdik. Yo'lda kichik chang yoki nishab bo'lsa, xato yig'ilib boradi. Keyingi darsdan robotimizga «ko'z va sezgi» — datchiklarni ulaymiz!", q: "Datchiklar bilan boshqarish fanda nima deyiladi?", a: "Teskari aloqali (yopiq konturli / Closed-loop) boshqaruv." },
        { e: "🅿️", h: "Nega haqiqiy mashinalar tor joyga orqa bilan parkovka qiladi?", p: "Orqa bilan kirayotganda boshqariluvchi burilish nuqtasi tashqarida qoladi va mashina ancha kichik radiusda tor joyga sig'a oladi.", q: "Zamonaviy avtomobillarda avtoparkovkada qanday datchiklar yordam beradi?", a: "Bamperdagi ultratovush datchiklari (parktronik) va kameralar." }
      ],
      prog: [{ t: "50 sm Kvadrat chizish (Sikl bilan)", b: ["y:▶ Boshlanganda", "b:1 ayl. = 17.6 sm", "o:🔁 4 marta takrorlash", "b:↑ Oldinga 50 sm", "b:↺ Chapga 90° burilish", "p:🔊 G'alaba signali"] }],
      video: [["bbq-mVgeUS0", "Takrorlash (Sikl) va algoritm (o'zbek tilida)"], ["qPE4YNsTad4", "EV3 aniq burchak va kvadrat bo'ylab yurish"]],
      yq: "EV3 Classroom square loop challenge tutorial",
      hw: ["1-modul yakuni bo'yicha takrorlash: 3D Robot Simulyatoridagi «Kvadrat chizish» maydonini 20 soniyadan tezroq bajaradigan optimal quvvatni toping."]
    }
  ]
};
