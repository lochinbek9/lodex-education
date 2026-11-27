// 7-sinf · 3-modul (17–24-darslar): Musobaqa robototexnikasi (WRO / FLL), My Blocks va EV3 Python
window.QOLLANMA.grades[7].lessons.push(
  {
    n: 17, mod: 3, t: "Shaxsiy bloklar (`My Blocks`): parametrli yurish va burilish funksiyalari",
    goal: "O'quvchilar uzun va takrorlanuvchi dasturlarni qisqartirish uchun EV3 Classroom da o'zlarining parametrli shaxsiy bloklarini (`My Blocks` — protsedura va funksiyalar) yaratishni o'rganadi.",
    out: ["Santimetr va tezlik parametrlarini qabul qiluvchi `Yurish_SM(sm, tezlik)` shaxsiy blokini yaratadi", "Giroskop orqali istalgan burchakka buriluvchi `Gyro_Buril(burchak)` shaxsiy blokini tuzadi", "Uzun 25 blokli marshrut dasturini 5–6 ta tushunarli shaxsiy blok orqali qayta yozadi"],
    need: ["EV3 roboti (`2-port` Giroskop bilan) va EV3 Classroom (yoki 3D Simulyatorning Python `def` funksiyalari)"],
    plan: [["6", "Muammo: FLL musobaqasida robot 8 marta burilib, 10 marta turli masofaga yursa, dastur 80 ta blokdan iborat «uzun ilon»ga aylanib ketadi! Uni qanday ixchamlaymiz?"], ["10", "`My Blocks` (Mening bloklarim) tushunchasi: blok nomi, kirish parametrlari (inputs) va `Define` ta'riflash qismi."], ["21", "Amaliy ish: `Yurish_SM` va `Gyro_Buril` shaxsiy bloklarini yasab, ular yordamida «Zinapoya» marshrutini bosib o'tish."], ["4", "«Juftini top» o'yini."], ["4", "Savol-javob va test."]],
    tips: ["Scratch o'qigan o'quvchilarga eslating: EV3 Classroom dagi `My Blocks` — Scratch dagi pushti «Mening bloklarim» va C++/Python dagi funksiyalarning aynan o'zidir!", "O'ngga (`+90°`) ham, chapga (`-90°`) ham bitta `Gyro_Buril(burchak)` bloki ishlashi uchun `Agar burchak > 0 bo'lsa` (o'ngga aylan va `>= burchak` kut), `Aks holda` (chapga aylan va `<= burchak` kut) tarmoqlanishini birga yozing!"],
    pt: "Amaliy ish: «Muhandis kutubxonasi: Yurish_SM va Gyro_Buril»",
    steps: [
      "EV3 Classroom da qizg'ish **«My Blocks»** bo'limini oching va «Make a Block» tugmasini bosing.",
      "Birinchi blokni `Yurish_SM` deb nomlang va 2 ta sonli parametr (input) qo'shing: `masofa_sm` va `tezlik`.",
      "Paydo bo'lgan `Define Yurish_SM` sarlavhasi ostiga formulani ulang: `Tezlikni [tezlik] % ga o'rnatish` → `Oldinga (masofa_sm / 17.6) aylanish yurish`!",
      "Ikkinchi shaxsiy blokni yarating: `Gyro_Buril` va unga `burchak` parametrini qo'shing.",
      "`Define Gyro_Buril` ichida: `2-port Gyro = 0°` → `Agar burchak > 0 bo'lsa` (`Rul 100, 20%` va `Gyro >= burchak` kut) → `Aks holda` (`Rul -100, 20%` va `Gyro <= burchak` kut) → `To'xtash`!",
      "Endi asosiy dasturda yangi bloklaringizni sinang: `Yurish_SM(40, 50)` → `Gyro_Buril(90)` → `Yurish_SM(30, 50)` → `Gyro_Buril(-90)` → `Yurish_SM(40, 50)`!"
    ],
    extra: ["Uchinchi shaxsiy blok — `Chiziq_SM(masofa_sm)` yarating: robot qora chiziq bo'ylab proporsional yurib, aynan berilgan santimetrdan keyin to'xtasin!", "G'ildirak sirpanmasligi uchun `Yurish_SM` ichiga `Gyro Straight` tekis yurish formulasini qo'shib boyiting."],
    ask: [
      ["Shaxsiy blok (`My Block`) oddiy nusxalab ko'paytirishdan nimasi bilan ustun?", "Agar g'ildirakni almashtirsak (masalan, 17.6 sm o'rniga 20 sm), 15 ta joyni emas, faqat bitta `Define` blokining ichini o'zgartirish yetarli bo'ladi!"],
      ["Kirish parametri (input) nima vazifa bajaradi?", "Bitta shaxsiy blokni har safar turli sonlar bilan (masalan, `40 sm`, keyin `75 sm`, keyin `-20 sm`) chaqirish imkonini beradi."],
      ["`Define` qismi dastur ishga tushganda o'z-o'zidan bajariladimi?", "Yo'q, u faqat asosiy `Dastur boshlanganda` zanjiri ichidan chaqirilgandagina ishlaydi."],
      ["Matnli Python tilida `My Block` qaysi kalit so'z bilan yoziladi?", "`def` kalit so'zi bilan (masalan: `def gyro_buril(burchak):`)."]
    ],
    quiz: [
      ["EV3 Classroom da takrorlanuvchi kod bo'laklarini bitta nom ostida birlashtiruvchi vosita nima?", "My Blocks (Mening bloklarim)", "Port View", "Bluetooth"],
      ["`Gyro_Buril(-90)` deb chaqirilganda `burchak` parametri qanday qiymat oladi?", "-90", "+90", "0"],
      ["Dasturlashda «DRY» (Don't Repeat Yourself) tamoyili nimani anglatadi?", "Bir xil kodni qayta-qayta yozmasdan funksiya / shaxsiy blokka chiqarishni", "Robotni suvga tushirmaslikni", "Faqat bitta motor ishlatishni"],
      ["Agar `Define` bloki bor bo'lsa-yu, lekin `Dastur boshlanganda` ostida chaqirilmasa nima bo'ladi?", "Robot hech qanday harakat qilmaydi", "Xato berib o'chadi", "Cheksiz aylanadi"],
      ["FLL jamoalari musobaqa oldidan eng avvalo qanday shaxsiy bloklar to'plamini tayyorlab oladi?", "Aniq yurish, giroskop bilan burilish va chiziq ushlash bloklarini", "Faqat musiqa bloklarini", "Tasodifiy yurish bloklarini"]
    ],
    game: {
      type: "memory",
      title: "Shaxsiy bloklar (Funksiyalar) lug'ati",
      desc: "Atama va uning vazifasini o'zaro juftlang:",
      pairs: [
        ["My Block", "O'zimiz yaratgan qayta ishlatiluvchi buyruq"],
        ["Define (Ta'riflash)", "Shaxsiy blok ichidagi haqiqiy ishchi kod"],
        ["Input (Parametr)", "Blok chaqirilganda uzatiladigan son (masofa, burchak)"],
        ["masofa / 17.6", "Santimetrni motor aylanishiga o'girish"],
        ["DRY qoidasi", "Kodni takrorlamasdan ixcham saqlash"],
        ["Python da: def", "Matnli kodda funksiya e'lon qilish"]
      ]
    },
    topic: [
      { e: "🧱", h: "Katta muammoni kichik g'ishtchalarga bo'ling!", p: "Murakkab musobaqa missiyasini yaxlit yozishga urinsangiz adashib ketasiz. Lekin `Yurish_SM`, `Gyro_Buril`, `Chiziqda_Toxta`, `Yukni_Ol` kabi 4 ta ishonchli shaxsiy blok yasab olsangiz, har qanday missiya LEGO terishdek osonlashadi!", q: "Bitta shaxsiy blok ichida boshqa shaxsiy blokni chaqirish mumkinmi?", a: "Ha! Masalan, `Kvadrat_Chiz(tomon)` bloki ichida `Yurish_SM` va `Gyro_Buril` chaqiriladi." },
      { e: "🔧", h: "Bitta tuzatish — barcha joyda yangilanish", p: "Musobaqa kuni pol sirpanchiqroq bo'lib burilish 3° ko'proq o'tib ketyaptimi? Oddiy dasturda 20 ta burilishni qidirib tuzatasiz; `Gyro_Buril` bloki bor dasturda esa 10 soniyada bitta sonni o'zgartirasiz!", q: "Dasturchilar bunday kodni nima deb ataydi?", a: "Modulli va oson qo'llab-quvvatlanadigan (maintainable) kod." },
      { e: "🐍", h: "Python ga 1 qadam qoldi", p: "Siz `Yurish_SM(50, 40)` deb blok qo'yganingizda aslida funksiya chaqiryapsiz. 22-darsda buni Pythonda `yurish_sm(50, 40)` ko'rinishida yozganingizda hammasi sizga tanish tuyuladi!", q: "Parametr nomlarini `x, y` deb qo'ygan yaxshimi yoki `masofa_sm, tezlik` debmi?", a: "`masofa_sm, tezlik` — chunki 1 haftadan keyin ham kod o'qilishi tushunarli bo'ladi!" }
    ],
    prog: [
      { t: "Define Gyro_Buril(burchak)", b: ["v:📋 Define Gyro_Buril (burchak)", "s:Gyro = 0°", "b:↻ Aylanish", "o:⏳ Kutish: |Gyro| >= |burchak|", "b:■ Brake"] },
      { t: "Asosiy dastur (toza va qisqa!)", b: ["y:▶ Boshlanganda", "v:Yurish_SM (40, 50)", "v:Gyro_Buril (90)", "v:Yurish_SM (30, 50)", "v:Gyro_Buril (−90)"] }
    ],
    video: [["2X3c4V5b6N7", "EV3 Classroom: My Blocks (Shaxsiy bloklar yaratish)"], ["m498yX8d3lE", "Parametrli Gyro Turn My Block"]],
    yq: "EV3 Classroom My Blocks with inputs gyro turn tutorial",
    hw: ["`Kvadrat(tomon_sm)` nomli shaxsiy blok strukturasini daftaringizga chizing: u `Yurish_SM` va `Gyro_Buril` bloklaridan qanday foydalanadi?"]
  },
  {
    n: 18, mod: 3, t: "O'zgaruvchilar, chorrahalarni sanash va parallel oqimlar (Multitasking)",
    goal: "O'quvchilar EV3 xotirasida o'zgaruvchilar (`Variables`) yaratib chorrahalar va obyektlarni sanashni hamda bir nechta start bloklari orqali parallel vazifalarni (bir vaqtda yurish va manipulyatorni ko'tarish) xavfsiz bajarishni o'rganadi.",
    out: ["O'zgaruvchi yaratib, robot kesib o'tgan qora chorrahalar sonini ekranga jonli chiqarib boradi", "Kerakli N-chorrahaga yetganda chapga yoki o'ngga ko'cha burilishini amalga oshiradi", "Yurish va manipulyator harakatini parallel ishga tushirib vaqtni tejaydi (hamda motor ziddiyatidan saqlanadi)"],
    need: ["EV3 roboti (`3-port` Rang, `A-port` O'rta motor), to'rsimon chorrahali poligon («Shahar ko'chalari»)"],
    plan: [["6", "Hayotiy misol: Taksi haydovchisiga «3-chorrahadan o'ngga buriling» deyildi — robot chorrahalarni qanday eslab sanab boradi?"], ["10", "O'zgaruvchilar (`soni = 0`, `soni ni 1 ga oshirish`) va Parallel skriptlar oltin qoidasi (bitta motorni ikki joydan boshqarmaslik!)."], ["21", "Amaliy ish: «Aqlli taksi» — 3 ta chorrahani sanab o'tib, 3-ko'chaga burilish va yo'l-yo'lakay qo'lini ko'tarish."], ["4", "«Saralash» o'yini."], ["4", "Test va xulosa."]],
    tips: ["Parallel oqimlar bo'yicha eng muhim qoida: **Ikki parallel oqim hech qachon bitta motorni (`B+C`) bir vaqtda boshqarmasin!** Aks holda robot «ikkilanib» titraydi. To'g'ri taqsimot: 1-oqim g'ildiraklarni (`B+C`) yurgizadi, 2-oqim shu vaqtning o'zida manipulyatorni (`A`) ko'taradi yoki chiroq/tovush beradi — bu musobaqada 3–5 soniya vaqt yutadi!", "T-chorrahani o'tkazib yubormaslik uchun chiziqdan biroz tashqarida ikkinchi datchik ishlatish yoki ko'ndalang qora chiziq kengligini ushlashni tushuntiring."],
    pt: "Amaliy ish: «Shahar ko'chalari: 3-chorrahaga yetkazib berish»",
    steps: [
      "«Variables» bo'limidan `chorraha` nomli o'zgaruvchi yarating va dastur boshida `chorraha = 0` qilib o'rnating.",
      "Robotni asosiy yo'l bo'ylab oldinga yurgizing (`Gyro Straight` yoki `Move Straight 35%`).",
      "`chorraha = 3 bo'lguncha takrorlash` siklini oching.",
      "Sikl ichida: `3-port qaytgan nur < 35% bo'lguncha kutish` (qora chorraha chizig'iga uchradi!) → `chorraha ni 1 ga oshirish` → `Tovush: Bip` → `Ekranda chorraha qiymatini chiqarish` → `3-port nur > 55% bo'lguncha kutish` (chorrahadan to'liq o'tib oldi!).",
      "3-chorrahaga yetgach sikl tugaydi: robotni 5 sm oldinga chiqarib (g'ildirak o'qi chorraha markaziga tushishi uchun!), `Gyro_Buril(90)` bilan 3-ko'chaga buring!",
      "Ikkinchi `Dastur boshlanganda` blokini yoniga qo'shing: robot 1-qadamda yo'lga chiqishi bilan parallel ravishda `A-port` manipulyator yukni ko'tarib tayyorlab borsin!"
    ],
    extra: ["Ikkinchi o'zgaruvchi — `eng_qorongu` yarating: robot maydon bo'ylab 3 soniya yurganda uchragan eng kichik yorug'lik qiymatini avtomatik topib eslab qolsin (avto-kalibrlash asosi!).", "1-chorrahada yashil chiroq, 2-chorrahada to'q sariq, 3-chorrahada qizil chiroq yonadigan qiling."],
    ask: [
      ["Nima uchun chorrahada to'xtagach burilishdan oldin 5–6 sm oldinga yurish kerak?", "Chunki rang datchigi g'ildiraklardan oldinda turadi! Robot burilganda datchik yangi chiziq ustiga tushishi uchun g'ildirak o'qi chorraha ustiga kelishi shart."],
      ["Dastur boshida `chorraha = 0` blokini qo'yish unutilsa nima bo'lishi mumkin?", "Oldingi ishga tushirishdan qolgan qiymat aralashib yoki boshlang'ich sanoq buzilib ketishi mumkin."],
      ["Parallel oqimda qachon xatolik (konflikt) kelib chiqadi?", "Ikkita parallel skript bir vaqtning o'zida aynan bitta motorga (`B+C`) turli buyruq berganda."],
      ["Musobaqada parallel oqim nima foyda beradi?", "Robot to'xtab manipulyatorni tushirib vaqt yo'qotmaydi — ketayotib yo'l-yo'lakay qo'lini keyingi vazifaga rostlab boradi!"]
    ],
    quiz: [
      ["Dastur ishlashi davomida son yoki matnni xotirada saqlab, o'zgartirib boruvchi quti nima deyiladi?", "O'zgaruvchi (Variable)", "Shtift (Pin)", "Reduktor"],
      ["`chorraha ni 1 ga oshirish` bloki 4 marta ishlasa (`boshida 0`), yakuniy qiymat necha bo'ladi?", "4", "1", "0"],
      ["Qaysi parallel harakat TO'G'RI va xavfsiz?", "1-oqim `B+C` g'ildiraklarni yurgizadi, 2-oqim `A` manipulyatorni ko'taradi", "1-oqim `B+C` ni oldinga, 2-oqim `B+C` ni orqaga tortadi", "Ikkala oqim ham `B` motorni har xil tezlikda buradi"],
      ["Chorrahadan keyin `nur > 55% (oqqa chiqishni kutish)` qo'yilmasa nima sodir bo'ladi?", "Robot bitta qora chiziq ustida turib `chorraha` ni bir zumda 3 gacha sanab yuboradi", "Robot umuman sanamaydi", "G'ildirak to'xtab qoladi"],
      ["G'ildirak o'qi va oldingi rang datchigi orasidagi masofa qachon hisobga olinadi?", "Chorraha ustida burilganda datchik yangi chiziqqa aniq tushishi uchun", "Batareya quvvatlaganda", "Tovush chalganda"]
    ],
    game: {
      type: "sort",
      title: "Xavfsiz parallel oqimmi yoki Konfliktmi?",
      desc: "Ikki parallel skript bir-biriga xalaqit beradimi yo'qmi aniqlang:",
      cats: ["Xavfsiz parallel ishlash ✅", "Motor/resurs ziddiyati (Konflikt) ❌"],
      items: [
        ["1-oqim: B+C yurish · 2-oqim: A motor yukni ko'tarish", 0],
        ["1-oqim: B+C to'g'ri yurish · 2-oqim: B+C o'ngga burilish", 1],
        ["1-oqim: Chiziq bo'ylab yurish · 2-oqim: Chiroq va sirena chalish", 0],
        ["1-oqim: A motorni yopish · 2-oqim: A motorni ochish", 1],
        ["1-oqim: Gyro Straight · 2-oqim: Ekranda vaqtni ko'rsatib borish", 0],
        ["Ikkala oqim ham bir paytda Giroskopni tinmay 0 ga qaytarishi", 1]
      ]
    },
    topic: [
      { e: "📦", h: "O'zgaruvchi — robotning operativ xotirasi", p: "Datchik faqat «hozir» nimani ko'rayotganini aytadi, 2 soniya oldin nechta chiziqdan o'tganini eslamaydi. O'zgaruvchi esa robotning daftaridir: har chorrahada u daftarga bitta tayoqcha chizib qo'yadi!", q: "O'yinlarda o'zgaruvchiga nimalar misol bo'ladi?", a: "Ochko (Score), Jonlar soni (Lives) va Taymer!" },
      { e: "⚡", h: "Multitasking — soniyalar hal qiladigan bahsda", p: "WRO va FLL da ikki jamoa bir xil 100 ball to'plasa, g'olib **vaqt** bo'yicha aniqlanadi! Har safar to'xtab qo'l tushirishga 2 soniyadan ketsa, 5 ta vazifada 10 soniya yutqazasiz. Yurib ketayotib manipulyatorni tayyorlash — chempionlar uslubidir.", q: "Odam hayotdan qanday parallel harakatga misol keltira olasiz?", a: "Yurib ketayotib sumkadan kalitni chiqarib tayyorlab borish!" },
      { e: "📐", h: "Robot geometriyasi: Datchik ofseti (Offset)", p: "Rang datchigi odatda g'ildirak o'qidan 6–8 sm oldinda joylashadi. Datchik chorrahani ko'rgan zahoti robot joyida 90° burilsa, u chorrahadan oldinroqda burilib qoladi! Shuning uchun doim `Oldinga datchik_masofasi sm` yurib, keyin burilinadi.", q: "Robotning o'zida bu masofani qanday o'lchaymiz?", a: "G'ildirak markazi o'qidan rang datchigi oynasigacha chizg'ich qo'yib o'lchaymiz." }
    ],
    prog: [
      { t: "1-oqim: 3-chorrahani topib burilish", b: ["y:▶ Boshlanganda", "v:chorraha = 0", "b:↑ Yurish 35%", "o:🔁 chorraha = 3 gacha", "o:⏳ 3-port < 35%", "v:chorraha + 1", "o:⏳ 3-port > 55%", "v:Yurish_SM(6, 30)", "v:Gyro_Buril(90)"] },
      { t: "2-oqim (Parallel): Manipulyatorni tayyorlash", b: ["y:▶ Boshlanganda", "g:A motor ↑ 90° (tayyorlash)", "p:💡 Yashil chiroq"] }
    ],
    video: [["4V5b6N7m8K9", "EV3 O'zgaruvchilar va Chorrahalarni sanash"], ["2X3c4V5b6N7", "EV3 Parallel dasturlash (Multitasking)"]],
    yq: "EV3 Classroom line counting intersections variables multitasking",
    hw: ["To'rsimon shahar xaritasida `(0,0)` nuqtadan **2-ko'cha, 3-uy** kesishmasiga borish algoritmini `chorraha` o'zgaruvchisi bilan yozib keling."]
  },
  {
    n: 19, mod: 3, t: "Murakkab trassa va keskin burilishlar: PD-boshqaruv sirlari",
    goal: "O'quvchilar chapga va o'ngga keskin (90° ga yaqin) burilishlari bor murakkab musobaqa trassasidan chiziqni yo'qotmay o'tish hamda Proporsional-Differensial (PD) regulyator g'oyasi bilan tanishadi.",
    out: ["3D Simulyatorning «Chiziq: murakkab trassa» maydonida barcha 4 nazorat nuqtasidan o'tib startga qaytadi", "Keskin o'ng va chap burilishlarda tezlik va $K_p$ nisbatini barqarorlashtiradi", "`eski_xato` o'zgaruvchisi orqali Differensial («D» — tormozlovchi) had qanday chayqalishni so'ndirishini tushunadi"],
    need: ["3D Robot Simulyatori (`Chiziq: murakkab trassa` maydoni) hamda EV3 roboti va egri-bugri trassa"],
    plan: [["6", "Sinov: 15-darsdagi oddiy aylana dasturimizni «Murakkab trassa»ga qo'yamiz — o'tkir burilishda nima bo'ldi?"], ["10", "Muammoni yechish: 1) Quvvat va $K_p$ balansi; 2) PD-regulyator g'oyasi (`rul = Kp * xato + Kd * (xato - eski_xato)`)."], ["21", "Amaliyot: «Murakkab trassa»ni zabt etish va vaqt poygasi!"], ["4", "«Tartibga sol» o'yini."], ["4", "Natijalar tahlili va test."]],
    tips: ["3D Simulyatorning **«Chiziq: murakkab trassa»** maydoni o'quvchiga haqiqiy muhandislik hissini beradi: oddiy aylanada `Quvvat = 45%, Kp = 1.0` a'lo ishlagan bo'lsa, murakkab trassadagi o'tkir zig-zag burchakda robot chiziqdan uchib chiqib ketadi!", "Yechim sifatida avval quvvatni `28–32%` ga tushirib, $K_p$ ni `1.4–1.6` ga ko'tarishni ko'rsating; ilg'or o'quvchilarga esa `Kd` (differensial) qo'shib tezlikni yana `40%` gacha oshirishni o'rgating!"],
    pt: "Amaliy ish: «Murakkab trassa chempioni»",
    steps: [
      "3D Robot Simulyatorini oching va **«Chiziq: murakkab trassa»** maydonini tanlang.",
      "Avval 15-darsdagi dasturingizni (`Quvvat 40%, Kp = 1.2`) ishga tushirib, robot aynan qaysi burilishda chiziqni yo'qotishini kuzating.",
      "**1-bosqich (P-sozlash):** Quvvatni `30%` ga tushiring va $K_p$ koeffitsientini `1.4` ga oshiring — robot barcha o'tkir burilishlardan o'tib, 4 ta nuqtani bosib marraga yetganini tekshiring!",
      "**2-bosqich (PD-regulyator — yuqori pilotaj!):** Ikki o'zgaruvchi oching: `xato` va `eski_xato = 0`.",
      "Sikl ichida: `xato = 50 - (3-port nur)` → `rul = (xato × 1.4) + ((xato - eski_xato) × 3.0)` → `Rul bilan yurish (rul, quvvat 38%)` → `eski_xato = xato`!",
      "PD-regulyator bilan robot chayqalishi qanday kamayganini va tezlik oshganini solishtiring!"
    ],
    extra: ["Burilishda avtomatik sekinlashuvchi «aqlli gaz»: `quvvat = 45 - |xato| * 0.4` formulasini sinang — to'g'ri yo'lda 45% tez uchadi, xato kattalashganda (burilishda) o'zi sekinlashadi!", "Haqiqiy EV3 poligonida ham PD-regulyatorni sinab ko'ring."],
    ask: [
      ["Nima uchun silliq ovalda ishlagan yuqori tezlik o'tkir burchakli trassada ishlamay qoldi?", "Robot inersiya bilan burilishga ulgurmay, datchik qora chiziq ustidan butunlay oq maydonga o'tib ketadi."],
      ["PD-regulyatordagi `xato - eski_xato` ayirmasi fizik jihatdan nimani bildiradi?", "Xatoning o'zgarish tezligini: xato kattalashyaptimi (chiziqdan qochyapti) yoki kichrayyaptimi (chiziqqa qaytyapti)."],
      ["«Aqlli gaz» (`quvvat = 45 - |xato| * 0.4`) qanday ishlaydi?", "Haqiqiy poyga haydovchisi kabi: to'g'ri yo'lda (`xato = 0`) tezlik maksimal (`45%`), keskin burilishda (`|xato| = 40`) tezlik `29%` ga o'zi tushadi!"],
      ["Sikl oxirida `eski_xato = xato` yozish esdan chiqsa nima bo'ladi?", "`eski_xato` doim 0 ligicha qolib, D-qism oddiy P-qismga aylanib qoladi."]
    ],
    quiz: [
      ["Keskin burilishda robot chiziqning tashqi tomoniga chiqib ketaversa birinchi nima qilinadi?", "Yurish quvvati pasaytiriladi va $K_p$ biroz oshiriladi", "Quvvat 100% ga ko'tariladi", "Rang datchigi uzib qo'yiladi"],
      ["PD-regulyatordagi «D» (Differensial) qismining asosiy foydasi nima?", "Chayqalishni (tebranishni) so'ndiradi va kattaroq tezlikda barqarorlik beradi", "Tovush balandligini oshiradi", "Batareyani quvvatlaydi"],
      ["Siklning har aylanishida `eski_xato` qayerda yangilanishi kerak?", "Rul hisoblab berilgandan keyin, siklning eng oxirida (`eski_xato = xato`)", "Faqat dastur boshida bir marta", "Dastur tugagandan keyin"],
      ["`quvvat = 50 - |xato| * 0.5` formulasida `xato = -30` bo'lsa, quvvat nechaga teng bo'ladi?", "35% (chunki |-30| = 30, 50 - 15 = 35)", "65%", "0%"],
      ["3D Simulyatorning «Murakkab trassa» maydonida vazifa bajarilgan deb hisoblanishi uchun nima kerak?", "4 ta nazorat nuqtasidan tartib bilan o'tib, 120 soniya ichida STARTga qaytish", "Devor ustiga chiqish", "Joyida 360° aylanish"]
    ],
    game: {
      type: "order",
      title: "PD-Regulyator sikli tartibi",
      desc: "Har bir sikl qadamini to'g'ri hisoblash tartibiga qo'ying:",
      steps: [
        "Dastur boshida eski_xato = 0 deb e'lon qilish",
        "Doimo takrorlash sikliga kirish",
        "Joriy xatoni hisoblash: xato = 50 − yorug'lik",
        "Rulni hisoblash: Kp × xato + Kd × (xato − eski_xato)",
        "Motorlarga hisoblangan Rul va Quvvatni berish",
        "Keyingi qadam uchun eslab qolish: eski_xato = xato"
      ]
    },
    topic: [
      { e: "🧠", h: "P va PD farqi — oddiy misolda", p: "P-regulyator faqat «hozir qayerdaman?» deb qaraydi, shuning uchun chiziqqa katta tezlikda qaytib, narigi tomonga ham o'tib ketib chayqaladi. PD-regulyator esa «hozir qayerdaman va qanchalik tez yaqinlashyapman?» deb qaraydi — chiziqqa yetay deganda rulni oldindan to'g'rilab, tebranishni kesadi!", q: "Avtomobil amortizatori (prujina yonidagi silindr) qaysi qismga o'xshaydi?", a: "Prujina — bu P (qaytaruvchi kuch), amortizator esa — D (tebranishni so'ndiruvchi kuch)!" },
      { e: "🏎", h: "Formula-1 poyga trayektoriyasi va tezlik profili", p: "Hech bir poygachi to'g'ri yo'lda ham, shpilka (180°) burilishda ham bir xil tezlikda yurmaydi. Tezlikni xatoga qarab dinamik o'zgartirish trassa vaqtini 20–30% ga qisqartiradi!", q: "Minimal tezlik 15% dan pastga tushib ketmasligi uchun nima qilinadi?", a: "Ko'paytuvchini mo'tadil tanlaymiz (masalan, `45 - |xato| * 0.4`, maksimal xato 50 da ham quvvat `25%` qoladi)." },
      { e: "📊", h: "Sozlash (Tuning) algoritmi", p: "Muhandislar avval `Kd = 0` qilib yaxshi ishlaydigan `Kp` ni topadi, keyin `Kd` ni kichik sondan (`1.0, 2.0, 3.0...`) sekin oshirib chayqalish yo'qolgan nuqtani belgilaydi.", q: "Agar `Kd` haddan tashqari katta (`50`) berib yuborilsa nima bo'ladi?", a: "Datchikning kichik shovqiniga ham motor keskin siltanib titray boshlaydi." }
    ],
    prog: [
      { t: "PD chiziq regulyatori", b: ["y:▶ Boshlanganda", "v:eski = 0", "o:♾ Doimo takrorlash", "r:xato = 50 − nur", "r:rul = 1.4×xato + 3×(xato−eski)", "b:↑ Rul (rul) · 38%", "v:eski = xato"] }
    ],
    video: [["6C7v8B9n0M1", "EV3 PD va PID chiziq bo'ylab yurish sirlari"], ["1Z2x3C4v5B6", "Murakkab trassada tezlikni oshirish"]],
    yq: "EV3 PD PID line follower tutorial tuning",
    hw: ["3D Simulyatorda «Chiziq: murakkab trassa» maydonida P va PD regulyatorlaringizning eng yaxshi vaqtlarini solishtirib yozib keling."]
  },
  {
    n: 20, mod: 3, t: "WRO (World Robot Olympiad) uslubida: Rangli markerlarni aniqlash va saralash",
    goal: "O'quvchilar xalqaro WRO (Jahon Robototexnika Olimpiadasi) qoidalari bilan tanishib, chiziq bo'ylab yurish davomida rangli belgilarni o'qish va berilgan maqsadli rangda (qizil markerda) aniq to'xtash topshirig'ini bajaradi.",
    out: ["WRO musobaqasi tartibi (noma'lum «qur'a rangi», 25×25×25 sm o'lcham, avtonomlik) ni tushuntiradi", "3D Simulyatorning «Rangni topish (WRO uslubida)» maydonini muvaffaqiyatli yechadi", "`… gacha takrorlash` (`Repeat Until`) sikli bilan chiziq kuzatish va rang tekshirishni uyg'unlashtiradi"],
    need: ["3D Robot Simulyatori (`Rangni topish (WRO uslubida)` maydoni) hamda EV3 roboti va rangli kartochkalar"],
    plan: [["6", "WRO musobaqasi haqida hikoya: O'zbekiston terma jamoasi va har raund oldidan o'zgaradigan «Surprise Rule / Qur'a elementi»!"], ["10", "Masala tahlili: Chiziq chetida sariq, yashil, ko'k va qizil markerlar bor — qanday qilib sariq/yashil/ko'kdan o'tib ketib, aynan qizilda to'xtaymiz?"], ["21", "Amaliyot: 3D Simulyatorda «Rangni topish» maydoni va haqiqiy EV3 da rang saralash missiyasi."], ["4", "«Saralash» o'yini."], ["4", "WRO taktikasi muhokamasi va test."]],
    tips: ["3D Simulyatorning **«Rangni topish (WRO uslubida)»** maydoniga e'tibor qarating: rang belgilari qora chiziqning o'ng chetiga yopishgan! Robot chiziq chetidan proporsional yurib ketayotganda rang datchigi sariq, yashil, ko'k ustidan o'tadi va **qizil** rangga yetganda `rang sensori = qizil` sharti rost bo'lib sikldan chiqadi!", "Haqiqiy EV3 da bitta datchik ham `Reflected Light`, ham `Color` rejimiga tez almashsa biroz miltillashi mumkin; ikkita rang datchigi bo'lsa — bittasi chiziqni (`3-port`), ikkinchisi yon markerlarni (`1-port`) o'qiydi!"],
    pt: "Amaliy ish: «WRO Missiyasi: Qizil zonada aniq to'xtash»",
    steps: [
      "3D Robot Simulyatorini oching va **«Musobaqa: rangni topish (WRO uslubida)»** maydonini tanlang.",
      "Maydonni ko'zdan kechiring: chiziq yonida ketma-ket sariq, yashil, ko'k va qizil zonalar joylashgan.",
      "`Doimo takrorlash` o'rniga **`… gacha takrorlash` (`Repeat Until`)** blokini oling!",
      "Sikl shartiga `3-port rang sensori = qizil rang` blokini ulang.",
      "Sikl ichiga chiziq bo'ylab proporsional yurish blokini qo'ying: `Rul = (50 - 3-port yorug'lik) × 1.0, Quvvat = 30%` (sariq va ko'k belgilarda sakrab ketmaslik uchun mo'tadil quvvat!).",
      "Sikldan keyingi qatorga `Motorlarni to'xtatish`, `Ekran: QIZIL TOPILDI!` va `1.5 soniya kutish` bloklarini ulang — vazifa 1 soniya qizilda turishni talab qiladi!",
      "▶ Ishga tushirib, avtomatik tekshiruvdan yashil tasdiq (`✓ Topshiriq bajarildi`) oling!"
    ],
    extra: ["Topshiriqni boyiting: startda qaysi rangda to'xtash kerakligini `nishon_rang` o'zgaruvchisida bering (`ko'k` yoki `yashil`) — haqiqiy WRO qur'asi kabi!", "Har bir o'tilgan rang belgisini robot ekranga yozib va turli balandlikda «bip» chalib ketsin."],
    ask: [
      ["WRO qisqartmasi qaysi xalqaro musobaqani bildiradi?", "World Robot Olympiad — Jahon Robototexnika Olimpiadasi (85+ davlat qatnashadi)."],
      ["WRO start qoidasiga ko'ra robotning maksimal gabarit o'lchami qanday bo'lishi shart?", "`250 × 250 × 250 mm` (`25 × 25 × 25 sm`) kub ichiga barcha simlari bilan sig'ishi shart."],
      ["Nima uchun bu topshiriqda `Doimo takrorlash` emas, `… gacha takrorlash` (`Repeat Until`) ishlatildi?", "Chunki qizil rang ko'ringanda sikl to'xtab, dastur keyingi `Motorlarni to'xtatish` buyrug'iga o'tishi kerak."],
      ["Haqiqiy WRO robotlarida nima uchun ko'pincha 2 yoki 3 ta rang datchigi qo'yiladi?", "Bittasi yoki ikkitasi faqat qora chiziqni ushlaydi, alohida datchik esa yon tomondagi rangli kubik va markerlarni xatosiz o'qiydi!"]
    ],
    quiz: [
      ["WRO RoboMission musobaqasida robotning ruxsat etilgan maksimal start o'lchami qancha?", "25 × 25 × 25 sm", "1 × 1 × 1 metr", "Cheklov yo'q"],
      ["`rang = qizil bo'lguncha takrorlash` siklidan so'ng `Motorlarni to'xtatish` bloki qo'yilmasa nima bo'ladi?", "Motorlar oxirgi tezlikda aylanishda davom etib yoki sirpanib qizil zonadan o'tib ketishi mumkin", "Robot orqaga uchadi", "Rang o'zgarib qoladi"],
      ["WRO da jamoaga uydan tayyor yig'ilgan robot olib kelish qoidasi qanday (klassik qoidada)?", "Robot qismlarga ajratilgan holda olib kelinib, karantin vaqtida jamoaning o'zi noldan yig'adi!", "Do'kondan tayyor robot olib kiriladi", "Ustoz yig'ib beradi"],
      ["Rang datchigi sariq belgi ustidan o'tayotganda nima uchun `yorug'lik` qiymati oqqa yaqin chiqadi?", "Sariq rang ham qizil nurni yaxshi qaytargani uchun (~70–85%)", "Datchik buzilgani uchun", "Sariq qoraga teng bo'lgani uchun"],
      ["Musobaqada start tugmasi bosilgandan keyin ishtirokchi robotni qo'li bilan to'g'rilab yuborsa nima bo'ladi?", "Urinish bekor qilinadi yoki jarima qo'llaniladi (avtonomlik qoidasi buzildi)", "Qo'shimcha 50 ball beriladi", "Vaqt orqaga qaytadi"]
    ],
    game: {
      type: "sort",
      title: "WRO qoidalariga to'g'ri keladimi?",
      desc: "Harakat musobaqa reglamentiga mos yoki taqiqlanganini aniqlang:",
      cats: ["Ruxsat etilgan (Qonuniy) ✅", "Qoida buzilishi (Taqiqlangan) ❌"],
      items: [
        ["Robot o'lchami 24 × 23 × 22 sm bo'lishi", 0],
        ["Robot ketayotganda telefon orqali Bluetooth pultda burish", 1],
        ["Rang datchigi orqali qizil kubikni o'zi topib saralashi", 0],
        ["Simlar trubkadek chiqib 28 sm ga cho'zilib turishi", 1],
        ["Startdan keyin 25 sm dan kattaroq bo'lib ochiladigan mexanizm (ba'zi mavsum qoidasida)", 0],
        ["Chiziqdan chiqib ketgan robotni barmoq bilan sekin turtib qo'yish", 1]
      ]
    },
    topic: [
      { e: "🌍", h: "WRO — Jahon Robototexnika Olimpiadasi", p: "2004-yildan beri o'tkaziladigan eng nufuzli maktab olimpiadalaridan biri. Har yili yangi global mavzu (Ekologiya, Aqlli shaharlar, Kosmos, Suv resurslari) e'lon qilinadi va maydonda rangli LEGO kubiklarni kerakli zonalarga avtonom tashish talab etiladi.", q: "WRO ning eng qiziqarli qoidasi — «Surprise Rule» nima?", a: "Musobaqa kuni ertalab hakamlar qo'shimcha kutilmagan shart e'lon qiladi — ustoz yordamisiz faqat o'quvchining o'zi kodni o'zgartira olishi tekshiriladi!" },
      { e: "🎨", h: "Rang o'qishda «Yolg'on rang» (False positive) muammosi", p: "Qora chiziq va oq pol chegarasida datchik ba'zan o'tish paytida bir lahza «yashil» yoki «ko'k» deb o'ylab qolishi mumkin! Buning oldini olish uchun musobaqachilar rangni 2 marta ketma-ket `0.05 s` oralig'ida tekshirib tasdiqlaydi.", q: "Qizil rang nega eng kam adashadigan rang hisoblanadi?", a: "Qora-oq chegarasida kulrang hosil bo'ladi, to'yingan qizil spektr esa undan keskin farq qiladi." },
      { e: "⏱", h: "Aniq to'xtash san'ati", p: "Vazifa «qizil belgida 1 soniya turing» desa, katta tezlikda (80%) kelgan robot to'xtaguncha qizil belgidan o'tib ketib qoladi! Shuning uchun markerli uchastkada `30–35%` aniqlik tezligida yuriladi.", q: "Simulyatorda bu topshiriq necha soniyada bajariladi?", a: "Taxminan 12–15 soniyada!" }
    ],
    prog: [
      { t: "WRO Rangni topish dasturi", b: ["y:▶ Boshlanganda", "o:🔁 (3-port rang = QIZIL) gacha", "r:xato = 50 − (3-port nur)", "b:↑ Rul (xato × 1.0) · 30%", "b:■ Motorlarni to'xtatish", "p:🖥 QIZIL TOPILDI!", "o:⏳ Kutish 1.5 s"] }
    ],
    video: [["8N9b0V1c2X3", "WRO RoboMission musobaqasi va rang saralash strategiyasi"], ["7M8n9B0v1C2", "EV3 Color Sensor WRO sirlari"]],
    yq: "WRO World Robot Olympiad EV3 color sorting mission",
    hw: ["3D Simulyatorning «Rangni topish (WRO uslubida)» maydonini 13 soniyadan tezroq natija bilan yakunlang."]
  },
  {
    n: 21, mod: 3, t: "FLL (FIRST LEGO League) uslubida: Yuk tashish va marshrut rejalashtirish",
    goal: "O'quvchilar FLL Challenge musobaqasi falsafasi, BAZA (Launch Area) qoidalari, passiv buldozer-qopqon mexanizmi va bir necha reysli (multi-run) yuk tashish strategiyasini o'zlashtiradi.",
    out: ["FLL va WRO musobaqalarining asosiy farqlarini (2.5 daqiqalik Robot Game, BAZAda nasadka almashtirish, jamoaviy loyiha) tushuntiradi", "3D Simulyatorning «Yuk tashish (FLL uslubida)» maydonida barcha 3 ta to'q sariq yukni ko'k BAZAga 120 soniya ichida olib keladi", "Qog'ozda optimal marshrut chizib, ortiqcha qadamlarni qisqartiradi"],
    need: ["3D Robot Simulyatori (`Yuk tashish (FLL uslubida)` maydoni) hamda EV3 roboti, П-simon buldozer ramkasi va 3 ta kubik"],
    plan: [["6", "FLL Challenge dunyosi: Robot o'yini (Robot Game, 150 soniya), Innovatsion loyiha va Asosiy qadriyatlar (Gracious Professionalism)."], ["10", "Strategiya doskada: 3 ta yukni bitta-bitta bazaga tashib qaytgan tezmi yoki ketma-ket optimal yo'l bilanmi? Namuna dastur nega faqat 1 ta yukni olib keladi?"], ["21", "Amaliyot: 3D Simulyatorda barcha 3 ta yukni BAZAga kiritish va haqiqiy EV3 da buldozer ramkasi bilan yuk yig'ish!"], ["4", "«Tartibga sol» o'yini."], ["4", "Eng tez strategiya muhokamasi va test."]],
    tips: ["3D Simulyatorning **«Musobaqa: yuk tashish (FLL uslubida)»** maydonidagi «Namuna dastur» tugmasini bosib ko'rsating: u faqat o'rtadagi 1-yukni bazaga kiritadi (`1/3 yuk`)! Qolgan 2 ta yukni olib kelishni o'quvchilarning o'zi koordinata va giroskop burchaklarini rejalashtirib davom ettiradi!", "Yukni ko'k BAZAga itarib kiritgach, keyingi yukka burilishdan oldin **albatta 15–20 sm orqaga chekinish** kerakligini eslating — aks holda burilayotgan robot bazadagi yukni yana turtib tashqariga chiqarib yuboradi!"],
    pt: "Amaliy ish: «FLL Logistika ustasi: 3 ta yukni BAZAga yig'ish»",
    steps: [
      "3D Robot Simulyatorini oching va **«Musobaqa: yuk tashish (FLL uslubida)»** maydonini tanlang.",
      "«Namuna dastur»ni ochib birinchi yuk qanday olib borilganini tahlil qiling (oldinga yurish → giroskop burilishi → yukni ko'k BAZAga itarish).",
      "Qog'ozga maydon eskizini chizing: ko'k BAZA chapda, 3 ta to'q sariq yuk maydonning turli nuqtalarida joylashgan.",
      "1-yuk BAZAga kirgach: `Orqaga 1.5 soniya chekinish` → `Giroskop bilan yuqoridagi 2-yukka burilish` → `2-yuk orqasiga o'tib, uni BAZA tomonga itarish` zanjirini tuzing.",
      "Xuddi shu usulda 2-yukdan keyin orqaga chekinib, pastdagi 3-yukni ham ko'k BAZA ichiga itarib kiriting!",
      "Haqiqiy EV3 robotingiz oldiga Technic balkalardan П-simon keng «buldozer qopqoni» (passiv ushlagich) taqing — yuk qopqon ichidan yon tomonga sirpanib chiqib ketmasin!"
    ],
    extra: ["2 ta yukni BAZAga alohida emas, bir yo'la yig'ib («poezd» qilib) bitta reysda olib kiradigan super-optimal marshrut o'ylab toping!", "3D Simulyatorda vaqtni 60 soniyadan kamaytirishga urinib ko'ring."],
    ask: [
      ["FLL musobaqasida «Robot Game» raundi qancha vaqt davom etadi?", "Roppa-rosa 2.5 daqiqa (150 soniya)."],
      ["Nima uchun FLL da BAZA (Home / Launch Area) alohida ahamiyatga ega?", "Faqat BAZA ichidagina ishtirokchilar robotga qo'l tekkizishi, nasadkalarni almashtirishi va keyingi dasturni ishga tushirishi mumkin!"],
      ["Tekis balka bilan yuk itarishdan ko'ra П-simon (ikki yoni devorli) kurak nimasi bilan ustun?", "Tekis balkadan yuk burilishda yon tomonga sirpanib tushib qoladi; П-simon qopqon esa yukni o'rtada mahkam ushlab boradi."],
      ["Yukni BAZA chizig'iga kiritgach nega darhol joyida burilish xavfli?", "Robot tanasi burilayotib hozirgina kiritilgan yukni BAZA tashqarisiga urib chiqarib yuborishi mumkin."]
    ],
    quiz: [
      ["FIRST LEGO League (FLL) musobaqasida robotga qayerda qo'l tekkizib nasadka almashtirishga ruxsat beriladi?", "Faqat BAZA (Home / Launch) zonasida", "Maydonning istalgan joyida", "Umuman ruxsat berilmaydi"],
      ["Motorsiz, faqat o'z shakli bilan yukni itaradigan yoki ilib oladigan moslama nima deyiladi?", "Passiv nasadka (Passive attachment)", "Aktiv servomotor", "Ultratovush sensori"],
      ["FLL Challenge da faqat robot o'yini emas, yana qaysi muhim yo'nalishlar baholanadi?", "Innovatsion ilmiy loyiha, Robot dizayni va Jamoaviy qadriyatlar (Core Values)", "Faqat yugurish tezligi", "Rasm chizish"],
      ["Yukni BAZAga kiritgandan keyingi eng to'g'ri birinchi harakat qaysi?", "Yukka tegmasdan to'g'ri orqaga chekinish", "Joyida 360° aylanish", "Oldinga gaz bosish"],
      ["3 ta vazifani bir yo'la bitta chiqishda (reysda) bajarish musobaqada nima beradi?", "Bazaga qaytib kelish vaqtini tejab, ko'proq missiyaga ulgurish imkonini beradi", "Ballni kamaytiradi", "Giroskopni o'chiradi"]
    ],
    game: {
      type: "order",
      title: "FLL Missiya rejalashtirish bosqichlari",
      desc: "Musobaqa jamoasining to'g'ri ishlash tartibini belgilang:",
      steps: [
        "Maydon qoidalari va har bir yuk uchun beriladigan ballarni o'rganish",
        "Qog'ozda eng qisqa va ishonchli marshrut chizmasini (strategiya) tuzish",
        "Yuk sirpanib ketmaydigan П-simon qopqon-nasadkani yig'ish",
        "Giroskop va enkoder bilan har bir yuk uchun harakat kodini yozish",
        "10 marta ketma-ket sinov o'tkazib, kamida 8–9 tasida barqaror ishlashiga erishish"
      ]
    },
    topic: [
      { e: "🏅", h: "FLL va «Gracious Professionalism»", p: "FIRST asoschisi Din Keymen ajoyib tamoyil kiritgan: **«Olijanob professionallik»** — raqib jamoaning detali sinib qolsa ham unga zaxira detal berib yordam berish, lekin maydonda halol va eng kuchli muhandislik bilan bellashish!", q: "O'zbekistonda ham FLL va WRO musobaqalari o'tkaziladimi?", a: "Ha, har yili respublika bosqichlari o'tkazilib, g'olib o'quvchilar jahon finaliga yo'llanma oladi!" },
      { e: "📐", h: "Devor bo'ylab tekislanish (Wall Squaring)", p: "Uzoq masofadan keyin giroskop ham 1–2° xato qilishi mumkin. FLL ustalarining hiylasi: maydon chetidagi yog'och bortga robotning tekis orqa tomoni bilan 0.8 soniya sekin tirab bosish — robot chizg'ich qo'ygandek 100% to'g'rilanib oladi!", q: "Buning uchun robotning orqa tomoni qanday qurilgan bo'lishi kerak?", a: "Hech narsa bo'rtib chiqmagan, silliq va g'ildirak o'qiga parallel tekis balka bo'lishi kerak!" },
      { e: "📊", h: "Barqarorlik > Tasodifiy rekord", p: "10 urinishdan 1 marta ishlaydigan «omadli» dastur musobaqada pand beradi. 10 tadan 9 marta barqaror ishlaydigan sal sekinroq dastur esa deyarli doim sovrinli o'rin oladi!", q: "Barqarorlikni oshirish uchun startda robotni qanday joylashtiramiz?", a: "BAZA burchagidagi chiziqlarga yoki maxsus LEGO shablon-chizg'ichga (jig) taqab, har safar bir xil millimetrda qo'yamiz!" }
    ],
    prog: [
      { t: "Yukni BAZAga kiritish va keyingi yukka o'tish", b: ["y:▶ Boshlanganda", "v:Yukka_Bor (1-yuk)", "b:↑ BAZAga itarish", "b:↓ Orqaga chekinish", "v:Gyro_Buril (2-yukka)", "v:Yukka_Bor (2-yuk)"] }
    ],
    video: [["0V1c2X3z4A5", "FLL Robot Game strategiyasi va nasadkalar"], ["8N9b0V1c2X3", "Maydon bo'ylab aniq navigatsiya usullari"]],
    yq: "FIRST LEGO League EV3 robot game strategy attachments",
    hw: ["3D Simulyatorning «Yuk tashish (FLL uslubida)» maydonida 3 ta yukning barchasini ko'k BAZAga kiritib topshiriqni yakunlang."]
  },
  {
    n: 22, mod: 3, t: "Bloklardan matnli kodga: EV3 MicroPython (Pybricks) va Simulyatorda Python",
    goal: "O'quvchilar vizual bloklar ortida qanday matnli Python kodi yotganini ko'rib, Pybricks (EV3 MicroPython) va 3D Simulyatorning Python muharririda birinchi matnli robot dasturlarini (`Robot`, `ColorSensor`, `GyroSensor`, `while`, `def`) yozadi.",
    out: ["3D Simulyatorning «Ikkalasi» va «Python muharriri» rejimlarida bloklar va Python kodini qiyoslaydi", "Python tilida motor va sensor obyektlarini (`Port.B`, `Port.S3`, `Port.S4`) e'lon qiladi", "Proporsional chiziq kuzatuvchi va kvadrat chizuvchi dasturni matnli Python kodida yozib ishga tushiradi"],
    need: ["Kompyuterlar va 3D Robot Simulyatori (hamda ixtiyoriy ravishda MicroSD kartali EV3 + VS Code Pybricks)"],
    plan: [["6", "Ko'prik: Nima uchun 8-sinf va katta olimpiadalarda bloklardan Python tiliga o'tiladi? Kod yozish aslida blok terishdan tezroq!"], ["10", "3D Simulyatorda «Ikkalasi» (Bloklar + Python) yorlig'i: `from robot import *`, chekinish (indentation, 4 probel) va `while True:`."], ["21", "Amaliyot: «✎ Python muharriri»da kvadrat chizish (`for i in range(4):`) va P-regulyatorni qo'lda yozib sinash!"], ["4", "«Juftini top» o'yini: Blok ↔ Python qatori."], ["4", "Xatolarni o'qish va test."]],
    tips: ["3D Simulyatorimizning eng kuchli quroli aynan shu darsda ochiladi! Tepadan **«Ikkalasi»** tugmasini bostiring: o'quvchi tepada blokni o'zgartirsa, pastdagi Python kodi jonli o'zgaradi! Keyin **«✎ Python muharriri»** ga o'tib `Bloklardan olish` tugmasini bosadi va kodni o'zi tahrirlaydi!", "Python dagi #1 sintaksis qoidasini ta'kidlang: `for` va `while` qatorlari oxirida **ikki nuqta (`:`)** bo'lishi va ichidagi buyruqlar **4 ta bo'sh joy (Tab)** bilan o'ngga surilib yozilishi shart! Simulyatorimiz xato bo'lsa qator raqamini o'zbekcha ko'rsatadi!"],
    pt: "Amaliy ish: «Birinchi Python Robot Dasturim»",
    steps: [
      "3D Robot Simulyatorini oching, «Chiziq: oddiy aylana» maydonini tanlang va tepadan **«Ikkalasi»** yorlig'ini bosing.",
      "Bloklaringiz qanday Python kodiga aylanganini o'qing: `robot = Robot(left=Port.B, right=Port.C)` va `rang = ColorSensor(Port.S3)`.",
      "Endi **«✎ Python muharriri»** yorlig'iga o'ting (tepada «Ishga tushadi: Python kodi» yozuvi chiqadi).",
      "1-mashq (**Kvadrat maydonida**): `for i in range(4):` sikli ichida `robot.move_for(0, 45, 2.8)` va `robot.turn(-90)` yozib ▶ Ishga tushiring (`Ctrl+Enter`)!",
      "2-mashq (**Oddiy aylana maydonida**): `kp = 1.3` o'zgaruvchisini kiriting va `while True:` ichida `xato = 50 - rang.reflection()` hamda `robot.steer(xato * kp, 38)` yozing!",
      "Ataylab ikki nuqtani (`:`) olib tashlab ▶ bosing — o'zbekcha xato xabari qaysi qatorni ko'rsatganini o'rganing va tuzating!"
    ],
    extra: ["Python da o'z funksiyangizni yozing (`def kvadrat(vaqt):`) va uni turli o'lchamlar bilan 2 marta chaqiring!", "Labirint maydonini ham 100% matnli Python kodida (`masofa.distance() < 12`) bosib o'ting!"],
    ask: [
      ["Python da sikl yoki funksiya ichiga tegishli qatorlar qanday ajratiladi?", "Qator boshidagi 4 ta probel chekinish (indentation / Tab) orqali."],
      ["`for i in range(4):` qatori qaysi blokka teng?", "`4 marta takrorlash` (Repeat 4 times) blokiga."],
      ["`rang.reflection()` funksiyasi qanday qiymat qaytaradi?", "Rang datchigidan qaytgan yorug'lik foizini (`0` dan `100` gacha)."],
      ["Haqiqiy EV3 Brick da Python kodi qanday ishga tushiriladi?", "Rasmiy LEGO EV3 MicroPython (Pybricks) tizimi yozilgan MicroSD kartani EV3 uyasiga qo'yish orqali — EV3 ning asosiy xotirasi zarar ko'rmaydi."]
    ],
    quiz: [
      ["Python da `while True:` va `for` qatorlarining oxirida qaysi belgi albatta qo'yiladi?", ": (ikki nuqta)", "; (nuqtali vergul)", "? (so'roq belgisi)"],
      ["Simulyator Python API sida robotni giroskop bilan 90° o'ngga buruvchi buyruq qaysi?", "robot.turn(90)", "robot.stop()", "screen.print(90)"],
      ["3-portga ulangan rang datchigini Pythonda e'lon qilish qatori qaysi?", "rang = ColorSensor(Port.S3)", "rang = Motor(Port.B)", "rang = 3"],
      ["Blokli dasturlashdan matnli Python kodiga o'tishning asosiy ustunligi nimada?", "Murakkab algoritmlar, matematik formulalar va funksiyalarni tez yozish va o'qish mumkin", "Kompyuter kerak bo'lmaydi", "Datchiklar soni ko'payib qoladi"],
      ["3D Simulyatorda Python kodini klaviaturadan tez ishga tushirish tugmalar birikmasi qaysi?", "Ctrl + Enter", "Alt + F4", "Esc"]
    ],
    game: {
      type: "memory",
      title: "Blok va Python tarjimoni",
      desc: "Vizual blok va uning Python dagi ekvivalentini juftlang:",
      pairs: [
        ["Doimo takrorlash", "while True:"],
        ["4 marta takrorlash", "for i in range(4):"],
        ["3-port qaytgan nur", "rang.reflection()"],
        ["Giroskop 90° burilish", "robot.turn(90)"],
        ["Motorlarni to'xtatish", "robot.stop()"],
        ["1 soniya kutish", "wait(1) / time.sleep(1)"]
      ]
    },
    topic: [
      { e: "🐍", h: "Nega aynan Python?", p: "Python — bugun sun'iy intellekt, ma'lumotlar tahlili va zamonaviy robototexnikada (ROS, Pybricks, Raspberry Pi) #1 dasturlash tilidir. Ingliz tiliga juda o'xshash bo'lgani uchun uni 7-sinfdan o'rganish juda oson!", q: "Arduino da o'rgangan C++ tilidan Python ning ko'rinishdagi eng katta farqi nima?", a: "C++ da jingalak qavslar `{ }` va `;` ishlatiladi, Python da esa toza chekinish (bo'sh joylar) ishlatiladi!" },
      { e: "💾", h: "Pybricks — EV3 ga ikkinchi yoshlik bag'ishlagan loyiha", p: "LEGO Education va Pybricks jamoasi EV3 uchun maxsus MicroPython yaratdi: dastur soniyaning ulushida ishga tushadi, PID-regulyatorlar o'rnatilgan va kod VS Code yoki brauzerdan yuklanadi.", q: "Simulyatorda o'rgangan Python mantiqimiz Pybricks ga tushadimi?", a: "95% bir xil! Portlar (`Port.B`, `Port.S3`) va sensor metodlari (`reflection()`, `distance()`, `angle()`) aynan Pybricks standartidan olingan!" },
      { e: "🐞", h: "Xato xabaridan qo'rqmang — u sizning yordamchingiz!", p: "Yangi dasturchi qizil xato chiqsa cho'chiydi, tajribali dasturchi esa xursand bo'ladi: chunki kompyuter aynan nechanchi qatorda nima yetishmayotganini aniq aytib turibdi!", q: "`IndentationError` qanday xato?", a: "Qator boshidagi bo'sh joy (chekinish) noto'g'ri qo'yilganini bildiruvchi xato." }
    ],
    prog: [
      { t: "Python: P-chiziq bo'ylab yurish", b: ["y:from robot import *", "b:robot = Robot(Port.B, Port.C)", "s:rang = ColorSensor(Port.S3)", "o:while True:", "r:xato = 50 − rang.reflection()", "b:robot.steer(xato * 1.3, 38)"] }
    ],
    video: [["9K0l1M2n3B4", "LEGO EV3 MicroPython (Pybricks) ga kirish"], ["1Z2x3C4v5B6", "Bloklardan Python kodiga o'tish"]],
    yq: "LEGO Mindstorms EV3 MicroPython Pybricks beginner tutorial",
    hw: ["Platformamizdagi «MINDSTORMS EV3 va Python» onlayn kursini ochib, uydan 3D Simulyatorning Python muharririda kamida 2 ta maydonni yechib ko'ring!"]
  },
  {
    n: 23, mod: 3, t: "Mini-Sumo va musobaqa robotini loyihalash: kuch, og'irlik va taktika",
    goal: "O'quvchilar eng hayajonli o'quv musobaqasi — Robot-Sumo qoidalari, qiya otval (klin/ramp), kuchaytiruvchi reduktor hamda «oq chiziqdan qaytish + ultratovush radar bilan raqibni topib surib chiqarish» algoritmini loyihalaydi.",
    out: ["Sumo dohyosi (qora doira va oq chegara chizig'i) qoidalarini va xavfsizlik talablarini biladi", "Past og'irlik markazli, old qiya otvalli va kuchli tortishli robot konstruksiyasini yig'adi", "Bir vaqtda ring chetidan tushib ketmaslik (`3-port`) va raqibga hujum qilish (`4-port`) dasturini tuzadi"],
    need: ["EV3 to'plamlari (`3-port` Rang pastga, `4-port` Ultratovush oldinga), qora ring (oq hoshiyali dohyo) yoki 2 ta nishon-quti"],
    plan: [["6", "Robot-Sumo qoidalari: Qora maydon, oq chegara chizig'i, start oldidan **5 soniya kutish** qoidasi va halol kurash!"], ["16", "Konstruksiya muhandisligi: Qiya otval (ramp), qo'sh g'ildirak yoki kuch reduktori, simlarni yashirish."], ["15", "Algoritm («Tornado qidiruvi»): Aylanib raqibni qidirish → `< 45 sm` ko'rinsa oldinga hujum → oq chegara ko'rinsa darhol orqaga qaytish!"], ["4", "«Saralash» o'yini."], ["4", "Sinov sparingsi (qutilarni ringdan surib chiqarish) va ertangi Chempionatga qur'a tashlash!"]],
    tips: ["**Eng muhim xavfsizlik va musobaqa qoidasi:** Har qanday Sumo dasturi `Start` bosilgandan so'ng albatta **`5 soniya kutish` (`Wait 5 seconds`)** bloki bilan boshlanishi shart! Hakam hushtagidan keyin ikkala o'quvchi bir vaqtda tugmani bosib ringdan chekinishga ulgurishi uchun bu xalqaro standartdir.", "Otvalning polga tegib turgan qirrasi silliq bo'lsin va maydon qoplamasini yirtmasin. Jamoalarga ertangi 24-dars Yakuniy Turniri uchun WRO/FLL trassa yoki Sumo yo'nalishiga tayyorlanish imkonini bering!"],
    pt: "Amaliy ish: «Avtonom Sumo Jangchisi»",
    steps: [
      "Shassini mustahkamlang: old qismga poldan 2–3 mm balandlikda qiya tekislik (klin/otval) o'rnating — raqib g'ildiragi uning ustiga chiqib qolsa tortish kuchini yo'qotadi!",
      "Rang datchigini (`3-port`) otval orqasiga tik pastga (oq chegara chizig'ini darhol ko'rish uchun), Ultratovush datchigini (`4-port`) oldinga pastroqqa o'rnating.",
      "Dastur boshiga **`5 soniya kutish`** va ekranda `5... 4... 3... 2... 1...` teskari sanoq qo'ying!",
      "`Doimo takrorlash` siklida **1-ustuvor shart (Omon qolish!)**: `Agar 3-port nur > 60% (oq chegara!) bo'lsa` → darhol `Orqaga 25 sm (-70% tezlikda)` chekin va `120°` buril!",
      "**2-shart (Hujum!):** `Aks holda agar 4-port masofa < 45 sm bo'lsa` → raqib ko'rindi! `Rul 0, Quvvat 90%` bilan to'g'ri oldinga hujum qil!",
      "**3-holat (Qidiruv!):** `Aks holda` (atrofda raqib ko'rinmasa) → `Rul 100, Quvvat 35%` bilan joyida aylanib radar kabi atrofni skanerla!",
      "Ring o'rtasiga 3 ta og'irroq quti («o'quv raqiblari») qo'yib, robot o'zi ringdan tushib ketmay uchala qutini ham oq chiziqdan tashqariga chiqarib yuborishini sinang!"
    ],
    extra: ["Ikki bosqichli qidiruv («Tornado»): agar 2 soniya aylanishda raqib topilmasa, ring o'rtasiga 20 sm yurib yana skanerlasin!", "Orqadan hujum bo'lganini sezish uchun orqa bamperga `1-port` Tegish datchigini qo'shing."],
    ask: [
      ["Nima uchun Sumo musobaqalarida Start bosilgach dastur majburiy 5 soniya kutadi?", "Ishtirokchilar qo'lini ringdan xavfsiz tortib, hakamdan uzoqlashib olishi uchun."],
      ["Nega dasturda «raqibga hujum» emas, «oq chegara chizig'ini tekshirish» 1-o'rinda turishi shart?", "Aks holda raqib chetga qochib bersa, robotimiz qiziqish ustida o'zi oq chiziqdan tashqariga uchib chiqib yutqazib qo'yadi!"],
      ["Sumo robotida qiya otval (ramp) fizikaning qaysi qonunidan foydalanadi?", "Qiya tekislik va ishqalanish kuchi: raqibning old qismini yerdan sal ko'tarsa, uning g'ildiraklari havoda qolib kuchsizlanadi va og'irligi bizning g'ildiraklarimizni polga qattiqroq bosadi!"],
      ["Juda baland o'rnatilgan ultratovush datchigi Sumoda qanday xato qiladi?", "Past bo'yli raqib robotning ustidan o'tib ketib, uni ko'rmay qoladi!"]
    ],
    quiz: [
      ["Klassik Robot-Sumo maydoni (dohyo) qanday rangda bo'ladi?", "Qora doira va chetida oq chegara chizig'i (yoki aksincha kontrast rang)", "Butunlay ko'k katakli", "Shaffof oyna"],
      ["Sumo raundi boshida xalqaro qoida bo'yicha necha soniya kutish (pauza) beriladi?", "5 soniya", "60 soniya", "0 soniya"],
      ["Ishqalanish (tortish) kuchini oshirish uchun ruxsat etilgan doirada nima muhim?", "Keng va toza rezina shinalar hamda past og'irlik markazi", "Shinalarga yog' surtish", "Robotni baland minora qilish"],
      ["Ultratovush datchigi `4-port > 45 sm` ko'rsatsa (yaqinda raqib yo'q), robot nima qiladi?", "Joyida aylanib raqibni qidiradi (skanerlaydi)", "O'zini o'chirib qo'yadi", "Ringdan chiqib ketadi"],
      ["Sumo jangida qaysi robot g'olib deb topiladi?", "Raqibini maydon chegarasidan birinchi bo'lib tashqariga surib chiqargan avtonom robot", "Balandroq ovoz chiqargan robot", "Ko'proq chiroq yoqqan robot"]
    ],
    game: {
      type: "sort",
      title: "Tezkor Poyga robotimi yoki Kuchli Sumo robotimi?",
      desc: "Konstruktiv xususiyat qaysi turdagi robotga xos ekanini ajrating:",
      cats: ["Chiziq Poygachisi (Line Racer) 🏎", "Sumo Jangchisi (Sumo Bot) 🦾"],
      items: [
        ["Yengil vazn va tezlashtiruvchi uzatma", 0],
        ["Og'ir vazn (ruxsat etilgan 1 kg gacha) va kuch reduktori", 1],
        ["Oldinda polga yaqin qiya otval (ramp)", 1],
        ["PD-regulyator bilan chiziq chetini silliq ushlash", 0],
        ["5 soniya start kutish va radar qidiruvi", 1],
        ["Burilishda «aqlli gaz» bilan sekinlashib tez o'tish", 0]
      ]
    },
    topic: [
      { e: "🥋", h: "Yapon milliy kurashidan — yuqori texnologiyali sportgacha", p: "1980-yillarning oxirida Yaponiyada Fujisoft kompaniyasi asos solgan Robot-Sumo bugun dunyodagi eng tomoshabop texnik sport turlaridan biridir! Yaponiyaning professional magnitli sumo robotlari ko'z ilg'amas 0.2 soniyada hujumga o'tadi.", q: "Maktab LEGO Sumo musobaqasida odatda vazn va o'lcham limiti qancha?", a: "Ko'pincha `20×20 sm` yoki `25×25 sm` o'lcham va `1000 gramm (1 kg)` vazn chegarasi qo'llaniladi." },
      { e: "🛞", h: "Ishqalanish koeffitsienti ($F = \mu \cdot N$)", p: "Fizika darsidan ma'lum: polni tishlash kuchi shina materiali ($\mu$) va bosim kuchiga ($N$) bog'liq. Shinalar chang bo'lib qolsa robot muzda yurgandek sirpanadi — musobaqachilar har jang oldidan shinalarni nam salfetka yoki qog'oz skotchga tekkizib changdan tozalaydi!", q: "Yelim yoki yopishqoq modda surtishga ruxsat bormi?", a: "Yo'q! Maydonni ifloslantiruvchi har qanday yopishqoq modda qat'iyan taqiqlanadi." },
      { e: "🧠", h: "Holatlar avtomati (State Machine)", p: "Sumo kodi — klassik **Finite State Machine** (Holatlar mashinasi): robot har lahzada 3 holatdan birida bo'ladi: `1) QUTQARISH (chegaradan qaytish)` → `2) HUJUM (raqibga intilish)` → `3) QIDIRUV (aylanib skanerlash)`.", q: "Qaysi holat eng yuqori ustuvorlikka (prioritetga) ega?", a: "`1) QUTQARISH` — avval ring ichida qolish, keyin hujum!" }
    ],
    prog: [
      { t: "Sumo Holatlar Avtomati", b: ["y:▶ Boshlanganda", "o:⏳ Kutish 5 soniya", "o:♾ Doimo takrorlash", "o:❓ 3-port > 60% (Oq chiziq)", "b:↓ Orqaga 25 sm + Buril", "o:❓ Aks holda 4-port < 45 sm", "b:↑ Hujum 90%!", "o:Aks holda", "b:↻ Qidirish (Rul 100 · 35%)"] }
    ],
    video: [["3B4n5M6k7L8", "LEGO MINDSTORMS EV3 Sumo Robot konstruksiyasi va dasturi"], ["8Q7w9E5r4T3", "Sumo taktikasi va fizika sirlari"]],
    yq: "LEGO Mindstorms EV3 Sumo robot building programming tutorial",
    hw: ["Ertangi 24-dars Yakuniy Chempionatga jamoangiz nomi, logotipi va tanlagan yo'nalishingiz (Triatlon: Trassa + Yuk tashish yoki Mini-Sumo) strategiyasini tayyorlab keling!"]
  },
  {
    n: 24, mod: 3, t: "7-sinf Yakuniy Turniri: «MINDSTORMS Chempionati» (WRO / FLL / Sumo)",
    goal: "O'quvchilar 3 oy davomida o'zlashtirgan konstruktorlik, algoritmik va jamoaviy ko'nikmalarini xalqaro musobaqa muhitida («Robot Triatloni» — haqiqiy EV3 poligoni va/yoki 3D Simulyator chempionati) namoyish etadi va himoya qiladi.",
    out: ["Gabarit va avtonomlik qoidalariga rioya qilgan holda musobaqa raundlarida qatnashadi", "O'z jamoasining mexanik yechimi, `My Blocks` arxitekturasi va P/PD algoritmini hakamlarga tushuntiradi", "7-sinf MINDSTORMS EV3 dasturini muvaffaqiyatli yakunlab, 8-sinf Python va murakkab tizimlarga yo'llanma oladi"],
    need: ["EV3 robotlari, musobaqa maydoni (yoki proyektor ekranga chiqarilgan 3D Robot Simulyatori), sekundomer, hakamlik jadvali va sertifikatlar"],
    plan: [["5", "Tantanali ochilish, texnik ko'rik (25×25 sm o'lchov va portlar tekshiruvi) hamda qur'a tashlash."], ["15", "1-tur — **Tezkor Triatlon** (Simulyator va/yoki Poligonda: Murakkab trassa + WRO Rang + FLL Yuk tashish vaqt hisobi!)."], ["13", "2-tur — **Mini-Sumo pley-off bahslari** va jamoalarning 2 daqiqalik muhandislik taqdimoti."], ["7", "Yakuniy katta viktorina va hakamlar ballarini hisoblash."], ["5", "G'oliblarni («Mutlaq Chempion», «Eng toza kod», «Eng puxta konstruksiya») taqdirlash va to'plamlarni inventarizatsiya qilish!"]],
    tips: ["Agar maktabda EV3 to'plamlari kam bo'lsa, **3D Robot Simulyatori** katta ekranga chiqarilib, barcha guruhlar 3 ta musobaqa maydonida (`Murakkab trassa`, `Rangni topish`, `Yuk tashish`) umumiy eng kam vaqt bo'yicha bellashsa ham juda hayajonli olimpiada bo'ladi!", "Faqat 1-o'rinni emas, har bir jamoaning kuchli jihatini nominatsiyalar bilan e'tirof eting («Eng barqaror P-regulyator», «Eng original manipulyator», «Olijanob professionallik»)."],
    pt: "Yakuniy Chempionat: «MINDSTORMS Triatloni»",
    steps: [
      "**Texnik inspeksiya:** Robotingizni (yoki simulyator kodingizni) hakam ko'rigidan o'tkazing — kabellar tartibli, akkumulyator to'la, datchiklar kalibrlangan bo'lsin.",
      "**1-bosqich (Aniqlik va Tezlik):** Trassa bo'ylab proporsional yurib, WRO rang belgisini va/yoki FLL yuklarini eng kam soniyada xatosiz bajaring (har bir jamoaga 2 ta urinish beriladi, eng yaxshi natija hisobga olinadi!).",
      "**2-bosqich (Muhandislik himoyasi):** Hakamlarga 2 daqiqa ichida tushuntiring: 1) shassi va nasadkangiz qanday ishlaydi; 2) qaysi datchiklar va `My Blocks` / Python funksiyalaridan foydalandingiz; 3) qanday xatoga duch kelib uni qanday yengdingiz.",
      "**3-bosqich (Do'stona Mini-Sumo ko'rgazmasi):** 5 soniyalik start qoidasi asosida eng barqaror sumo robotini aniqlang!",
      "Yakuniy turnir so'ngida to'plamdagi barcha 541 detalni guruh bilan birgalikda tartiblab topshiring va 7-sinf sertifikatingizni qabul qilib oling!"
    ],
    extra: ["Eng tez trassa kodingizni Python ko'rinishida saqlab oling — kelgusi bosqichda unga to'liq PID-regulyator qo'shamiz!", "Kichik sinf (2–3-sinf WeDo) o'quvchilari uchun robotingizni ko'rgazmali namoyish qilib bering — ustozlik qilish eng yaxshi mustahkamlashdir!"],
    ask: [
      ["7-sinf davomida WeDo va boshlang'ich sxemalarga nisbatan qanday yangi muhandislik darajasiga chiqdingiz?", "Avtonom EV3 kompyuteri, 4 xil aniq datchik, enkoder matematikasi, P/PD boshqaruv nazariyasi, WRO/FLL musobaqa standartlari va Python kodiga!"],
      ["Musobaqada dastur birinchi urinishda kutilmagan xato qilsa, professional jamoa qanday yo'l tutadi?", "Sarosimaga tushmasdan va bir-birini ayblamasdan sababni tahlil qiladi (kalibrlash, giroskop drifti yoki start holati) va 2-urinishga sovuqqonlik bilan tuzatadi."],
      ["Haqiqiy hayotdagi qaysi tizimlarda siz o'rgangan EV3 algoritmlari ishlaydi?", "Haydovchisiz elektromobillar, omborxona AGV kuryerlari, kosmik roverlar, CNC stanoklar va dronlarda."],
      ["8-sinf va keyingi bosqichda bizni qanday marralar kutmoqda?", "To'liq Python (Pybricks) algoritmlari, murakkab mobil Arduino/ESP32 robotlar, kompyuter ko'rishi va respublika olimpiadalari!"]
    ],
    quiz: [
      ["LEGO MINDSTORMS EV3 da datchik portlari va motor portlari qanday belgilanadi?", "Datchiklar: 1–4, Motorlar: A–D", "Datchiklar: A–D, Motorlar: 1–4", "Hammasi faqat USB"],
      ["56 mm g'ildirakning 1 to'liq aylanish masofasi taxminan nechaga teng?", "17.6 sm (5.6 × 3.14)", "56 sm", "360 sm"],
      ["Giroskop ulanayotganda robot qimirlatib yuborilsa qanday muammo kelib chiqadi?", "Gyro drift (burchakning o'z-o'zidan suzib ketishi)", "Rang almashib qoladi", "G'ildirak erib ketadi"],
      ["Proporsional chiziq kuzatish formulasining asosi qaysi?", "Rul = (Nishon − Yorug'lik) × Kp", "Rul = 100", "Rul = Vaqt + 50"],
      ["FLL musobaqalarida o'zaro hurmat va halol yordam tamoyili qanday ataladi?", "Gracious Professionalism (Olijanob professionallik)", "Yashirin kod", "Tezkor tormoz"]
    ],
    game: {
      type: "memory",
      title: "7-sinf MINDSTORMS Ekspert Sinovi",
      desc: "Kursning eng muhim tushunchalarini juftlab yillik bilimingizni mustahkamlang:",
      pairs: [
        ["1–4 Portlar", "Touch, Gyro, Color, Ultrasonic"],
        ["A–D Portlar", "Large va Medium servomotorlar"],
        ["C = π × D", "G'ildirak 1 aylanish masofasi"],
        ["Kp × Xato", "Proporsional boshqaruv qonuni"],
        ["My Blocks / def", "Qayta ishlatiluvchi parametrli funksiya"],
        ["25 × 25 × 25 sm", "WRO start o'lcham standarti"]
      ]
    },
    topic: [
      { e: "🏆", h: "Siz endi haqiqiy Robototexnika Muhandisisiz!", p: "Birinchi darsda qora va kulrang shtiftlarni ajratishdan boshlagan edingiz — bugun esa siz giroskop, ultratovush, proporsional-differensial regulyator va Python kodi bilan avtonom musobaqa robotlarini boshqaryapsiz!", q: "Eng kuchli robot siri qimmat detalda emas, nimada ekan?", a: "Puxta mexanika, toza matematik algoritm va ahil jamoaviy mehnatda!" },
      { e: "🤝", h: "Jamoa — eng katta boylik", p: "Har bir a'zoning hissasi beqiyos: kimdir mustahkam shassi qurdi, kimdir $K_p$ koeffitsientini topdi, kimdir esa hal qiluvchi daqiqada giroskop simini tekshirib jamoani qutqardi.", q: "Taqdimotdan so'ng birinchi qilinadigan olijanob odat nima?", a: "Raqib jamoalarni qo'l siqib tabriklash va ustozga minnatdorchilik bildirish!" },
      { e: "🚀", h: "Keyingi bekat: Yuqori liga va Olimpiadalar!", p: "7-sinfda olgan MINDSTORMS EV3 va 3D Simulyator poydevoringiz bilan siz endi maktablararo WRO, FLL, RoboCup va muhandislik tanlovlarida ishonch bilan ishtirok eta olasiz!", q: "Yangi g'alabalarga tayyormisiz?", a: "Olg'a, yosh muhandislar!" }
    ],
    prog: [
      { t: "7-sinf Muhandislik Yo'li", b: ["y:🔩 Technic va Shassi", "b:🎯 Enkoder va Geometriya", "s:🧭 4 ta Datchik va P/PD", "v:🐍 My Blocks va Python", "p:🏆 WRO / FLL Chempioni!"] }
    ],
    video: [["8N9b0V1c2X3", "World Robot Olympiad & FIRST LEGO League eng yorqin lahzalar"], ["0V1c2X3z4A5", "Chempion robotlar qanday ishlaydi?"]],
    yq: "WRO FLL LEGO Mindstorms EV3 world finals highlights",
    hw: ["3D Simulyatordagi barcha 6 ta topshiriqli maydonni o'z rekord vaqtingiz bilan yakunlab, Platformadagi raqamli Sertifikatni qo'lga kiriting!"]
  }
);
