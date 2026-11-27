// 7-sinf · 2-modul (9–16-darslar): EV3 Datchiklari va avtonom boshqaruv algoritmlari
window.QOLLANMA.grades[7].lessons.push(
  {
    n: 9, mod: 2, t: "Tegish datchigi (Touch Sensor): bamperli robot va uch holat",
    goal: "O'quvchilar EV3 Tegish datchigini (`1-port`) robotga bamper sifatida o'rnatib, uning 3 ta ish rejimini (bosilgan `pressed`, qo'yib yuborilgan `released`, bosib-qo'yib yuborilgan `bumped`) dasturlashda qo'llashni o'rganadi.",
    out: ["Tegish datchigini `1-port` ga ulaydi va old bamper mexanizmini yig'adi", "Datchik tugmasini «Start pedali» (`bumped`) sifatida ishlatadi", "Devorga tegishi bilan to'xtab, orqaga chekinuvchi va yo'nalishini o'zgartiruvchi «changyutgich robot» dasturini tuzadi"],
    need: ["Driving Base roboti, EV3 Tegish datchigi (Touch Sensor), maydon devorlari"],
    plan: [["6", "Kirish: Robot changyutgich xonadagi stul va devorlarga tekkanda qanday qilib o'zi burilib ketadi?"], ["9", "Tegish datchigining 3 ta holati: `Pressed (1)`, `Released (0)` va `Bumped (2)` farqi."], ["22", "Amaliy ish: Keng bamper yig'ish, tugma bilan start berish va xonani tozalovchi avtonom robot."], ["4", "«Juftini top» o'yini."], ["4", "Savol-javob va test."]],
    tips: ["Yakka datchikning qizil tugmasi kichkina (~1 sm): agar robot stul oyog'iga burchagi bilan urilsa, tugma bosilmay qoladi! Oldinga Technic balkalardan **keng bamper** yasashni ko'rsating — bamperning istalgan chetiga zarba tegsa ham u o'rtadagi qizil tugmani bosadi!", "Start berayotganda EV3 ustidagi kichik tugmani qidirgandan ko'ra, `1-port bumped bo'lguncha kutish` qilib qo'yilsa, barmoq robotdan olingach silliq start oladi."],
    pt: "Amaliy ish: «Aqlli robot-changyutgich»",
    steps: [
      "Tegish datchigini robotning old markaziga o'rnating va `1-port` ga RJ12 kabel bilan ulang.",
      "Datchikning qizil xochsimon teshigiga o'q va ko'ndalang 9–11 teshikli balka taqib, keng old bamper hosil qiling.",
      "Dastur boshiga `1-port datchigi bosib-qo'yib yuborilguncha (bumped) kutish` blokini qo'ying — bu bizning «Start» tugmamiz bo'ladi!",
      "`Doimo takrorlash` siklini oching va uning ichiga `Oldinga yurishni boshlash (40% tezlik)` blokini qo'ying (masofali emas, uzluksiz `Start moving`!).",
      "Undan keyin `1-port datchigi bosilguncha (pressed) kutish` blokini joylang.",
      "Devor urilishi bilan: `Harakatni to'xtatish` → `Qizil chiroq va tovush` → `Orqaga 15 sm chekinish` → `Tasodifiy (90° dan 150° gacha) o'ngga burilish` → `Yashil chiroq` ketma-ketligini qo'shing.",
      "Robotni 4 tomondan to'silgan maydonga qo'yib ishga tushiring: u devorlardan qaytib to'xtovsiz harakatlanishini sinang!"
    ],
    extra: ["Devorlarga necha marta urilganini sanaydigan `zarbalar` o'zgaruvchisini oching: ekranda son ko'rinsin va 5-zarbadan keyin robot o'zi to'xtasin.", "Robotni jarlik (stol cheti) oldida ushlab qolish uchun Tegish datchigini pastga qaratib («pol bor = bosilgan, jarlik = qo'yib yuborilgan `released`») qanday o'rnatish mumkinligini loyihalang!"],
    ask: [
      ["`Pressed` va `Bumped` holatlarining amaliy farqi nimada?", "`Pressed` barmoq bosilgan zahoti ishga tushadi; `Bumped` esa barmoq bosilib, qayta tortib olingandan keyingina ishga tushadi."],
      ["Nima uchun `Start moving` (yurishni boshlash) o'rniga `Oldinga 5 aylanish yurish` qo'yilsa robot devorga qadalib g'ildiragi aylanaveradi?", "Chunki 5 aylanish tugamaguncha dastur keyingi `Kutish` blokiga o'tmaydi! Uzluksiz `Start moving` esa yurishni yoqib, darhol datchikni eshitishga o'tadi."],
      ["Keng mexanik bamper nima uchun kerak?", "Burchak ostidagi yoki ingichka to'siqlarni ham tutib, markazdagi datchik tugmasiga uzatish uchun."],
      ["Robot stol chetidan tushib ketmasligi uchun Tegish datchigining qaysi rejimi qo'llaniladi?", "`Released` (qo'yib yuborilgan) rejimi: datchik polga tiralib bosilib yuradi, stol chetida esa bo'shab darhol signal beradi!"]
    ],
    quiz: [
      ["Tegish datchigi odatda EV3 ning qaysi portiga ulanadi?", "1-portga", "A-portga", "PC-portga"],
      ["Tugmani bosib, qo'lni olgandan so'ng robot start olishi uchun qaysi rejim tanlanadi?", "Bumped (bosildi va qo'yib yuborildi)", "Released (ochiq)", "Reflected light"],
      ["Datchikni kutishdan oldin motor qaysi blok bilan yoqilishi kerak?", "`Yurishni boshlash` (Start moving — cheksiz)", "`Oldinga 10 aylanish yurish`", "`Harakatni to'xtatish`"],
      ["Devorga tekkandan so'ng burilishdan oldin nima uchun 10–15 sm orqaga chekinish kerak?", "Bamper devorga qadalib qolmay, erkin burilishi uchun", "Batareyani tejash uchun", "Giroskopni o'chirish uchun"],
      ["Tegish datchigi qanday turdagi signal beradi?", "Mantiqiy (diskret: bosilgan yoki bosilmagan)", "Rang spektrini", "Masofani santimetrda"]
    ],
    game: {
      type: "memory",
      title: "Tegish datchigi holatlari",
      desc: "Tushuncha va uning vazifasini o'zaro juftlang:",
      pairs: [
        ["Pressed (1)", "Tugma ayni paytda bosilib turibdi"],
        ["Released (0)", "Tugma bo'shatildi (masalan, jarlik cheti)"],
        ["Bumped (2)", "Bosib-qo'yib yuborildi (qulay Start)"],
        ["Start moving", "Motorni yoqib, darhol datchikni kutishga o'tadi"],
        ["Keng bamper", "Chetdagi zarbani ham datchikka yetkazadi"],
        ["1-port", "Tegish datchigining standart porti"]
      ]
    },
    topic: [
      { e: "👆", h: "Oddiy kalit — eng ishonchli datchik", p: "Yorug'lik va tovush datchiklari quyosh nuri yoki yumshoq matodan adashishi mumkin, lekin mexanik Tegish datchigi hech qachon aldamaydi: kontakt tutashdi — tamom! Sanoat stanoklaridagi avariya tugmalari va 3D printer boshining «nol nuqtasi» (endstop) aynan shunday ishlaydi.", q: "Muzlatgich eshigini ochganingizda chirog'i qanday yonadi?", a: "Eshik chetidagi xuddi shunday tugma-datchik `Released` holatiga o'tadi va chiroqni yoqadi!" },
      { e: "⚡", h: "Muhim qoida: «Yoqib qo'y va Kut!»", p: "Yangi o'rganuvchilarning 80 foizi `Oldinga 5 aylanish` qo'yib, keyin `Datchikni kutish` qo'yadi. Unutmang: datchik bilan ishlaganda motor «doimiy aylanishga» (`Start moving`) yoqib qo'yiladi va qachon to'xtashni `Wait until` bloki hal qiladi.", q: "`Wait until` sharti bajarilgach nima qilish esdan chiqmasin?", a: "`Stop moving` yoki keyingi harakat buyrug'ini berish!" },
      { e: "🎲", h: "Nega changyutgich robot tasodifiy burchakka buriladi?", p: "Agar u har safar aniq 90° burilsa, bitta to'rtburchak bo'ylab yuraveradi va xonaning o'rtasi tozalanmay qoladi. 90°–150° oralig'ida tasodifiy burilish esa butun xona yuzasini qoplash imkonini beradi.", q: "EV3 Classroom da tasodifiy son qaysi bo'limda turadi?", a: "Yashil «Operators» bo'limidagi `pick random … to …` blokida." }
    ],
    prog: [{ t: "Bamperli avtonom changyutgich", b: ["y:▶ Boshlanganda", "o:⏳ Kutish: 1-port Bumped", "o:♾ Doimo takrorlash", "b:↑ Yurishni boshlash 40%", "o:⏳ Kutish: 1-port Pressed", "b:↓ Orqaga 15 sm", "b:↻ O'ngga tasodifiy burilish"] }],
    video: [["8Q7w9E5r4T3", "EV3 Classroom: Tegish datchigi (Touch Sensor)"], ["Pj-m21C0t1Y", "EV3 Datchiklari qanday ishlaydi?"]],
    yq: "EV3 Classroom Touch Sensor tutorial bumper robot",
    hw: ["Lift eshigi yopilayotganda o'rtaga odam kirib qolsa eshik qayta ochiladigan algoritmni Tegish datchigi yordamida daftariga blok-sxema qilib chizing."]
  },
  {
    n: 10, mod: 2, t: "Ultratovush masofa datchigi (Ultrasonic Sensor): tegmasdan ko'rish",
    goal: "O'quvchilar EV3 Ultratovush datchigi (`4-port`) qanday qilib tovush aks-sadosi orqali masofani o'lchashini tushunadi hamda devorga urilmasdan to'xtash va «masofa saqlovchi kruiz-kontrol» algoritmlarini yaratadi.",
    out: ["Ultratovush datchigini `4-port` ga ulab, masofani santimetrda (3–250 sm) o'qiydi", "To'siqqa 15 sm qolganda tegmasdan silliq to'xtaydigan tormoz tizimi tuzadi", "`Agar / aks holda` (`If / Else`) sharti bilan oldindagi qo'lga ergashuvchi (follow-me) robot yasaydi"],
    need: ["Driving Base roboti, EV3 Ultratovush datchigi (`4-port`), yoki 3D Robot Simulyatori"],
    plan: [["6", "Qiyoslash: Ko'rshapalak va suvosti kemasi (sonar) qorong'ida qanday ko'radi? Tegish datchigidan ustunligi."], ["8", "Ultratovush datchigi fizikasi ($s = v \cdot t / 2$), o'lik zona (<3 sm) va 255 sm cheksizlik qiymati."], ["23", "Amaliy ish: Avtomatik favqulodda tormozlash va «Kuchukcha robot» (qo'l uzoqlashsa keladi, yaqinlashsa chekinadi)."], ["4", "«Saralash» o'yini."], ["4", "Test va muhokama."]],
    tips: ["Nima uchun datchikda `masofa = 15 sm` emas, har doim **`masofa < 15 sm`** (kichik) sharti yozilishini tushuntiring! Tez kelayotgan robot datchikni o'qigan lahzada 15.4 sm dan birdan 14.7 sm ga o'tib ketishi va aynan `15.0` ni ko'rmay devorga urilishi mumkin!", "3D Simulyatorda ham 4-portdagi masofa datchigidan chiqayotgan qizil o'lchov nurini ko'rsating: oldinda devor bo'lmasa u `255` qaytaradi."],
    pt: "Amaliy ish: «Avto-tormoz va Masofa saqlovchi robot»",
    steps: [
      "Ultratovush datchigini robot oldiga gorizontal (polga parallel) o'rnating va `4-port` ga ulang.",
      "**1-mashq (Avto-tormoz):** Robot 50% tezlikda devor sari yursin, `4-port masofa < 15 sm` bo'lishi bilan `Brake` bilan to'xtasin va qizil chiroq yoqsin.",
      "Chizg'ich bilan robot burni va devor orasidagi masofani o'lchang (inersiya tufayli ≈ 12–14 sm chiqadi).",
      "**2-mashq (Aqlli kruiz-kontrol / Kuchukcha):** `Doimo takrorlash` ichiga `Agar / aks holda` blokini qo'ying.",
      "Agar `masofa < 15 sm` bo'lsa → robot sekin **orqaga** yursin (`-25%` — juda yaqinlashdingiz!).",
      "Aks holda, agar `masofa > 22 sm` va `masofa < 60 sm` bo'lsa → robot **oldinga** ergashsin (`+30%`).",
      "Aks holda (`15…22 sm` oltin o'rtaliqda yoki uzoqda hech kim yo'q bo'lsa) → `Harakatni to'xtatish`! Qo'lingizni datchik oldida oldinga-orqaga yuritib robotni «sehrgar» kabi boshqaring!"
    ],
    extra: ["To'siqqacha masofa kamaygan sari tezlikni proporsional pasaytiradigan silliq tormoz yozing: `tezlik = (masofa - 10) * 2`.", "Parktronik tizimi: devorga yaqinlashgan sari «bip» tovushi tez-tez chalinadigan dastur tuzing (`Kutish: masofa / 100 soniya`)."],
    ask: [
      ["Nima uchun Ultratovush datchigida ikkita «ko'z» bor?", "Bittasi (uzatgich, `T`) ultratovush to'lqinini chiqaradi, ikkinchisi (qabul qilgich, `R`) qaytgan aks-sadoni eshitadi."],
      ["Nega shartda `masofa = 15` emas, `masofa < 15` deb yozish shart?", "Robot harakatda bo'lgani uchun aynan 15.0 qiymatni o'tkazib yuborishi mumkin; `< 15` esa 15 dan kichik har qanday masofani ushlaydi."],
      ["Datchik oldida 3 metrdan uzoqda hech narsa bo'lmasa u qanday son ko'rsatadi?", "`255` sm (maksimal chegara qiymati)."],
      ["Nega 3 sm dan yaqin jismni datchik aniq o'lchay olmaydi?", "«O'lik zona» tufayli: juda yaqin jismdan aks-sado tovush chiqishi tugamasdanoq qaytib keladi."]
    ],
    quiz: [
      ["EV3 Ultratovush datchigi standart bo'yicha qaysi portga ulanadi?", "4-portga", "B-portga", "1-portga"],
      ["Ultratovush datchigi masofani qanday fizik hodisa yordamida o'lchaydi?", "Tovush to'lqinining borib-qaytish vaqti (aks-sado) orqali", "Lazer nuri harorati orqali", "Magnit maydoni orqali"],
      ["Devorga 20 sm qolganda to'xtash uchun eng to'g'ri shart qaysi?", "masofa < 20 sm", "masofa = 20 sm", "masofa > 20 sm"],
      ["Qaysi sirt ultratovush datchigini chalg'itishi (aks-sadoni yutishi) mumkin?", "Qalin paxmoq mato yoki o'tkir burchakli devor", "Tekis yog'och bort", "Plastik quti"],
      ["Zamonaviy avtomobillarda orqa bamperdagi parktronik va adaptiv kruiz-kontrol nima vazifa bajaradi?", "Oldindagi mashinagacha xavfsiz masofani avtomatik ushlab turadi", "Shina havo bosimini oshiradi", "Oynani qoraytiradi"]
    ],
    game: {
      type: "sort",
      title: "Tegish datchigimi yoki Ultratovushmi?",
      desc: "Xususiyat qaysi datchikka tegishli ekanini ajrating:",
      cats: ["Tegish datchigi (1-port)", "Ultratovush datchigi (4-port)"],
      items: [
        ["To'siqni uzoqdan (250 sm gacha) tegmasdan ko'radi", 1],
        ["Faqat jismoniy urilganda yoki bosilganda ishlaydi", 0],
        ["Ko'rshapalak exolokatsiyasi kabi tovush to'lqini yuboradi", 1],
        ["Pressed, Released va Bumped rejimlariga ega", 0],
        ["Adaptiv kruiz-kontrol uchun masofani santimetrda beradi", 1],
        ["Yumshoq yostiq yoki matodan adashmaydi, bosilsa bas", 0]
      ]
    },
    topic: [
      { e: "🦇", h: "Tabiatdan ko'chirilgan texnologiya (Biomimikriya)", p: "Odam qulog'i 20 000 Gerts gacha tovushni eshitadi. EV3 datchigi esa 40 000 Gerts chastotali ultratovush yuboradi — biz uni eshitmaymiz, lekin datchik sekundomeri aks-sadoni mikrosoniya aniqligida o'lchab santimetrga aylantiradi!", q: "Nima uchun masofa formulasida vaqt 2 ga bo'linadi ($s = v \cdot t / 2$)?", a: "Chunki tovush to'siqqacha borib va yana datchikkacha qaytib kelib, masofani 2 marta bosib o'tadi!" },
      { e: "🚗", h: "Adaptiv kruiz-kontrol (ACC)", p: "Zamonaviy elektromobillar va avtomobillarda haydovchi gazni bosmasa ham mashina oldindagi avtomobildan xavfsiz masofa saqlab o'zi tezlashadi va sekinlashadi — bugun siz yozgan «Kuchukcha» kodi aynan shu tizimning prototipidir!", q: "Ikki chegara (15 sm va 22 sm) orasidagi tinch zona nima uchun kerak?", a: "«O'lik zona» (histerezis) bo'lmasa, robot bitta chiziq ustida tiqirlab oldinga-orqaga titrab turaveradi." },
      { e: "📡", h: "Sinfda ikkita ultratovushli robot yonma-yon tursa-chi?", p: "Bir robot yuborgan ultratovushni qarshisidagi ikkinchi robot eshitib qolishi mumkin! EV3 da maxsus «Listen / Presence» (tinglash) rejimi ham bor — u boshqa ultratovushli robot borligini sezadi.", q: "Datchik polga qiyshayib qarab qolsa nima bo'ladi?", a: "Devor o'rniga oldindagi polni o'lchab, doim «to'siq yaqin!» deb to'xtab qolaveradi." }
    ],
    prog: [
      { t: "Masofa saqlovchi kruiz-kontrol", b: ["y:▶ Boshlanganda", "o:♾ Doimo takrorlash", "o:❓ Agar (4-port < 15 sm)", "b:↓ Orqaga -25%", "o:❓ Aks holda agar (4-port > 22 sm)", "b:↑ Oldinga 30%", "o:Aks holda", "b:■ To'xtash"] }
    ],
    video: [["5Z6x7C8v9B0", "EV3 Classroom: Ultratovush datchigi (Ultrasonic Sensor)"], ["8Q7w9E5r4T3", "To'siqdan qochuvchi EV3 robot"]],
    yq: "EV3 Classroom Ultrasonic Sensor tutorial obstacle avoidance",
    hw: ["3D Simulyatorning «Bo'sh maydon»ida robot qutiga 12 sm qolganda to'xtab, 90° burilib ikkinchi qutiga boradigan dastur tuzib ko'ring."]
  },
  {
    n: 11, mod: 2, t: "Giroskop datchigi (Gyro Sensor): xatosiz burilish va to'g'ri chiziqni ushlash",
    goal: "O'quvchilar EV3 Giroskop datchigi (`2-port`) yordamida robotning haqiqiy burilish burchagini o'lchash, «Gyro drift» xatosining oldini olish, aniq $\pm 90^\circ$ burilish hamda turtkiga qaramay kursni to'g'ri ushlab yurishni o'rganadi.",
    out: ["Giroskopni `2-port` ga qimirlatmasdan ulaydi va «drift» yo'qligini tekshiradi", "Giroskop yordamida inersiyani hisobga olib aniq 90° va -90° ga buriladi", "Tashqaridan turtki berilganda ham o'z yo'nalishiga qaytuvchi «kompas-kurs» algoritmini yozadi"],
    need: ["Driving Base roboti, EV3 Giroskop datchigi (`2-port`), yoki 3D Robot Simulyatori"],
    plan: [["7", "8-darsdagi muammoni eslaymiz: nega enkoder bilan 4 marta burilganda robot sirpanib adashdi? Giroskop qanday yordam beradi?"], ["9", "Giroskop oltin qoidasi (qimirlamaslik va drift), o'ngga `+`, chapga `-`, inersiya sabab `85°` da to'xtatish siri."], ["21", "Amaliyot: Giroskopli ideal kvadrat va «Qaysar robot» (qo'l bilan burib yuborsangiz ham yana `0°` kursga qaytadi!)."], ["4", "«Tartibga sol» o'yini."], ["4", "Savol-javob va test."]],
    tips: ["Dars boshida **Gyro Drift** ni ataylab namoyish qiling: robotni qo'lda chayqatib turib simni ulang — ekranda robot jim tursa ham burchak `1, 2, 3, 4...` deb o'sib boraveradi! So'ng stolga qo'yib simni qayta taqing — `0°` toshdek qotadi! Buni bir marta ko'rgan o'quvchi umrbod eslab qoladi.", "Haqiqiy EV3 da motor 30% tezlikda burilib `giroskop >= 90` bo'lganda to'xtatilsa, inersiya bilan `94°–96°` bo'lib ketadi. Shuning uchun burilish tezligini `20–25%` qilishni yoki shartni `>= 86°` qo'yishni o'rgating!"],
    pt: "Amaliy ish: «Giroskopli aniq burilish va Qaysar kompas-robot»",
    steps: [
      "Giroskop datchigini shassi ustiga (yuqoridagi strelkalari tepaga qaragan tekis holatda!) mahkamlang va `2-port` ga ulang.",
      "Robotni tekis polga qo'yib yoqing — yuklanayotganda unga mutlaqo qo'l tekkizmang; `Port View` da `2-port` qiymati `0°` turganiga ishonch hosil qiling.",
      "**1-mashq (Aniq 90° burilish):** `2-port giroskop burchagini 0 ga qaytarish` → `Rul 100, Tezlik 20% bilan yurishni boshlash` → `2-port burchagi >= 87° bo'lguncha kutish` → `Harakatni to'xtatish (Brake)`.",
      "0.5 soniya kutib, ekranga haqiqiy yakuniy burchakni chiqaring — roppa-rosa `90°` chiqishiga erishing!",
      "**2-mashq («Qaysar robot» — Gyro Straight):** Yangi siklda giroskopni `0` qiling va `Doimo takrorlash` ichiga: `Rul = (0 - 2-port burchagi) × 2`, `Quvvat = 35%` formulasini yozing!",
      "Robot ketayotganda oyog'ingiz uchi bilan uni sekin chetga turtib ko'ring — robot o'zi rulni qarshi tomonga burib, avvalgi chizig'iga qaytib oladi!"
    ],
    extra: ["8-darsdagi 50×50 sm kvadratni endi Giroskop bilan bajaring va startga qaytish aniqligini avvalgi natija bilan solishtiring!", "Turgan joyida «kompas qo'riqchi»: robotni qo'lda qaysi tomonga bursangiz ham, qo'yib yuborganingizda o'zi aylanib `0°` ga qarab turib olsin (`Tank` quvvati `= -burchak`)."],
    ask: [
      ["Robot o'ngga (soat strelkasi bo'yicha) va chapga burilganda giroskop burchagi qanday ishora oladi?", "O'ngga burilganda musbat (`+90°`), chapga burilganda manfiy (`-90°`)."],
      ["Giroskop «drift» (burchakning o'z-o'zidan suzib o'zgarishi) qachon paydo bo'ladi va qanday tuzatiladi?", "Ulanayotganda robot qimirlatilsa paydo bo'ladi; robotni tekis joyga qo'yib kabelni uzib-qayta ulash bilan tuzatiladi."],
      ["Nima uchun `Reset Gyro` (nolga qaytarish) drift xatosini tuzata olmaydi?", "`Reset` faqat hozirgi burchakni 0 deb belgilaydi, ichki tezlik nol nuqtasini qayta kalibrlamaydi."],
      ["`Rul = (0 - burchak) × 2` formulasi qanday ishlaydi?", "Agar robot tasodifan +5° o'ngga og'sa, `0 - 5 = -5`, rul `-10` bo'lib robotni chapga — to'g'ri kursga qaytaradi!"]
    ],
    quiz: [
      ["EV3 Giroskop datchigi standart bo'yicha qaysi portga ulanadi?", "2-portga", "4-portga", "C-portga"],
      ["Robot chapga 90 gradusga burilishi uchun kutish sharti qanday yoziladi?", "giroskop burchagi <= -90°", "giroskop burchagi >= +90°", "giroskop burchagi = 255"],
      ["Katta tezlikda (80%) giroskop bilan burilganda nima uchun robot 90° dan o'tib ketadi?", "Inersiya va datchik kechikishi sababli", "G'ildirak kichrayib qolgani uchun", "Ekran o'chgani uchun"],
      ["Giroskop robotga qiyshiq (yonboshlab) o'rnatib qo'yilsa nima bo'ladi?", "Pol tekisligidagi burilish burchagini to'g'ri o'lchay olmaydi", "Tezroq ishlaydi", "Rangni o'lchay boshlaydi"],
      ["FLL musobaqalarida uzoq masofaga qiyshaymay to'g'ri yurish texnikasi nima deb ataladi?", "Gyro Straight (giroskop bo'yicha tekis yurish)", "Zig-zag yurish", "Coast rejimi"]
    ],
    game: {
      type: "order",
      title: "Giroskop bilan bexato 90° o'ngga burilish",
      desc: "Burilish dasturi qadamlarini to'g'ri muhandislik tartibiga keltiring:",
      steps: [
        "Robot to'liq to'xtab turganiga ishonch hosil qilish",
        "2-port giroskop burchagini 0° ga qaytarish (Reset Gyro)",
        "Past tezlikda (20%) joyida o'ngga aylanishni boshlash (Rul 100)",
        "Giroskop burchagi >= 87° bo'lguncha kutish",
        "Motorlarni Brake rejimida darhol tormozlash",
        "Keyingi harakatdan oldin 0.2 soniya tinchlanish pauzasini berish"
      ]
    },
    topic: [
      { e: "🧭", h: "Samolyotlar, smartfonlar va Mars roverlari", p: "Magnit kompas temir jihozlar yonida va Mars sayyorasida ishlamaydi! MEMS-giroskop esa jismning fazodagi burchak tezligini Koriolis kuchi yordamida o'lchaydi — telefoningiz ekranini aylantirganingizda va dron havoda muallaq turganda xuddi shu mitti giroskop ishlaydi.", q: "Giroskop vertikal o'rnatilsa nimani o'lchashi mumkin?", a: "Segvey (ikki g'ildirakli muvozanat roboti) oldinga-orqaga og'ish burchagini!" },
      { e: "🧊", h: "Muz ustida ham adashmaydi!", p: "Tasavvur qiling, robot g'ildiragi sirpanchiq ustidan o'tib joyida aylanib qoldi: motor enkoderi «men burildim» deb o'ylaydi, Giroskop esa robot tanasi qimirlamaganini ko'radi va haqiqiy 90° bo'lmaguncha burishda davom etadi!", q: "Nega har burilishdan oldin qisqa 0.2 s pauza berish foydali?", a: "Robot chayqalishi tinsin va giroskop aniq boshlang'ich burchakdan hisoblasin." },
      { e: "🎯", h: "Gyro Straight — FLL chempionlarining siri", p: "Oddiy `Move Straight` bilan 2 metr yurganda robot 5–10 sm chetga chiqib ketishi tabiiy. `Rul = (nishon_burchak - giroskop) × 2` formulasi esa robotni lazer chizig'idek to'g'ri olib boradi.", q: "Agar robot `90°` yo'nalish bo'ylab tekis ketishi kerak bo'lsa formulada `0` o'rniga nima yoziladi?", a: "`90` yoziladi: `Rul = (90 - giroskop) × 2`!" }
    ],
    prog: [
      { t: "Gyro Straight (Turtkiga chidamli tekis yurish)", b: ["y:▶ Boshlanganda", "s:2-port Gyro = 0°", "o:♾ Doimo takrorlash", "r:xato = 0 − Gyro", "b:↑ Rul (xato × 2) · Quvvat 35%"] }
    ],
    video: [["3X4c5V6b7N8", "EV3 Giroskop datchigi: aniq burilish va drift muammosi"], ["m498yX8d3lE", "Gyro Straight: giroskop bilan tekis yurish"]],
    yq: "EV3 Classroom Gyro sensor turn gyro drift gyro straight tutorial",
    hw: ["Giroskop yordamida beshburchak (`72°` dan 5 marta burilish) dasturini qog'ozda tuzib keling."]
  },
  {
    n: 12, mod: 2, t: "Labirintdan avtonom chiqish: Ultratovush va Giroskop hamkorligi",
    goal: "O'quvchilar ikki datchik — Ultratovush (`4-port`) va Giroskop (`2-port`) ni yagona algoritmda birlashtirib, haqiqiy va 3D virtual labirintdan devorlarga urilmay MARRA zonasiga chiqishni bajaradi.",
    out: ["«Devorgacha yur → to'xta → giroskop bilan 90° buril» modulli labirint strategiyasini qo'llaydi", "3D Simulyatorning «Labirint» maydonida 120 soniya ichida yashil MARRAga yetib boradi", "Noma'lum burilishli yo'lakda o'ng va chap masofani tekshirib yo'l tanlash algoritmini tuzadi"],
    need: ["Driving Base roboti (`2-port` Giroskop + `4-port` Ultratovush), labirint bortlari, hamda 3D Robot Simulyatori (`Labirint` maydoni)"],
    plan: [["6", "Masalani qo'yish: Labirint koridorlari har xil uzunlikda bo'lsa, santimetr o'lchamasdan qanday o'tamiz?"], ["15", "1-qism (3D Simulyatorda): «Labirint» maydonida masofa sensori va giroskop bilan MARRAga chiqish."], ["16", "2-qism (EV3 robotda / Ilg'or mantiq): Devorga kelganda o'ngga qarab masofani tekshirish — ochiq bo'lsa yurish, yopiq bo'lsa orqaga (chapga) burilish!"], ["4", "«Labirint» o'yini."], ["4", "Natijalar tahlili va test."]],
    tips: ["3D Simulyatorning «Labirint» maydoni ushbu dars uchun ideal poligon! Undagi burilishlar tartibi: devorgacha (`< 12 sm`) yurish → chapga `-90°` → devorgacha → chapga `-90°` → devorgacha → o'ngga `+90°` → devorgacha → o'ngga `+90°` → MARRA!", "Haqiqiy labirintda devorga juda yaqin (`5 sm`) kelib to'xtalsa, burilayotganda robotning orqa burchagi yoki simi devorga tegib qoladi — `12–15 sm` masofada to'xtash eng qulay!"],
    pt: "Amaliy ish: «Labirint zabt etuvchisi»",
    steps: [
      "3D Robot Simulyatorini oching va maydonlar ro'yxatidan **«Labirint»** ni tanlang.",
      "Sensorlar panelini tekshiring: `2-port` da Giroskop, `4-port` da Masofa sensori ulangan bo'lsin.",
      "Birinchi yo'lak uchun zanjir tuzing: `Rul 0, Quvvat 45 bilan yurish` → `4-port masofa < 12 sm bo'lguncha kutish` → `Motorlarni to'xtatish` → `Giroskop bo'yicha -90° (chapga) burilish`.",
      "Labirint yo'laklariga qarab keyingi burilishlarni (`-90°`, `+90°`, `+90°`) davom ettiring va yashil **MARRA** zonasiga kiring!",
      "Endi «universal labirint» algoritmini sinang: `Doimo takrorlash` ichida robot devorgacha (`< 14 sm`) borib to'xtasin va o'ngga `+90°` burilsin.",
      "Burilgach `Agar 4-port masofa < 20 sm bo'lsa` (demak o'ng tomon ham boshi berk devor!), robot `-180°` orqaga qayrilib chap yo'lakdan ketsin!"
    ],
    extra: ["Labirintdan chiqish vaqtini 35 soniyadan kamaytirish uchun yo'laklarda `Gyro Straight` tezligini oshirib optimallashtiring.", "O'ng qo'l qoidasi (Right-hand rule) qanday labirintlarda har doim chiqish yo'lini topa olishini o'rganing."],
    ask: [
      ["Labirintda vaqt yoki santimetr o'rniga `masofa < 12 sm` kutishning afzalligi nimada?", "Yo'lak 40 sm bo'ladimi yoki 150 sm bo'ladimi — robot baribir devor oldida kerakli joyda o'zi to'xtaydi!"],
      ["Nima uchun labirintda ketma-ket 4–5 marta burilganda Giroskop shart?", "Giroskopsiz har burilishda 3–5° xato yig'ilib, 3-yo'lakdayoq robot yon devorga borib uriladi."],
      ["Devorga 3 sm qolganda to'xtasak burilish paytida nima sodir bo'ladi?", "Robotning old datchigi yoki orqa burchagi burilayotib devorga taqalib qoladi."],
      ["O'ngga 90° burilganda oldinda yana yaqin devor tursa robot nima qilishi kerak?", "180° ga qayrilib qarama-qarshi (chap) yo'lakni tanlashi kerak."]
    ],
    quiz: [
      ["Labirint vazifasida qaysi ikkita datchik asosiy juftlik hisoblanadi?", "Ultratovush masofa datchigi (4-port) va Giroskop (2-port)", "Faqat tovush dinamigi", "O'rta motor va chiroq"],
      ["3D Simulyatorda 3-portdagi blokni 4-portdagi masofa datchigiga ishlatsak nima bo'ladi?", "Port xatosi chiqib, qaysi portni tanlash kerakligi o'zbekcha ko'rsatiladi", "Kompyuter o'chib qoladi", "Robot uchib ketadi"],
      ["Robot o'ngga +90° burilib yo'l yopiqligini ko'rgach, chap yo'lakka o'tish uchun necha gradusga buriladi?", "-180° ga", "+10° ga", "+360° ga"],
      ["Yo'lak ichida devorga parallel yurish uchun qaysi usul yordam beradi?", "Har yo'lak boshida giroskop burchagini aniq ushlash", "Ko'zni yumib 100% quvvat berish", "Coast rejimida tashlab qo'yish"],
      ["Qutqaruv robotlari vayronalar va g'orlar ichida harakatlanishda nimaga tayanadi?", "Masofa skanerlari (ultratovush / LiDAR) va inersial giroskoplarga", "Qog'oz xaritaga", "Faqat quyosh nuriga"]
    ],
    game: {
      type: "grid",
      title: "Labirint algoritmi sinovi",
      desc: "Robotni barcha burilishlardan bexato o'tkazib MARRAga (🏁) olib chiqing:",
      levels: [
        { map: ["S.#..", "..#..", ".##..", "....F"] },
        { map: ["S...#", "###.#", "#...#", "#.###", "#...F"] }
      ]
    },
    topic: [
      { e: "🧩", h: "Sensor Fusion — Datchiklar ittifoqi", p: "Bitta datchik bilan murakkab dunyoni tushunib bo'lmaydi: Ultratovush oldindagi masofani biladi, lekin qancha burilganini bilmaydi; Giroskop burchakni biladi, lekin oldindagi devorni ko'rmaydi. Ularning birlashuvi — haqiqiy avtonom navigatsiyadir!", q: "Haydovchisiz (avtopilot) avtomobilda nechta turdagi datchik birga ishlaydi?", a: "Kameralar, radarlar, ultratovush datchiklari, LiDAR va GPS + Giroskop birgalikda ishlaydi." },
      { e: "🧱", h: "«O'ng qo'l qoidasi» algoritmi", p: "Qadimgi labirintlardan chiqish qoidasi: agar kirishdanoq o'ng qo'lingizni devordan uzmasdan yuraversangiz, halqasimon bo'lmagan har qanday labirintdan albatta chiqish eshigini topasiz!", q: "Buning uchun robotga ikkinchi ultratovush datchigini qayerga o'rnatsa bo'ladi?", a: "Robotning o'ng yonboshiga — yon devorgacha doim 10 sm masofa ushlab yurish uchun!" },
      { e: "🛠", h: "Qadam-baqadam (Step-by-step) tekshirish", p: "Labirint dasturi uzayib ketganda robot qaysi burilishda adashganini topish qiyinlashadi. 3D Simulyatordagi «Qadam-baqadam» rejimini yoqsangiz, har bitta blok bajarilishini birma-bir kuzata olasiz.", q: "Haqiqiy EV3 da qaysi blokdamiz ekanini qanday bilamiz?", a: "Har yo'lak raqamini (`1, 2, 3...`) EV3 ekraniga chiqarib borish orqali!" }
    ],
    prog: [
      { t: "Universal labirint qadami", b: ["y:▶ Boshlanganda", "o:♾ Doimo takrorlash", "b:↑ Rul 0 · 40%", "o:⏳ Kutish: 4-port < 14 sm", "b:■ To'xtash", "b:↻ Gyro +90°", "o:❓ Agar (4-port < 20 sm)", "b:↺ Gyro −180°"] }
    ],
    video: [["5Z6x7C8v9B0", "EV3 Labirintdan chiqish algoritmi (Ultrasonic + Gyro)"], ["3X4c5V6b7N8", "EV3 Navigatsiya asoslari"]],
    yq: "EV3 maze solver ultrasonic gyro sensor tutorial",
    hw: ["3D Simulyatorning «Labirint» maydonida o'z shaxsiy rekordingizni yangilang (40 soniyadan kam vaqtga harakat qiling!)."]
  },
  {
    n: 13, mod: 2, t: "Rang va yorug'lik datchigi (Color Sensor): 3 xil ish rejimi va kalibrlash",
    goal: "O'quvchilar EV3 Rang datchigini (`3-port`) pastga qaratib o'rnatish qoidasini (5–12 mm balandlik), uning 3 ta rejimini (`Color`, `Reflected Light Intensity`, `Ambient Light`) hamda qora va oq sirtlarni o'lchab o'rtacha chegara (threshold) hisoblashni o'rganadi.",
    out: ["Rang datchigini shassi oldiga polga tik va 8–10 mm balandlikda to'g'ri o'rnatadi", "Rang (`Color`) va Qaytgan nur (`Reflected Light`, 0–100%) rejimlarini amalda farqlaydi", "Qora chiziq va oq maydonni o'lchab, chegara formulasini $\text{Chegara} = (\text{Oq} + \text{Qora}) / 2$ hisoblaydi"],
    need: ["Driving Base roboti, EV3 Rang datchigi (`3-port`), oq maydon va qora chiziqli poligon, rangli kartochkalar"],
    plan: [["6", "Savol: Avtomatlashtirilgan pochta omborida robotlar qanday qilib poldagi chiziqlar va rangli stikerlar bo'yicha adashmay yuradi?"], ["10", "Rang datchigining 3 ta rejimi: Qizil chiroq (`Reflected`), Ko'k chiroq (`Ambient`), Uch rangli RGB chiroq (`Color`). Balandlik siri: 5–12 mm!"], ["21", "Amaliy ish: Qora chiziqda to'xtash, «Shtrix-kod» sanash va rangli belgilarni ovoz bilan aytuvchi robot!"], ["4", "«Saralash» o'yini."], ["4", "Xulosa va test."]],
    tips: ["Datchikni o'rnatishdagi oltin qoidani chizg'ich bilan tekshirtiring: datchik oynasi poldan **8–10 mm** (taxminan bitta LEGO balka qalinligi) balandda bo'lishi kerak! Polga ishqalansa ham, 3 sm tepada tursa ham noto'g'ri ishlaydi.", "Chiziq aniqlashda «Qora rangni ko'rsa» (`Color = Black`) emas, **«Qaytgan nur < Chegara» (`Reflected Light < 45%`)** rejimini ishlatishni qat'iy o'rgating — chunki chiziq chetida `Color` rejimi kulrangni ko'k yoki yashil deb adashtirib yuboradi!"],
    pt: "Amaliy ish: «Chiziq detektori va Rang bilimdoni»",
    steps: [
      "Rang datchigini robotning old o'rta qismiga, oynasini tik pastga qaratib (poldan ~8 mm balandlikda) o'rnating va `3-port` ga ulang.",
      "EV3 `Port View` da `3-port` → `Col-Reflect` rejimini tanlang: robotni **qora chiziq** ustiga qo'yib sonni yozib oling (masalan, `8%`), keyin **oq maydon** ustiga qo'yib o'lchang (masalan, `82%`).",
      "O'rtacha chegarani hisoblang: $(8 + 82) / 2 = 45\%$.",
      "**1-mashq (Chiziqda to'xtash):** Robot oq maydondan oldinga yursin, `3-port qaytgan nur < 45%` bo'lishi bilan qora chiziq ustida taqqa to'xtasin!",
      "**2-mashq (Zebra chiziq sanagich):** Polga ketma-ket 3 ta qora lenta yopishtiring; robot ulardan o'tayotib har bir qora chiziqda «bip!» etsin va 3-chiziqda to'xtasin (maslahat: qorani ko'rgach, yana oqqa `> 55%` chiqishini ham kutish kerak!).",
      "**3-mashq (Rang bilimdoni):** Datchikni `Color` rejimiga o'tkazing: robot qizil belgi ustidan o'tsa «Red», yashilda «Green», sariqda «Yellow» deb ovoz chiqarsin!"
    ],
    extra: ["`Ambient Light` (tashqi yorug'lik) rejimida datchikni tepaga qaratib o'rnating: xona chirog'i o'chirilsa yoki datchik ustini kaft bilan yopsangiz robot «tun bo'ldi» deb faralarini yoqsin.", "Qora chiziq bilan o'ralgan «ring» ichidan chiqib ketmay yuruvchi robot dasturini yozing."],
    ask: [
      ["Rang datchigi «Qaytgan nur» (`Reflected Light`) rejimida ishlaganda oynasidan qaysi rangda nur chiqadi?", "Qizil svetodiod nuri chiqadi."],
      ["Nima uchun qora sirtda qaytgan nur qiymati kichik (~5–10%), oq sirtda esa katta (~80–95%) bo'ladi?", "Qora rang nurni yutadi (deyarli qaytarmaydi), oq rang esa nurning deyarli barchasini datchikka qaytaradi."],
      ["Chegara (threshold) qiymati nima uchun aynan `(Oq + Qora) / 2` qilib olinadi?", "Kunduzgi yoki kechki xona yorug'ligi o'zgarganda ham qora va oq o'rtasidagi eng ishonchli chegara bo'lishi uchun."],
      ["3 ta qora chiziqni sanashda nega bitta chiziqni robot 5–6 marta sanab yuborishi mumkin?", "Agar qorani ko'rgandan so'ng «oq maydonga chiqishni kutish» qo'yilmasa, robot chiziq ustidan o'tib bo'lguncha uni qayta-qayta sanayveradi!"]
    ],
    quiz: [
      ["EV3 Rang datchigi standart bo'yicha qaysi portga ulanadi?", "3-portga", "B-portga", "2-portga"],
      ["Rang datchigini polga nisbatan qanday balandlikda o'rnatish eng to'g'ri?", "5–12 mm (taxminan 1 balka eni) balandlikda, tik pastga qaratib", "15 sm balandlikda", "Polga qattiq ishqalanadigan qilib"],
      ["Agar oq maydon = 86%, qora chiziq = 10% bo'lsa, o'rtacha chegara (threshold) nechaga teng?", "48%", "96%", "10%"],
      ["Qora chiziqni aniq va tez sezish uchun datchikning qaysi rejimi ishlatiladi?", "Reflected Light Intensity (Qaytgan nur, 0–100%)", "Ambient Light (Xona yorug'ligi)", "Touch Bumped"],
      ["Rang aniqlash (`Color`) rejimida EV3 datchigi nechtagacha standart rangni taniydi?", "7 ta rangni (qora, ko'k, yashil, sariq, qizil, oq, jigarrang) va rangsiz holatni", "16 million rangni", "Faqat oq va qorani"]
    ],
    game: {
      type: "sort",
      title: "Rang datchigining 3 ta rejimi",
      desc: "Har bir vazifa uchun datchikning to'g'ri ish rejimini tanlang:",
      cats: ["Qaytgan nur (Reflected)", "Rang aniqlash (Color)", "Tashqi nur (Ambient)"],
      items: [
        ["Qora chiziq va oq pol chegarasini 0–100% da o'lchash", 0],
        ["Qizil, sariq, yashil va ko'k kubiklarni ajratish", 1],
        ["Xonada chiroq yoqilgani yoki fonar tutilganini sezish", 2],
        ["Chiziq bo'ylab silliq yurish algoritmi uchun", 0],
        ["WRO da qizil marker ustida to'xtash uchun", 1],
        ["Datchikdan ko'kimtir chiroq yonib tashqi nurni o'lchashi", 2]
      ]
    },
    topic: [
      { e: "🔦", h: "Yorug'likning qaytish fizikasi", p: "Quyoshli kunda qora kiyim tez qiziydi, oq kiyim salqin turadi — chunki qora yutadi, oq qaytaradi! EV3 datchigi ham o'zi qizil nur sochib, fotodiod orqali qancha foiz nur qaytganini o'lchaydi.", q: "Yaltiroq ko'zguga qaratilsa necha foiz qaytaradi?", a: "Deyarli 100%!" },
      { e: "📏", h: "Kalibrlash — professional odat", p: "Maktab sinfida o'lchagan chegara 45% bo'lishi mumkin, musobaqa zalidagi projektorlar ostida esa oq = 95%, qora = 19% bo'lib, chegara 57% ga ko'tariladi! Startdan oldin 30 soniyada qayta o'lchash ko'plab jamoalarni mag'lubiyatdan qutqaradi.", q: "3D Simulyatorda qora va oq qiymatlar nechaga teng?", a: "Qora chiziqda ≈ 5%, oq maydonda ≈ 100%, ideal chegara = 50%!" },
      { e: "🦓", h: "Chiziqlarni sanash mantiqi (Edge detection)", p: "Robot tezligi 1 m/s emas: u qora lenta ustidan 0.2 soniya davomida o'tadi, EV3 esa shu vaqtda siklni 50 marta aylantiradi! Shuning uchun «Qorani kut (`< 45`) → sanoqqa 1 qo'sh → Oqni kut (`> 55`)» juftligi ishlatiladi.", q: "Bu usul elektronikada nima deb ataladi?", a: "Signal frontini (o'tish chegarasini) tutish." }
    ],
    prog: [
      { t: "3 ta qora chiziqni sanab to'xtash", b: ["y:▶ Boshlanganda", "b:↑ Yurishni boshlash 35%", "o:🔁 3 marta takrorlash", "o:⏳ Kutish: 3-port < 45%", "p:🔊 Bip!", "o:⏳ Kutish: 3-port > 55%", "b:■ To'xtash"] }
    ],
    video: [["7M8n9B0v1C2", "EV3 Rang va yorug'lik datchigi: 3 ta rejim va kalibrlash"], ["vv5X3zzkBk4", "Qora chiziqda to'xtash va chiziq sanash"]],
    yq: "EV3 Classroom Color Sensor reflected light intensity threshold tutorial",
    hw: ["Uyda turli rangdagi buyumlar (qora daftar, oq varaq, ko'k jild, kulrang stol) qizil nurni ko'p yoki kam qaytarishini taxminiy tartibda (0% dan 100% gacha) joylashtiring."]
  },
  {
    n: 14, mod: 2, t: "Qora chiziq bo'ylab yurish (1-qism): Ikki holatli («zig-zag» / releli) algoritm",
    goal: "O'quvchilar bitta rang datchigi bilan qora chiziqning o'rtasidan emas, balki **chegarasidan (chetidan)** yurish tamoyilini tushunib, `Agar / aks holda` bloklari yordamida releli («o'rdakcha / zig-zag») chiziq kuzatuvchi robot yaratadi.",
    out: ["Nima uchun bitta datchikli robot chiziq o'rtasida emas, oq-qora chegarasida yurishini tushuntiradi", "`Agar qora bo'lsa o'ngga, aks holda chapga` releli chiziq bo'ylab yurish dasturini yozadi", "Burilish burchagi va quvvatni trassa egriligiga moslab sozlaydi"],
    need: ["Driving Base roboti (`3-port` Rang datchigi), oval qora chiziqli maydon va 3D Robot Simulyatori (`Chiziq: oddiy aylana`)"],
    plan: [["7", "Asosiy sir kashfiyoti: ko'zingiz faqat bitta nuqtani ko'radigan trubkadan qarayapti — qora yo'lak o'rtasida yursangiz chapga chiqdingizmi yoki o'nggami bilib bo'ladimi? Chetidan yursangiz-chi!"], ["9", "Ikki holatli (Releli / Zig-zag) algoritm: qora ko'rinsa → oqqa buril, oq ko'rinsa → qoraga buril!"], ["21", "Amaliy ish: Haqiqiy poligonda va 3D Simulyatorning «Chiziq: oddiy aylana» maydonida birinchi to'liq aylanani bosib o'tish."], ["4", "«Tartibga sol» o'yini."], ["4", "Tahlil: nega robot «o'rdakdek» chayqalib yuryapti? Keyingi darsga ko'prik."]],
    tips: ["Doskaga qalin qora chiziq chizib, uning **o'ng qirrasini** qizil bo'r bilan belgilang: «Robotimiz qora chiziq ustida emas, qora va oq tutashgan mana shu chegara ustida raqsga tushib yuradi!»", "Agar robot chiziqning chap chetiga qo'yilsa, u chiziqdan teskari tomonga qochib ketadi! Qaysi chetga qo'yish dasturdagi burilish ishorasiga mos bo'lishi kerakligini amalda ko'rsating."],
    pt: "Amaliy ish: «Birinchi avtonom trassa: Zig-zag chiziq kuzatuvchi»",
    steps: [
      "Robotni qora chiziqning **o'ng chetiga** joylashtiring (datchik yarmi qora, yarmi oq ustida tursin).",
      "Avvalgi darsdagi chegarani eslang (simulyatorda `50%`, haqiqiy maydonda `Port View` da o'lchangan `(Oq+Qora)/2`, masalan `45%`).",
      "`Doimo takrorlash` siklini oching va ichiga `Agar / aks holda` (`If / Else`) blokini joylang.",
      "Shartga `3-port qaytgan nur < 50%` (datchik qora chiziq ichiga kirib ketdi!) deb yozing.",
      "**Agar shart rost bo'lsa (qora):** robot o'ngga — oq maydon tomonga burilsin (`Rul: +35, Quvvat: 25%` yoki `Tank: Chap 35%, O'ng 10%`).",
      "**Aks holda (oq):** robot chapga — qora chiziq tomonga qaytsin (`Rul: -35, Quvvat: 25%` yoki `Tank: Chap 10%, O'ng 35%`).",
      "3D Simulyatorda **«Chiziq: oddiy aylana»** maydonida va haqiqiy poligonda sinab ko'ring: robot to'liq aylana yasab startga yetib kelgan vaqtini yozib oling!"
    ],
    extra: ["Endi robotni chiziqning **chap chetidan** yuradigan qilib o'zgartiring — buning uchun kodda nimani almashtirish kifoya?", "Quvvatni 25% dan 60% ga ko'tarib ko'ring: burilishda nega robot chiziqni yo'qotib qo'ydi?"],
    ask: [
      ["Nima uchun bitta datchik bilan qora chiziqning qoq o'rtasidan yurib bo'lmaydi?", "O'rtadan chiqib oq rangni ko'rganda robot chapga chiqib ketdimi yoki o'ngga chiqib ketdimi ajrata olmaydi!"],
      ["Chiziqning o'ng chetidan yurayotgan robot oq rangni (`> 50%`) ko'rsa qaysi tomonga burilishi kerak?", "Chap tomonga, chunki qora chiziq uning chap tomonida qolgan."],
      ["Nima uchun bu usul «zig-zag» yoki «releli» algoritm deb ataladi?", "Datchik faqat 2 xil buyruq (keskin chapga yoki keskin o'ngga) bergani uchun robot to'xtovsiz chayqalib yuradi."],
      ["Keskin burilishli joyda robot chiziqdan chiqib ketsa nimani o'zgartiramiz?", "Umumiy yurish tezligini pasaytiramiz va `Rul` burilish keskinligini oshiramiz (masalan, `±35` dan `±55` ga)."]
    ],
    quiz: [
      ["Bitta rang datchikli robot aslida nimani kuzatib yuradi?", "Qora chiziq bilan oq maydon tutashgan chegarani (chetni)", "Faqat qora chiziq o'rtasini", "Devor soyasini"],
      ["Releli algoritmda nechta holat (shart tarmog'i) bor?", "2 ta holat (`Agar` — qora, `Aks holda` — oq)", "100 ta silliq holat", "Shart umuman yo'q"],
      ["Releli algoritmning asosiy kamchiligi nimada?", "To'g'ri yo'lda ham bekorga zig-zag chayqalib vaqt yo'qotadi", "Umuman burila olmaydi", "Faqat qorong'ida ishlaydi"],
      ["Chiziq bo'ylab yurish kodi qaysi sikl ichida turishi shart?", "`Doimo takrorlash` (Forever) yoki shartli takrorlash sikli ichida", "Siklsiz bir marta", "Faqat `Wait 5 seconds` ichida"],
      ["Robot start qo'yilishi bilan chiziqdan teskari tomonga aylanib ketsa sababi nima?", "Chiziqning boshqa chetiga qo'yilgan yoki `+` va `-` rul o'rni almashgan", "Batareya 100% to'lgan", "Ekran yoqilmagan"]
    ],
    game: {
      type: "order",
      title: "Releli chiziq kuzatish mantiqi",
      desc: "O'ng chetdan yuruvchi zig-zag algoritm qadamlarini tartibga keltiring:",
      steps: [
        "Robotni qora chiziqning o'ng chegarasiga joylashtirish",
        "Doimo takrorlash siklini ishga tushirish",
        "3-port qaytgan nur qiymatini chegara (50%) bilan solishtirish",
        "Agar nur < 50% (qora) bo'lsa — Rul +35 bilan o'ngga (oqqa) burish",
        "Aks holda (oq) — Rul -35 bilan chapga (qoraga) qaytarish"
      ]
    },
    topic: [
      { e: "🦆", h: "«O'rdakcha yurish» (Bang-Bang Control)", p: "Muhandislikda faqat «yoqish / o'chirish» yoki «chapga / o'ngga» deb ishlaydigan tizim releli (bang-bang) regulyator deyiladi. Xuddi eski dazmol qizisa o'chib, sovisa yonganidek, robotimiz ham chegara atrofida tinmay chayqaladi.", q: "Bu algoritm qayerda juda qo'l keladi?", a: "Tushunish juda oson va past tezlikdagi keskin burilishlarda ishonchli ishlaydi!" },
      { e: "🧭", h: "O'ng chet va Chap chet qoidasi", p: "Xuddi avtomobil yo'lining o'ng va chap bo'lagi bo'lganidek, bitta qora chiziqning ikkita qirrasi bor. Qora chiziqning o'ng chetida: chapda — qora, o'ngda — oq. Chap chetida esa aksincha!", q: "Yopiq halqa trassada o'ng chetdan yurish bilan chap chetdan yurishning qaysi biri qisqaroq?", a: "Soat yo'nalishida aylanayotganda ichki qirra biroz qisqaroq bo'ladi!" },
      { e: "🚀", h: "Qanday qilib chayqalmasdan 2 barobar tez yursa bo'ladi?", p: "Tasavvur qiling: velosipedchi sal chetga og'sa rulni 5° ga buradi, qattiq og'sagina 40° ga buradi, to'g'ri ketsa rulni 0° ushlaydi! Keyingi darsda robotimizga xuddi shu **Proporsional boshqaruv** aqlini beramiz!", q: "Simulyatorda releli usul bilan bir aylana qancha vaqt oladi?", a: "Taxminan 45–55 soniya; keyingi darsda proporsional usul bilan buni 30 soniyaga tushiramiz!" }
    ],
    prog: [
      { t: "Releli (Zig-zag) chiziq bo'ylab yurish", b: ["y:▶ Boshlanganda", "o:♾ Doimo takrorlash", "o:❓ Agar (3-port < 50%)", "b:↻ Rul +35 · Quvvat 25%", "o:Aks holda", "b:↺ Rul −35 · Quvvat 25%"] }
    ],
    video: [["9B8v7C6x5Z4", "EV3 Qora chiziq bo'ylab yurish: 1-qism (Zig-zag usuli)"], ["7M8n9B0v1C2", "Nega datchik chiziq chetida yuradi?"]],
    yq: "EV3 Classroom line follower two state switch tutorial",
    hw: ["3D Simulyatorning «Chiziq: oddiy aylana» maydonida releli dasturingizning vaqt natijasini yozib oling — keyingi darsda uni proporsional algoritm bilan bellashtiramiz!"]
  },
  {
    n: 15, mod: 2, t: "Qora chiziq bo'ylab yurish (2-qism): Proporsional (P) regulyator",
    goal: "O'quvchilar zamonaviy boshqaruv nazariyasining yuragi — Proporsional regulyator ($u = K_p \cdot e$) formulasini tushunib, chiziq bo'ylab ravon va yuqori tezlikda harakatlanuvchi musobaqa darajasidagi dastur yaratadi.",
    out: ["Xatolik (`xato = nishon - yorug'lik`) ishorasi va miqdorini og'zaki hisoblay oladi", "`Rul = (50 - yorug'lik) × Kp` formulasini atigi bitta qatorda dasturlaydi", "3D Simulyatorda va EV3 da $K_p$ koeffitsientini sozlab, oldingi darsdagi vaqtni 1.5–2 barobar yaxshilaydi!"],
    need: ["Driving Base roboti (`3-port` Rang datchigi), poligon va 3D Robot Simulyatori (`Chiziq: oddiy aylana`)"],
    plan: [["8", "Muammo tahlili va kashfiyot: `Agar/Aks holda` siz, bitta matematik formula bilan ham to'g'ri yurish, ham yumshoq, ham keskin burilish mumkinmi?!"], ["9", "Proporsional qonun doskada: 3 ta nuqtani tekshiramiz — yorug'lik `50` (xato `0` → rul `0`!), yorug'lik `10` (qora → rul `+48`), yorug'lik `90` (oq → rul `-48`)."], ["20", "Amaliyot va poyga: 3D Simulyatorda va poligonda P-regulyatorni qurish, $K_p$ koeffitsientini (`0.5`, `1.2`, `3.0`) tajribada sinash!"], ["4", "«Juftini top» o'yini."], ["4", "Eng tez vaqt ko'rsatgan guruhlarni e'lon qilish va test."]],
    tips: ["Doskada 3 ta misolni bolalarning o'ziga yechtiring (`nishon = 50`, `Kp = 1.2` deb olib): 1) `yorug'lik = 50` → `rul = 0` (chayqalmay to'ppa-to'g'ri uchadi!); 2) `yorug'lik = 40` → `rul = +12` (salgina o'ngga); 3) `yorug'lik = 10` → `rul = +48` (keskin o'ngga!). O'quvchilar bitta ko'paytirish amali `If/Else` dan qanchalik aqlli ekanini ko'rib hayratda qolishadi!", "$K_p$ juda kichik (`0.3`) bo'lsa robot burilishda «dangasa» bo'lib chiziqdan chiqib ketishini, juda katta (`3.5`) bo'lsa mast odamdek qattiq chayqalishini (tebranish / osillyatsiya) jonli ko'rsating."],
    pt: "Amaliy ish: «Poygachi P-regulyator»",
    steps: [
      "3D Simulyatorning **«Chiziq: oddiy aylana»** maydonini (yoki EV3 Classroom ni) oching.",
      "Kecha yozgan `Agar / Aks holda` blokini olib tashlang — bugun bizga u kerak bo'lmaydi!",
      "`Doimo takrorlash` ichiga bitta `Rul bilan yurish` (`Move Steering`) blokini qo'ying va quvvatni `35–40%` qiling.",
      "Matematika bo'limidan ayirish (`−`) va ko'paytirish (`×`) bloklarini olib, `Rul` uyasiga joylang: `(50 − 3-port qaytgan nur) × 1.2` (haqiqiy EV3 da `50` o'rniga o'z chegarangizni qo'ying).",
      "▶ Ishga tushiring! Robot to'g'ri chiziqda silliq ketishi va burilishda yengil qayrilishini kuzating — vaqtni kechagi zig-zag natijangiz bilan solishtiring!",
      "Tajriba o'tkazing: koeffitsientni `0.3` qilib ko'ring (nima bo'ldi?), keyin `3.0` qilib ko'ring (nima bo'ldi?).",
      "Quvvat va $K_p$ ning eng uyg'un juftligini topib, aylanani **25–30 soniyadan tezroq** bosib o'ting!"
    ],
    extra: ["3D Simulyatorda muharrir tepasidagi **«Ikkalasi»** (Bloklar + Python) yorlig'ini ochib, P-regulyator Pythonda atigi 3 qator kod ekanini ko'ring!", "Ikki datchikli P-regulyator formulasini o'ylab toping: `xato = chap_datchik - o'ng_datchik`!"],
    ask: [
      ["Proporsional boshqaruvda datchik aynan chegara (`50%`) ustida ketayotgan bo'lsa `Rul` nechaga teng bo'ladi?", "`50 - 50 = 0`, demak `Rul = 0` — robot chayqalmasdan to'g'ri oldinga yuradi!"],
      ["Proporsional koeffitsient ($K_p$) juda kichik tanlansa robot o'zini qanday tutadi?", "Rul yetarlicha burilmay, burilishda chiziqdan to'g'riga chiqib ketadi."],
      ["$K_p$ haddan tashqari katta tanlansa nima yuz beradi?", "Kichik xatoga ham haddan ortiq keskin burilib, kuchli tebranadi (chayqaladi) va chiziqni yo'qotishi mumkin."],
      ["Nima uchun bu usul «proporsional» deb ataladi?", "Chunki burilish kuchi (ta'sir) yo'l qo'yilgan xatolik miqdoriga to'g'ri proporsional!"]
    ],
    quiz: [
      ["`Rul = (50 - yorug'lik) × 1.5` formulasida yorug'lik `30%` bo'lsa, `Rul` nechaga teng chiqadi?", "+30", "-30", "0"],
      ["Xuddi shu formulada yorug'lik `70%` (oq tomonga o'tdi) bo'lsa, `Rul` nechaga teng bo'ladi?", "-30 (chapga qaytaradi)", "+30", "+105"],
      ["Koeffitsient ($K_p$) haddan tashqari katta bo'lganda robotda qanday holat kuzatiladi?", "Kuchli chayqalish (tebranish)", "Joyida uxlab qolish", "G'ildirak aylanmay qolish"],
      ["Proporsional regulyator releli (zig-zag) usuldan nimasi bilan ustun?", "To'g'ri joyda tekis va tez yuradi, xato katta bo'lgandagina kuchli buriladi", "Datchiksiz ishlaydi", "Faqat oq qog'ozda turadi"],
      ["Muhandislikda P-regulyatorning to'liq oilasi qaysi 3 harf bilan ataladi?", "PID-regulyator (Proporsional-Integral-Differensial)", "USB-regulyator", "LED-regulyator"]
    ],
    game: {
      type: "memory",
      title: "P-Regulyator hisoblagichi (Nishon = 50, Kp = 1.2)",
      desc: "Datchik qiymati va hosil bo'ladigan Rul buyrug'ini juftlang:",
      pairs: [
        ["Yorug'lik = 50%", "Rul = 0 (To'g'ri yuradi)"],
        ["Yorug'lik = 40%", "Rul = +12 (Yengil o'ngga)"],
        ["Yorug'lik = 10%", "Rul = +48 (Keskin o'ngga)"],
        ["Yorug'lik = 60%", "Rul = −12 (Yengil chapga)"],
        ["Yorug'lik = 90%", "Rul = −48 (Keskin chapga)"],
        ["Kp juda katta", "Robot kuchli chayqaladi"]
      ]
    },
    topic: [
      { e: "🏎", h: "Boshqaruv nazariyasi shedevri: P-regulyator", p: "Siz hozirgina universitetlarda va aerokosmik sanoatda o'tiladigan Avtomatik Boshqaruv Nazariyasining asosiy qonunini amalda qo'lladingiz! Raketa dvigatelining og'ishi ham, konditsioner invertori ham, poyga robotlari ham aynan `Ta'sir = Kp × Xato` qonuni asosida ishlaydi.", q: "PID regulyatordagi «D» (Differensial) qismi keyinchalik nimaga yordam beradi?", a: "Tez o'zgarayotgan xatoni oldindan «tormozlab», chayqalishni so'ndiradi — 8-sinf va musobaqalarda buni Pythonda yozamiz!" },
      { e: "⚖️", h: "Tezlik va Kp balansi", p: "Past tezlikda (30%) kichikroq $K_p$ (`1.0–1.2`) silliq ishlaydi. Tezlikni 50–60% ga ko'targanda esa burilishlarga ulgurish uchun ko'pincha boshqacha sozlash talab qilinadi.", q: "Qora chiziq juda ingichka bo'lsa tezlikni qanday tanlash kerak?", a: "Ehtiyotkorroq (pastroq), chunki katta tezlikda datchik ingichka chiziq ustidan sezmay sakrab o'tib ketishi mumkin!" },
      { e: "👯", h: "Ikki rang datchigi bilan yanada tezroq!", p: "WRO chempionlari chiziqning ikki chetiga 2 ta rang datchigi o'rnatadi (`2-port` va `3-port`). Shunda chegara hisoblash ham kerak emas: `xato = chap_nur - o'ng_nur`! Ikkalasi oqda bo'lsa `80 - 80 = 0`, chap qoraga tegsa `10 - 80 = -70`!", q: "Ikki datchikli robot T-chorrahaga kelganda ikkala datchik nimani ko'radi?", a: "Ikkalasi ham baravar qora rangni ko'radi — chorrahani aniqlash juda osonlashadi!" }
    ],
    prog: [
      { t: "Proporsional chiziq kuzatuvchi (1 qatorli mantiq)", b: ["y:▶ Boshlanganda", "o:♾ Doimo takrorlash", "r:xato = 50 − (3-port nur)", "b:↑ Rul (xato × 1.2) · Quvvat 40%"] }
    ],
    video: [["1Z2x3C4v5B6", "EV3 Proporsional chiziq bo'ylab yurish (Proportional Line Follower)"], ["9B8v7C6x5Z4", "Kp koeffitsientini to'g'ri sozlash"]],
    yq: "EV3 proportional line follower tutorial Kp",
    hw: ["Formulani tekshiring: agar `nishon = 45`, `Kp = 1.5` bo'lsa, datchik `15%`, `45%` va `75%` ko'rsatganda `Rul` nechaga teng bo'lishini daftarda hisoblang."]
  },
  {
    n: 16, mod: 2, t: "2-modul yakuniy loyihasi: «Aqlli omborxona kuryeri»",
    goal: "O'quvchilar 2-moduldagi barcha datchiklarni (Tegish start tugmasi, Rang datchigi bilan P-chiziq bo'ylab yurish, Ultratovush bilan yo'ldagi to'siq oldida avariya tormozlanishi va o'rta motorli yuk yetkazish) yagona sanoat AGV robotida birlashtiradi.",
    out: ["Bir vaqtning o'zida Rang va Ultratovush datchiklarini bitta siklda tekshiruvchi dastur yozadi", "Yo'lga odam/to'siq chiqsa to'xtab kutadigan, yo'l ochilgach yana chiziq bo'ylab harakatni davom ettiradigan xavfsiz AGV yaratadi", "Manzil belgisida to'xtab, yukni tushirib beradi va loyihani himoya qiladi"],
    need: ["To'liq jihozlangan EV3 roboti (`1-port` Tegish, `3-port` Rang, `4-port` Ultratovush, `A-port` Manipulyator) yoki 3D Simulyator"],
    plan: [["5", "Sanoatdan ilhom: Amazon va zamonaviy zavodlardagi AGV (Automated Guided Vehicle) kuryer robotlari qanday ishlaydi?"], ["22", "Jamoaviy loyiha yig'ish va dasturlash: Start pedali + P-chiziq kuzatish + Xavfsizlik radari + Yuk topshirish."], ["10", "Sinov namoyishi: Mentor robot ketayotganda yo'liga kutilmaganda «ishchi» (quti yoki qo'l) qo'yadi — robot urmasdan kutishi shart!"], ["4", "«Saralash» o'yini."], ["4", "2-modul sarhisobi va test."]],
    tips: ["Loyihaning eng zo'r dramatik lahzasi — sinov paytida kutilmaganda chiziq ustiga o'yinchoq odamcha qo'yish! Robot `4-port < 15 sm` sharti bilan chiyillab qizil chiroq yoqib to'xtaydi, odamchani olishingiz bilan yashil chiroq yoqib yo'lida davom etadi!", "Sikl sharti sifatida `Manzil chizig'iga yetguncha takrorlash` (masalan, ko'ndalang qizil tasma yoki vaqt/masofa enkoderi) ishlating, sikldan chiqqach yuk ko'targichni oching."],
    pt: "Loyiha: «Xavfsiz AGV Ombor Kuryeri»",
    steps: [
      "Robotga yukni yuklang va qora chiziqning o'ng chetiga qo'ying.",
      "`1-port Tegish datchigi Bumped` bo'lguncha kuting — kuryerga «Jo'na!» buyrug'i berildi.",
      "`Doimo takrorlash` (yoki manzilgacha `B motor aylanishi < 8` bo'lguncha takrorlash) siklini oching.",
      "Sikl ichida birinchi navbatda **xavfsizlikni** tekshiring: `Agar 4-port masofa < 15 sm bo'lsa` → `Harakatni to'xtatish`, `Qizil chiroq`, `Ogohlantiruvchi signal`!",
      "`Aks holda` (yo'l ochiq!) → `Yashil chiroq` va Proporsional chiziq formulasi: `Rul = (50 - 3-port nur) × 1.2, Quvvat = 35%`.",
      "Belgilangan manzilga yetib sikl tugagach: motorlarni to'xtating, `A-port` manipulyatorni ko'tarib yukni topshiring, ekranda «YETKAZILDI!» yozuvini chiqaring va 15 sm orqaga chekining!"
    ],
    extra: ["To'siq 5 soniyadan uzoq vaqt ketmasa, kuryer to'siqni giroskop yordamida o'ngdan aylanib o'tib, yana qora chiziqni topib davom etadigan detur (aylanma yo'l) algoritmini qo'shing!", "Yuk topshirilgach 180° qayrilib, chiziqning ikkinchi cheti bo'ylab BAZAga o'zi qaytib kelsin."],
    ask: [
      ["AGV qisqartmasi nimani anglatadi va qayerlarda ishlatiladi?", "Automated Guided Vehicle — zavod, omborxona va shifoxonalarda chiziq yoki datchiklar bo'yicha yuk tashuvchi avtonom aravacha."],
      ["Nima uchun sikl ichida birinchi bo'lib Ultratovush xavfsizlik sharti tekshiriladi?", "Chunki xavfsizlik har doim ustuvor: oldinda odam yoki to'siq tursa, chiziq bo'ylab yurish darhol to'xtatilishi shart."],
      ["To'siq olib tashlanganda robot nima hisobiga yana o'zi yurib ketadi?", "Sikl aylanishda davom etgani uchun keyingi tekshiruvda `masofa < 15` yolg'on chiqadi va `Aks holda` tarmog'idagi P-regulyator ishga tushadi."],
      ["Manzilga yetganini robot qaysi usullar bilan bilishi mumkin?", "Motor enkoderi orqali bosib o'tilgan aylanishlar soni yoki chiziq oxiridagi rangli (masalan, qizil) belgi orqali."]
    ],
    quiz: [
      ["2-modulda biz EV3 ning qaysi 4 ta asosiy datchigini o'rgandik?", "Tegish (Touch), Ultratovush (Ultrasonic), Giroskop (Gyro) va Rang (Color)", "Termometr, Barometr, Mikrofon va GPS", "Wi-Fi, Kamera, Lazer va Kompas"],
      ["AGV kuryer robotida yo'lga to'siq chiqqanda qaysi tarmoq ishlaydi?", "Agar 4-port < 15 sm bo'lsa → To'xta va signal ber", "Quvvatni 100% ga oshirib urib o't", "Dasturni butunlay o'chirib tashla"],
      ["Sikl sharti `B motor gradusi < 2500 bo'lguncha takrorlash` nima vazifa bajaradi?", "Robot chiziq bo'ylab aynan belgilangan masofani bosib o'tgach sikldan chiqadi", "Motorni teskari aylantiradi", "Giroskopni o'chiradi"],
      ["Bir sikl ichida 2 xil datchikni tekshirish uchun qanday tuzilma ishlatiladi?", "Ichma-ich yoki ketma-ket `Agar / Aks holda` tarmoqlanishi", "Faqat `Wait 100 seconds`", "Datchiklarni bir portga ulash"],
      ["Sanoat robotlarida qizil miltillovchi chiroq va sirena nimani bildiradi?", "Yo'lda to'siq borligini yoki avariya to'xtash holatini", "Batareya yangilanganini", "Dam olish vaqtini"]
    ],
    game: {
      type: "sort",
      title: "Qaysi vazifaga qaysi EV3 datchigi?",
      desc: "2-modul yakuniy takrorlashi — muammoni yechuvchi to'g'ri datchikni toping:",
      cats: ["Rang va Giroskop (2, 3-port)", "Tegish va Ultratovush (1, 4-port)"],
      items: [
        ["Qora chiziq chetidan proporsional silliq yurish", 0],
        ["Yo'lga chiqqan odamga 15 sm qolganda tegmay to'xtash", 1],
        ["Sirpanchiq polda ham aniq 90° burchakka burilish", 0],
        ["Barmoq bosib-qo'yib yuborilganda silliq Start olish", 1],
        ["Ombor polidagi qizil va yashil zonalarni ajratish", 0],
        ["Devorga mexanik bamper urilganini sezish", 1]
      ]
    },
    topic: [
      { e: "🏭", h: "Haqiqiy Amazon va UzAuto zavodlaridagi AGV robotlar", p: "Bugun yirik avtomobil zavodlarida va elektron tijorat omborlarida minglab AGV aravachalar ehtiyot qismlar hamda javonlarni aynan siz bugun yozgan mantiq — pol chiziqlari/markerlari va old to'siq radarlari yordamida kunu tun tashiydi!", q: "Bitta zavodda 500 ta robot bir-biriga urilmasdan qanday yuradi?", a: "Markaziy server marshrutlarni taqsimlaydi, har bir robotning ultratovush/LiDAR datchigi esa yaqin masofani qo'riqlaydi." },
      { e: "🛡", h: "Robototexnika qonuni: Inson xavfsizligi #1", p: "Fantast yozuvchi Ayzek Azimov aytganidek, robotning birinchi majburiyati — insonga zarar yetkazmaslikdir. Shuning uchun dasturimizda harakatdan oldin doim to'siq datchigi tekshiriladi.", q: "Agar datchik kabeli uzilib qolsa xavfsiz robot nima qilishi kerak?", a: "Xatoni sezib darhol to'xtashi kerak!" },
      { e: "🚀", h: "Oldinda 3-modul: WRO, FLL va EV3 Python!", p: "Siz endi 4 ta datchik va 3 ta motorni boshqara olasiz! 3-modulda kodimizni `My Blocks` (funksiyalar) bilan professional darajaga ko'taramiz, xalqaro WRO va FLL musobaqa topshiriqlarini yechamiz hamda Python tiliga o'tamiz!", q: "Musobaqaga tayyormisiz?", a: "Tayyormiz!" }
    ],
    prog: [
      { t: "Xavfsiz AGV Ombor Kuryeri", b: ["y:▶ Boshlanganda", "o:⏳ 1-port Bumped", "o:🔁 B motor < 8 ayl. gacha", "o:❓ Agar (4-port < 15 sm)", "b:■ To'xtash + 🔴", "o:Aks holda", "b:↑ P-Chiziq (3-port)", "g:A motor ↑ Yukni topshir"] }
    ],
    video: [["1Z2x3C4v5B6", "EV3 Chiziq + Ultratovush: Aqlli kuryer roboti"], ["5Z6x7C8v9B0", "AGV sanoat robotlari qanday ishlaydi?"]],
    yq: "EV3 line follower with obstacle detection ultrasonic tutorial",
    hw: ["Kelgusi modul uchun WRO (World Robot Olympiad) va FLL (FIRST LEGO League) musobaqalari haqida qisqacha o'qib, qaysi yo'nalish sizga ko'proq yoqishini tanlab keling."]
  }
);
