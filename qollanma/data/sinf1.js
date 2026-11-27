// 1-sinf · 3 oylik dastur · 12 hafta × 2 dars = 24 dars (har biri 45 daqiqa, tanaffus-o'yin bilan)
// 6–7 yoshli o'quvchilar uchun: kompyutersiz (unplugged) algoritmlash, oddiy mexanizmlar va LEGO WeDo 2.0 bilan ilk tanishuv.
// prog rang kodi: y — boshlash (sariq), o — kutish/takrorlash/datchik (to'q sariq), g — motor va chiroq (yashil), r — ekran va tovush (qizil), b — qadam/yo'nalish (ko'k)
window.QOLLANMA.grades[1] = {
  title: "1-sinf · Robototexnikaga ilk qadam",
  desc: "6–7 yoshli kichkintoylar uchun o'yin orqali muhandislik: robotlar olami, kompyutersiz jonli algoritmlar, LEGO g'ishtchalari va oddiy mexanizmlar (g'ildirak, richag, tishli uzatma) hamda LEGO WeDo 2.0 bilan birinchi harakatlanuvchi modellar.",
  stats: [["12", "hafta"], ["24", "dars"], ["45", "daqiqa"], ["3", "modul"]],
  modules: [
    {
      id: 1,
      color: "m1",
      title: "1-modul. Robotlar olami va Jonli algoritmlar (Unplugged)",
      weeks: "1–4-hafta",
      desc: "Robot nima, uning asosiy qismlari, ketma-ket buyruqlar, chap va o'ng yo'nalishlar, xatolarni topish va takrorlanuvchi naqshlar.",
      progNote: "Rang kodi: sariq — boshlash, ko'k — qadam va yo'nalish, to'q sariq — takrorlash, yashil — bajarish."
    },
    {
      id: 2,
      color: "m2",
      title: "2-modul. Oddiy mexanizmlar va Yosh konstruktor",
      weeks: "5–8-hafta",
      desc: "LEGO qoidalari, g'ishtli bog'lash siri, mustahkam minora va ko'prik, g'ildirak va o'q, qiya tekislik, richag, tishli karusel va ko'tarma kran.",
      progNote: "Rang kodi: sariq — g'oya va tayyorgarlik, ko'k — mexanik yig'ish, yashil — harakat va sinov."
    },
    {
      id: 3,
      color: "m3",
      title: "3-modul. LEGO WeDo bilan ilk jonlantirish",
      weeks: "9–12-hafta",
      desc: "Smarthub va motor bilan tanishuv, rangli chiroqlar, aylanuvchi parrak, musiqachi robot, datchiklar mo''jizasi va 1-sinf robotlar festivali.",
      progNote: "Rang kodi: sariq — boshlash, yashil — motor va chiroq, to'q sariq — kutish va datchik, qizil — tovush va ekran."
    }
  ],
  lessons: [
    {
      n: 1, mod: 1, t: "Salom, Robot! Tirik mavjudot va mashina farqi",
      goal: "O'quvchilar robot nima ekanini, uning tirik mavjudotlar va oddiy buyumlardan nimasi bilan farq qilishini o'yin va misollar orqali o'rganadi.",
      out: ["Tirik mavjudot (mushuk, odam) va jonsiz mashinani (robot) farqlaydi", "Robot inson tomonidan odamlarga yordam berish uchun yaratilganini aytadi", "Xonadagi xavfsizlik va to'garak do'stlik qoidalariga amal qiladi"],
      need: ["Proyektor yoki rasmlar (robot, mushuk, tosh, kir yuvish mashinasi), oq qog'oz va rangli qalamlar"],
      plan: [["7", "Tanishuv doirasi: har bir bola o'z ismini aytib, robotga o'xshab «Salom, do'stlar!» deb qo'l silkitadi."], ["10", "Suhbat va taqqoslash: Mushuk ovqat yeydi va o'zi o'sadi — robot-chi? Tosh va robotning farqi nimada?"], ["18", "Amaliy ijod: Geometrik shakllardan (kvadrat, doira, uchburchak) quvnoq robot rasmini chizish."], ["5", "«Saralash» o'yini: Tirik tabiatmi yoki Robot/Mashinami?"], ["5", "Rasmlar mini-ko'rgazmasi va xulosa."]],
      tips: ["1-sinf bolalari uzoq vaqt jim o'tira olmaydi — har 12–15 daqiqada 1 daqiqalik «Robot badantarbiyasi» (qo'llarni tirsakdan burish) o'tkazing!", "Muhim tushuncha: hamma robot ham odamga o'xshash (qo'l-oyoqli) bo'lishi shart emas! Dumaloq changyutgich ham robot!"],
      pt: "Amaliy ish: «Geometrik shakllardan birinchi robotim»",
      steps: [
        "Oq qog'oz o'rtasiga katta to'rtburchak chizing — bu robotimizning tanasi bo'ladi.",
        "Ustiga kichikroq kvadrat yoki doira chizing — bu robotning boshi va antennasi.",
        "Ikki yoniga bo'g'imli qo'llar, pastiga g'ildiraklar yoki oyoqlar qo'shing.",
        "Robotning ko'zlarini mehribon qilib bo'yang va ko'kragiga uning vazifasini bildiruvchi belgi chizing (masalan, yurakcha — shifokor robot, supurgi — tozalovchi robot).",
        "Sinfdoshlaringizga robotingiz ismini va u odamlarga qanday yordam berishini so'zlab bering!"
      ],
      extra: ["Robotingiz yoniga uning zaryadlash uyachasini (batareya stansiyasini) ham chizing.", "Qog'ozni buklab, ko'zi ochilib-yopiladigan tabriknoma-robot yasang."],
      ask: [
        ["Robot tirikmi yoki inson yasagan mashinami?", "Robot — inson aqli va qo'li bilan yasalgan aqlli mashina."],
        ["Robot ovqat yeydimi, unga kuch qayerdan keladi?", "Ovqat yemaydi — u elektr quvvati (batareya yoki rozetka) bilan ishlaydi."],
        ["Oddiy tosh yoki stul robot bo'la oladimi, nega?", "Yo'q, chunki stul harakatlanmaydi, atrofni sezmaydi va dastur bajarmaydi."],
        ["Hamma robotlarda ham ikkita oyoq bo'lishi shartmi?", "Yo'q! Ko'p robotlar g'ildirakda yuradi, uchadi yoki zavodda bitta joyda turib qo'lini qimirlatadi."]
      ],
      quiz: [
        ["Robotni kim yaratadi?", "Inson (muhandis va dasturchilar)", "O'rmonda daraxtda o'sadi", "Yomg'irdan paydo bo'ladi"],
        ["Robot ishlashi uchun unga nima kerak?", "Batareya (elektr quvvati) va dastur", "Shirinlik va choy", "Yostiq"],
        ["Quyidagilardan qaysi biri tirik mavjudot?", "Kuchukcha", "Robot changyutgich", "LEGO g'ishtchasi"],
        ["Robotlar asosan nima uchun yaratiladi?", "Odamlarga og'ir va qiyin ishlarda yordam berish uchun", "Faqat chang to'plash uchun", "Hech narsa qilmaslik uchun"],
        ["Robototexnika darsida do'stimiz detal topolmasa nima qilamiz?", "Xushmuomalalik bilan yordamlashamiz", "Tortib olamiz", "Berkitib qo'yamiz"]
      ],
      game: {
        type: "sort",
        title: "Tirik tabiatmi yoki Mashina/Robotmi?",
        desc: "Har bir kartochkani to'g'ri guruhga ajrating:",
        cats: ["🌱 Tirik tabiat", "🤖 Robot va mashina"],
        items: [
          ["Mushukcha", 0],
          ["Robot changyutgich", 1],
          ["Olma daraxti", 0],
          ["Marsda yuruvchi rover", 1],
          ["Kapalak", 0],
          ["Zavod payvandlash roboti", 1]
        ]
      },
      topic: [
        { e: "🤖", h: "Robot so'zi nimani anglatadi?", p: "«Robot» so'zi bundan 100 yil oldin «mehnatkash yordamchi» degan ma'noda o'ylab topilgan. Robot charchamaydi, zerikmaydi va odamga xavfli bo'lgan joylarda ham qo'rqmay ishlay oladi!", q: "Siz uyda qanday yordamchi robot bo'lishini xohlardingiz?", a: "O'yinchoqlarni yig'ishtiradigan yoki darsda yordam beradigan robot!" },
        { e: "🐾", h: "Tirik hayvon va robot-kuchukcha", p: "Haqiqiy kuchukcha nafas oladi, katta bo'ladi va mehrni his qiladi. Robot-kuchukcha esa batareya tugasa to'xtab qoladi va faqat unga yozilgan buyruqlarni bajaradi.", q: "Robot o'z-o'zidan katta bo'lib o'sadimi?", a: "Yo'q, uni faqat muhandis kattaroq detallardan qayta yig'ishi mumkin." },
        { e: "🤝", h: "Yosh muhandislar qoidasi", p: "Sinfimizda uchta oltin qoida bor: 1) Detallarni og'izga solmaymiz va otmaymiz; 2) Sherigimizni tinglaymiz; 3) Dars oxirida hamma detallarni o'z uyiga qaytaramiz!", q: "Detal polga tushib ketsa nima qilamiz?", a: "Bosib sindirmaslik uchun darhol olib joyiga qo'yamiz." }
      ],
      prog: [{ t: "Robot qanday ishlaydi?", b: ["y:👧 Inson g'oyasi", "b:🔋 Quvvat (Batareya)", "g:🤖 Foydali harakat!"] }],
      video: [["97eQI2vxcYs", "Bolalar uchun: Robototexnika nima? (o'zbek tilida)"]],
      yq: "bolalar uchun robotlar haqida multfilm uzbek tilida",
      hw: ["Uyingizda ishlarni osonlashtiradigan 3 ta texnika buyumini ota-onangiz bilan toping va keyingi darsda nomini aytib bering."]
    },
    {
      n: 2, mod: 1, t: "Atrofimizdagi yordamchi robotlar: uyda, shifoxonada va koinotda",
      goal: "O'quvchilar zamonaviy robotlarning kasblari (tozalovchi, qutqaruvchi, jarroh, kosmik rover, qishloq xo'jaligi droni) bilan tanishib, har bir robotning tashqi shakli uning vazifasiga bog'liqligini tushunadi.",
      out: ["Kamida 4 xil kasbdagi robotni va ularning vazifasini aytib beradi", "Nima uchun suvosti robotida parrak, kosmik robotda esa ko'p g'ildiraklar bo'lishini tushuntiradi", "Muayyan vazifa uchun mos robot shaklini tanlaydi"],
      need: ["Turli robotlar rasmlari, plastilin yoki LEGO g'ishtchalari (erkin yig'ish uchun)"],
      plan: [["6", "Uy vazifasi muhokamasi: kim uyida qanday aqlli mashina topdi?"], ["10", "Sayohat: Zavodga, shifoxonaga, okean tubiga va Mars sayyorasiga virtual ekskursiya!"], ["20", "Amaliy ish: Plastilin yoki yirik g'ishtchalardan «Qutqaruvchi robot» modelini yasash."], ["5", "«Juftini top» o'yini: Qaysi robot qayerda ishlaydi?"], ["4", "Yakuniy savol-javob."]],
      tips: ["Bolalarga savol tashlang: «Nega robot-changyutgich baland shafdek emas, yassi kulchadek yasalgan?» Bolalar «Divan va karavot tagiga sig'ib kirishi uchun!» deb o'zlari topganda ko'zlari yonib ketadi!", "Har qanday bolaning fantaziyasini maqtang — muhandislikda «g'alati g'oya» bo'lmaydi."],
      pt: "Amaliy ish: «Qutqaruvchi robot maketi»",
      steps: [
        "Qutqaruvchi robot qayerda ishlashini tanlang: tog'da, suvda yoki yong'inda.",
        "Tog' va toshlardan o'tishi uchun unga katta g'ildiraklar yoki zanjirli oyoqlar yasang.",
        "Suvda suzishi uchun qayiqsimon korpus va parrak qo'shing.",
        "Odamlarni qorong'ida topishi uchun boshiga yorqin «chiroq» (sariq detal) o'rnating.",
        "Yuk ko'tarishi uchun oldiga uzun qo'l yoki ilgak biriktiring.",
        "Sinf oldida 30 soniyada robotingiz qanday qutqaruv ishini bajarishini ko'rsating!"
      ],
      extra: ["Bog'da olma teradigan robot qanday qo'lga ega bo'lishi kerakligini o'ylab toping (olmani ezib yubormasligi kerak!).", "Ikki do'st robotlaringizni birlashtirib «Qutqaruv jamoasi» tuzing."],
      ask: [
        ["Nima uchun robot-changyutgich past va dumaloq shaklda yasaladi?", "Divan ostiga kirishi va burchaklarga qadalib qolmay aylanib chiqishi uchun."],
        ["Odam bora olmaydigan Mars sayyorasida toshlarni nima o'rganyapti?", "Kosmik rover robotlari (masalan, Curiosity va Perseverance)."],
        ["Shifoxonada «Da Vinchi» jarroh-roboti shifokorga qanday yordam beradi?", "Shifokor boshqaruvi ostida qo'li titramasdan juda mitti va aniq amaliyot bajaradi."],
        ["Yong'in chiqqan xavfli binoga birinchi bo'lib kimni kiritish xavfsiz?", "Issiqdan va tutundan qo'rqmaydigan o't o'chiruvchi robotni!"]
      ],
      quiz: [
        ["Uyda polni o'zi aylanib tozalaydigan robot qaysi?", "Robot-changyutgich", "Muzlatgich", "Televizor"],
        ["Osmonda parraklari bilan uchib dalani suratga oladigan robot nima deyiladi?", "Dron (kvadrokopter)", "Suvosti kemasi", "Poyezd"],
        ["Mars sayyorasini tekshiruvchi g'ildirakli robot qanday ataladi?", "Mars roveri", "Velosiped", "Samokat"],
        ["Avtomobil zavodida og'ir eshiklarni charchamay payvandlaydigan robot qaysi?", "Sanoat robot-manipulyatori", "Kassa apparati", "Stol lampasi"],
        ["Robotning tashqi ko'rinishi nimaga qarab tanlanadi?", "U bajaradigan ish va yuradigan joyiga qarab", "Faqat bo'yoq rangiga qarab", "Tasodifan"]
      ],
      game: {
        type: "memory",
        title: "Qaysi robot qayerda ishlaydi?",
        desc: "Robot turi va uning ish joyini topib juftlang:",
        pairs: [
          ["🧹 Robot-changyutgich", "Xonadon polini tozalaydi"],
          ["🚀 Mars roveri", "Qizil sayyorada tosh o'rganadi"],
          ["🚁 Dron", "Osmondan kuzatadi"],
          ["🏭 Robot-qo'l", "Zavodda mashina yig'adi"],
          ["🐠 Suvosti roboti", "Okean tubini tekshiradi"],
          ["🚒 O't o'chiruvchi robot", "Yong'inni xavfsiz o'chiradi"]
        ]
      },
      topic: [
        { e: "🚀", h: "Kosmosdagi jasur kashfiyotchilar", p: "Mars sayyorasida havo yo'q va kechasi qahraton sovuq bo'ladi. Shuning uchun olimlar u yerga olti g'ildirakli, kamerali va lazerli robot-roverlarni yuborgan — ular Yerga ajoyib suratlar jo'natadi!", q: "Mars roveri quvvatni qayerdan oladi?", a: "Quyosh panellari yoki maxsus uzoq ishlovchi generatoridan." },
        { e: "🏭", h: "Zavoddagi bahodir qo'llar", p: "Bitta avtomobil kuzovini yig'ishda minglab nuqtani payvandlash kerak. Ulkan to'q sariq robot-qo'llar og'ir temirni millimetr aniqlikda tutib, uchqun chiqarib birlashtiradi.", q: "Nega bu robotda g'ildirak yo'q, faqat bitta baquvvat qo'l bor?", a: "Chunki mashinaning o'zi konveyer tasmada uning oldiga keladi!" },
        { e: "🌾", h: "Daladagi aqlli yordamchilar", p: "Bugun O'zbekiston dalalarida ham qishloq xo'jaligi dronlari va aqlli traktorlar o'simliklarni kasallikdan himoya qilib, suvni tejashga yordam bermoqda.", q: "Dronda nechta parrak bo'lishi ko'p uchraydi?", a: "4 ta (kvadrokopter), 6 ta yoki 8 ta!" }
      ],
      prog: [{ t: "Muhandis qoidasi", b: ["y:❓ Qanday muammo bor?", "b:✏️ Mos shakl tanlash", "g:🦾 Yordamchi robot tayyor!"] }],
      video: [["iPkRTvaDkQs", "Zamonaviy robotlar nimalar qila oladi? (o'zbek tilida)"]],
      yq: "modern robots for kids mars rover factory robot",
      hw: ["Kelajakda maktab oshxonasi yoki kutubxonasida ishlaydigan yangi robot o'ylab toping va u nima ish qilishini aytib berishga tayyorlaning."]
    },
    {
      n: 3, mod: 1, t: "Robotning 4 muhim a'zosi: Tana, Motor, Datchik va Miya",
      goal: "O'quvchilar inson a'zolari bilan qiyoslash orqali har qanday haqiqiy robot 4 ta asosiy qismdan — Korpus (suyaklar), Motor (mushaklar), Datchik (ko'z-quloq) va Kompyuter-miya + Batareyadan iborat bo'lishini o'zlashtiradi.",
      out: ["Robotning 4 ta asosiy qismini inson a'zolariga qiyoslab tushuntiradi", "Motor — harakat uchun, datchik — sezish uchun kerakligini aytadi", "Rasmdagi robotdan uning g'ildiraklari, ko'zi (datchigi) va korpusini topib ko'rsatadi"],
      need: ["Namoyish uchun LEGO WeDo to'plami qismlari (Smarthub, motor, harakat datchigi, g'ishtchalar), rangli kartochkalar"],
      plan: [["6", "Qiyosiy o'yin: «Qo'lingizni ko'taring — qaysi a'zo buyruq berdi (miya) va qaysi a'zo ko'tardi (mushak)? Ko'zingizni yumsangiz nimani bilmaysiz?»"], ["10", "WeDo qutisidan 4 qahramonni chiqaramiz: G'ishtchalar (Tana), Motor (Mushak), Datchik (Ko'z), Smarthub (Miya + Batareya)."], ["19", "Amaliy o'yin: Qog'ozdagi robot sxemasiga kerakli qismlarni joylashtirish va qo'lda ushlab ko'rish."], ["5", "«Juftini top» o'yini: Odamda va Robotda."], ["5", "Savol-javob va xulosa."]],
      tips: ["WeDo to'plamidagi haqiqiy Harakat datchigini («ikki ko'zli detal») bolalarga ko'rsatganingizda ular darhol uni robotning ko'ziga o'xshatadi — shu taassurotni mustahkamlang!", "Hali dastur tuzmaymiz, faqat detallarni ehtiyotkorlik bilan qo'lda ko'rib tanishamiz."],
      pt: "Amaliy ish: «Robot anatomiyasi konstruktori»",
      steps: [
        "Stoldagi LEGO g'ishtchalaridan kichik to'rtburchak poydevor yig'ing — bu robotning **Tanasi (korpusi)**.",
        "Ustiga oq-ko'k **Smarthub** blokini o'rnating — bu robotning **Miyasi va Batareyasi**.",
        "Yoniga kulrang aylanuvchi **Motorni** qo'ying — bu robotning **Mushagi**.",
        "Oldiga ikki ko'zli **Datchikni** joylashtiring — bu robotning **Sezgi a'zosi (ko'zi)**.",
        "Har bir qismni barmoq bilan ko'rsatib, sherigingizga «Bu — miya, bu — mushak, bu — ko'z, bu — tana!» deb aytib bering!"
      ],
      extra: ["Agar robotning datchigi bo'lmasa nima bo'lishini kichik sahna ko'rinishida ko'rsating (ko'zi bog'langan robot devorga borib tiraladi!).", "Agar motori bo'lmasa-chi? (Hammani ko'radi-yu, joyidan qimirlay olmaydi!)."],
      ask: [
        ["Inson mushaklariga robotning qaysi qismi to'g'ri keladi?", "Motor (dvigatel) — u g'ildirak va qo'llarni harakatlantiradi."],
        ["Robot oldidagi devorni nima orqali sezadi?", "Datchik (sensor) orqali — u robotning ko'zi va qulog'idir."],
        ["Robotning barcha qismlarini ushlab turuvchi mustahkam asos nima deyiladi?", "Tana (korpus yoki shassi)."],
        ["Datchikdan xabar olib, motorga buyruq beradigan asosiy qism qaysi?", "Robotning miyasi (kompyuter bloki / Smarthub)."]
      ],
      quiz: [
        ["Robotning g'ildiraklarini aylantiruvchi «mushagi» nima?", "Motor", "Oddiy g'ishtcha", "Stiker"],
        ["Robotga to'siqni ko'rishga yordam beruvchi «ko'zi» nima deb ataladi?", "Datchik (sensor)", "G'ildirak", "Qopqoq"],
        ["WeDo to'plamidagi «robot miyasi» nima deb nomlanadi?", "Smarthub", "Qalamdon", "Chizg'ich"],
        ["Agar robotning batareyasi tugab qolsa nima yuz beradi?", "Uyg'onmaydi va harakat qilmaydi", "Yanada tez yuguradi", "Uchib ketadi"],
        ["Detallarni birlashtirib robot shaklini hosil qiladigan qism nima?", "Tana (korpus)", "Tovush", "Havo"]
      ],
      game: {
        type: "memory",
        title: "Insonda va Robotda!",
        desc: "Inson a'zosi va unga mos robot qismini juftlang:",
        pairs: [
          ["🧠 Inson miyasi", "🟦 Smarthub (Kompyuter)"],
          ["💪 Mushaklar", "⚙️ Motor (Dvigatel)"],
          ["👀 Ko'z va quloq", "📡 Datchik (Sensor)"],
          ["🦴 Suyaklar (skelet)", "🧱 LEGO korpus (Shassi)"],
          ["🍎 Ovqat energiyasi", "🔋 Batareya quvvati"]
        ]
      },
      topic: [
        { e: "🧠", h: "Miya buyuradi — mushak bajaradi", p: "Qo'lingiz issiq choynakka tegsa, teringiz (datchik) darhol miyangizga xabar yuboradi, miyangiz esa mushakka «Qo'lni tort!» deb buyuradi. Robot ham xuddi shunday: `Datchik → Miya → Motor`!", q: "Bu uch qismdan bittasi ishlamasa robot to'liq ishlay oladimi?", a: "Yo'q, haqiqiy robotda uchalasi birgalikda ishlaydi." },
        { e: "🔋", h: "Energiyani tejash", p: "Inson uxlab dam olganidek, akkumulyatorli robotlar ham quvvat oladi. Ishlatib bo'lgach robot tugmasini o'chirib qo'ysak, batareyasi uzoqqa yetadi.", q: "Eski oqib ketgan batareyani qo'l bilan ushlash mumkinmi?", a: "Yo'q, darhol ustozga yoki kattalarga aytish kerak!" },
        { e: "👀", h: "Odamda yo'q sezgilar", p: "Qizig'i shundaki, ba'zi robot datchiklari qorong'i tunda ham ko'radi, temirni devor ortidan sezadi yoki ko'zga ko'rinmas gazni aniqlaydi!", q: "Qorong'ida uchadigan qaysi jonivor tovush bilan yo'l topadi?", a: "Ko'rshapalak!" }
      ],
      prog: [{ t: "Robot zanjiri", b: ["o:👀 Datchik (Sezadi)", "y:🧠 Smarthub (O'ylaydi)", "g:⚙️ Motor (Bajaradi)"] }],
      video: [["CsWSDOoxouM", "LEGO WeDo 2.0 qismlari: Smarthub, motor va datchik"]],
      yq: "parts of a robot for kids sensors motors brain",
      hw: ["1-darsda chizgan robotingiz rasmida uning Miyasi, Motori, Datchigi va Batareyasi qayerda joylashganini rangli strelkalar bilan belgilang."]
    },
    {
      n: 4, mod: 1, t: "Buyruq va Algoritm: «Robot va Dasturchi» jonli o'yini",
      goal: "O'quvchilar «Algoritm» tushunchasini (maqsadga erishish uchun aniq va tartibli qadamlar ketma-ketligi) kundalik hayotiy harakatlar hamda sinfdagi jonli rol o'yini orqali o'rganadi.",
      out: ["Algoritm — bu tartib bilan bajariladigan qadamlar ketma-ketligi ekanini aytadi", "Qadamlar o'rni almashib qolsa natija xato chiqishini misolda tushuntiradi", "Sherigiga aniq va tushunarli ovozli buyruqlar berib nishonga olib boradi"],
      need: ["Polda katakchalar (yoki kafel plitkalari), bayroqcha va yumshoq o'yinchoq"],
      plan: [["7", "Kulgili sahna: Ustoz «Robot» bo'ladi, bolalar «Buterbrod yasa!» deydi. Bolalar «nonni ol» demasdan «sariyog' surt» desa, ustoz stolga surtishga chog'lanadi — hamma kuladi va **aniq buyruq** muhimligini tushunadi!"], ["8", "Yangi so'z: **ALGORITM** — qo'l yuvish, tish tozalash va kiyinish algoritmi."], ["20", "Jonli o'yin: Juftlikda «Dasturchi va Robot» — poldagi kataklar bo'ylab bayroqchani olish!"], ["5", "«Tartibga sol» kompyuter o'yini."], ["5", "Xulosa va test."]],
      tips: ["1-sinf uchun oltin pedagogik usul: «Robot o'zicha hech narsani taxmin qilmaydi — unga `yur` desangiz qancha yurishni bilmay devorgacha ketaveradi, `2 qadam oldinga yur` desangizgina aniq bajaradi!»", "Juftlikda ikkala bola ham navbat bilan ham Dasturchi, ham Robot bo'lib ko'rsin."],
      pt: "Jonli o'yin: «Dasturchi va Robot»",
      steps: [
        "Juftlikka bo'lining: birinchi o'quvchi — **Dasturchi**, ikkinchisi — **Robot**.",
        "Poldagi 4×4 kataklarning bir chetiga Robot turadi, narigi burchakka o'yinchoq (xazina) qo'yiladi, o'rtaga esa 1 ta stul (to'siq) qo'yiladi.",
        "Dasturchi faqat 4 xil aniq buyruq bera oladi: `1 qadam oldinga`, `Joyingda o'ngga buril`, `Joyingda chapga buril`, `Xazinani ol`.",
        "Robot faqat aytilgan buyruqni aynan bajaradi — o'zicha stulni aylanib o'tmaydi!",
        "Xazina olingach rollar almashinadi va stul boshqa katakka ko'chiriladi."
      ],
      extra: ["Buyruqlarni ovoz chiqarib birma-bir aytmasdan, avval qog'ozga strelkalar (`↑ ↑ → ↑`) bilan yozib Robotga bering — haqiqiy dastur yozish mana shunday bo'ladi!", "Ko'zni yumib (faqat ehtiyotkorlik bilan, ustoz yonida) 3 qadamli buyruqni bajarib ko'ring."],
      ask: [
        ["Algoritm nima degani?", "Biror ishni bajarish uchun tartib bilan tuzilgan aniq qadamlar ketma-ketligi."],
        ["Avval poyabzal kiyib, keyin paypoq kiyish mumkinmi — nega?", "Yo'q! Algoritmda qadamlar tartibi buzilsa, natija noto'g'ri chiqadi."],
        ["Robotga buyruq beruvchi odam kim deb ataladi?", "Dasturchi!"],
        ["«Oldinga yur» buyrug'idan ko'ra «3 qadam oldinga yur» buyrug'i nimasi bilan yaxshi?", "U aniq o'lchamga ega — robot qayerda to'xtashni biladi."]
      ],
      quiz: [
        ["Tartib bilan bajariladigan aniq buyruqlar ketma-ketligi nima deyiladi?", "Algoritm", "Ertak", "Rasm"],
        ["Qo'l yuvish algoritmining birinchi qadami qaysi?", "Jo'mrakni ochib qo'lni ho'llash", "Sochiqqa quruq qo'lni artish", "Sovunni yeb ko'rish"],
        ["Robotga dastur (buyruqlar) yozuvchi mutaxassis kim?", "Dasturchi", "Oshpaz", "Haydovchi"],
        ["Agar algoritmda qadamlar o'rni almashib ketsa nima bo'ladi?", "Ish noto'g'ri bajariladi yoki maqsadga yetilmaydi", "Robot xursand bo'ladi", "Hech narsa o'zgarmaydi"],
        ["Svetofordan ko'chani kesib o'tish algoritmida qachon yuriladi?", "Avval yashil chiroq yonishini kutib, chap-o'ngga qaragandan keyin", "Qizil chiroqda yugurib", "Ko'zni yumib"]
      ],
      game: {
        type: "order",
        title: "Ertalab maktabga kelish algoritmi",
        desc: "Qadamlarni to'g'ri tartibda birma-bir bosing:",
        steps: [
          "Uyg'onib o'rindan turish",
          "Yuz-qo'lni yuvish va tish tozalash",
          "Maktab kiyimini kiyish va nonushta qilish",
          "Sumkani olib uydan chiqish",
          "Sinfga kirib ustoz va do'stlarga salom berish"
        ]
      },
      topic: [
        { e: "📜", h: "Al-Xorazmiy — algoritm so'zining vatandoshi!", p: "Bilasizmi, butun dunyo ishlatadigan **«Algoritm»** so'zi bizning buyuk bobomiz — Xorazmda tug'ilgan olim **Muhammad al-Xorazmiy** nomidan kelib chiqqan! Siz buyuk dasturchilar avlodisiz!", q: "Buvijonimiz osh pishirganda qanday algoritmdan foydalanadi?", a: "Osh retseptidan: avval yog', keyin piyoz va go'sht, sabzi, suv va oxirida guruch!" },
        { e: "🎯", h: "Aniqlik — robotning do'sti", p: "Do'stingizga «Eshikni yop» desangiz tushunadi. Robotga esa eshikkacha necha qadam yurish, tutqichni qanday ushlash va tortishni ham birma-bir tushuntirish kerak.", q: "Dastur nima?", a: "Algoritmning kompyuter yoki robot tushunadigan tilda (yoki bloklarda) yozilgan ko'rinishi." },
        { e: "🧭", h: "Tartib buzilsa nima bo'ladi?", p: "Choy damlashda choynakka suv quymasdan gazga qo'ysangiz choynak kuyadi. Demak, har bir qadam o'z vaqtida va o'z o'rnida kelishi shart!", q: "Daraxt ekishda avval suv quyiladimi yoki avval chuqurcha qaziladimi?", a: "Avval chuqurcha qazilib ko'chat o'tqaziladi, keyin suv quyiladi!" }
      ],
      prog: [{ t: "Xazinaga borish algoritmi", b: ["y:▶ Boshla", "b:↑ Oldinga 2 qadam", "b:↻ O'ngga buril", "b:↑ Oldinga 1 qadam", "g:🎁 Xazinani ol!"] }],
      video: [["bbq-mVgeUS0", "Bolalar uchun algoritm darsi (o'zbek tilida)"], ["RrgmcE8mX0Q", "Algoritm nima? (Khan Academy O'zbek)"]],
      yq: "what is an algorithm for kids unplugged coding",
      hw: ["Uyda ota-onangiz bilan «Choy damlash» yoki «Qog'oz samolyot yasash» algoritmini 4 ta qadamda aytib bering."]
    },
    {
      n: 5, mod: 1, t: "Chapga, O'ngga va Oldinga: Katakli maydonda mo'ljal olish",
      goal: "O'quvchilar fazoviy mo'ljal olishni (chap va o'ng qo'l, strelkalar `↑ ↓ ← →`) mustahkamlab, katakli xaritada robotni to'siqlarga urmasdan marraga olib boruvchi dastur tuzadi.",
      out: ["Chap (`←`) va O'ng (`→`) tomonlarni adashmasdan ko'rsatadi", "Strelkali kartochkalar yordamida 4–6 qadamli yo'nalish kodini teradi", "Interaktiv katakli o'yinda robotni to'siqlar orasidan bayroqchaga yetkazadi"],
      need: ["Strelkali qog'oz kartochkalar (`↑`, `↓`, `←`, `→`), katakli daftar varag'i, kichik LEGO odamcha"],
      plan: [["6", "Qiziqarli mashq: «Chap qo'lda quloqni ushla, o'ng qo'lni baland ko'tar!» (tezlikni oshirib boramiz)."], ["9", "Strelkalar tili: `↑` yuqoriga, `↓` pastga, `←` chapga, `→` o'ngga — xarita ustida sayohat."], ["20", "Amaliy mashg'ulot: Katakli xaritada LEGO odamchani bo'ri (to'siq) turgan katakni chetlab uyiga olib borish."], ["6", "«Robotni marraga yetkaz» ekran o'yini."], ["4", "Xulosa va olqishlar."]],
      tips: ["6–7 yoshli bolalarda chap va o'ngni adashtirish ko'p uchraydi! Oson eslab qolish usuli: «Qalam ushlaydigan qo'lingizni (ko'pchilikda o'ng) yoki chap bilakka taqilgan rangli rezinkani eslab qoling!»", "Bolalar o'z xarita varag'iga o'zlari to'siq chizib sherigiga yechish uchun bersa dars ikki karra qiziqarli o'tadi."],
      pt: "Amaliy ish: «Xarita bo'ylab xavfsiz yo'l»",
      steps: [
        "Stol ustiga 5×5 katakli qog'oz maydon qo'ying: chap yuqori burchakka `START`, o'ng pastki burchakka `UY (🏁)` belgisini chizing.",
        "O'rtadagi 3 ta katakka qizil qalam bilan «tosh» (`#`) chizing — robot u yerdan o'ta olmaydi.",
        "LEGO odamchani `START` ga qo'ying.",
        "Oldingizdagi strelkali kartochkalarni qator qilib tizing (masalan: `→ → ↓ ↓ → ↓`).",
        "Sherigingiz siz tuzgan strelkalarni birma-bir o'qib odamchani yuritsin — u toshga urilmay `UY`ga yetib bordimi?",
        "Endi eng qisqa (eng kam strelka ketadigan) yo'lni topib ko'ring!"
      ],
      extra: ["Yo'lda «olma» katagini qo'shing: robot avval olmani olib, keyin uyga borishi kerak!", "Ikki xil yo'l topib, har birida nechta qadam borligini sanab solishtiring."],
      ask: [
        ["Yurak ko'kragimizning qaysi tomonida joylashgan?", "Chap tomonida!"],
        ["Robot `→ → →` kodini bajarsa necha katak va qaysi tomonga siljiydi?", "3 katak o'ng tomonga siljiydi."],
        ["Agar yo'lda to'siq katagi tursa nima qilamiz?", "To'siqdan oldin boshqa yo'nalishga burilib uni chetlab o'tamiz."],
        ["Ikki xil to'g'ri yo'ldan dasturchilar odatda qaysi birini tanlaydi?", "Eng qisqa va xavfsiz yo'lni!"]
      ],
      quiz: [
        ["`←` strelkasi qaysi yo'nalishni bildiradi?", "Chapga", "O'ngga", "Yuqoriga"],
        ["`↑ ↑ →` dasturida jami nechta qadam bor?", "3 ta qadam", "1 ta qadam", "10 ta qadam"],
        ["Robot `→` va darhol `←` buyrug'ini bajarsa qayerga kelib qoladi?", "Boshlagan joyiga qaytib keladi", "Osmonga chiqadi", "Ikki katak oldinga o'tadi"],
        ["Xaritadagi devor yoki tosh katagiga robot kirsa nima bo'ladi?", "To'qnashuv (xato) yuz beradi", "Tezlashib ketadi", "Ball oladi"],
        ["Ko'chani kesib o'tayotganda birinchi qaysi tomonga qaraymiz?", "Chap tomonga, o'rtada esa o'ng tomonga", "Faqat osmonga", "Orqaga"]
      ],
      game: {
        type: "grid",
        title: "Kichik robotni bayroqchaga yetkaz!",
        desc: "Strelkalar bilan yo'l tuzing va «▶ Yurgiz» tugmasini bosing:",
        levels: [
          { map: ["S..", ".#.", "..F"] },
          { map: ["S.#.", "..#.", ".#..", "...F"] }
        ]
      },
      topic: [
        { e: "🗺", h: "Xarita va Navigator", p: "Ota-onangiz mashinada ketayotganda telefondagi xarita «200 metrdan so'ng o'ngga buriling!» deb yo'l ko'rsatadi. U ham shahar ko'chalarida eng qisqa algoritmni hisoblab beradi!", q: "Agar oldindagi ko'chada tirbandlik bo'lsa navigator nima qiladi?", a: "Boshqa ochiq aylanma yo'lni topib beradi!" },
        { e: "✋", h: "Chap va O'ng siri", p: "Chap qo'lingizning bosh va ko'rsatkich barmog'ini ochsangiz inglizcha «L» (Left — chap) harfi hosil bo'ladi. Mashinalar, samolyotlar va robotlarda yo'nalishni aniq bilish juda muhim.", q: "Qارشingizda sizga qarab turgan do'stingizning o'ng qo'li qaysi tomonda bo'ladi?", a: "Sizning chap qo'lingiz ro'parasida — chunki u teskari qarab turibdi!" },
        { e: "📏", h: "Qadamlarni sanash", p: "Katakchalarni barmoq bilan bitta-bitta bosib sanash adashmaslikka yordam beradi. Robot stat turgan katak sanalmaydi — faqat bosib o'tgan yangi kataklar sanaladi!", q: "1-katakdan 4-katakka o'tish uchun nechta qadam tashlanadi?", a: "3 ta qadam (`1→2`, `2→3`, `3→4`)." }
      ],
      prog: [{ t: "To'siqni chetlab o'tish", b: ["y:▶ Start", "b:→ O'ngga", "b:→ O'ngga", "b:↓ Pastga", "b:↓ Pastga", "g:🏁 Marra!"] }],
      video: [["bbq-mVgeUS0", "Yo'nalishlar va qadamli buyruqlar"]],
      yq: "coding directions left right arrows for kids grade 1",
      hw: ["Katakli daftar varag'ida yotoqxonangizdan oshxonagacha bo'lgan yo'lni taxminiy strelkalar bilan chizib ko'ring."]
    },
    {
      n: 6, mod: 1, t: "Xatoni top («Bug» ovchilari): dasturni tuzatish siri",
      goal: "O'quvchilar dasturdagi xato «Bag» (Bug — qo'ng'izcha), xatoni topib tuzatish esa «Debugging» deb atalishini qiziqarli tarixiy voqea va detektiv o'yinlari orqali o'rganadi.",
      out: ["Xato qilish qo'rqinchli emasligini, uni topib tuzatish muhandisning ishi ekanini biladi", "Tayyor strelkali dasturdagi xato buyruqni topib, to'g'risiga almashtiradi", "«Bag» so'zining kelib chiqishini aytib bera oladi"],
      need: ["Ataylab 1 ta xato qo'shilgan 4 xil xarita-topshiriq varaqasi, yashil va qizil fichkalar"],
      plan: [["7", "Qiziqarli tarix: 1947-yilda ulkan kompyuter ichiga haqiqiy kapalak-qo'ng'iz kirib qolib kompyuter ishlamay qolgani va «Bug» (qo'ng'iz) so'zi paydo bo'lgani!"], ["8", "Detektiv o'yini doskada: Ustoz yozgan strelkalar bo'yicha yursa robot devorga uriladi — qaysi strelka xato?"], ["20", "Amaliyot: «Bag ovchilari» — 4 ta kartochkadagi buzilgan kodlarni topib tuzatish!"], ["5", "«Robotni marraga yetkaz» o'yinida xatosiz o'tish."], ["5", " «Eng ziyrak detektiv» olqishi va xulosa."]],
      tips: ["Bolalarda xatodan qo'rqish hissini butunlay yo'qoting: «Dasturi birinchi urinishda ishlamasa xafa bo'lmang — siz haqiqiy Bag-ovchisiga aylandingiz!»", "Xatoni topish uchun barmoqni birinchi strelkadan boshlab katakma-katak yuritib tekshirishni («qadam-baqadam kuzatish») o'rgating."],
      pt: "Amaliy ish: «Bag-detektiv operatsiyasi»",
      steps: [
        "1-kartochkani oling: unda `S` dan `F` gacha tayyor kod yozilgan (`→ → ↑ →`), lekin bitta strelka noto'g'ri!",
        "LEGO odamchani `S` ga qo'yib, yozilgan strelkalarni bitta-bitta bajaring.",
        "Odamcha xato ketgan qadam ustiga qizil «qo'ng'izcha» (fichka) qo'ying — xato ushlandi!",
        "Noto'g'ri strelkani olib tashlab, o'rniga to'g'ri strelkani (`↓`) qo'ying.",
        "Boshidan qayta tekshirib ko'ring: odamcha `F` marraga yetgan bo'lsa, yashil fichka qo'ying!",
        "Endi o'zingiz ataylab 1 ta sirli xato bilan kod tuzib, partadoshingizga topish uchun bering!"
      ],
      extra: ["2 ta xatosi bor «Super-detektiv» kartochkasini yechib ko'ring.", "Ortiqcha (keraksiz aylanib ketgan) qadamlarni olib tashlab kodni qisqartiring."],
      ask: [
        ["Nima uchun dasturdagi xatoni dasturchilar «Bug» (qo'ng'izcha) deb atashadi?", "Chunki qadimgi katta kompyuter ichiga haqiqiy hasharot kirib qolib nosozlik keltirib chiqargan!"],
        ["Dasturdagi xatoni topish uchun kodni qanday tekshiramiz?", "Boshidan boshlab har bitta buyruqni shoshilmasdan qadamma-qadam bajarib ko'ramiz."],
        ["Robot xato qilsa robot aybdormi yoki biz yozgan buyruqmi?", "Biz yozgan buyruq — robot faqat aytilganini bajaradi, biz esa uni tuzatamiz!"],
        ["Xato topilganda hammasini o'chirib tashlash shartmi?", "Yo'q, ko'pincha faqat xato bo'lgan 1–2 ta qadamni almashtirish kifoya!"]
      ],
      quiz: [
        ["Dasturdagi xato nima deb ataladi?", "Bag (Bug)", "Sovg'a", "Bayram"],
        ["Xatoni qidirib topish va tuzatish jarayoni qanday nomlanadi?", "Debugging (xatoni tuzatish)", "Uxlash", "Bo'yash"],
        ["Agar robot marraga yetmay devorga urilsa nima qilamiz?", "Qaysi buyruqda urilganini topib, o'sha buyruqni to'g'rilaymiz", "Yig'laymiz va tashlab ketamiz", "Robotni urishamiz"],
        ["`→ → ↓` o'rniga adashib `→ → ↑` yozilsa qaysi qadamda xato bor?", "3-qadamda (`↑` o'rniga `↓` kerak)", "1-qadamda", "Xato yo'q"],
        ["Eng tajribali muhandislar ham dastur yozganda xato qiladimi?", "Ha, xatoni topib tuzatish orqali dastur mukammal bo'ladi!", "Yo'q, hech qachon", "Ular dastur yozmaydi"]
      ],
      game: {
        type: "grid",
        title: "Xatosiz yo'lni top!",
        desc: "To'siqlarga urilmasdan robotni marraga olib boring (urilsangiz «Oxirgisi» bilan tuzating!):",
        levels: [
          { map: ["S.#", "..#", "#.F"] },
          { map: ["S...", "##..", "...#", ".#.F"] }
        ]
      },
      topic: [
        { e: "🐞", h: "Tarixdagi eng mashhur kapalak", p: "Olima Greys Xopper kompyuter ichidan topilgan mitti kapalakni kundalik daftariga yopishtirib: «Birinchi haqiqiy bag topildi!» deb yozib qo'ygan. Shu daftar hozir ham muzeyda saqlanadi!", q: "Greys Xopper xafa bo'lganmi yoki xatoni tuzatganmi?", a: "Tabassum bilan tuzatib, ishni davom ettirgan!" },
        { e: "🔍", h: "Qadam-baqadam tekshiruv", p: "Tez yugurib ketgan odam qayerda adashganini sezmay qoladi. Sekin bittadan qadam tashlab tekshirsak, xato darhol ko'zga tashlanadi.", q: "Simulyatordagi «⌫ Oxirgisi» tugmasi nimaga yordam beradi?", a: "Hammasini o'chirmasdan, faqat oxirgi xato strelkani o'chirishga!" },
        { e: "💪", h: "Xato — o'rganish zinasidir", p: "Velosiped haydashni o'rganganda hamma avval qiyshayadi, keyin muvozanatni topadi. Robototexnikada ham har bir tuzatilgan xato sizni yanada aqlliroq qiladi!", q: "Sherigingiz xato qilsa ustidan kulish mumkinmi?", a: "Aslo yo'q — birgalikda «bag»ni tutishga yordam beramiz!" }
      ],
      prog: [{ t: "Detektiv ishi", b: ["y:👀 Kuzatish", "r:🐞 Bagni topish", "g:🔧 Tuzatish va Sinash!"] }],
      video: [["RrgmcE8mX0Q", "Algoritm va xatolarni tuzatish"]],
      yq: "debugging for kids what is a computer bug",
      hw: ["Kundalik ishlarda uchraydigan kulgili «bag» o'ylab toping (masalan: choyga shakar o'rniga tuz solib qo'yish) va uni qanday oldini olishni ayting."]
    },
    {
      n: 7, mod: 1, t: "Naqsh va Takrorlash (Sikl): qisqa va chiroyli buyruqlar",
      goal: "O'quvchilar tabiat va san'atdagi takrorlanuvchi naqshlarni (pattern) tanib, bir xil buyruqlarni 5 marta qayta yozmasdan «Takrorlash» (Sikl / Loop) orqali qisqa ifodalashni o'rganadi.",
      out: ["Rangli g'ishtchalar ketma-ketligidagi naqsh qonuniyatini topib davom ettiradi", "«Qarsak — sakrash — qarsak — sakrash» harakatini `3 marta takrorla` ko'rinishida aytadi", "Uzun takrorlanuvchi buyruqni sikl yordamida qisqartiradi"],
      need: ["Qizil, sariq, ko'k va yashil LEGO g'ishtchalari, ritmik musiqa"],
      plan: [["6", "Musiqali ritm o'yini: `Qarsak, qarsak, partani taqillat!` — 4 marta birga takrorlaymiz!"], ["9", "Naqsh nima? O'zbek milliy atlas va koshin naqshlarida takrorlanish go'zalligi."], ["19", "Amaliy ish: LEGO g'ishtchalaridan «Rangli poyezd» naqshini terish va kodini qisqa yozish."], ["6", "«Saralash» va topqirlik mashqi."], ["5", "Xulosa va test."]],
      tips: ["Doskaga `↑ ↑ ↑ ↑ ↑` deb 5 ta strelka chizing, yoniga esa katta `5 × [ ↑ ]` deb yozing: «Qaysi birini yozish osonroq? Agar 100 qadam yurish kerak bo'lsa-chi — 100 ta strelka chizamizmi yoki `100 × [ ↑ ]` yozamizmi?!» Bolalar siklning kuchini bir zumda tushunadi!"],
      pt: "Amaliy ish: «LEGO Naqshli Minorasi va Robot Raqsi»",
      steps: [
        "Oldingizga qizil, sariq va ko'k LEGO g'ishtchalarini oling.",
        "**1-naqsh:** `Qizil — Sariq — Qizil — Sariq — Qizil — ?` Keyingi rang qaysi bo'lishini topib minorani 4 marta takrorlab quring!",
        "**2-naqsh (murakkabroq):** `Ko'k — Ko'k — Yashil — Ko'k — Ko'k — ?` Qonuniyatni davom ettiring.",
        "Endi guruh bilan **«Robot raqsi»** tuzing: `[ Qo'lni ko'tar → Aylan → Qarsak chal ]` — shu uchlikni `3 marta takrorlash` buyrug'i bilan bajaring!",
        "O'z sirli naqshingizni tuzib, oxirgi 2 ta g'ishtchani yashiring — sherigingiz qaysi rang ekanini topsin!"
      ],
      extra: ["3 xil rang va 2 xil o'lchamli (katta-kichik) g'ishtchalardan qo'shaloq naqsh yarating.", "`→ ↑ → ↑ → ↑` zinapoya yo'lini bitta sikl bilan yozing (`3 marta: [ → ↑ ]`)."],
      ask: [
        ["Takrorlash (Sikl) bizga nima uchun kerak?", "Bir xil buyruqni ko'p marta qayta-qayta yozmasdan, qisqa va oson berish uchun!"],
        ["Tabiatda qanday takrorlanuvchi sikllarni bilasiz?", "Kun va tun almashishi, yilning 4 fasli (bahor, yoz, kuz, qish)!"],
        ["`Qizil - Oq - Ko'k - Qizil - Oq - ...` qatorida keyingi rang nima?", "Ko'k!"],
        ["`4 marta takrorla: [2 marta qarsak chal]` buyrug'ida jami necha marta qarsak chalinadi?", "8 marta!"]
      ],
      quiz: [
        ["Bir xil harakatni bir necha marta qaytaruvchi buyruq nima deyiladi?", "Takrorlash (Sikl)", "To'xtatish", "O'chirish"],
        ["`Sariq - Yashil - Sariq - Yashil - ?` naqshida so'roq o'rniga qaysi rang keladi?", "Sariq", "Qora", "Binafsha"],
        ["`↑ ↑ ↑ ↑ ↑` dasturini qanday qilib qisqa aytish mumkin?", "5 marta `↑` (oldinga) yur!", "1 marta orqaga yur", "Joyingda tur"],
        ["Quyidagilardan qaysi biri tabiatdagi to'xtovsiz siklga misol bo'ladi?", "Bahor → Yoz → Kuz → Qish → yana Bahor", "Qog'ozning yirtilishi", "Muzqaymoq yeyish"],
        ["Soat millarining aylanishi qanday harakat?", "To'xtovsiz takrorlanuvchi harakat", "Bir martalik sakrash", "Harakatsiz turish"]
      ],
      game: {
        type: "sort",
        title: "Takrorlanadimi yoki Bir martalikmi?",
        desc: "Jarayon doim takrorlanuvchi siklmi yoki bir martalik hodisami?",
        cats: ["🔁 Takrorlanuvchi sikl", "1️⃣ Bir martalik amal"],
        items: [
          ["Kun va tunning almashishi", 0],
          ["Charxpalakning aylanishi", 0],
          ["Yurakning to'xtovsiz urishi", 0],
          ["Sharning yorilib ketishi", 1],
          ["Har kuni tish tozalash odati", 0],
          ["Qog'ozdan bitta yulduzcha qirqib olish", 1]
        ]
      },
      topic: [
        { e: "🎡", h: "Istirohat bog'idagi charxpalak", p: "Charxpalak va karusel bir xil aylana harakatni qayta-qayta takrorlaydi. Robotlarda ham g'ildirak aylanishi va yurish qadamlari sikl yordamida boshqariladi.", q: "Yurganda oyoqlarimiz qanday naqshni takrorlaydi?", a: "`Chap — O'ng — Chap — O'ng`!" },
        { e: "🎨", h: "Samarqand va Buxoro naqshlari — qadimgi algoritm!", p: "Madrasa va binolarimizdagi moviy koshin naqshlariga e'tibor bering: ustalar bitta go'zal yulduz shaklini yuzlab marta aniq qonuniyat bilan takrorlab ulkan san'at asari yaratgan!", q: "Gilam va so'zana chetidagi hoshiya ham naqshmi?", a: "Ha, u ham takrorlanuvchi geometrik naqsh!" },
        { e: "⏱", h: "100 qator o'rniga 1 ta sikl", p: "Robot zavodda kuniga 1000 ta qutini taxlaydi. Dasturchi 1000 marta yozmaydi — bitta «Qutini ol va joyla» kodini `1000 marta takrorlash` qutisiga solib qo'yadi!", q: "«Doimo takrorlash» degani nima?", a: "Robot o'chirilmaguncha to'xtovsiz ishlayverish!" }
      ],
      prog: [{ t: "Robot raqsi sikli", b: ["y:▶ Boshla", "o:🔁 3 marta takrorlash", "b:🙌 Qo'lni ko'tar", "b:🔄 Aylan", "g:👏 Qarsak chal!"] }],
      video: [["bbq-mVgeUS0", "Takrorlash (Sikl) nima? Bolalar uchun"]],
      yq: "loops and patterns for kids unplugged coding",
      hw: ["Uydagi gilam, parda yoki piyola ustidan takrorlanuvchi naqsh topib, unda qaysi shakllar qaytarilayotganini kuzating."]
    },
    {
      n: 8, mod: 1, t: "1-modul loyihasi: «Mening do'stim — Aqlli Robot» maketi va himoyasi",
      goal: "O'quvchilar 1-modulda o'rgangan robot qismlari (tana, miya, motor, datchik) va algoritm tushunchalarini birlashtirib, karton/LEGO dan o'z yordamchi roboti maketini yasaydi va uning ish algoritmini taqdim etadi.",
      out: ["Robot maketida Tana, Miya, Motor va Datchik joylarini ko'rsatib yasaydi", "Roboti bajaradigan ishni 3–4 qadamli algoritm sifatida so'zlab beradi", "Do'stlarining ishini tinglab hurmat bilan olqishlaydi"],
      need: ["LEGO g'ishtchalari (yoki qutichalar, rangli qog'oz, skotch), strelkali kartochkalar"],
      plan: [["5", "Loyiha vazifasi: Har bir yosh muhandis oilasiga yoki maktabga yordam beradigan o'z robotini quradi!"], ["22", "Ijodiy qurilish: LEGO g'ishtchalaridan robot tanasi, boshidagi datchik-ko'zlari va g'ildirak/qo'llarini yig'ish."], ["10", "Mini-taqdimot («Men muhandisman!»): Robotning ismi, vazifasi va 3 qadamli algoritmi."], ["4", "1-modul yakuniy o'yini."], ["4", "Maqtov yorliqlari / yulduzchalar ulashish."]],
      tips: ["Taqdimotda uyatchan bolalarga 3 ta tayanch savol bilan yordam bering: 1) Robotingning ismi nima? 2) U qanday foydali ish qiladi? 3) Uning ko'zi (datchigi) qayerda?", "Keyingi darsdan haqiqiy mexanizmlar (minora, ko'prik, g'ildirak, tishli uzatmalar) boshlanishini e'lon qilib qiziqtiring!"],
      pt: "Ijodiy loyiha: «Yordamchi Robot va uning Dasturi»",
      steps: [
        "Robotingizga kasb tanlang: Bog'bon-robot, Oshpaz-robot, Kitobxon-robot yoki Kosmonavt-robot.",
        "LEGO g'ishtchalaridan mustahkam tana va ikki yonga harakatlanuvchi qo'llar quring.",
        "Old qismiga yorqin rangli g'ishtchalardan «Datchik» (ko'zlar) va «Batareya tugmasi» qo'ying.",
        "Strelka va belgi kartochkalaridan robotingiz uchun 4 qadamli dastur tuzing (masalan, Bog'bon-robot: `Oldinga yur → Gulni ko'r → Suv quy → Qo'shiq chal`).",
        "Robotingizni sinfdoshlaringizga namoyish eting!"
      ],
      extra: ["Robotingiz uchun kichik «uycha» (garaj) ham quring.", "Sherigingiz roboti bilan birgalikda kichik hikoya o'ylab toping."],
      ask: [
        ["1-modulda o'rgangan eng muhim yangi so'zlarimiz qaysilar bo'ldi?", "Robot, Datchik, Motor, Smarthub (Miya), Algoritm, Bag (xato) va Sikl (takrorlash)!"],
        ["Haqiqiy muhandis ishni nimadan boshlaydi?", "Muammoni o'ylab, reja (algoritm) tuzishdan!"],
        ["Dasturda xato chiqsa xafa bo'lamizmi?", "Yo'q, «bag»ni topib tuzatamiz!"],
        ["Keyingi modulda biz nimani o'rganishni boshlaymiz?", "Haqiqiy mexanizmlar — ko'prik, g'ildiraklar, richag va tishli uzatmalarni!"]
      ],
      quiz: [
        ["Robot atrofni qaysi qismi yordamida sezadi?", "Datchik (sensor) yordamida", "Bo'yoq yordamida", "Quti yordamida"],
        ["Tartibli buyruqlar ketma-ketligi nima deb ataladi?", "Algoritm", "Topishmoq", "Tanaffus"],
        ["Dasturdagi xatoni nima deb ataymiz?", "Bag (Bug)", "Yulduzcha", "G'ildirak"],
        ["Bir xil amalni ko'p marta qaytarish uchun nimadan foydalanamiz?", "Takrorlash (Sikl) dan", "O'chirg'ichdan", "Yelimdan"],
        ["Jamoada ishlashning eng asosiy qoidasi qaysi?", "Bir-biriga yordam berish va detallarni bo'lishish", "Yolg'iz tortib olish", "Shovqin solish"]
      ],
      game: {
        type: "memory",
        title: "1-modul bilimdonlari",
        desc: "Barcha o'rgangan tushunchalarimizni juftlab esga olamiz:",
        pairs: [
          ["📜 Algoritm", "Tartibli qadamlar rejasi"],
          ["🐞 Bag (Bug)", "Dasturdagi xato"],
          ["🔁 Sikl", "Takrorlanuvchi harakat"],
          ["👀 Datchik", "Robotning sezgi a'zosi"],
          ["⚙️ Motor", "Robotni yurgizuvchi mushak"]
        ]
      },
      topic: [
        { e: "🌟", h: "Kichik g'oyadan katta ixtirogacha", p: "Dunyodagi barcha samolyotlar, poyezdlar va robotlar avval qog'ozdagi rasm va kichik maketdan boshlangan. Bugun yasagan maketingiz — kelajakdagi katta ixtirolaringizning boshlanishi!", q: "Taqdimot qilish nimani o'rgatadi?", a: "O'z fikrini qo'rqmasdan, chiroyli va aniq tushuntirishni!" },
        { e: "🧩", h: "Tartibli muhandis stoli", p: "Haqiqiy muhandis ish tugagach asboblarini tartiblab qo'yadi. Shunda keyingi safar kerakli detal 1 soniyada topiladi!", q: "Qutini yopishdan oldin qayerga qaraymiz?", a: "Parta ustiga va polga — birorta g'ishtcha tushib qolmadimi deb tekshiramiz." }
      ],
      prog: [{ t: "Muhandis loyihasi bosqichlari", b: ["y:💡 G'oya", "b:🧱 Yig'ish", "o:📜 Algoritm tuzish", "g:🎤 Taqdimot!"] }],
      video: [["97eQI2vxcYs", "Bolalar yasagan ijodiy robotlar"]],
      yq: "kids robotics show and tell lego creations",
      hw: ["Uyda ota-onangizga «Algoritm», «Datchik» va «Sikl» so'zlarining ma'nosini o'z so'zingiz bilan tushuntirib bering!"]
    }
  ]
};
