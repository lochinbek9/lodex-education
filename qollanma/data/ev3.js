// LEGO MINDSTORMS Education EV3 (45544) bo'yicha mentorlar uchun o'zbekcha spravochnik (sahifa: #/ev3).
// Matnlar o'zimiz yozgan; rasmiy manbalar va kitoblar "Resurslar" bo'limida.
//   Bo'lim turlari wedo.js bilan bir xil: cards, box, steps, blocks, faq, check, links.
window.QOLLANMA.ev3 = {
  title: "LEGO MINDSTORMS EV3 spravochnigi",
  intro: "Mentorlar uchun to'liq amaliy qo'llanma: EV3 Intelligent Brick, motor va datchiklar, port qoidalari (1–4 va A–D), EV3 Classroom bloklari, Pybricks Python, 3D simulyator bilan ishlash, muammolar yechimi hamda WRO/FLL musobaqalariga tayyorlash.",
  tabs: [
    {
      id: "jihozlar", icon: "🦾", title: "Jihozlar",
      parts: [
        {
          k: "cards", cards: [
            { e: "🧠", h: "EV3 Intelligent Brick — robot kompyuteri", p: "ARM9 protsessori, oq-qora LCD ekran (178×128 piksel), dinamik, 6 ta boshqaruv tugmasi va 3 rangli (yashil, to'q sariq, qizil) holat chirog'iga ega mini-kompyuter. Kompyuter bilan USB sim, Bluetooth yoki Wi-Fi orqali bog'lanadi. Xotirasida o'nlab loyihalarni saqlay oladi.", q: "EV3 Brick va WeDo Smarthub orasidagi eng katta farq nima?", a: "WeDo Smarthub faqat planshet/kompyuter ulanganda buyruq bajaradi; EV3 Brick esa mustaqil kompyuter — dastur uning ichiga yuklanadi va robot avtonom ishlaydi." },
            { e: "⚙️", h: "Katta servomotor (Large Motor, ×2)", p: "Robotning asosiy yurish g'ildiraklarini aylantiradi (160–170 ayl/daq, yuqori aylanish momenti). Ichida o'rnatilgan optik enkoder (rotation sensor) bor: u motor necha gradus aylanganini 1° aniqlikda o'lchaydi.", q: "Motor 1 to'liq aylanganda enkoder necha gradusni ko'rsatadi?", a: "360 gradus (360°)." },
            { e: "🔧", h: "O'rta servomotor (Medium Motor, ×1)", p: "Katta motordan yengilroq va ixchamroq, lekin tezroq aylanadi (240–250 ayl/daq). Manipulyator, qisqich (gripper), yuk ko'targich yoki sensor aylantirgich mexanizmlar uchun ishlatiladi. Unda ham 1° aniqlikdagi enkoder bor.", q: "Nima uchun g'ildiraklarga o'rta motor emas, katta motor qo'yiladi?", a: "Katta motorning tortish kuchi (momenti) ancha yuqori va korpusi shassiga mahkamlash uchun qulay." },
            { e: "👆", h: "Tegish datchigi (Touch Sensor)", p: "Oldidagi qizil tugma bosilganini (`1`), qo'yib yuborilganini (`0`) yoki bosib-qo'yib yuborilganini (`bumped`) aniqlaydi. Bamperlar, cheklovchi kalitlar va «Start» tugmasi sifatida qo'llaniladi.", q: "Tegish datchigi devorni urilmasdan oldin ko'ra oladimi?", a: "Yo'q — u faqat jismoniy tegish (kontakt) bo'lganda ishlaydi." },
            { e: "🌈", h: "Rang va yorug'lik datchigi (Color Sensor)", p: "Uch xil rejimda ishlaydi: 1) Rangni aniqlash (7 ta rang + rangsiz); 2) Qaytgan nur intensivligi (`Reflected Light`, 0–100% — qizil nur chiqarib, sirtdan qaytganini o'lchaydi, qora chiziqda ≈ 5–10%, oq qog'ozda ≈ 80–95%); 3) Tashqi yorug'lik (`Ambient Light`, xona yorug'ligi).", q: "Qora chiziq bo'ylab yurishda datchik polga qancha balandlikda o'rnatiladi?", a: "Poldan 5–12 mm (taxminan 1 LEGO balka eni) balandlikda — juda yaqin yoki juda baland bo'lsa xato o'qiydi." },
            { e: "🦇", h: "Ultratovush masofa datchigi (Ultrasonic Sensor)", p: "Odam qulog'i eshitmaydigan ultratovush to'lqinini yuborib, to'siqdan qaytgan aks-sado vaqtiga qarab masofani 3 sm dan 250 sm gacha (±1 sm aniqlikda) o'lchaydi.", q: "Yumshoq mato yoki burchak ostidagi silliq devorda nima uchun datchik adashishi mumkin?", a: "Mato tovushni yutadi, qiya devor esa aks-sadoni chetga qaytaradi — to'lqin datchikka qaytib kelmaydi." },
            { e: "🧭", h: "Giroskop datchigi (Gyro Sensor)", p: "Robotning o'z o'qi atrofida burilish burchagini (gradusda) va burchak tezligini (gradus/soniyada) o'lchaydi. G'ildirak sirpansa ham robot haqiqiy necha gradusga burilganini biladi. Faqat Education (45544) to'plamida standart bor.", q: "Robotni yoqayotganda yoki giroskopni ulaganda nimaga qat'iy amal qilish kerak?", a: "Robot mutlaqo qimirlamasligi shart! Aks holda giroskop «suzib ketadi» (gyro drift) va burchak o'z-o'zidan o'sib boradi." },
            { e: "🔩", h: "LEGO Technic konstruksiyasi (541 detal)", p: "EV3 tizimi tishli g'ishtlarga emas, teshikli balkalar (beams), biriktiruvchi shtiftlar (qora — ishqalanishli mahkam, kulrang — erkin aylanuvchi), o'qlar (axles — uzunligi modulda o'lchanadi), ramkalar va tishli g'ildiraklarga asoslanadi.", q: "Qora shtift bilan och kulrang shtiftning farqi nimada?", a: "Qora shtift qattiq mahkamlaydi (qimirlamaydi); kulrang shtiftda detal erkin aylanadi (sharnir yoki g'ildirak uchun)." }
          ]
        },
        {
          k: "box", h: "Akkumulyator va quvvat qoidalari", list: [
            "Education (45544) to'plamida qayta quvvatlanuvchi Li-Ion akkumulyator (2050 mA·soat) bo'ladi; u odatiy 6 ta AA batareyadan balandroq (1 modul qalinroq) bo'lib, shassi o'lchamiga ta'sir qiladi.",
            "6 ta AA batareya ishlatsangiz, faqat sifatli ishqoriy (alkaline) yoki bir xil NiMH akkumulyatorlar qo'ying.",
            "Zaryad kam qolganda motorlar sekinlashadi, bu esa vaqt bo'yicha burilishlarni buzadi — shuning uchun masofani enkoder (gradus) bilan, burilishni giroskop bilan bajaring.",
            "Dars oxirida EV3 Brick'ni `Back` tugmasi orqali to'g'ri o'chirishni odat qildiring (akkumulyatorni sug'urib o'chirmang)."
          ]
        }
      ]
    },
    {
      id: "ulash", icon: "🔌", title: "Portlar va ulash",
      parts: [
        {
          k: "box", h: "Oltin qoida: Kirish (1–4) va Chiqish (A–D) portlari", list: [
            "EV3 Brick'ning **pastki tomonidagi `1`, `2`, `3`, `4` portlar** — faqat **DATCHIKLAR** (kirish) uchun.",
            "EV3 Brick'ning **yuqori tomonidagi `A`, `B`, `C`, `D` portlar** — faqat **MOTORLAR** (chiqish) uchun.",
            "Motor simini raqamli portga yoki datchik simini harfli portga ulab qo'yish — yangi o'quvchilardagi #1 xato! Sim uchlari bir xil (RJ12), shuning uchun ulashdan oldin port yozuvini tekshirtiring.",
            "**Standart port kelishuvi** (EV3 darsliklari va bizning 3D Simulyator bilan bir xil): `B` — chap g'ildirak, `C` — o'ng g'ildirak, `A` yoki `D` — o'rta motor (manipulyator); `1` — Tegish, `2` — Giroskop, `3` — Rang, `4` — Ultratovush."
          ]
        },
        {
          k: "steps", h: "EV3 Brick'ni kompyuter/planshetga ulash (EV3 Classroom)", steps: [
            "EV3 Brick o'rtasidagi to'q kulrang tugmani bosing: qizil chiroq yonadi (yuklanmoqda, ~25 soniya), yashil chiroq yongach ishga tayyor.",
            "**USB sim orqali (eng ishonchli usul):** Mini-USB simini EV3 ning `PC` portiga va kompyuterga ulang — EV3 Classroom dasturi blokni avtomatik topadi (yashil belgi).",
            "**Bluetooth orqali:** EV3 menyusining 4-yorlig'iga (Sozlamalar → Bluetooth) o'ting, `Bluetooth` va `Visibility` yoniga belgi qo'ying. EV3 Classroom'da «Connect» → Bluetooth ni bosib, o'z guruhingiz nomini tanlang va EV3 ekranida tasdiqlang.",
            "Dastur oynasining yuqori qismidagi port panelida ulangan barcha motor va datchiklar jonli qiymatlari bilan ko'rinadi.",
            "`Download and Run` (▶) dasturni EV3 ga yuklab darhol ishga tushiradi; `Download` esa faqat xotiraga yozadi — robotni simdan uzib, maydonda EV3 tugmasi orqali yurgizish uchun shu tugmadan foydalaning!"
          ]
        },
        {
          k: "box", h: "Kompyutersiz tekshirish: «Port View» menyusi", list: [
            "EV3 Brick ekranining 3-yorlig'ida **Port View** joylashgan.",
            "Bu yerdan kompyuterga ulamasdan turib har bir portdagi datchik qiymatini (masalan, qora chiziqda va oq maydonda necha foiz yorug'lik qaytayotganini) jonli ko'rish mumkin!",
            "Chiziq bo'ylab yurish darsida o'quvchilarga avval `Port View` orqali qora va oq qiymatlarni o'lchab, o'rtacha chegara `(qora + oq) / 2` ni daftariga yozib olishni o'rgating."
          ]
        }
      ]
    },
    {
      id: "bloklar", icon: "🧩", title: "Bloklar",
      parts: [
        {
          k: "box", h: "EV3 Classroom (Scratch uslubidagi rasmiy muhit)", list: [
            "LEGO Education hozirda **EV3 Classroom** dasturini asosiy muhit sifatida tavsiya qiladi: u Scratch 3.0 bilan bir xil ko'rinishga ega, shuning uchun 2–4-sinfda Scratch o'qigan o'quvchilar birinchi darsdanoq qiynalmaydi.",
            "Maktabda eski **EV3 Lab (EV3-G)** o'rnatilgan bo'lsa ham mantiq bir xil: yashil bloklar — motorlar, to'q sariq — kutish/sikl/shart, sariq — datchiklar, qizil — matematika va o'zgaruvchilar.",
            "Qo'llanmamizdagi dastur sxemalari EV3 Classroom va 3D Simulyator bloklariga mos tuzilgan."
          ]
        },
        {
          k: "blocks", h: "EV3 Classroom asosiy bloklari", rows: [
            { b: "y:▶ Dastur boshlanganda", d: "Asosiy start bloki. Bir loyihada bir nechta start bloki bo'lsa, ular parallel bajariladi." },
            { b: "b:Harakat motorlarini B va C ga o'rnatish", d: "Qaysi ikki motor g'ildiraklarni boshqarishini e'lon qiladi (odatda `B+C`)." },
            { b: "b:1 aylanish ma'nosi … sm", d: "G'ildirak aylanasini (standart EV3 56 mm g'ildirak uchun `17.6 sm`) kiritib qo'ysangiz, robotni to'g'ridan-to'g'ri santimetrda yurgizish mumkin!" },
            { b: "b:Oldinga … aylanish / sm / soniya yurish", d: "Ikkala motorni baravar aylantirib, belgilangan masofa tugagach avtomatik tormozlaydi." },
            { b: "b:Rul … quvvat … bilan yurish", d: "`Move Steering`: rul `0` — to'g'ri, `50` — bitta g'ildirak to'xtab buriladi, `100` — joyida (tank kabi) buriladi." },
            { b: "b:Tank: chap …% o'ng …% quvvat", d: "`Move Tank`: har g'ildirakka alohida quvvat beradi (masalan, `40` va `-40` — joyida o'ngga aylanish)." },
            { b: "b:Harakatni to'xtatish", d: "Yurish motorlarini to'xtatadi (`brake` — keskin ushlab qolish yoki `coast` — erkin to'xtash)." },
            { b: "g:A motorni … gradusga aylantirish", d: "O'rta yoki qo'shimcha motorni aniq burchakka buradi (qisqichni ochish/yopish uchun; tiqilib qolsa vaqt bo'yicha cheklang)." },
            { b: "p:Ekranda ko'rsatish / Tovush / Chiroq", d: "EV3 ekraniga yozuv yoki ko'z chiqarish, nota/tovush chalish va tugma chirog'i rangini o'zgartirish." },
            { b: "o:… bo'lguncha kutish", d: "Datchik sharti bajarilguncha dasturni ushlab turadi (masalan, `4-port masofa < 15 sm`)." },
            { b: "o:Doimo takrorlash / … gacha takrorlash", d: "Datchikni uzluksiz o'qib robotni boshqarish sikllari (chiziq bo'ylab yurish va to'siqdan qochish)." },
            { b: "s:3-port qaytgan nur / rang", d: "Rang datchigi ko'rsatkichini (0–100% yoki rang kodi) qaytaradi." },
            { b: "s:2-port giroskop burchagi / nolga qaytarish", d: "Robotning burilish burchagini o'qiydi yoki hisobni `0°` dan qayta boshlaydi." },
            { b: "v:Mening blokim (My Block)", d: "Ko'p takrorlanadigan amallarni (masalan, `Giroskop_bilan_buril(burchak)`) bitta parametrli blokka jamlash." }
          ]
        }
      ]
    },
    {
      id: "python", icon: "🐍", title: "Python va Simulyator",
      parts: [
        {
          k: "cards", cards: [
            { e: "🖥", h: "To'plam yetishmasa — 3D Simulyatorimiz bor!", p: "Har bir maktabda ham 10–15 ta EV3 to'plami topilmasligi mumkin. Platformamizning tepasidagi «Simulyator ↗» tugmasi orqali ochiladigan 3D Robot Simulyatori aynan EV3 standarti asosida qurilgan: `B` va `C` motorlar, `2-port` giroskop, `3-port` rang datchigi, `4-port` masofa datchigi hamda o'zbekcha bloklar va Python muharriri!", q: "Sinfda atigi 2–3 ta EV3 to'plami bo'lsa darsni qanday o'tamiz?", a: "Hamma guruh avval algoritmni brauzerdagi 3D Simulyatorda yozib tekshiradi, tayyor bo'lgach navbat bilan haqiqiy EV3 robotida sinaydi — birorta o'quvchi bekor qolmaydi!" },
            { e: "🐍", h: "EV3 MicroPython (Pybricks)", p: "Yuqori sinf o'quvchilari va musobaqachilar EV3 ni MicroSD kartaga yoziladigan rasmiy LEGO EV3 MicroPython (Pybricks) tizimida dasturlaydi. Matnli kod murakkab matematik hisoblar (PID regulyator, massivlar) uchun ancha qulay va tez ishlaydi.", q: "MicroSD kartani chiqarib olsak, EV3 o'zining odatiy holatiga qaytadimi?", a: "Ha! EV3 ning ichki proshivkasi o'zgarmaydi — SD kartani olsangiz yana EV3 Classroom bilan ishlayveradi." }
          ]
        },
        {
          k: "box", h: "Pybricks va 3D Simulyator buyruqlari solishtirmasi", list: [
            "**Robotni e'lon qilish:** Pybricks'da `robot = DriveBase(left_motor, right_motor, wheel_diameter=55.5, axle_track=104)` · Simulyatorda `robot = Robot(left=Port.B, right=Port.C)`.",
            "**Sensorlarni ulash:** `color = ColorSensor(Port.S3)`, `ultra = UltrasonicSensor(Port.S4)` (simulyatorda `DistanceSensor(Port.S4)`), `gyro = GyroSensor(Port.S2)`.",
            "**Chiziq bo'ylab proporsional yurish:** `while True:` ichida `xato = 50 - color.reflection()` hisoblanib, rul boshqariladi (`robot.drive(120, xato * 1.2)` yoki simulyatorda `robot.steer(xato * 1.2, 35)`).",
            "**Qadam-baqadam tekshirish:** 3D Simulyatorda «Ikkalasi» yorlig'ini ochsangiz, o'quvchi tuzgan bloklar pastda jonli Python kodiga aylanib turadi — blokdan Pythonga eng tabiiy ko'prik!"
          ]
        }
      ]
    },
    {
      id: "muammolar", icon: "🛠", title: "Muammolar",
      parts: [
        {
          k: "faq", h: "EV3 darslarida eng ko'p uchraydigan muammolar va yechimlar", items: [
            { q: "Giroskop burchagi robot tursa ham o'z-o'zidan o'sib boryapti («Gyro drift»)", a: [
              "EV3 yoqilayotganda yoki giroskop kabeli ulanayotganda robot qo'lda ushlab qimirlatilgan.",
              "**Tez yechim:** Robotni tekis polga qo'ying, qo'lingizni torting, giroskop simini portdan chiqarib, 3 soniya kutib qayta taqing va robotga 3 soniya tegmang.",
              "«Giroskopni nolga qaytarish» (`Reset Gyro`) bloki drift xatosini tuzatmaydi — u faqat joriy burchakni 0 deb oladi!"
            ] },
            { q: "Robot to'g'ri yurish o'rniga bir tomonga qiyshayib ketyapti", a: [
              "G'ildiraklar bir xil o'lchamdami va shinalar diskka tekis o'tirganmi tekshiring.",
              "Simlardan biri g'ildirakka ishqalanmayotganini yoki o'q balkaga qattiq qisilib qolmaganini ko'ring (g'ildirak va balka orasida kichik bo'shliq bo'lishi kerak).",
              "Uzoq masofada ideal to'g'ri yurish uchun giroskop bilan teskari aloqa ishlating: `rul = (0 - giroskop_burchagi) * 2`."
            ] },
            { q: "Datchik yoki motor ishlamayapti / dastur xato beryapti", a: [
              "Birinchi navbatda portni tekshiring: datchiklar `1–4` ga, motorlar `A–D` ga ulanganmi?",
              "Simning mitti plastik qulfchasi «chiq» etib tushganini tekshiring.",
              "Dasturdagi blokda yozilgan port (masalan, `3-port`) haqiqiy ulangan port bilan bir xilligini solishtiring."
            ] },
            { q: "O'rta motor (manipulyator) buyruqqa yetib bormay, butun dastur to'xtab qoldi", a: [
              "Agar «A motorni 180° aylantir» desangiz-u, qisqich mexanik to'siqqa taqalib 150° da to'xtab qolsa, motor 180° bo'lishini abadiy kutadi va keyingi blokka o'tmaydi!",
              "**Yechim:** Qisqich va ko'targichlarda burchakni ozroq bering yoki **soniya bo'yicha** (`0.5 soniya`) boshqaring."
            ] },
            { q: "Rang datchigi qora chiziqni sezmayapti yoki xona yorug'ligidan adashyapti", a: [
              "Datchik poldan 5–12 mm balandlikda va qat'iy pastga tik qaragan bo'lishi kerak.",
              "«Rang» rejimida emas, **«Qaytgan nur» (`Reflected Light Intensity`)** rejimida ishlang — u tashqi yorug'likka ancha chidamli.",
              "Har safar maydon o'zgarganda `Port View` da qora va oq sirtni qayta o'lchab, chegarani yangilang."
            ] },
            { q: "EV3 Brick qotib qoldi va tugmalarga javob bermayapti", a: [
              "Akkumulyatorni sug'urishga shoshilmang: **`Back` (orqaga) + `Center` (o'rta) + `Left` (chap)** tugmalarini birgalikda 5 soniya bosib turing.",
              "Ekran o'chganda `Back` ni qo'yib yuboring — EV3 xavfsiz qayta yuklanadi va xotiradagi dasturlar o'chib ketmaydi."
            ] }
          ]
        }
      ]
    },
    {
      id: "musobaqa", icon: "🏆", title: "Musobaqa va dars",
      parts: [
        {
          k: "links", h: "Foydali xalqaro manbalar", items: [
            { t: "EV3Lessons.com — Boshlang'ichdan FLL chempionligigacha", note: "Bepul darslar · Ko'p tilli", url: "https://ev3lessons.com/", d: "FLL jahon chempionlari yaratgan eng mashhur ochiq EV3 platformasi: chiziq bo'ylab yurish, giroskop kalibrlash, PID regulyator va musobaqa robotlarini loyihalash slaydlar bilan." },
            { t: "Pybricks Documentation (EV3 MicroPython)", note: "Rasmiy API", url: "https://docs.pybricks.com/", d: "EV3 Brick, motorlar, DriveBase va barcha sensorlarni Python tilida dasturlash bo'yicha rasmiy qo'llanma va tayyor kod namunalari." }
          ]
        },
        {
          k: "box", h: "WRO va FLL musobaqalarining asosiy talablari", list: [
            "**O'lcham cheklovi (WRO):** Start oldidan robot barcha simlari bilan `250 × 250 × 250 mm` (25×25×25 sm) o'lchamli kub ichiga erkin sig'ishi shart.",
            "**Avtonomlik:** «Start» tugmasi bosilgandan so'ng o'quvchi robotga qo'l tekkizishi yoki Bluetooth pult bilan boshqarishi qat'iyan man etiladi.",
            "**Simlarni tartiblash:** Uzun RJ12 kabellari g'ildirakka ilashib qolmasligi va 25 sm chegaradan chiqib ketmasligi uchun Technic ramkalari orasidan o'tkazib yig'iladi.",
            "**Guruhdagi rollar (2–3 o'quvchi):** Konstruktor-mexanik (shassi va nasadkalar), Dasturchi-algoritmchi (kod va kalibrlash), Strateg-sinovchi (vaqtni o'lchash va xatolarni qayd etish)."
          ]
        },
        {
          k: "check", id: "ev3-oldi", h: "Darsdan oldin tekshiruv ro'yxati", list: [
            "EV3 akkumulyatorlari quvvatlangan (kamida 2 ta chiziqdan yuqori)",
            "Kompyuterlarda EV3 Classroom va/yoki 3D Robot Simulyatori ochiq, Mini-USB kabellar soz",
            "Maydon (poligon/banner) tekis joyga yoyilgan, bukilgan joylari yo'q",
            "Guruh to'plamlarida 2 ta katta motor, 1 ta o'rta motor va 4 ta datchik to'liq",
            "Har bir EV3 Brick'ga guruh raqami yozilgan (`EV3-1`, `EV3-2` — Bluetooth adashmasligi uchun)"
          ]
        },
        {
          k: "check", id: "ev3-keyin", h: "Darsdan keyin tekshiruv ro'yxati", list: [
            "Dasturlar mantiqiy nom bilan saqlandi (`7A_Guruh2_Labirint`)",
            "EV3 Brick menyu orqali to'g'ri o'chirildi va quvvatlagichga qo'yildi",
            "Balkalar uzunligi bo'yicha, shtiftlar va tishli g'ildiraklar o'z kataklariga saralandi",
            "RJ12 kabellar qulfchasi sindirilmasdan (barmoq bilan bosib) portlardan chiqarildi",
            "Maydon (banner) g'ijimlanmasdan rulon shaklida o'rab qo'yildi"
          ]
        }
      ]
    }
  ]
};
