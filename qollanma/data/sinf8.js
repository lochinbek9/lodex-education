// 8-sinf · 3 oylik dastur · 12 hafta × 2 dars = 24 dars (har biri 45 daqiqa)
// 13–14 yoshli o'quvchilar uchun: EV3 MicroPython (Pybricks) olimpiada algoritmlari,
//   Arduino mobil robotlar (L298N, 2WD shassi, chiziq va servo-radar) hamda Bluetooth / ESP32 Wi-Fi IoT.
// prog rang kodi: y — import/setup/boshlash, o — sikl/shart, b — motor/harakat, s — datchik/aloqa,
//   r — matematik/PID hisob, v — funksiya/massiv/o'zgaruvchi, g — mexanizm/pin, p — ekran/veb/telemetriya
window.QOLLANMA.grades[8] = {
  title: "8-sinf · EV3 Python va Mobil Arduino Robotlar",
  desc: "13–14 yoshli o'quvchilar uchun: LEGO MINDSTORMS EV3 MicroPython (Pybricks) va 3D Simulyatorda to'liq PID-regulyator hamda olimpiada algoritmlari, L298N drayverli haqiqiy Arduino mobil robotlar, Bluetooth pult va ESP32 Wi-Fi IoT tizimlari.",
  stats: [["12", "hafta"], ["24", "dars"], ["45", "daqiqa"], ["3", "modul"]],
  modules: [
    {
      id: 1,
      color: "m3",
      title: "1-modul. MINDSTORMS EV3 Python (Pybricks) va Olimpiada algoritmlari",
      weeks: "1–4-hafta",
      desc: "Python sintaksisi va obyektlari, silliq tezlanish profili, avto-kalibrlash, to'liq PID-regulyator, ro'yxatlar (lists) va Mini-Sumo holatlar avtomati.",
      progNote: "Rang kodi: sariq — import va obyektlar, qizg'ish — def funksiyalar va massivlar, to'q sariq — while/for/if, qizil — PID matematika, ko'k — motor buyruqlari."
    },
    {
      id: 2,
      color: "m1",
      title: "2-modul. Arduino Mobil Robotlar Muhandisligi (2WD / L298N)",
      weeks: "5–8-hafta",
      desc: "Li-Ion quvvat va umumiy GND, H-ko'prik (L298N) drayveri, 2WD C++ kutubxonasi, TCRT5000 chiziq datchiklari, SG90+HC-SR04 servo-radar va enkoder uzilishlari.",
      progNote: "Rang kodi: sariq — setup(), to'q sariq — loop(), ko'k — PWM/drayver pinlari, havorang — datchik o'qish, yashil — servo/aktuator."
    },
    {
      id: 3,
      color: "m2",
      title: "3-modul. Simsiz boshqaruv (Bluetooth, ESP32 Wi-Fi) va Bitiruv Loyihasi",
      weeks: "9–12-hafta",
      desc: "HC-05 Bluetooth smartfon pulti, avtopilot xavfsizlik assistenti, ESP32 Wi-Fi veb-telemetriya, kompyuter ko'rishi asoslari va RoboFest bitiruv ko'rgazmasi.",
      progNote: "Rang kodi: havorang — UART/Wi-Fi paketlar, to'q sariq — buyruq tahlili, ko'k — shassi harakati, binafsha — veb-interfeys va telemetriya."
    }
  ],
  lessons: [
    {
      n: 1, mod: 1, t: "EV3 MicroPython (Pybricks) arxitekturasi va Obyektga yo'naltirilgan yondashuv",
      goal: "O'quvchilar LEGO MINDSTORMS EV3 ni matnli Python tilida (Pybricks va 3D Simulyator Python muharriri) dasturlash arxitekturasi, sinflar (`Robot`, `Motor`, `ColorSensor`, `TouchSensor`) va metodlar bilan ishlashni o'zlashtiradi.",
      out: ["Pybricks va 3D Simulyator Python modulida port va sensor obyektlarini xatosiz e'lon qiladi", "Obyekt (`rang`) va uning metodi (`rang.reflection()`) tushunchasini farqlaydi", "Tegish datchigi (`TouchSensor`) va Giroskop (`GyroSensor`) qatnashgan birinchi Python skriptini yozadi"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`✎ Python muharriri`), ixtiyoriy: MicroSD Pybricks o'rnatilgan EV3"],
      plan: [["6", "7-sinfdan 8-sinfga qadam: nima uchun WRO Senior va zamonaviy sanoatda vizual bloklardan Python kodiga o'tiladi?"], ["10", "Obyekt va Metod tushunchasi: `robot = Robot(...)`, `tegish = TouchSensor(Port.S1)`, nuqta (`.`) operatori."], ["21", "Amaliyot: 3D Simulyator Python muharririda Tegish datchigigacha yurib, orqaga qaytib buriladigan patrul kodi."], ["4", "«Juftini top» o'yini."], ["4", "Sintaksis xatolar tahlili va test."]],
      tips: ["Obyektni hayotiy misolda tushuntiring: `mashina` — bu obyekt; `mashina.yur()`, `mashina.toxta()`, `mashina.tezlik()` — uning metodlari (fe'llar/amallar)! Qavslar `()` metodni chaqirish uchun shartligini (`robot.stop()`, `robot.stop` emas!) alohida ko'rsating.", "3D Simulyatorda yangi `TouchSensor(Port.S1).pressed()` metodini «Bo'sh maydon»dagi qutilarda sinating!"],
      pt: "Amaliy ish: «Python Bamper-Patruli»",
      steps: [
        "3D Robot Simulyatorini oching, «Bo'sh maydon»ni tanlang va **«✎ Python muharriri»** yorlig'iga o'ting.",
        "Ulanishlar panelida `1-port` da `tegish`, `2-port` da `giroskop`, `4-port` da `masofa` ulanganini tekshiring.",
        "Obyektlarni yarating: `robot = Robot(left=Port.B, right=Port.C)` hamda `tegish = TouchSensor(Port.S1)`.",
        "`for qadam in range(3):` siklini oching: `while not tegish.pressed(): robot.steer(0, 50)` (quti yoki devorga tekkuncha yur!).",
        "Tekkandan so'ng: `robot.stop()`, `screen.print('Zarba:', qadam + 1)`, `robot.move_for(0, -45, 1.2)` va `robot.turn(110)` yozing!",
        "`Ctrl + Enter` bosib kod qanday satrma-satr sariq yoritilib ishlashini kuzating!"
      ],
      extra: ["`Timer()` obyektini qo'shib, 3 ta to'qnashuvga jami necha soniya ketganini oxirida ekranga chiqaring.", "Qadam-baqadam (`Qadam-baqadam` bayroqchasini yoqib `N` tugmasi bilan) har bir Python qatorini kuzatib chiqing."],
      ask: [
        ["`rang.reflection` va `rang.reflection()` orasida qanday muhim farq bor?", "Qavslarsiz funksiya chaqirilmaydi! Qiymat olish uchun albatta `()` qavslari yozilishi shart."],
        ["`while not tegish.pressed():` sharti qachongacha takrorlanadi?", "Tegish datchigi bosilmagan (`False`) ekan takrorlanadi; bosilishi (`True`) bilan sikl tugaydi."],
        ["Python da `#` belgisi bilan boshlangan qator nima vazifa bajaradi?", "Izoh (kommentariy) — dasturchi uchun eslatma bo'lib, kompyuter uni bajarmay o'tkazib yuboradi."],
        ["`PortError` qachon yuzaga keladi?", "Koddagi port (masalan, `Port.S2`) simulyator yoki EV3 dagi haqiqiy datchik ulangan portga mos kelmaganda."]
      ],
      quiz: [
        ["1-portga ulangan tegish datchigi bosilganini Pythonda qanday tekshiramiz?", "tegish.pressed()", "tegish.color()", "Port.B.pressed"],
        ["`for i in range(3):` siklida `i` o'zgaruvchisi ketma-ket qaysi qiymatlarni oladi?", "0, 1, 2 (jami 3 marta)", "1, 2, 3, 4", "Faqat 3"],
        ["Python da mantiqiy inkor («emas») qaysi so'z bilan yoziladi?", "not", "!", "minus"],
        ["EV3 Pybricks tizimida yurish bazasini boshqaruvchi asosiy sinf qanday nomlanadi?", "DriveBase (simulyatorda Robot)", "SerialBegin", "DigitalWrite"],
        ["Obyekt metodini chaqirish uchun obyekt nomi va metod orasiga qaysi belgi qo'yiladi?", ". (nuqta)", ": (ikki nuqta)", "/ (kasr)"]
      ],
      game: {
        type: "memory",
        title: "EV3 Python Obyektlari va Metodlari",
        desc: "Python ifodasi va uning natijasini juftlang:",
        pairs: [
          ["TouchSensor(Port.S1).pressed()", "Bamper bosilsa True qaytaradi"],
          ["ColorSensor(Port.S3).reflection()", "Qaytgan nur (0–100%)"],
          ["DistanceSensor(Port.S4).distance()", "To'siqqacha masofa (sm)"],
          ["GyroSensor(Port.S2).angle()", "Burilish burchagi (°)"],
          ["Motor(Port.B).angle()", "Chap g'ildirak enkoder burchagi"],
          ["Timer().time()", "Ishga tushgandan o'tgan soniya"]
        ]
      },
      topic: [
        { e: "🧱", h: "OOP — Obyektga yo'naltirilgan dasturlash", p: "Python da har bir jismoniy qurilma dastur ichida «obyekt» sifatida yashaydi: `gyro` obyektining o'z porti, o'z burchagi (`gyro.angle()`) va o'z nolga qaytarish amali (`gyro.reset_angle()`) bor. Bu yirik robot kodini juda tartibli qiladi!", q: "Ikkita rang datchigi bo'lsa nechta obyekt yaratiladi?", a: "Ikkita: `chap_rang = ColorSensor(Port.S1)` va `ong_rang = ColorSensor(Port.S3)`!" },
        { e: "⚡", h: "Pybricks vs Standart bloklar", p: "Pybricks MicroPython to'g'ridan-to'g'ri EV3 Linux yadrosida C tezligiga yaqin ishlaydi: datchiklarni soniyasiga 500–1000 marta o'qiy oladi!", q: "Bu chiziq bo'ylab poygada nima beradi?", a: "Robot chiziq o'zgarishini kechikmasdan sezib, yuqori tezlikda ham izdan chiqmaydi!" }
      ],
      prog: [{ t: "Python Obyekt zanjiri", b: ["y:from robot import *", "v:tegish = TouchSensor(Port.S1)", "o:while not tegish.pressed():", "b:    robot.steer(0, 50)", "b:robot.stop()"] }],
      video: [["JGnWAZdSO8Q", "CodeBilby: LEGO EV3 da Python muhitini sozlash"], ["U2hHISfNBWY", "LEGO MINDSTORMS EV3: robotni yig'ish darsi (Dr. E's Lab)"]],
      yq: "Pybricks EV3 MicroPython TouchSensor GyroSensor tutorial",
      hw: ["3D Simulyatorda qutiga tegishi bilan uni 1 soniya oldinga itarib, so'ng boshlang'ich nuqtaga qaytib keladigan Python kodi yozing."]
    },
    {
      n: 2, mod: 1, t: "Parametrli funksiyalar (`def`) va Silliq tezlanish profili (Acceleration Ramp)",
      goal: "O'quvchilar musobaqa robotlarida startda g'ildirak joyida sirpanib ketmasligi (wheel slip) uchun silliq tezlanish va silliq tormozlash (`ramp up / ramp down`) funksiyasini Python da enkoder va giroskop bilan yozishni o'rganadi.",
      out: ["Enkoder gradusi orqali santimetrni aniq o'lchaydigan `yur_sm(sm, max_quvvat)` funksiyasini yozadi", "Startda quvvatni `20%` dan silliq oshirib, marraga yaqinlashganda `15%` gacha silliq tushiradi", "Giroskop orqali yo'l davomida `0°` kursni ushlab turadi (`Gyro Straight + Ramp`)"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`Kvadrat chizish` va `Bo'sh maydon`), EV3 roboti"],
      plan: [["6", "Muammo: Sport mashinasi muz ustida gazni birdan 100% bossa nima bo'ladi? G'ildirak joyida aylanib, burchagi buziladi! Robotda ham xuddi shunday!"], ["10", "Trapesiyasimon tezlik profili (Trapezoidal Velocity Profile): Tezlanish → Barqaror tezlik → Silliq tormozlash."], ["21", "Amaliyot: `gyro_yur_sm(sm, quvvat)` professional funksiyasini yozib, 50 sm kvadratni millimetr aniqligida bajarish!"], ["4", "«Tartibga sol» o'yini."], ["4", "Xulosa va test."]],
      tips: ["56 mm g'ildirakda `1 sm ≈ 360° / 17.6 ≈ 20.45°` enkoder burchagiga teng! Buni funksiya ichida `nishon_gradus = sm * 20.45` deb yozib ko'rsating — o'quvchilar fizika va dasturlash qanday birlashishini ko'radi!", "Kichik tormozlash siri: `qolgan = nishon_gradus - abs(motor_b.angle())`; `quvvat = min(max_q, max(15, qolgan * 0.2))` — marraga yaqinlashgan sari robot ipdek mayin sekinlashib aniq nuqtada to'xtaydi!"],
      pt: "Amaliy ish: «Olimpiada darajasidagi gyro_yur_sm() funksiyasi»",
      steps: [
        "3D Simulyatorning «Kvadrat chizish» maydonida Python muharririni oching.",
        "`motor_b = Motor(Port.B)` va `gyro = GyroSensor(Port.S2)` obyektlarini e'lon qiling.",
        "`def gyro_yur_sm(sm, max_quvvat=55):` funksiyasini oching.",
        "Funksiya boshida `motor_b.reset_angle()` va `gyro.reset_angle()` chaqirib, `nishon = sm * 20.45` ni hisoblang.",
        "`while abs(motor_b.angle()) < nishon:` siklida qolgan masofaga qarab silliq quvvatni (`q = min(max_quvvat, 18 + (nishon - abs(motor_b.angle())) * 0.15)`) va giroskop to'g'rilashini (`rul = (0 - gyro.angle()) * 2.0`) bering!",
        "Sikldan so'ng `robot.stop()` qo'ying va asosiy dasturda `for _ in range(4): gyro_yur_sm(50, 60); robot.turn(-90)` ni ishga tushiring!"
      ],
      extra: ["Startda ham silliq tezlanish qo'shing: birinchi 100° davomida quvvat `20%` dan `max_quvvat` gacha o'sib borsin!", "Orqaga yurish (`sm < 0`) holatini ham xuddi shu funksiyada qo'llab-quvvatlang."],
      ask: [
        ["Nima uchun 100% quvvat bilan keskin start olish FLL/WRO robotlarida xatoga olib keladi?", "G'ildirak polda joyida sirpanib (buksuvat qilib), robot bir tomonga burilib ketadi va enkoder yolg'on gradusni sanaydi."],
        ["56 mm diametrli EV3 g'ildiragi 1 sm yo'l bosganda taxminan necha gradusga aylanadi?", "$360^\circ / 17.6\text{ sm} \approx 20.45^\circ$."],
        ["Funksiya argumentidagi `max_quvvat=55` yozuvi nimani bildiradi?", "Standart (default) qiymat: agar chaqirganda ikkinchi son yozilmasa (`gyro_yur_sm(50)`), avtomatik `55` olinadi!"],
        ["Marraga 5 sm qolganda quvvatni 60% dan 18% gacha silliq tushirish nima beradi?", "Inersiya zarbasini yo'qotib, robotning nishon ustidan sirpanib o'tib ketishining oldini oladi."]
      ],
      quiz: [
        ["Trapesiyasimon tezlik profili qaysi 3 bosqichdan iborat?", "Silliq tezlanish → Barqaror yurish → Silliq sekinlashish", "Faqat to'xtab turish", "Orqaga → Chapga → O'ngga"],
        ["Python da `def yur(sm, tezlik=40):` funksiyasini `yur(30)` deb chaqirsak `tezlik` nechaga teng bo'ladi?", "40 ga (standart qiymatga)", "0 ga", "Xato beradi"],
        ["`min(60, 25)` ifodasi qaysi sonni qaytaradi?", "25 ni (ikkitasidan kichigini)", "60 ni", "85 ni"],
        ["`abs(-360)` funksiyasining natijasi nechaga teng?", "360 (sonning musbat moduli)", "-360", "0"],
        ["Liftni qavatga yetay deganda yumshoq sekinlashib to'xtashi qanday boshqaruvga misol?", "Silliq tormozlash profili (Deceleration ramp)", "Avariya uzilishi", "Tasodifiy to'xtash"]
      ],
      game: {
        type: "order",
        title: "gyro_yur_sm() funksiyasi ichki mantiqi",
        desc: "Aniq va silliq yurish qadamlarini ketma-ketlikda joylang:",
        steps: [
          "Motor enkoderi va giroskop burchagini 0 ga qaytarish",
          "Santimetrni nishon enkoder gradusiga o'girish (sm × 20.45)",
          "Enkoder nishonga yetguncha while siklini aylantirish",
          "Qolgan gradusga qarab silliq quvvat va giroskop rulini berish",
          "Nishonga yetgach robot.stop() bilan tormozlash"
        ]
      },
      topic: [
        { e: "🚄", h: " «Afrosiyob» poyezdi va Lift siri", p: "Tezyurar poyezd joyidan siljiganda qahvangiz to'kilib ketmasligining sababi — kompyuter dvigatel quvvatini pog'onama-pog'ona silliq oshiradi va stansiyaga yetmasdan silliq kamaytiradi!", q: "CNC stanok va 3D printer motorlarida ham shu usul bormi?", a: "Ha, busiz 3D printer kallagi burchaklarda silkinib qatlamni qiyshiq chiqaradi!" },
        { e: "📐", h: "Universal konvertatsiya formulasi", p: "Agar robotingizda kattaroq (masalan, 68.8 mm) FLL g'ildiragi tursa, koddagi bittagina `WHEEL_CM = 21.6` konstantasini o'zgartirasiz — barcha marshrutlaringiz avtomatik yangi g'ildirakka moslashadi!", q: "Konstantalar Python da qanday harflar bilan yoziladi?", a: "Katta bosh harflar bilan: `WHEEL_CM = 17.6`." }
      ],
      prog: [{ t: "Silliq Gyro-Ramp Funksiyasi", b: ["v:def gyro_yur_sm(sm, max_q=55):", "s:    motor_b.reset_angle(); gyro.reset_angle()", "o:    while abs(motor_b.angle()) < sm * 20.45:", "r:        rul = -gyro.angle() * 2", "b:        robot.steer(rul, silliq_q)", "b:    robot.stop()"] }],
      video: [["qPE4YNsTad4", "Builderdude35: EV3 Gyro Straight va tekis harakat algoritmi"]],
      yq: "FLL EV3 Python acceleration deceleration ramp gyro straight",
      hw: ["`gyro_yur_sm()` funksiyasiga `kurs=0` parametrini qo'shing, shunda robot giroskopni har safar nolga qaytarmasdan umumiy kompas kursi bo'yicha yura olsin!"]
    },
    {
      n: 3, mod: 1, t: "Avto-kalibrlash algoritmi: Yorug'lik o'zgarishiga o'zi moslashuvchi robot",
      goal: "O'quvchilar musobaqa zalidagi projektor yoki deraza nuri o'zgarganda ham qo'lda kod o'zgartirmaydigan **Avto-kalibrlash** algoritmini (`min_nur`, `max_nur` skanerlash va normallashtirish) Python da yaratadi.",
      out: ["Robot joyida kichik burchakka burilib qora chiziq (`qora_min`) va oq maydon (`oq_max`) qiymatlarini o'zi topadigan skript yozadi", "O'lchov qiymatini `0..100%` standart shkalaga keltiruvchi normallashtirish formulasini qo'llaydi", "Har qanday yorug'likda o'zgarmas `nishon = 50` bilan chiziqdan yuradi"],
      need: ["3D Robot Simulyatori (`Chiziq: oddiy aylana`) va EV3 roboti (`3-port` Rang datchigi)"],
      plan: [["6", "Hayotiy voqea: Jamoa sinfda soatdek ishlagan robotni olimpiada zaliga olib bordi — u yerda quyosh derazadan tushib chiziqni umuman ko'rmay qoldi! Kodni qayta yuklashga ruxsat yo'q! Nima qilish kerak edi?"], ["10", "Avto-kalibrlash va Normallashtirish formulasi: `norm = (nur - qora) / (oq - qora) * 100`."], ["21", "Amaliyot: Startda 2 soniya chap-o'ngga «bosh chayqab» chiziqni o'zi kalibrlaydigan aqlli Python funksiyasi!"], ["4", "«Juftini top» o'yini."], ["4", "Tahlil va test."]],
      tips: ["Doskada oddiy misol ko'rsating: agar zalda qora chiziq `18`, oq pol `78` bo'lsa: `norm = (nur - 18) / (78 - 18) * 100`. Qorada `(18-18)/60*100 = 0%`, oqda `(78-18)/60*100 = 100%`, qoq o'rtada `48` da esa `(48-18)/60*100 = 50%`! Har doim 0 dan 100 gacha ideal shkala!", "Kalibrlash paytida robot chiziq ustida turib `25°` o'ngga va `-25°` chapga sekin supurib o'tsa ham qorani, ham oqni ko'rib oladi."],
      pt: "Amaliy ish: «Avto-kalibrlovchi Intellektual Robot»",
      steps: [
        "3D Simulyatorning «Chiziq: oddiy aylana» maydonida Python muharririni oching.",
        "`def kalibrla():` funksiyasini yarating: `qora = 100`, `oq = 0` boshlang'ich qiymatlarini bering (`qora` kichrayib, `oq` kattalashib boradi!).",
        "Robotni sekin o'ngga va chapga aylantirib (`robot.tank(22, -22)` keyin `robot.tank(-22, 22)`), sikl ichida `v = rang.reflection()`, `qora = min(qora, v)` va `oq = max(oq, v)` ni yig'ing!",
        "Robotni yana boshlang'ich burchakka qaytarib to'xtating va `screen.print('Qora:', qora, 'Oq:', oq)` chiqarib `return (qora + oq) / 2` qaytaring!",
        "Asosiy dasturda `nishon = kalibrla()` deb chaqiring va `while True:` ichida `xato = nishon - rang.reflection()` bilan trassani bosib o'ting!"
      ],
      extra: ["To'liq normallashtirish funksiyasi `def norm_nur():` yozib, har qanday sirt qiymatini `0..100` orasida (`max(0, min(100, ...))`) qaytaring.", "Haqiqiy EV3 xotirasiga kalibrlangan qiymatlarni fayl (`open('cal.txt', 'w')`) qilib saqlash qanday ishlashini ko'rib chiqing!"],
      ask: [
        ["Nima uchun minimum qidirilayotganda dastlabki `qora = 100` (katta son), maksimum qidirilayotganda esa `oq = 0` (kichik son) qilib olinadi?", "Agar `qora = 0` deb olinsa, `min(0, v)` har doim `0` bo'lib qolib haqiqiy qora qiymat (`masalan, 12`) saqlanmay qoladi!"],
        ["Normallashtirish (`0..100%` ga keltirish) ning oddiy o'rta arifmetikadan ustunligi nimada?", "Nafaqat o'rta nuqta `50` bo'ladi, balki xato ko'lami ham doim `-50..+50` bo'lib, $K_p$ koeffitsienti o'z kuchini yo'qotmaydi!"],
        ["Funksiya ichidan hisoblangan natijani tashqariga qaytaruvchi Python kalit so'zi qaysi?", "`return` kalit so'zi!"],
        ["Bitta funksiya bir vaqtda ikkita qiymatni (`return qora, oq`) qaytara oladimi?", "Ha! Python da `qora, oq = kalibrla()` ko'rinishida juftlikni (tuple) bitta qatorda qabul qilish mumkin!"]
      ],
      quiz: [
        ["Min va Max qidirishda dastlabki qiymatlar qanday berilishi to'g'ri?", "`qora = 100`, `oq = 0`", "`qora = 0`, `oq = 100`", "`qora = -100`, `oq = -100`"],
        ["Agar `qora = 10`, `oq = 90` va joriy `nur = 50` bo'lsa, `(nur - qora) / (oq - qora) * 100` nechaga teng?", "50%", "100%", "0%"],
        ["Funksiya hisoblagan qiymatni asosiy dasturga uzatuvchi buyruq qaysi?", "return", "break", "import"],
        ["Musobaqa kuni ertalab karantin zonasida nima uchun kalibrlash eng muhim qadam hisoblanadi?", "Zalning yorug'ligi maktab sinfidagi yorug'likdan farq qilgani uchun", "G'ildirak rangi o'zgargani uchun", "Bluetooth sekinlashgani uchun"],
        ["`oq - qora` ayirmasi `0` ga teng bo'lib qolsa (robot joyidan qimirlamagan bo'lsa) qanday xato chiqadi?", "`ZeroDivisionError` (nolga bo'lish xatosi) — shuning uchun `max(1, oq - qora)` ishlatiladi!", "`PortError`", "`SyntaxError`"]
      ],
      game: {
        type: "memory",
        title: "Avto-kalibrlash tushunchalari",
        desc: "Python ifodasi va uning vazifasini juftlang:",
        pairs: [
          ["min(qora, v)", "Eng qorong'i ko'rsatkichni topib saqlaydi"],
          ["max(oq, v)", "Eng yorug' ko'rsatkichni topib saqlaydi"],
          ["(qora + oq) / 2", "O'rtacha chegara (threshold) qiymati"],
          ["return natija", "Funksiyadan qiymat qaytarish"],
          ["max(1, oq - qora)", "Nolga bo'lish xatosidan himoya"]
        ]
      },
      topic: [
        { e: "🌞", h: "Adaptiv robotlar — har qanday muhitga tayyor", p: "Smartfoningiz ko'chaga chiqsangiz ekran yorqinligini o'zi ko'taradi, qorong'i xonada pasaytiradi. Avto-kalibrlash robotingizni qat'iy raqamlarga bog'lanib qolishdan qutqarib, haqiqiy moslashuvchan intellekt beradi!", q: "Ikki rang datchikli robotda har ikkala datchik alohida kalibrlanadimi?", a: "Albatta! Hatto bitta qutidan chiqqan ikkita bir xil EV3 datchigi ham 3–5% farq bilan o'lchaydi — normallashtirish ularni tenglashtiradi!" },
        { e: "🛡", h: "Himoyaviy dasturlash (Defensive Programming)", p: "`(nur - qora) / max(1, oq - qora)` deb yozish dasturni kutilmagan avariyadan saqlaydi: agar o'quvchi robotni oq qog'ozda qimirlatmay kalibrlab qo'ysa ham dastur nolga bo'lishdan qulab tushmaydi!", q: "Qiymat 0 dan kichik yoki 100 dan katta chiqmasligi uchun qanday cheklanadi?", a: "`max(0, min(100, norm))` ifodasi bilan." }
      ],
      prog: [{ t: "Avto-kalibrlash mantiqi", b: ["v:def kalibrla():", "r:    qora, oq = 100, 0", "b:    # Chap-o'ngga skanerlash", "r:    qora = min(qora, nur); oq = max(oq, nur)", "v:    return (qora + oq) / 2"] }],
      video: [["AMBWV_HGYj4", "Builderdude35: Rang datchigini kalibrlash va nurni normallashtirish"]],
      yq: "EV3 color sensor calibration normalization python",
      hw: ["Normallashtirish funksiyasini (`def norm(v, qora, oq):`) daftarda yozib, `qora=20, oq=80` bo'lganda `v=35` necha foiz chiqishini hisoblang."]
    },
    {
      n: 4, mod: 1, t: "To'liq PID-regulyator ($P + I + D$): Yuqori tezlikdagi barqarorlik",
      goal: "O'quvchilar boshqaruv nazariyasining klassik uchligi — **Proporsional ($P$), Integral ($I$) va Differensial ($D$)** regulyatorning har bir hadini tushunib, 3D Simulyatorning murakkab trassasida yuqori tezlikdagi to'liq PID-kuzatuvchini Python da yaratadi.",
      out: ["$P$, $I$ va $D$ hadlarining fizik ma'nosini («Hozirgi xato», «Yig'ilgan tarixiy xato», «Xato o'zgarish tezligi») tushuntiradi", "`integral = integral * 0.8 + xato` (so'nuvchi integral / anti-windup) usulini Python da yozadi", "Murakkab trassani oddiy P-regulyatordan ancha tez va silliq bosib o'tadi"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`Chiziq: murakkab trassa` va `Chiziq: oddiy aylana`)"],
      plan: [["7", " uch vaqt o'lchovi: **P** — Hozirgi lahza, **I** — O'tmish tajribasi, **D** — Kelajak bashorati!"], ["10", "PID formulasi va «Integral to'lib ketishi» (`Integral windup`) ni `* 0.8` ko'paytuvchi bilan jilovlash siri."], ["20", "Amaliy poyga: 3D Simulyatorning «Murakkab trassa» maydonida PID sozlash (Ziegler-Nichols soddalashtirilgan usuli) va vaqt rekordi!"], ["4", "«Saralash» o'yini: P, I yoki D?"], ["4", "Rekordchilar tahlili va test."]],
      tips: ["$P, I, D$ ni o'quvchi hech qachon unutmaydigan misol bilan tushuntiring: **P** — chiziqdan uzoqlashsang rulni bur; **D** — chiziqqa juda tez qaytayotgan bo'lsang tormozlab yumshat (chayqalma!); **I** — uzoq yoyli burilishda doim biroz tashqarida qolib ketayotgan bo'lsang, xatoni yig'ib rulga qo'shimcha kuch qo'sh!", "Integral hadga kichik koeffitsient (`ki = 0.04`) va so'ndirish (`integral = integral * 0.85 + xato`) berish kerakligini ko'rsating — aks holda u haddan ortiq to'planib robotni aylantirib yuboradi."],
      pt: "Amaliy ish: «Formula-EV3: To'liq PID Poygachisi»",
      steps: [
        "3D Simulyatorda **«Chiziq: murakkab trassa»** maydonini va **«✎ Python muharriri»** ni oching.",
        "Koeffitsientlarni e'lon qiling: `kp = 1.45`, `ki = 0.04`, `kd = 3.6` hamda `integral = 0`, `eski_xato = 0`.",
        "`while True:` sikli ichida: `xato = 50 - rang.reflection()`.",
        "Integral va differensialni hisoblang: `integral = integral * 0.85 + xato` va `diff = xato - eski_xato`.",
        "Yakuniy rul va dinamik quvvatni bering: `rul = kp * xato + ki * integral + kd * diff`, `quvvat = 42 - abs(xato) * 0.32`, `robot.steer(rul, quvvat)`.",
        "Oxirgi qatorda `eski_xato = xato` yozib ishga tushiring — 45 soniyalik standart natijani **32–36 soniyagacha** qisqartirishga urinib ko'ring!"
      ],
      extra: ["Koeffitsientlarni sozlash jadvali tuzing: 3 ta urinish vaqtini ekranga yoki daftarga yozib eng optimal uchlikni toping.", "Kvadrat emas, silliq «Oddiy aylana»da maksimal necha foiz quvvatgacha robot chiziqdan chiqmay yura olishini tekshiring!"],
      ask: [
        ["PID qisqartmasidagi har bir harf nimani anglatadi?", "**P** — Proportional (Proporsional), **I** — Integral (Yig'indi), **D** — Derivative (Differensial/Hosila)."],
        ["Nima uchun `ki` koeffitsienti `kp` va `kd` ga nisbatan juda kichik (`0.02–0.05`) tanlanadi?", "Chunki sikl sekundiga o'nlab marta aylanganda `integral` yig'indisi juda tez kattalashib ketadi!"],
        ["`integral = integral * 0.85 + xato` dagi `0.85` ko'paytuvchisi nima vazifa bajaradi?", "Eski xatolarni sekin «unutib» boradi, shunda burilish tugab to'g'ri yo'lga chiqqanda eski integral robotni chetga tortib yubormaydi."],
        ["Kvadrokopter (dron) shamolda bir nuqtada qimirlamay muallaq turishi qaysi algoritm sharofati bilan ishlaydi?", "Har bir parrak tezligini soniyasiga yuzlab marta boshqaruvchi PID-regulyator sharofati bilan!"]
      ],
      quiz: [
        ["PID-regulyatorda o'tgan vaqt davomidagi xatolar yig'indisini hisoblovchi qism qaysi?", "Integral (I) qismi", "Proporsional (P) qismi", "Ekran qismi"],
        ["Robot to'g'ri chiziqda qattiq titrab-chayqalayotgan bo'lsa qaysi koeffitsient haddan tashqari katta bo'lib ketgan?", "Kp yoki Kd me'yoridan oshib ketgan", "Tezlik 0 bo'lgan", "Port uzilgan"],
        ["To'g'ri sozlash tartibi qanday boshlanadi?", "Avval Ki=0 va Kd=0 qilib Kp topiladi, keyin chayqalishni bosish uchun Kd, oxirida kichik Ki qo'shiladi", "Hammasiga 100 yoziladi", "Faqat Ki ishlatiladi"],
        ["Sanoatda pech haroratini 0.1°C aniqlikda ushlab turishda qaysi regulyator qo'llaniladi?", "PID-regulyator", "Tasodifiy kalit", "Oddiy taymer"],
        ["Sikl oxirida `eski_xato = xato` qatori qolib ketsa qaysi qism noto'g'ri ishlaydi?", "D (Differensial) qismi", "P qismi", "I qismi"]
      ],
      game: {
        type: "sort",
        title: "P, I yoki D — qaysi birining vazifasi?",
        desc: "Xususiyatni PID ning mos qismiga ajrating:",
        cats: ["P (Proporsional)", "I (Integral)", "D (Differensial)"],
        items: [
          ["Hozirgi lahzadagi xatoga mutanosib buradi (kp * xato)", 0],
          ["Vaqt davomida yig'ilib qolgan doimiy og'ishni yo'qotadi", 1],
          ["Xato o'zgarish tezligiga qarab chayqalishni tormozlaydi", 2],
          ["Uzoq yoyda chiziq markaziga tortib keladi", 1],
          ["Chiziqqa keskin otilib narigi betga o'tib ketishdan saqlaydi", 2],
          ["Yolg'iz o'zi ishlaganda katta tezlikda tebranish beradi", 0]
        ]
      },
      topic: [
        { e: "🚁", h: "Dunyo sanoatining 95 foizini boshqaruvchi formula", p: "Samolyot avtopiloti, kimyo zavodlari, SpaceX raketalarining tik qo'nishi va jarrohlik robotlari — barchasining yuragida shu 3 qatorli PID tenglamasi yotadi!", q: "Chiziq kuzatishda amalda ko'proq PD yetarlimi yoki to'liq PID kerakmi?", a: "Ko'p trassalarda yaxshi sozlangan PD 95% ishni bajaradi; kichik I esa uzun radiusli burilishlarda aniqlik qo'shadi." },
        { e: "🎛", h: "Ziegler-Nichols sozlash san'ati", p: "Tajribali muhandis uchala sonni taxminan o'zgartirmaydi: bittadan parametrni o'zgartirib robot xulqini kuzatadi. Bu tizimli eksperiment madaniyatidir.", q: "Batareya to'la (8.4V) va yarim bo'sh (7.2V) bo'lganda PID bir xil ishlaydimi?", a: "Biroz farq qiladi — shuning uchun musobaqa oldidan har doim bir xil to'liq quvvatda sinov o'tkaziladi!" }
      ],
      prog: [{ t: "To'liq PID + Dinamik Gaz", b: ["r:xato = 50 − rang.reflection()", "r:integral = integral * 0.85 + xato", "r:rul = kp*xato + ki*integral + kd*(xato−eski)", "b:robot.steer(rul, 42 − abs(xato)*0.32)", "v:eski = xato"] }],
      video: [["AMBWV_HGYj4", "Builderdude35: PID-regulyator matematikasi va sozlash usuli"]],
      yq: "PID controller line follower python EV3 explained",
      hw: ["«Murakkab trassa» maydonida o'z eng yaxshi PID koeffitsientlaringiz va erishgan vaqt rekordingizni skrinshot/qayd qilib oling."]
    },
    {
      n: 5, mod: 1, t: "Ro'yxatlar (`list`) va Marshrut xotirasi: Ma'lumot bilan boshqariluvchi robot",
      goal: "O'quvchilar Python ro'yxatlari (`list`) va kortejlari (`tuple`) yordamida uzun musobaqa marshrutlarini kodni takrorlamasdan **ma'lumotlar jadvali** ko'rinishida yozishni (`Data-driven programming`) hamda FLL yuk tashish vazifasini hal qilishni o'rganadi.",
      out: ["Python ro'yxati (`marshrut = [...]`) ustida `for` sikli bilan yurib buyruqlarni bajaradi", "Datchik o'lchovlarini massivga (`tarix.append(...)`) yig'ib o'rtacha qiymat (filtr) hisoblaydi", "3D Simulyatorning «Yuk tashish (FLL uslubida)» maydonini ixcham jadval-dastur bilan bajaradi"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`Yuk tashish` va `Labirint` maydonlari)"],
      plan: [["6", "Taqqoslash: 30 qator `move_for / turn / move_for / turn` yozgan qulaymi yoki bitta chiroyli `marshrut = [...]` ro'yxatini yozib 5 qatorli interpretator yozganmi?"], ["10", "Python `list`: indekslash (`a[0]`), `append()`, `len()`, `sum()` va juftliklarni ochish (`for amal, qiymat in marshrut:`)."], ["21", "Amaliyot: «Yuk tashish (FLL uslubida)» maydonida 3 ta yukni ro'yxat-marshrut yordamida BAZAga olib kirish!"], ["4", "«Juftini top» o'yini."], ["4", "Tahlil va test."]],
      tips: ["O'quvchilarga `for amal, son in marshrut:` go'zalligini ko'rsating: `[('yur', 2.5), ('buril', -90), ('orqaga', 1.5)]` — bu aslida o'quvchining o'zi robot uchun kichik «buyruqlar tili» yaratganini bildiradi!", "Shovqinni filtrlash (Moving Average): oxirgi 5 ta masofa o'lchovini ro'yxatga olib `sum(oyna) / len(oyna)` hisoblash haqiqiy ultratovush datchigining sakrashlarini tekislab yuboradi!"],
      pt: "Amaliy ish: «Jadval-marshrut bilan FLL Logistikasi»",
      steps: [
        "3D Simulyatorda **«Musobaqa: yuk tashish (FLL uslubida)»** maydonini va Python muharririni oching.",
        "Buyruq bajaruvchi kichik interpretator funksiyasini yozing: `def bajar(marshrut):`.",
        "Uning ichida `for amal, qiymat in marshrut:` siklini oching: `if amal == 'yur': robot.move_for(0, 50, qiymat)`, `elif amal == 'orqa': robot.move_for(0, -50, qiymat)`, `elif amal == 'buril': robot.turn(qiymat)`!",
        "Endi har bir yuk uchun alohida toza ro'yxat tuzing: `yuk1 = [('yur', 3.5), ('orqa', 1.5)]`, `yuk2 = [('buril', 55), ...]`.",
        "`bajar(yuk1 + yuk2 + yuk3)` deb ishga tushiring va faqat ro'yxatdagi raqamlarni tahrirlab 3 ta yukning barchasini ko'k BAZAga kiriting!"
      ],
      extra: ["«Qora quti» (Black Box Recorder): robot labirintdan o'tayotganda har bir yo'lakda necha soniya yurganini ` jurnal = [] ` ro'yxatiga `.append()` bilan yozib borsin va marrada ekranga chiqarsin!", "Ro'yxatni teskari aylantirish (`marshrut[::-1]`) orqali robot qanday qilib kelgan izidan orqaga qaytishi mumkinligini tahlil qiling!"],
      ask: [
        ["Python da `burchaklar = [-90, -90, 90, 90]` ro'yxatining birinchi elementi qaysi indeksda turadi?", "`0`-indeksda (`burchaklar[0]` = `-90`)."],
        ["Ro'yxat oxiriga yangi element qo'shish uchun qaysi metod ishlatiladi?", "`.append(qiymat)` metodi."],
        ["5 ta datchik o'lchovidan iborat `m = [20, 21, 19, 20, 20]` ro'yxatining o'rtacha qiymati Pythonda qanday topiladi?", "`sum(m) / len(m)` ifodasi bilan (`100 / 5 = 20.0`)."],
        ["Marshrutni koddan ajratib ro'yxatda saqlash (`Data-driven` usul) musobaqada qanday ustunlik beradi?", "Mantiqqa tegmasdan faqat ro'yxatdagi sonlarni 5 soniyada o'zgartirib yangi marshrut sinash imkonini beradi!"]
      ],
      quiz: [
        ["Python da ro'yxat qanday qavslar ichida yoziladi?", "[ ] (kvadrat qavslar)", "{ } (jingalak qavslar)", "< > (burchak qavslar)"],
        ["`r = [10, 20, 30]` bo'lsa, `len(r)` nimani qaytaradi?", "3 (elementlar sonini)", "60 (yig'indini)", "10 (birinchi sonni)"],
        ["`r = [45, 90, -45]` bo'lsa, `r[2]` nechaga teng?", "-45 (chunki sanash 0 dan boshlanadi)", "90", "45"],
        ["Ultratovush datchigining tasodifiy xato sakrashlarini kamaytirish uchun ro'yxat qanday yordam beradi?", "Oxirgi bir nechta o'lchov olib o'rtachasi (`sum/len`) hisoblanadi", "Datchik o'chirib qo'yiladi", "Ro'yxat bo'shatiladi"],
        ["`if ... elif ... else:` tuzilmasidagi `elif` qaysi so'zlarning qisqartmasi?", "else if («aks holda agar»)", "end loop", "electric lift"]
      ],
      game: {
        type: "memory",
        title: "Python Ro'yxatlar (List) amallari",
        desc: "Ifoda va uning vazifasini juftlang:",
        pairs: [
          ["a = [10, 20, 30]", "3 ta sondan iborat ro'yxat yaratish"],
          ["a[0]", "Birinchi elementni olish (10)"],
          ["a.append(40)", "Oxiriga yangi element qo'shish"],
          ["len(a)", "Ro'yxat uzunligini (sonini) bilish"],
          ["sum(a) / len(a)", "O'rtacha arifmetik qiymatni topish"],
          ["elif shart:", "Aks holda agar (qo'shimcha tarmoq)"]
        ]
      },
      topic: [
        { e: "✈️", h: "Parvoz «Qora qutisi» va Dron nuqtalari (Waypoints)", p: "Qishloq xo'jaligi yoki geodeziya droniga uchuvchi rul bilan qarab o'tirmaydi: xaritada `[(x1, y1), (x2, y2), (x3, y3)]` koordinatalar ro'yxati yuklanadi va dron ro'yxatdagi barcha nuqtalarni avtonom aylanib qaytadi!", q: "Ombor roboti 50 ta javon orasida yurganda yo'lni qanday oladi?", a: "Serverdan burilish va chorrahalar ro'yxati (`['L', 'S', 'R', 'S']`) sifatida qabul qiladi!" },
        { e: "📊", h: "Raqamli filtr — shovqinsiz datchik", p: "Real datchik ba'zan chang yoki aks-sado sabab `25, 25, 255, 24, 25` deb bitta yolg'on son berib yuborishi mumkin. Ro'yxatni tartiblab (`sorted(m)[2]`) o'rtadagi **mediana**ni olish yolg'on `255` ni butunlay yo'q qiladi!", q: "`sorted([25, 255, 24])[1]` nechaga teng?", a: "`25` ga — yolg'on 255 chetda qolib ketdi!" }
      ],
      prog: [{ t: "Ma'lumot bilan boshqariluvchi marshrut", b: ["v:yol = [('yur', 3.5), ('orqa', 1.5), ('buril', 60)]", "o:for amal, son in yol:", "o:    if amal == 'yur': robot.move_for(0, 50, son)", "o:    elif amal == 'buril': robot.turn(son)"] }],
      video: [["PtQdUPRnl8A", "EV3 PyBricks darslari: o'zgaruvchilar"], ["sFhFB7Gv_hg", "FLL RePlay (2020): musobaqa maydonini yig'ish"]],
      yq: "Python lists for robotics waypoints EV3 tutorial",
      hw: ["3D Simulyatorning «Labirint» maydonini atigi 8 qatordan oshmaydigan Python kodi (`burchaklar = [-90, -90, 90, 90, 0]` ro'yxati) bilan yechib keling!"]
    },
    {
      n: 6, mod: 1, t: "Holatlar avtomati (FSM): Python da «Mini-Sumo» jangovar algoritmi",
      goal: "O'quvchilar yangi qo'shilgan **3D Mini-Sumo** maydonida (`?field=sumo&mode=pyedit`) **Chekli Holatlar Avtomati (Finite State Machine)** me'morchiligini qo'llab, oq chegaradan qaytuvchi, raqibni qidiruvchi va Tegish bamperi bilan yakuniy zarba beruvchi Python sumo-bot yaratadi!",
      out: ["Robot xulqini aniq ustuvorlikka ega holatlarga (`CHEGINISH`, `ZARBA`, `HUJUM`, `QIDIRUV`) ajratadi", "3D Simulyatorning «Musobaqa: Mini-Sumo» maydonida o'zi tushib ketmay 3 ta nishonni eng qisqa vaqtda ringdan chiqaradi", "Rang (`S3`), Masofa (`S4`), Tegish (`S1`) va Giroskop (`S2`) — barcha 4 ta datchikni bitta Python dasturida uyg'unlashtiradi!"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`Musobaqa: Mini-Sumo` maydoni, Python rejimi)"],
      plan: [["6", "Yangi poligon taqdimoti: 3D Simulyatordagi **Mini-Sumo** dohyosi! Nega ko'r-ko'rona gaz bosgan robot o'zi oq chiziqdan chiqib yutqazadi?"], ["10", "4 bosqichli Holatlar Avtomati (FSM): 1) Oq chiziq (`nur > 65`) → Qutqarish; 2) Bamper tegdi (`tegish.pressed()`) → 100% Maksimal Turbo-itarish; 3) Radar ko'rdi (`masofa < 44`) → Hujum; 4) Qidiruv!"], ["21", "Amaliy turnir: Python da Sumo-bot yozish va «Kim 3 ta raqibni eng tez soniyada chiqaradi?» sinf rekordi!"], ["4", "«Tartibga sol» o'yini: Sumo ustuvorlik piramidasi."], ["4", "Chempion kod tahlili va test."]],
      tips: ["Bu darsda 4 ta datchikning BARCHASI bir vaqtda ishlaydi! Ayniqsa yangi `tegish.pressed()` ning foydasini ko'rsating: uzoqdan kelayotganda `70%` tezlikda nishonga aniq mo'ljallab keladi, bamper qutiga tegishi bilan (`tegish.pressed() == True`) quvvat `100%` ga chiqib qutini oq chiziqqacha kuch bilan suradi, oq chiziq ko'rinishi bilan (`rang.reflection() > 65`) darhol orqaga qaytadi!", "Agar robot uzoq vaqt bir joyda aylanib raqib topolmasa (`qidiruv_vaqti > 3 s`), ring markazi sari 0.8 soniya yurib keyin yana aylansin («Tornado qidiruvi»)!"],
      pt: "Amaliy ish: «Python Tornado Sumo-Bot»",
      steps: [
        "3D Robot Simulyatorini oching, tepadan **«Musobaqa: Mini-Sumo»** maydonini va **«✎ Python muharriri»** yorlig'ini tanlang.",
        "Barcha 4 datchikni e'lon qiling: `tegish = TouchSensor(Port.S1)`, `gyro = GyroSensor(Port.S2)`, `rang = ColorSensor(Port.S3)`, `masofa = DistanceSensor(Port.S4)`.",
        "`while True:` siklida **1-shart (Chegara himoyasi):** `if rang.reflection() > 65:` → `robot.move_for(0, -65, 1.0)` va `robot.turn(125)`.",
        "**2-shart (Kontakt — Turbo zarba!):** `elif tegish.pressed():` → `screen.print('TURBO!')` va `robot.steer(0, 100)`!",
        "**3-shart (Radar nishonga oldi):** `elif masofa.distance() < 44:` → `robot.steer(0, 75)`.",
        "**4-shart (Aylanma skanerlash):** `else:` → `robot.steer(100, 30)`.",
        "Ishga tushiring va barcha 3 ta raqib blokni ringdan chiqarish vaqtingizni 25 soniyadan tushirishga urinib ko'ring!"
      ],
      extra: ["«Aqlli nishonlash»: raqib ilk ko'ringan lahzada inersiya bilan o'tib ketib qolmaslik uchun `robot.turn(-5)` bilan markazlashtirib hujum qiling!", "Tornado qidiruvi: `Timer()` yordamida har 4 soniyada yangi nuqtaga ko'chib skanerlaydigan mantiq qo'shing."],
      ask: [
        ["Nima uchun `tegish.pressed()` tekshiruvi `rang.reflection() > 65` tekshiruvidan KEYIN turishi shart?", "Agar `tegish` birinchi tursa, robot qutini oq chiziq ustidan tashqariga itarayotganda bamper bosilib turgani uchun oq chiziqni e'tiborsiz qoldiradi va o'zi ham ringdan tushib ketadi!"],
        ["Sumo maydonida nega `masofa.distance() < 150` emas, `< 44` sm olindi?", "Chunki 70–100 sm uzoqlikda stolning tashqi devorlari bor — `< 44` sm faqat ring ichidagi raqib bloklarni ushlaydi!"],
        ["Holatlar avtomati (FSM) oddiy chiziqli koddan nimasi bilan farq qiladi?", "Chiziqli kod qat'iy ssenariy bo'yicha yuradi; FSM esa jangdagi vaziyatga qarab har millisoniyada eng muhim holatga sakray oladi!"],
        ["Chegaradan qaytgach nega `90°` emas, `115°–135°` atrofida burilish samaraliroq?", "Robot ring cheti bo'ylab yurib qolmay, to'g'ri dohyo markazi tomonga yo'naladi!"]
      ],
      quiz: [
        ["Sumo Holatlar Avtomatida qaysi shart har doim BIRINCHI (`if`) tekshirilishi kerak?", "Oq chegara chizig'iga yetib kelganlik (`rang.reflection() > 65`)", "Raqibni qidirib aylanish", "Ekranga yozuv chiqarish"],
        ["3D Simulyatorning Mini-Sumo maydonida qachon mag'lubiyat qayd etiladi?", "Robotning o'zi oq chegaradan tashqariga chiqib ketsa yoki 90 soniya vaqt tugasa", "Robot joyida 1 marta aylansa", "Bamper qutiga tegsa"],
        ["`if ... elif ... elif ... else:` zanjirida bir vaqtda ikkita shart rost bo'lsa qaysi biri bajariladi?", "Faqat eng yuqorida birinchi kelgan rost shart bajariladi!", "Hammasi baravar bajariladi", "Hech biri bajarilmaydi"],
        ["Bamper qutiga tekkanda quvvatni `75%` dan `100%` ga oshirish nima beradi?", "Uzoqdan aniq nishonlab kelib, kontakt bo'lgach maksimal kuch bilan surib chiqaradi", "Batareyani o'chiradi", "Orqaga qaytaradi"],
        ["Videoo'yinlardagi kompyuter raqiblari (NPC: «Patrul → Sezdi → Quvlash → Qidirish») qanday arxitekturada yoziladi?", "Finite State Machine (Holatlar avtomati) arxitekturasida!", "Faqat bitta `move_for` bilan", "Shartsiz siklda"]
      ],
      game: {
        type: "order",
        title: "Sumo FSM Ustuvorlik (Prioritet) Tartibi",
        desc: "if → elif → elif → else tarmoqlarini eng yuqori ustuvorlikdan pastga qarab joylang:",
        steps: [
          "1-ustuvorlik (if): Oq chegara ko'rindimi? → Darhol orqaga qayt va buril!",
          "2-ustuvorlik (elif): Tegish bamperi raqibga tegdimi? → 100% Turbo quvvat bilan itar!",
          "3-ustuvorlik (elif): Masofa sensori (< 44 sm) raqibni ko'rdimi? → Nishonga intil!",
          "4-holat (else): Hech kim ko'rinmadimi? → Joyda aylanib radar qidiruvini davom ettir!"
        ]
      },
      topic: [
        { e: "🎮", h: "FSM — Robotlar va O'yinlar «Aqli»", p: "Har qanday murakkab avtonom tizim — changyutgich robotdan tortib Mars roverigacha — Holatlar Avtomati asosida quriladi. Ustuvorlik tartibi to'g'ri qo'yilsa, robot kutilmagan vaziyatda ham o'zini yo'qotmaydi.", q: "Changyutgich robotda eng yuqori 1-ustuvor holat nima?", a: "Zinapoya (jarlik) datchigi — tushib ketmaslik; 2-ustuvorlik — batareya 5% qolganda zaryad stansiyasiga qaytish!" },
        { e: "⚔️", h: "Hujum va Himoya muvozanati", p: "Haddan tashqari ehtiyotkor robot raqibni oxirigacha surmasdan erta qaytib oladi; haddan tashqari qiziqqon robot esa oq chiziqdan o'zi ham uchib chiqib ketadi. `reflected > 65` va orqaga chekinish vaqti shu muvozanatni belgilaydi!", q: "Nega aylanib qidirish tezligi pastroq (`25–30%`) tanlanadi?", a: "Tez aylansa ultratovush nuri kichik quti ustidan sezishga ulgurmay o'tib ketib qoladi!" }
      ],
      prog: [{ t: "Python Mini-Sumo FSM", b: ["o:while True:", "o:    if rang.reflection() > 65:  # Himoya", "b:        robot.move_for(0, −65, 1.0); robot.turn(125)", "o:    elif tegish.pressed():       # Turbo!", "b:        robot.steer(0, 100)", "o:    elif masofa.distance() < 44: # Hujum", "b:        robot.steer(0, 75)", "o:    else: robot.steer(100, 30)   # Qidiruv"] }],
      video: [["2xDx-PfcVto", "Builderdude35: EV3 Sumo-bot dasturi va holatlar mashinasi"]],
      yq: "EV3 MicroPython sumo robot state machine tutorial",
      hw: ["3D Simulyatorning «Musobaqa: Mini-Sumo» maydonida shaxsiy vaqt rekordingizni o'rnating!"]
    },
    {
      n: 7, mod: 1, t: "Musobaqa dasturi arxitekturasi: Master-menyu va modulli Python loyiha",
      goal: "O'quvchilar FLL/WRO musobaqalarida 5–6 xil alohida dasturni qidirib vaqt yo'qotmaslik uchun bitta **Master-Menyu** dasturini (tugmalar orqali reys tanlash, xatolardan himoyalash va kalibrlash moduli) loyihalashni o'rganadi.",
      out: ["Kodni mantiqiy qismlarga (`harakat.py` funksiyalari va `missiyalar` ro'yxati) ajratib tashkil qiladi", "Bitta reys tugagach avtomatik keyingi reysni tayyorlab turuvchi Master-Menyu mantiqini tuzadi", "`try ... except` yoki chegara taymeri (`timeout`) bilan mexanizm qolib ketishidan dasturni himoyalaydi"],
      need: ["Kompyuterlar, 3D Robot Simulyatori, ixtiyoriy: EV3 Brick"],
      plan: [["6", "FLL sahna orti siri: Nega tajribasiz jamoa menyudan keyingi faylni qidirib 20 soniya yo'qotadi, chempion jamoa esa BAZAda bitta o'rta tugmani bosishi bilan 2-reys uchib ketadi?!"], ["10", "Master-Program arxitekturasi va **Timeout (vaqt chegarasi)** himoyasi (`while shart and timer.time() < 5:`)."], ["21", "Amaliyot: «Yuk tashish» maydonidagi 3 ta reysni alohida `reys_1()`, `reys_2()`, `reys_3()` funksiyalariga bo'lib, yagona Master-ketma-ketlikda yig'ish!"], ["4", "«Saralash» o'yini."], ["4", "Kod sifati ko'rigi (Code Review) va test."]],
      tips: ["Musobaqa oltin texnikasi — **Timeout himoyasi**: `t = Timer(); while masofa.distance() > 12 and t.time() < 4.0: ...`! Agar maydonda kutilmagan hodisa bo'lib datchik devorni ko'rmay qolsa ham, robot 4 soniyadan keyin abadiy qotib qolmasdan keyingi qadamga o'tib ketadi!", "Sheriklar o'rtasida **Code Review** (bir-birining kodini o'qib tekshirish) o'tkazing: o'zgaruvchi va funksiya nomlari tushunarlimi?"],
      pt: "Amaliy ish: «Timeout himoyali Modulli Master-Dastur»",
      steps: [
        "3D Simulyatorning «Yuk tashish (FLL uslubida)» maydonida Python muharririni oching.",
        "Yuqori qismda yordamchi kutubxona funksiyalarini yozing: `xavfsiz_devorgacha(sm, limit_s=4.0)` — ichida `Timer()` bilan vaqt chegarasini tekshiring.",
        "Har bir yuk uchun mustaqil missiya funksiyasi yarating: `def missiya_1():`, `def missiya_2():`, `def missiya_3():`.",
        "Har missiya boshida `screen.clear(); screen.print('Missiya #...')` deb joriy bosqichni robot ekraniga chiqaring.",
        "Missiyalar ro'yxatini tuzing: `reyslar = [missiya_1, missiya_2, missiya_3]` va `for i, m in enumerate(reyslar, 1): m()` siklida ketma-ket bajaring!",
        "Kod tozaligini tekshiring: birorta «sehrli tushunarsiz son» izohsiz qolmagan bo'lsin!"
      ],
      extra: ["Haqiqiy Pybricks uchun `ev3.buttons.pressed()` orqali Chap/O'ng tugmalarda missiya raqamini (`1..5`) tanlaydigan menyu kodini yozib chiqing.", "Har bir missiya necha soniya vaqt olganini o'lchab, eng ko'p vaqt yegan reysni optimallashtiring!"],
      ask: [
        ["Master-Menyu dasturi musobaqa paytida jamoaga qanday yordam beradi?", "150 soniyalik qisqa raundda fayllar menyusidan dastur qidirishga ketadigan 15–25 soniya oltin vaqtni tejab qoladi!"],
        ["`while rang.color() != Color.RED and timer.time() < 5:` shartidagi `and timer.time() < 5` nimadan qutqaradi?", "Agar robot qizil belgini chetlab o'tib ketsa, dastur cheksiz yurib ketmasdan 5 soniyada xavfsiz to'xtaydi (`Timeout`)."],
        ["Python da funksiyalarning o'zini ro'yxatga `[missiya_1, missiya_2]` ko'rinishida (qavslarsiz!) joylash mumkinmi?", "Ha! Python da funksiyalar birinchi darajali obyekt hisoblanadi — ularni ro'yxatga solib siklda `m()` deb chaqirish mumkin!"],
        ["Code Review (kod ko'rigi) nima?", "Jamoadosh dasturchilar kodni ishga tushirishdan oldin birgalikda o'qib xato va noqulay joylarini topishi."]
      ],
      quiz: [
        ["Datchik kutilgan signalni bermasa ham dastur abadiy osilib qolmasligi uchun qo'shiladigan vaqt cheklovi nima deyiladi?", "Timeout ( kutish vaqti chegarasi )", "Gyro drift", "Infinite loop"],
        ["`reyslar = [m1, m2]` ro'yxatidagi birinchi funksiyani chaqirish qanday yoziladi?", "reyslar[0]()", "reyslar[0]", "import m1"],
        ["Katta dasturni kichik mustaqil funksiyalarga bo'lib yozish qanday tamoyil hisoblanadi?", "Modullilik (Modularity)", "Takrorlash", "Tasodifiylik"],
        ["`enumerate(['A', 'B'], 1)` siklida indeks necha raqamdan boshlanadi?", "1 dan (`1: 'A'`, `2: 'B'`)", "0 dan", "10 dan"],
        ["Musobaqa kodida `# 2-yuk tomon burilish` kabi izohlar yozish nima uchun foydali?", "Hayajonli musobaqa paytida kerakli qatorni 2 soniyada topib tahrirlash uchun!", "Robot tezligini 2 marta oshirish uchun", "Xotirani to'ldirish uchun"]
      ],
      game: {
        type: "sort",
        title: "Professional kodmi yoki Tartibsiz («Spagetti») kodmi?",
        desc: "Dasturlash odatini to'g'ri toifaga ajrating:",
        cats: ["🏆 Professional Olimpiada kodi", "🍝 Tartibsiz «Spagetti» kod"],
        items: [
          ["Har bir reys alohida def missiya_1() funksiyasiga ajratilgan", 0],
          ["200 qator kod hech qanday funksiya va izohsiz ketma-ket yozilgan", 1],
          ["Datchik kutish sikllariga Timer() timeout himoyasi qo'shilgan", 0],
          ["Bir xil 15 qator kod 6 marta nusxalab ko'paytirilgan", 1],
          ["Ekranga joriy missiya nomi va datchik holati chiqariladi", 0],
          ["O'zgaruvchilar a1, xx, zzz deb tushunarsiz nomlangan", 1]
        ]
      },
      topic: [
        { e: "🧭", h: "Kosmik apparatlar dasturi qanday yoziladi?", p: "NASA Mars roveriga dastur yozganda har bitta `while` sikliga albatta `Timeout` va zaxira rejasi (Fallback) qo'shadi — chunki 200 million kilometr uzoqdagi robot qotib qolsa, borib tugmasini bosib bo'lmaydi!", q: "Ikki shart bir vaqtda bajarilishi uchun qaysi mantiqiy operator qo'yiladi?", a: "`and` operatori (`va`)." },
        { e: "🗂", h: "Toza arxitektura — jamoaviy kuch", p: "Kod modullarga bo'linganda 1-dasturchi `missiya_1()` ustida, 2-dasturchi `missiya_2()` ustida bir vaqtda ishlay oladi va keyin ularni 1 daqiqada bitta Master-faylga birlashtiradi!", q: "O'zgaruvchi nomlarida Python standarti (PEP 8) qanday yozishni tavsiya etadi?", a: "Kichik harflar va pastki chiziqcha bilan: `max_tezlik`, `eski_xato` (`snake_case`)." }
      ],
      prog: [{ t: "Timeout himoyali shablon", b: ["v:t = Timer()", "o:while masofa.distance() > 12 and t.time() < 4.0:", "b:    robot.steer(-gyro.angle() * 2, 45)", "b:robot.stop()"] }],
      video: [["sFhFB7Gv_hg", "FLL RePlay (2020): musobaqa maydonini yig'ish"]],
      yq: "FLL Pybricks master program menu timeout robotics",
      hw: ["Ertangi 8-dars 1-modul Python Olimpiadasi uchun 3D Simulyatordagi barcha Python yechimlaringizni ko'zdan kechirib keling!"]
    },
    {
      n: 8, mod: 1, t: "1-modul Olimpiadasi: «Python Pentatlon» (5 maydon marafoni)",
      goal: "O'quvchilar 1-modulda egallagan EV3 Python bilimlarini (`def`, PID, `TouchSensor`, `GyroSensor`, FSM) sinovdan o'tkazib, 3D Simulyatorning 5 ta musobaqa maydonini faqat matnli Python kodida minimal umumiy vaqtda zabt etadi!",
      out: ["Murakkab trassa, Labirint, WRO Rang, FLL Yuk va Mini-Sumo maydonlarini 100% Python da yechadi", "O'z PID va FSM algoritmlarini vaqt va ishonchlilik bo'yicha optimallashtiradi", "Platformadagi «MINDSTORMS EV3 va Python» kursi sertifikatini qo'lga kiritish darajasiga chiqadi"],
      need: ["Kompyuterlar, 3D Robot Simulyatori (`✎ Python muharriri`), natijalar jadvali doskada"],
      plan: [["5", "Reglament: 5 ta maydon (`complex`, `maze`, `color`, `cargo`, `sumo`) — faqat Python kodi! Umumiy vaqt yig'indisi eng kichik jamoa g'olib!"], ["28", "Python Pentatlon musobaqasi: Jamoalar 5 ta maydonni ketma-ket topshirib doskadagi jadvalga rasmiy vaqtlarini yozdiradi!"], ["6", "Eng yorqin topilmalar tahlili (eng tez PID va eng chaqqon Sumo kodi namoyishi)."], ["6", "1-modul yakuniy testi va 2-modulga (Haqiqiy Arduino Mobil Robotlar!) o'tish."]],
      tips: ["Doskaga 5 ustunli Jonli Turnir Jadvali chizing! Jamoalar har bir maydonni topshirganda vaqti yozib boriladi (masalan: `Murakkab: 34.2s + Labirint: 28.5s + Rang: 11.4s + Yuk: 49.0s + Sumo: 18.6s = 141.7s`) — raqobat ruhi darsni haqiqiy olimpiadaga aylantiradi!", "Keyingi haftadan boshlab EV3 kabi tayyor blok ichida nima borligini o'z qo'limiz bilan — **Arduino Uno + L298N drayveri + akkumulyatorlar** yordamida noldan yig'ishimizni e'lon qiling!"],
      pt: "Olimpiada: «Python 5-kurash (Pentatlon)»",
      steps: [
        "**1-bosqich (`Chiziq: murakkab trassa`):** PID va dinamik tezlik yordamida 40 soniyadan tezroq natija ko'rsating.",
        "**2-bosqich (`Labirint`):** `for b in [-90, -90, 90, 90]:` va yuqori tezlikli `Gyro Straight` bilan MARRAga chiqing.",
        "**3-bosqich (`Rangni topish — WRO`):** `while rang.color() != Color.RED:` bilan qizil markerda aniq to'xtang.",
        "**4-bosqich (`Yuk tashish — FLL`):** 3 ta yukning barchasini ko'k BAZAga xatosiz kiriting.",
        "**5-bosqich (`Mini-Sumo`):** FSM va `TouchSensor` turbo rejimi bilan 3 ta nishonni ringdan surib chiqaring!"
      ],
      extra: ["Kodni maksimal qisqartirish («Code Golf»): Labirint va WRO vazifalarini 12 qatordan kam toza Python kodida yozib ko'ring!", "Platformadagi «MINDSTORMS EV3 va Python» kursining barcha 12 darsini yakunlab rasmiy Sertifikat oling!"],
      ask: [
        ["Vizual bloklar va matnli Python kodida ishlashni solishtirganda Python qaysi joylarda ancha qulay bo'ldi?", "PID matematik formulalari, ro'yxatlar (`list`), funksiyalar va ko'p tarmoqli `if/elif` yozishda 3–4 barobar tez va ixcham!"],
        ["Tayyor LEGO MINDSTORMS EV3 bloki bilan 2-modulda o'rganadigan Arduino mobil robotimizning asosiy farqi nimada bo'ladi?", "EV3 da akkumulyator va motor drayverlari bitta qutiga yashirilgan; Arduino da esa quvvat zanjiri, H-ko'prik drayveri va har bir simni haqiqiy muhandisdek o'zimiz ulaymiz!"],
        ["Olimpiadada eng ko'p vaqt qaysi maydonda yutildi va nima hisobiga?", "Jamoalar tajribasi tahlili (dinamik tezlik, aniq burilish va ortiqcha harakatlarni qisqartirish)."],
        ["Python tilida olgan bilimlaringiz robototexnikadan tashqari yana qaysi sohalarda ishlatiladi?", "Veb-backend (FastAPI/Django), Sun'iy intellekt (AI/ML), Ma'lumotlar tahlili va Kiberxavfsizlikda!"]
      ],
      quiz: [
        ["Python da `while rang.color() != Color.RED:` sharti nimani tekshiradi?", "Rang sensori qizil rangdan BOSHQA rangni ko'rib turganini", "Rang doim qizil ekanini", "Masofa 0 ekanini"],
        ["PID regulyatorda xatoning o'zgarish tezligi qanday hisoblanadi?", "xato - eski_xato", "xato + 100", "xato * 0"],
        ["Mini-Sumo maydonida oq chegara chizig'ida `rang.reflection()` qanday qiymat ko'rsatadi?", "Yuqori yorug'lik (> 65%, oq chiziqda ≈ 100%)", "0%", "-50%"],
        ["Python da ro'yxatdagi barcha sonlar yig'indisini hisoblovchi tayyor funksiya qaysi?", "sum(royxat)", "len(royxat)", "abs(royxat)"],
        ["Keyingi modulda Arduino motorlarini boshqarish uchun qanday maxsus modul kerak bo'ladi?", "Motor drayveri (H-ko'prik, masalan L298N yoki TB6612)", "Faqat oddiy LED", "Qog'oz varaq"]
      ],
      game: {
        type: "memory",
        title: "1-modul: EV3 Python Chempioni",
        desc: "Algoritm va uning qo'llanish maydonini juftlang:",
        pairs: [
          ["PID + Dinamik gaz", "Murakkab trassada yuqori tezlik"],
          ["Gyro + DistanceSensor", "Labirintdan devorga urilmay chiqish"],
          ["rang.color() != Color.RED", "WRO rangli marker qidiruvi"],
          ["Marshrut ro'yxati (list)", "FLL ko'p yukli logistika"],
          ["FSM + TouchSensor", "Mini-Sumo ring jangi"]
        ]
      },
      topic: [
        { e: "🏅", h: "LEGO dan Ochiladigan Muhandislikkacha", p: "EV3 sizga murakkab algoritmlarni tayyor ishonchli mexanikada sinash imkonini berdi. Endi 2-modulda biz «kapotni ochamiz» — motor drayveri ichida tranzistorlar qanday ishlashini va C++ da o'z robot platformamizni noldan yaratishni boshlaymiz!", q: "Yaxshi robototexnik ham Python, ham C++ tilini bilishi kerakmi?", a: "Ha! Yuqori darajali mantiq va AI — Python da, mikrokontroller va motorlarning quyi darajasi esa C/C++ da yoziladi!" }
      ],
      prog: [{ t: "Pentatlon G'alaba Formulasi", b: ["y:🐍 Toza Python kodi", "r:📐 PID va Matematika", "v:🧠 FSM Arxitektura", "p:🏆 5/5 Maydon Zabt Etildi!"] }],
      video: [["T-ck1XoxrtQ", "World Robot Olympiad (WRO): WRO Learn loyihasi e'loni"]],
      yq: "EV3 Python robotics competition highlights",
      hw: ["6-sinfda o'rgangan Arduino Uno pinlari (`PWM ~`, `GND`, `5V`, `digitalWrite`, `analogWrite`) qoidalarini keyingi dars oldidan takrorlab keling!"]
    }
  ]
};
