// 2-sinf · 4-modul: Tudao Robototexnika (Robot & Coding Master) · 13–18-hafta (25–36-darslar)
// Har dars 45 daqiqa. topic (mavzu kartochkalari) va prog (dastur sxemasi) to'liq berilgan.
window.QOLLANMA.grades[2].lessons.push(
  {
    n: 25, mod: 4, t: "Tudao to'plami bilan tanishuv: to'sinlar, shtiftlar va Smart Controller",
    goal: "O'quvchilar Tudao (Robot / Coding Master) konstruktorining qismlarini taniydi, shtift (pin) va to'sin (beam) orqali ramkali yig'ish usulini hamda Smart Controller blokiga motor ulash tartibini o'rganadi.",
    out: [
      "Tudao to'plamidagi Smart Controller, motor, datchiklar va biriktiruvchi shtiftlarni farqlaydi",
      "To'sin (`beam`), o'q (`axle`) va shtift (`pin`) yordamida mustahkam burchak hosil qiladi",
      "Ish joyini tartibli saqlash va dars yakunida lotok kataklariga saralab yig'ishtirish qoidasiga amal qiladi"
    ],
    need: ["Har 2 o'quvchiga 1 ta Tudao (Robot Master / Coding Master) to'plami", "Detallar sxemasi (lotok qopqog'i)", "AA batareyalar yoki quvvatlangan akkumulyator bloki", "Proyektor"],
    plan: [
      ["5", "Kirish: yangi konstruktor — Tudao! WeDo kubiklaridan qanday farq qiladi? (Teshikli to'sinlar va shtiftlar bilan 360° burchak ostida yig'ish)."],
      ["10", "To'plam sayohati: Smart Controller (boshqaruv bloki), elektron motorlar, infraqizil va chiziq datchiklari hamda rangli shtiftlar."],
      ["18", "Amaliy ish: «Detal iztoparlari» va birinchi aylanuvchi shamol tegirmoni minorasini yig'ish."],
      ["7", "«Juftini top» interaktiv o'yini."],
      ["5", "Test va detallarni o'z kataklariga sanab joylash."]
    ],
    tips: [
      "Tudao konstruktorida ko'p modellar teshikli Technic-uslubidagi to'sinlar (`beam`) va biriktiruvchi shtiftlar (`pin`) bilan yig'iladi. Bolalarga shtiftni «chert» (`klik`) ovozi chiqquncha kiritishni ko'rsating — yarim kirgan shtift modelni qiyshaytiradi.",
      "Shtiftni tish bilan sug'urish qat'iyan man etiladi! Maxsus detal ajratgich (separator) yoki boshqa uzun o'q bilan turtib chiqarishni birinchi darsdanoq o'rgating."
    ],
    pt: "Amaliy ish: «Shamol tegirmoni minorasi»",
    steps: [
      "Tudao qutisini tekis stol o'rtasiga qo'ying va ustki lotokni oching.",
      "Smart Controller (boshqaruv bloki) ni toping: uning yoqish tugmasi, chiroq indikatori va port uyalarini ko'zdan kechiring.",
      "2 ta uzun teshikli to'sin va 4 ta biriktiruvchi shtift yordamida mustahkam A-shaklidagi tayanch oyoq yig'ing.",
      "Minora tepasiga motorni shtiftlar bilan mahkamlang va motor teshigiga uzun o'q (`axle`) kiriting.",
      "O'q uchiga 4 ta qanotcha (parrak) o'rnating va g'ildirakcha/vtulka bilan chiqib ketmaydigan qilib qotiring.",
      "Motor kabelini Smart Controller portiga to'g'ri qulfchasini moslab ulang, blokni yoqing va tugma rejimida parrak aylanishini tekshiring!"
    ],
    extra: ["Tegirmon oldiga kichik panjara va darvoza qo'shib bezating.", "2 ta shtift o'rniga faqat 1 ta shtift qo'yilsa to'sin qanday qimirlashini (sharnir hosil bo'lishini) sinab ko'ring!"],
    ask: [
      ["Tudao to'plamining «miyasi» nima deb ataladi?", "Smart Controller (boshqaruv bloki) — u dasturni bajaradi, datchikni o'qiydi va motorga tok beradi."],
      ["To'sinlarni bir-biriga qimirlamaydigan qilib ulash uchun nechta shtift kerak?", "Kamida 2 ta shtift! 1 ta shtift qo'yilsa, to'sin uning atrofida aylanib turadi."],
      ["Qattiq kirib qolgan shtiftni qanday chiqaramiz?", "Maxsus detal ajratgich (separator) yordamida; tish yoki tirnoq bilan tortish mumkin emas."],
      ["Motor kabelini portga ulaganda nimaga e'tibor beramiz?", "Ulama boshidagi kichik tilcha o'z uyasiga to'g'ri tushib, yengil «klik» qilishi kerak."]
    ],
    quiz: [
      ["Tudao robotining boshqaruv bloki (miyasi) nima vazifa bajaradi?", "Datchikdan xabar olib, dastur bo'yicha motorni boshqaradi", "Faqat qutini bezab turadi", "Detallarni bir-biriga yopishtiradi"],
      ["Ikki teshikli to'sin qimirlamay mahkam turishi uchun kamida nechta shtift taqiladi?", "2 ta", "1 ta", "Shtift kerak emas"],
      ["Detallarni ajratishda nimadan foydalanish to'g'ri?", "Maxsus ajratgich (separator) asbobidan", "Tish bilan tishlab tortishdan", "Qaychi uchidan"],
      ["Parrak motor bilan birga aylanishi uchun u nimaga o'rnatiladi?", "Xochsimon o'qqa (axle)", "Silliq yumaloq shtiftga", "Kabel simiga"],
      ["Dars oxirida Tudao detallari qayerga joylanadi?", "Lotokdagi o'z katakchalariga saralab", "Bitta xaltaga aralashtirib", "Parta ustida ochiq qoldiriladi"]
    ],
    game: {
      type: "memory",
      title: "Juftini top: Tudao qismlari va vazifasi",
      pairs: [
        ["🟦 Smart Controller", "Robotning boshqaruv miyasi"],
        ["⚙️ Tudao Motor", "O'q va g'ildirakni aylantiradi"],
        ["📌 Shtift (Pin)", "To'sinlarni bir-biriga ulaydi"],
        ["📏 Teshikli to'sin", "Robot karkasi va suyagi"],
        ["➕ Xochsimon o'q", "Aylanish kuchini g'ildirakka uzatadi"],
        ["🔧 Ajratgich (Separator)", "Detallarni xavfsiz yechib oladi"]
      ]
    },
    topic: [
      { e: "🧩", h: "Tudao konstruktori nimasi bilan qiziq?", p: "Tudao to'plamida oddiy kubiklar bilan birga teshikli to'sinlar va shtiftlar bor. Shu tufayli bitta qutidan yuzlab harakatlanuvchi mashina, hayvon va mexanizmlar yasash mumkin!", q: "1 ta shtift va 2 ta shtift bilan ulashning nima farqi bor?", a: "1 ta shtiftda detal qaychidek harakatlanadi, 2 ta shtiftda esa qimirlamay qotadi!" },
      { e: "🟦", h: "Smart Controller — aqlli miya", p: "Boshqaruv blokida batareya bo'lmasi, Bluetooth moduli, chiroqli tugma hamda motor va datchiklar ulanadigan portlar joylashgan.", q: "Kabelni uzayotganda simidan tortish mumkinmi?", a: "Yo'q! Har doim uchidagi plastik ushlagichidan ushlab chiqaramiz." },
      { e: "🛡", h: "Yosh muhandis oltin qoidalari", p: "Mayda shtiftlarni og'izga solmaymiz, polga tushgan detalni darhol olamiz, quruvchi va dasturchi rollarini navbat bilan bajaramiz.", q: "Nega har juftlik o'z qutisi raqamiga javobgar?", a: "Keyingi darsda barcha kerakli detallar to'liq bo'lishi uchun!" }
    ],
    prog: [{ t: "Birinchi tekshiruv zanjiri", b: ["y:▶ Boshlash", "g:Motor A: tezlik 5", "o:⏳ Kutish 3 soniya", "g:Motor A: to'xta"] }],
    video: [["BNfTCcFz6ak", "Tudao / Makerzoid Robot Master to'plami va modellari"], ["97eQI2vxcYs", "Robototexnika nima? (o'zbek tilida)"]],
    yq: "Tudao Makerzoid Robot Master unboxing models",
    hw: ["Tudao detallaridan 1 ta shtiftli (qimirlaydigan) va 2 ta shtiftli (qotirilgan) birikma farqini ota-onangizga tushuntirib bering."]
  },
  {
    n: 26, mod: 4, t: "TDprogram ilovasi, Bluetooth ulanish va «Quvnoq karusel»",
    goal: "O'quvchilar Smart Controllerni planshet yoki kompyuterdagi `TDprogram` (Tudao / Makerzoid) yoki Scratch muhitiga Bluetooth orqali ulaydi va «Quvnoq karusel» modelini dasturlaydi.",
    out: [
      "Smart Controllerni Bluetooth orqali mustaqil ulaydi va uzadi",
      "Ilovadagi 3D yig'ish yo'riqnomasini aylantirib va kattalashtirib o'qiydi",
      "Karuselni avval sekin, keyin tezroq va ikki yo'nalishda aylantiradigan dastur tuzadi"
    ],
    need: ["Tudao to'plami (har juftlikka)", "TDprogram / Makerzoid ilovasi o'rnatilgan planshet yoki Scratch (Bluetooth bilan)", "Proyektor"],
    plan: [
      ["5", "Takrorlash: Smart Controller, to'sin, o'q va shtift."],
      ["8", "Ilova bilan tanishuv: 3D yig'ish sahnasi, Bluetooth belgisi va rangli dasturlash bloklari."],
      ["15", "Yig'ish: 4 o'rindiqli «Quvnoq karusel» modelini qurish."],
      ["10", "Dasturlash: xavfsiz ogohlantirish ovozi → sekin aylanish → o'rtacha aylanish → to'xtash."],
      ["7", "«Tartibga sol» o'yini, test va yig'ishtirish."]
    ],
    tips: [
      "Sinfda bir nechta Smart Controller bir vaqtda yoqilsa, Bluetooth ro'yxatida adashmaslik uchun Controllerni yoqishni qator-qator navbat bilan bajaring: 1-parta ulab olgach, 2-parta yoqsin!",
      "3D yo'riqnomani ikki barmoq bilan aylantirib ko'rish mumkinligini ko'rsating — bu bolalarda fazoviy tasavvurni kuchaytiradi."
    ],
    pt: "Amaliy ish: «Bog'dagi Quvnoq karusel»",
    steps: [
      "Ilovada «Karusel» (Merry-go-round) 3D yo'riqnomasini oching yoki keng 8×8 asos ustiga motorni tik o'rnating.",
      "Motor o'qiga xochsimon disk va 4 tomonga osilgan kichik «o'rindiqchalar» yasab mahkamlang.",
      "Smart Controllerni yoqing (chirog'i miltillaydi), ilovadagi Bluetooth tugmasini bosib juftlang (chiroq doimiy yonib turadi).",
      "Dastur tuzing: `▶ Boshlash` → `🔊 Tovush (qo'ng'iroq)` → `Motor quvvati 3` → `↻ 3 soniya` → `Motor quvvati 7` → `↻ 3 soniya` → `■ To'xta`.",
      "Dasturni ishga tushiring: o'rindiqlar tez aylanganda markazdan chetga ko'tarilganini kuzating!",
      "Endi karuselni `↺ teskari yo'nalishda` ham 3 soniya aylantirib sinab ko'ring."
    ],
    extra: ["Karuselni `Takrorlash 3 marta` bloki ichiga solib, har aylanish orasida yo'lovchilar tushib-chiqishi uchun `Kutish 2 soniya` qo'shing."],
    ask: [
      ["Smart Controller planshetga muvaffaqiyatli ulanganini qanday bilamiz?", "Ustidagi chiroq miltillashdan to'xtab, doimiy yonib turadi va ilovada yashil/ko'k ulanish belgisi chiqadi."],
      ["Nima uchun haqiqiy istirohat bog'idagi karusel birdan eng katta tezlikda yurib ketmaydi?", "Yo'lovchilar qo'rqib yoki yiqilib ketmasligi uchun avval ogohlantirish ovozi berib, sekin boshlaydi."],
      ["Karusel tez aylanganda osma o'rindiqlar nimaga chetga ko'tarildi?", "Aylanma harakat kuchi (markazdan qochma ta'sir) ularni tashqariga itaradi."],
      ["Bluetooth ulanmay qolsa birinchi nimani tekshiramiz?", "Controller yoniqligini, batareya quvvatini va planshetda Bluetooth yoqilganini."]
    ],
    quiz: [
      ["Tudao Smart Controller planshet bilan qanday bog'lanadi?", "Bluetooth simsiz aloqasi orqali", "Wi-Fi paroli yozib", "Infraqizil pultsiz hech qachon ulanmaydi"],
      ["Ilovadagi 3D yig'ish chizmasining qulayligi nimada?", "Modelni barmoq bilan har tomondan aylantirib ko'rish mumkin", "Detallarni o'zi yig'ib beradi", "Faqat oq-qora rasmda turadi"],
      ["Karusel dasturida yo'lovchilar almashishi uchun qaysi blok qo'yiladi?", "Kutish (Wait) bloki", "O'chirish bloki", "Fon almashtirish bloki"],
      ["Motor yo'nalishini o'zgartirsak karusel nima qiladi?", "Qarama-qarshi tomonga aylanadi", "Batareyani quvvatlaydi", "Tovush chiqaradi"],
      ["Sinfda 10 ta guruh Bluetooth ulayotganda adashmaslik uchun nima qilish to'g'ri?", "Navbat bilan bitta-bittadan yoqib ulash", "Hammasini birdan bosib tashlash", "Planshetni o'chirib qo'yish"]
    ],
    game: {
      type: "order",
      title: "Tartibga sol: xavfsiz karusel algoritmi",
      steps: [
        "Smart Controllerni yoqib, Bluetooth orqali ulash",
        "▶ Boshlash va ogohlantiruvchi qo'ng'iroq tovushi",
        "Past tezlikda (3) karuselni 3 soniya aylantirish",
        "Tezlikni o'rtachaga (7) oshirib 3 soniya aylantirish",
        "Motorni to'xtatib, yo'lovchilarni tushirish"
      ]
    },
    topic: [
      { e: "📲", h: "TDprogram va 3D yo'riqnomalar", p: "Tudao ilovasida har bir model bosqichma-bosqich 3D shaklda berilgan: qaysi teshikka qaysi shtift kirishini modelni barmoq bilan burib aniq ko'rish mumkin!", q: "Bir teshikka adashib ulasak keyin nima bo'ladi?", a: "Keyingi qism mos kelmay qoladi — shuning uchun teshiklarni sanab ulaymiz!" },
      { e: "📡", h: "Ikki rejim: Pult va Dasturlash", p: "Ilovada mashinani joystik bilan qo'lda haydash (Remote) va bloklar terib o'zi ishlaydigan qilish (Coding) rejimlari bor. Haqiqiy robot — dastur bilan o'zi ishlaydigani!", q: "Pultda boshqariladigan mashina avtonom robotmi?", a: "Yo'q, u masofadan boshqariluvchi qurilma; dastur bilan o'zi ishlaganda avtonom robot bo'ladi." },
      { e: "🎠", h: "Aylanish tezligi va muvozanat", p: "Karuselning 4 ta qanoti bir xil og'irlikda (simmetrik) bo'lishi kerak. Bir tomoni og'ir bo'lib qolsa, minora titraydi va ag'darilishi mumkin!", q: "Kir yuvish mashinasi siqish paytida nega ba'zan silkinadi?", a: "Kiyimlar bir tomonga to'planib, muvozanat buzilgani uchun!" }
    ],
    prog: [{ t: "Ikki bosqichli karusel dasturi", b: ["y:▶ Boshlash", "r:🔊 Qo'ng'iroq", "g:Motor ↻ tezlik 3 (3 s)", "g:Motor ↻ tezlik 7 (3 s)", "g:■ Motor to'xta"] }],
    video: [["BNfTCcFz6ak", "Tudao / Makerzoid modellari va ilovada dasturlash"], ["5rhjX2JDM3A", "Blokli dasturlash mantig'i (o'zbek tilida)"]],
    yq: "Makerzoid Robot Master carousel coding",
    hw: ["Uyda aylanadigan 3 ta buyumni toping (ventilyator, mikser, kir yuvish mashinasi) va qaysi biri eng tez aylanishini yozing."]
  },
  {
    n: 27, mod: 4, t: "Tishli uzatmalar siri: «Oshxona mikseri va Tezyurar parrak»",
    goal: "O'quvchilar Tudao tishli g'ildiraklari (`gears`) yordamida aylanish tezligini oshirish va kuchni ko'paytirish qonuniyatini amalda sinab ko'radi.",
    out: [
      "Yetaklovchi (motordagi) va yetaklanuvchi tishli g'ildirakni farqlaydi",
      "Katta tishli g'ildirak kichigini aylantirganda tezlik oshishini tajribada ko'rsatadi",
      "Ikki tishli g'ildirak qarama-qarshi yo'nalishda aylanishini aytib beradi"
    ],
    need: ["Tudao to'plami (katta va kichik tishli g'ildiraklar, o'qlar, motor, Smart Controller)", "Planshet / kompyuter", "Qog'oz tasmalar (shamol kuchini ko'rish uchun)"],
    plan: [
      ["5", "Muammo: motorning o'zi yetarlicha tez emas — parrak yanada tezroq aylanishi uchun nima qilamiz?"],
      ["10", "Tishli g'ildiraklar siri: Katta → Kichik = Tezlik! Kichik → Katta = Kuch!"],
      ["18", "Amaliy ish: Tudao «Mikser / Tezyurar parrak» stendini yig'ish va o'qlarni almashtirib 2 xil tajriba o'tkazish."],
      ["7", "«Saralash» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Katta g'ildirakning bitta tishiga stiker yoki bo'r belgisi qo'ying: u 1 marta to'liq aylanganda kichik g'ildirak necha marta aylanishini bolalar ovoz chiqarib sanasin (`1, 2, 3!`). Bu — uzatmalar nisbatining eng zo'r tushuntirishi!",
      "Tishlar bir-biriga juda qattiq qadalib ham, uzoq qolib ham ketmasligi kerak — to'sin teshiklarini to'g'ri tanlashni ko'rsating."
    ],
    pt: "Amaliy tajriba: «Tezlikmi yoki Kuch?»",
    steps: [
      "Uzun teshikli to'singa ikkita parallel o'q o'rnating.",
      "1-o'qni motorga ulang va unga **katta tishli g'ildirak** (masalan, 24 yoki 40 tishli) kiydiring.",
      "2-o'qqa **kichik tishli g'ildirak** (8 tishli) va uchiga parrak o'rnating — tishlar bir-biriga ilashsin!",
      "Dasturda motorni `tezlik 5` bilan `4 soniya` yoqing: parrak qanday g'izillab aylanganini va qog'oz tasmani qanchalik uchirganini kuzating!",
      "Endi tishli g'ildiraklarning joyini almashtiring: motorda **kichik**, parrakda **katta** g'ildirak bo'lsin.",
      "Xuddi o'sha dasturni ishga tushiring: parrak sekinlashdi, ammo barmoq bilan o'q uchini sekin ushlab ko'rsangiz (ehtiyotkorlik bilan!) to'xtatish ancha qiyin — u **kuchli** bo'ldi!"
    ],
    extra: ["Oraga uchinchi o'rta tishli g'ildirak qo'shing — birinchi va uchinchi g'ildiraklar qaysi tomonga aylanishini aniqlang!"],
    ask: [
      ["Motorda katta tishli g'ildirak, parrakda kichik g'ildirak bo'lsa nima oshadi?", "Tezlik oshadi! Katta g'ildirak 1 marta aylanganda kichigi bir necha marta aylanadi."],
      ["Tog'ga chiqayotgan yuk mashinasiga tezlik muhimroqmi yoki kuch?", "Kuch! Shuning uchun motorda kichik, g'ildirakda katta tishli uzatma ishlatiladi."],
      ["Ikkita tishli g'ildirak ulansa va birinchisi soat strelkasi bo'ylab aylansa, ikkinchisi qayerga aylanadi?", "Teskari tomonga — soat strelkasiga qarshi!"],
      ["Tishlar bir-biriga yetmay qolsa nima bo'ladi?", "Motor quruq o'zi aylanadi, parrak joyida turaveradi."]
    ],
    quiz: [
      ["Tezlikni oshirish uchun motorga qaysi tishli g'ildirak o'rnatiladi?", "Katta tishli g'ildirak (kichigini aylantiradi)", "Tishsiz silliq g'ildirak", "Hech qanday g'ildirak qo'yilmaydi"],
      ["Og'ir yuk ko'taruvchi kran uchun qanday uzatma kerak?", "Kichik tishli g'ildirak kattasini aylantiradi (kuchli uzatma)", "Katta g'ildirak kichigini aylantiradi", "Faqat qog'oz qanot"],
      ["Yonma-yon ilashgan 2 ta tishli g'ildirak qanday yo'nalishda aylanadi?", "Bir-biriga qarama-qarshi yo'nalishda", "Ikkalasi ham to'xtab qoladi", "Sakrab-sakrab"],
      ["24 tishli g'ildirak 8 tishli g'ildirakni 1 marta aylantirsa, kichigi necha marta aylanadi?", "3 marta", "1 marta", "24 marta"],
      ["Oshxona mikseri kremni tez ko'pirtirishi uchun unga qaysi xususiyat kerak?", "Yuqori aylanish tezligi", "Sekin yurish", "Tovush chiqarmaslik"]
    ],
    game: {
      type: "sort",
      title: "Tezlik uzatmasimi yoki Kuch uzatmasimi?",
      cats: ["⚡ Tezlik kerak (Katta → Kichik)", "💪 Kuch kerak (Kichik → Katta)"],
      items: [
        ["Oshxona mikseri parragi", 0],
        ["Og'ir beton plitani ko'taruvchi kran", 1],
        ["Stol ventilyatori", 0],
        ["Tik qiyalikdan chiqayotgan yuk mashinasi", 1],
        ["Poyga avtomobili tekis yo'lda", 0],
        ["Loydan boshqa mashinani tortib chiqaruvchi traktor", 1]
      ]
    },
    topic: [
      { e: "⚙️", h: "Yetaklovchi va yetaklanuvchi", p: "Motorga bevosita ulangan g'ildirak — yetaklovchi (boshlovchi), u aylantirayotgan ikkinchi g'ildirak esa — yetaklanuvchi deyiladi.", q: "Velosipedda oyog'imiz bilan aylanadigan old yulduzcha qaysi biri?", a: "Yetaklovchi! Orqa g'ildirakdagi kichik yulduzcha esa yetaklanuvchi." },
      { e: "🚀", h: "Tezlik ko'paytirgich", p: "24 ta tishli g'ildirak 1 marta aylanganda 24 ta tish o'tadi. 8 tishli kichik g'ildirak 24 ta tishni o'tkazish uchun 3 marta (24 ÷ 8 = 3) gir aylanishga majbur bo'ladi!", q: "Demak tezlik necha barobar oshdi?", a: "3 barobar!" },
      { e: "🚜", h: "Kuch ko'paytirgich (Reduktor)", p: "Aksincha, motor 8 tishli kichik g'ildirakni aylantirib, 24 tishli kattani yurgizsa, harakat 3 marta sekinlashadi, lekin tortish kuchi 3 marta oshadi!", q: "Tudao kraniga qaysi usulni qo'yamiz?", a: "Albatta kuch ko'paytirgich (reduktor) usulini!" }
    ],
    prog: [{ t: "Mikser 2 xil tezlikda", b: ["y:▶ Boshlash", "g:Motor ↻ tezlik 4 (3 s)", "y:⏳ Kutish 1 s", "g:Motor ↻ tezlik 9 (3 s)", "g:■ To'xta"] }],
    video: [["a68_g2IpepU", "Tishli uzatmalar haqida umumiy ma'lumot (o'zbek tilida)"], ["R7CZjpKr7EQ", "Aylanma harakatni uzatish usullari (o'zbek tilida)"]],
    yq: "tishli uzatma bolalar uchun lego gears",
    hw: ["Velosipedning old va orqa tishli yulduzchalarini ko'zdan kechiring: qaysi biri katta va nega shunday qilinganini bilib keling."]
  },
  {
    n: 28, mod: 4, t: "G'ildirakli Tudao-mashina: aniq masofaga yurish va «Garajga kirish»",
    goal: "O'quvchilar barqaror 4 g'ildirakli Tudao mashinasini yig'adi, vtulka (bushing) bilan o'q ishqalanishini to'g'ri sozlaydi va aniq masofadagi «Garaj» ichida to'xtaydigan dastur tuzadi.",
    out: [
      "Tudao shassisini simmetrik va g'ildiraklari qisilib qolmaydigan qilib yig'adi",
      "Ishlash vaqti (`soniya`) va tezlik orqali bosib o'tiladigan masofani moslaydi",
      "Mashinani «Start»dan «Garaj»ga kiritib, orqaga qaytarib olib keladi"
    ],
    need: ["Tudao to'plami, planshet/kompyuter", "Malyar skotchi va metr/chizg'ich (polda 60 sm masofada «Garaj» belgilash uchun)"],
    plan: [
      ["5", "Takrorlash: tishli uzatmalar. Bugun g'ildirakli shassi yig'amiz!"],
      ["15", "Yig'ish: Tudao 4 g'ildirakli mashina — motor uzatmasi va vtulkalar orasi."],
      ["15", "Musobaqa-mashq: 60 sm uzoqlikdagi «Garaj» chizig'idan chiqib ketmay to'xtash!"],
      ["5", "«Robotni marraga yetkaz» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "2-sinfda eng ko'p uchraydigan mexanik xato — g'ildirak vtulkasini to'singa qattiq tirab qisib qo'yish! G'ildirak erkin aylanishi uchun to'sin va vtulka orasida soch tolasidek (`0.5 mm`) bo'shliq qoldirishni ko'rsating.",
      "Soniya kasr son (`2.4 s`, `2.7 s`) ham bo'lishi mumkinligini o'rgating — bolalar aniq Garaj markaziga tushish uchun o'nli kasrlarni hayotda his qiladi!"
    ],
    pt: "Amaliy sinov: «Aniq haydovchi — Garaj missiyasi»",
    steps: [
      "Tudao ramkasi asosida Smart Controller va motor(lar) o'rnatilgan 4 g'ildirakli mashinani yig'ing.",
      "Mashinani stol ustida qo'l bilan yengil turtib ko'ring: g'ildiraklar qadalib qolmay tekis g'ildirayaptimi?",
      "Polga start chizig'i va undan `60 sm` oldinda skotchdan to'rtburchak «Garaj» chizing.",
      "Birinchi taxminiy dasturni yozing: `▶ Boshlash` → `Oldinga tezlik 6` → `2 soniya` → `■ To'xta`.",
      "Yetmay qoldimi? Vaqtni `2.5` yoki `2.8` soniyaga oshiring; o'tib ketdimi — kamaytiring!",
      "Garaj ichida 2 soniya kutib (`🔊 Bip-bip!`), teskari yo'nalishda aynan Start chizig'iga qaytib keling!"
    ],
    extra: ["Garaj masofasini `90 sm` qiling va avval vaqtni o'zingiz hisoblab topib, birinchi urinishda kiritishga harakat qiling!"],
    ask: [
      ["Vtulka to'singa juda qattiq qisib qo'yilsa mashinaga nima bo'ladi?", "Ishqalanish oshib, motor qiynaladi, mashina sekin yuradi va batareya tez tugaydi."],
      ["Mashina 2 soniyada 40 sm yurdi. Xuddi shu tezlikda 80 sm yurishi uchun necha soniya kerak?", "4 soniya (masofa 2 barobar oshsa, vaqt ham 2 barobar oshadi)."],
      ["Orqaga qaytish uchun dasturda nimani o'zgartiramiz?", "Motor aylanish yo'nalishini teskari (`Orqaga / ↺`) qilamiz."],
      ["Batareya kamayib qolsa, 2 soniyada mashina oldingidek uzoqqa boradimi?", "Yo'q, biroz yaqinroqda to'xtaydi — shuning uchun batareya to'la bo'lishi muhim."]
    ],
    quiz: [
      ["G'ildirak o'qdan chiqib ketmasligi uchun o'q uchiga nima taqiladi?", "Vtulka (bushing / qisqich)", "Datchik", "Batareya"],
      ["Vtulka ramkaga qattiq ishqalanib qolsa nima bo'ladi?", "G'ildirak qiyin aylanadi va mashina sekinlashadi", "Mashina uchib ketadi", "Bluetooth uziladi"],
      ["Mashina garajdan o'tib ketdi. Dasturni qanday tuzatamiz?", "Ishlash vaqtini yoki tezlikni kamaytiramiz", "Yana 10 soniya qo'shamiz", "G'ildiraklarni yechib tashlaymiz"],
      ["Garajda to'xtab, 2 soniya turib, keyin qaytish uchun oraga qaysi blok qo'yiladi?", "Kutish 2 soniya", "Doimo takrorlash", "O'yinni o'chirish"],
      ["Simmetrik shassi degani nima?", "Chap va o'ng tomonlari teng va bir xil yig'ilgan tuzilma", "Faqat bitta g'ildirakli", "Qiyshiq ulangan"]
    ],
    game: {
      type: "grid",
      title: "Tudao mashinasini garajga olib kiring",
      levels: [
        { map: ["S...F"] },
        { map: ["S..#.", "...#.", "...#F"] },
        { map: ["S.#..", "..#.#", "....F"] }
      ]
    },
    topic: [
      { e: "🚗", h: "Shassi — mashinaning asosi", p: "Har qanday avtomobil mustahkam ramka — shassidan boshlanadi. Og'ir Smart Controller o'rtada tursa, barcha g'ildiraklar yerni bir xil bosadi va mashina sirpanmaydi.", q: "Controller faqat bir chetga osilib qolsa nima bo'ladi?", a: "Mashina o'sha tomonga og'ib, to'g'ri yura olmaydi!" },
      { e: "🍩", h: "Vtulka va erkin aylanish qoidasi", p: "Vtulka o'qni ushlab turadi, lekin devorga qadalmasligi kerak. Yaxshi yig'ilgan g'ildirakni barmoq bilan chertsangiz, bir necha marta yengil aylanadi!", q: "Qanday tekshiramiz?", a: "Motor ulashdan oldin qo'lda g'ildiratib ko'ramiz!" },
      { e: "⏱", h: "Sinov va tuzatish (Kalibrlash)", p: "Silliq stolda va gilamda mashina bir xil vaqtda har xil yo'l bosadi. Muhandis maydonda sinab ko'rib, soniyani aniq moslaydi.", q: "Gilamda 60 sm yurish uchun ko'proq vaqt kerakmi yoki silliq polda?", a: "Gilamda — chunki ishqalanish ko'proq!" }
    ],
    prog: [{ t: "Garajga borib qaytish", b: ["y:▶ Boshlash", "g:Oldinga tezlik 6 (2.6 s)", "g:■ To'xta", "r:🔊 Signal", "o:⏳ Kutish 2 s", "g:Orqaga tezlik 6 (2.6 s)", "g:■ To'xta"] }],
    video: [["BNfTCcFz6ak", "Tudao / Makerzoid g'ildirakli mashinalarni yig'ish va dasturlash"], ["RrgmcE8mX0Q", "Aniq algoritm tuzish (Khan Academy O'zbek)"]],
    yq: "Tudao Makerzoid robot car coding",
    hw: ["Mashina 1 soniyada 20 sm yursa, 1 metr (100 sm) yurishi uchun necha soniya ishlashi kerakligini hisoblab keling."]
  },
  {
    n: 29, mod: 4, t: "Ikki motor va burilishlar: «Shahar avtobusi bekatlarda»",
    goal: "O'quvchilar Tudao shassisida ikki motorni (`Chap` va `O'ng`) mustaqil boshqarib chapga hamda o'ngga 90° burilishni va bekatli yo'nalish bo'ylab harakatlanishni o'rganadi.",
    out: [
      "Chap va o'ng g'ildirak tezliklari farqi mashinani burishini tushuntiradi",
      "Joyida burilish (tank burilish) va yoy bo'ylab burilishni amalda bajaradi",
      "3 ta bekatdan o'tib to'xtaydigan «Shahar avtobusi» marshrut dasturini tuzadi"
    ],
    need: ["2 motorli Tudao to'plami, planshet/kompyuter", "3 ta «Bekat» belgisi (kubik yoki qog'oz bayroqcha)"],
    plan: [
      ["5", "Savol: rul yo'q robot qanday qilib o'ngga yoki chapga buriladi? (Tank va ekskavator misoli!)."],
      ["10", "Qoida: Chap g'ildirak yursa, o'ngi to'xtasa (yoki orqaga yursa) — mashina O'NGGA buriladi!"],
      ["20", "Amaliy ish: 2 motorli «Shahar avtobusi» va L-simon ko'chada 3 ta bekat marshruti."],
      ["5", "«Juftini top» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "O'quvchi o'z tanasi bilan tushunsin: ikki kaftini ikki g'ildirak deb tasavvur qilib, faqat chap qo'lini oldinga sursa, gavdasi o'ngga buriladi! Shu mashqdan keyin hech kim adashmaydi.",
      "Ikki motor kabellari qaysi portga (`M1` va `M2`) ulanganini eslab qolish uchun chap motor simiga kichik rangli shtift belgi taqib qo'yish juda foydali."
    ],
    pt: "Amaliy ish: «Shahar avtobusi marshruti»",
    steps: [
      "Chap g'ildirakka `M1` motorni, o'ng g'ildirakka `M2` motorni ulang.",
      "Avval tekis yurishni tekshiring: ikkala motor ham oldinga aylanyaptimi? (Biri orqaga tortsa, dasturda uning yo'nalishini o'zgartiring).",
      "90° o'ngga burilish vaqtini toping: `M1 oldinga (5)`, `M2 orqaga (5)` → `0.6 soniya` (aniq burchak chiqquncha vaqtni sozlang!).",
      "Stol yoki polda «1-bekat (Maktab)» → to'g'riga → 90° o'ngga burilish → «2-bekat (Kutubxona)» → «3-bekat (Bog')» belgilang.",
      "Har bekatda avtobus to'xtab, `🔊 Eshik ochildi` tovushini chiqarsin va `2 soniya` yo'lovchi kutsin!"
    ],
    extra: ["Oxirgi bekatda 180° ga burilib, yo'lovchilarni maktabga qaytarib olib keling!"],
    ask: [
      ["Chap g'ildirak oldinga yursa, o'ng g'ildirak to'xtab tursa mashina qaysi tomonga buriladi?", "O'ng tomonga buriladi!"],
      ["Joyida turgan nuqtasidan siljimay burilish uchun g'ildiraklar qanday aylanadi?", "Biri oldinga, ikkinchisi teskari (orqaga) bir xil tezlikda aylanadi."],
      ["Ikkala motor oldinga, lekin chap motor `8`, o'ng motor `4` tezlikda yursa-chi?", "Mashina to'xtamay keng yoy chizib o'ngga burilib boradi."],
      ["Nima uchun 90° burilish vaqtini har maydonda sinab topamiz?", "Pol silliqligi va batareya kuchiga qarab burilish tezligi biroz farq qilishi mumkin."]
    ],
    quiz: [
      ["Rulsiz ikki motorli robot qanday buriladi?", "Chap va o'ng g'ildiraklarni har xil tezlik yoki yo'nalishda aylantirib", "O'zidan-o'zi shamol bilan", "Datchikni yechib olib"],
      ["Mashinani joyida CHAPGA burish uchun motorlar qanday ishlaydi?", "O'ng motor oldinga, chap motor orqaga", "Ikkalasi ham oldinga", "Ikkalasi ham to'xtaydi"],
      ["Ikkala motor bir xil tezlikda oldinga aylansa mashina qayerga yuradi?", "To'g'ri oldinga", "Aylanib raqsga tushadi", "Orqaga"],
      ["Avtobus har bekatda yo'lovchi olishi uchun dasturga qanday ketma-ketlik yoziladi?", "To'xta → Tovush → Kutish 2 soniya", "Tezlikni 10 ga oshir", "Bluetooth'ni uz"],
      ["Mashina oldinga yurish o'rniga joyida chirpirak bo'lib aylanib qoldi. Sababi nima?", "Motorlardan biri teskari yo'nalishda aylanmoqda", "Batareya juda kuchli", "Stol tekis emas"]
    ],
    game: {
      type: "memory",
      title: "Juftini top: motorlar harakati va natija",
      pairs: [
        ["Chap ↑ 6 · O'ng ↑ 6", "To'g'ri oldinga yuradi"],
        ["Chap ↓ 6 · O'ng ↓ 6", "To'g'ri orqaga qaytadi"],
        ["Chap ↑ 6 · O'ng ↓ 6", "Joyida o'ngga buriladi"],
        ["Chap ↓ 6 · O'ng ↑ 6", "Joyida chapga buriladi"],
        ["Chap ↑ 8 · O'ng ↑ 3", "Yoy chizib o'ngga qayriladi"],
        ["Chap 0 · O'ng 0", "Bekatda to'xtab turadi"]
      ]
    },
    topic: [
      { e: "🚌", h: "Differensial (Tank) boshqaruv", p: "G'ildirakli robotlarning ko'pchiligida oldingi buriladigan rul bo'lmaydi. Ular xuddi gusenitsali tank yoki g'ildirakli yuklagich kabi ikki tomondagi motorlar farqi bilan istalgan burchakka burila oladi!", q: "Buning eng katta ustunligi nimada?", a: "Robot tor joyda ham turgan nuqtasida 360° burila oladi!" },
      { e: "📐", h: "90° — to'g'ri burchak", p: "Ko'cha chorrahalari, daftar va stol burchagi 90 darajaga teng. Kvadrat hosil qilish uchun robot 4 marta 90 darajadan buriladi.", q: "Orqaga teskari qarab olish necha daraja burilish bo'ladi?", a: "Ikki marta 90°, ya'ni 180 daraja!" },
      { e: "🗺", h: "Marshrutni qadamlarga bo'lish", p: "Uzun yo'lni birdaniga emas, kichik bo'laklarga bo'lib tekshiramiz: avval 1-bekatdan 2-bekatgacha sozlab olamiz, keyin 3-bekatni qo'shamiz!", q: "Dasturchilar buni nima uchun shunday qiladi?", a: "Xato qaysi qadamda ekanini darhol topish uchun!" }
    ],
    prog: [{ t: "Shahar avtobusi (1- va 2-bekat)", b: ["y:▶ Boshlash", "g:M1↑ M2↑ tezlik 6 (2 s)", "g:■ To'xta", "r:🔊 Bekat!", "o:⏳ 2 s", "g:M1↑ M2↓ buril (0.6 s)", "g:M1↑ M2↑ tezlik 6 (2 s)", "g:■ To'xta"] }],
    video: [["BNfTCcFz6ak", "Tudao / Makerzoid ikki motorli robotlarni boshqarish"], ["bbq-mVgeUS0", "Yo'nalishlar va marshrut algoritmi (o'zbek tilida)"]],
    yq: "differential drive robot kids tutorial",
    hw: ["Uydan maktabgacha kelish yo'lingizda necha marta chapga va necha marta o'ngga burilishingizni sanab, kichik xarita chizib keling."]
  },
  {
    n: 30, mod: 4, t: "Bionik mexanizm: «Qadam tashlovchi Qisqichbaqa»",
    goal: "O'quvchilar aylanma harakatni oyoqlarning qadam tashlash harakatiga aylantiruvchi krivoship-richag (`crank-linkage`) mexanizmini o'rganadi va Tudao bionik qisqichbaqa (yoki toshbaqa) robotini yig'adi.",
    out: [
      "Tabiatdan ilhom olingan robotlar «bionik robot» deyilishini biladi",
      "Krivoship mexanizmi aylanishni old-orqa qadamga aylantirishini tushuntiradi",
      "Chap va o'ng oyoq mexanizmlarini sinxron (navbatma-navbat) o'rnatib robotni yurgizadi"
    ],
    need: ["Tudao to'plami, planshet/kompyuter", "Qisqichbaqa va hasharotlar qanday yurishi rasmi"],
    plan: [
      ["5", "Qiziqarli savol: qumli sohil va toshlar ustida g'ildirakli mashina yaxshi yuradimi yoki oyoqli qisqichbaqa?"],
      ["8", "Bionika va Krivoship: parovoz g'ildiragi va velosiped pedali qanday ishlaydi?"],
      ["20", "Yig'ish va sinash: Tudao «Qisqichbaqa» (yoki yuruvchi dinozavr/toshbaqa) — oyoqlar fazasini to'g'ri ulash!"],
      ["7", "Dasturlash: musiqa ostida yonlama qadam tashlash va «Saralash» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Yuruvchi modellarda ENG MUHIM SIR — ikki tomondagi krivoship disklarida shtiftlar bir-biriga nisbatan `180°` qarama-qarshi teshikka taqilishi kerak! Ikkalasi bir xil teshikda qolsa, robot yura olmay ikkala oyog'i bilan birdan sakrab qoladi.",
      "Ko'z va qisqich qo'llar qo'shishga 3 daqiqa erkin vaqt bering — model jonli qahramonga aylanadi!"
    ],
    pt: "Amaliy ish: «Bionik Qisqichbaqa raqsi»",
    steps: [
      "TDprogram ilovasidan «Qisqichbaqa» (Crab / Walking Robot) 3D chizmasini oching.",
      "Markazga motorni o'rnating va o'qning ikki uchiga ikkita yumaloq disk (krivoship) kiydiring.",
      "Diqqat: chap diskda shtiftni **yuqori** teshikka, o'ng diskda esa **pastki** (qarama-qarshi) teshikka taqing!",
      "Shtiftlarga harakatlanuvchi oyoq to'sinlarini bitta shtift bilan (erkin qimirlaydigan qilib!) ulang.",
      "Dastur tuzing: `▶ Boshlash` → `🔁 Takrorlash 4 marta [` → `Motor ↻ tezlik 5 (2 s)` → `🔊 Chertish tovushi` → `Motor ↺ tezlik 5 (2 s)` → `]`.",
      "Stol ustida yurgizib ko'ring: qisqichbaqa chapga va o'ngga haqiqiydek qadam tashlayaptimi!"
    ],
    extra: ["Poyga: kimning qisqichbaqasi `30 sm` masofani ag'darilmay eng chiroyli bosib o'tadi?"],
    ask: [
      ["«Bionika» so'zi nimani anglatadi?", "Hayvonlar va o'simliklarning tuzilishidan o'rganib mashina va robotlar yaratish."],
      ["G'ildirak o'rniga oyoqli robotlar qayerda juda foydali?", "Zinalarda, tog'li toshloq joylarda, qumda va vayronalar orasida."],
      ["Krivoship disklaridagi ikkita shtift bir xil tomonga qarab qolsa nima bo'ladi?", "Oyoqlar navbat bilan emas, rezinadek bir vaqtda ko'tarilib robot joyidan jilmay qoladi."],
      ["Oyoq bo'g'inlari harakatlanishi uchun ularga nechta shtift qo'ydik?", "1 tadan erkin aylanadigan shtift!"]
    ],
    quiz: [
      ["Tabiatdagi jonzotlardan nusxa olib yasalgan robot qanday ataladi?", "Bionik robot", "Koinot stansiyasi", "Svetofor"],
      ["Motorning aylanma harakatini oyoqning old-orqa qadamiga qaysi mexanizm aylantiradi?", "Krivoship va richag", "Faqat batareya", "Bluetooth antena"],
      ["Yuruvchi robot oyoqlari navbatma-navbat qadam bosishi uchun disk shtiftlari qanday o'rnatiladi?", "Qarama-qarshi (biri yuqori, biri pastki) teshikka", "Ikkalasi ham bitta teshikka yelimlanadi", "Shtiftsiz qoldiriladi"],
      ["Oyoqli robotning g'ildirakli robotdan ustun tomoni nimada?", "Notekis, toshli joy va ostonadan o'ta oladi", "Faqat oyna ustida yuradi", "Batareyasiz ishlaydi"],
      ["Qisqichbaqa u yoqdan bu yoqqa 4 marta borib-kelishi uchun qaysi blok qulay?", "Takrorlash (Repeat 4)", "Faqat To'xta bloki", "Oвозni o'chirish"]
    ],
    game: {
      type: "sort",
      title: "G'ildirakli robotmi yoki Bionik (tabiatdan ilhomlangan) robotmi?",
      cats: ["🛞 G'ildirakli mashina", "🦀 Bionik (jonzotga o'xshash) robot"],
      items: [
        ["Qadam tashlovchi qisqichbaqa-robot", 1],
        ["Shahar avtobusi modeli", 0],
        ["Qanot qoqib uchuvchi robot-qush", 1],
        ["Poyga avtomobili", 0],
        ["To'rt oyoqli robot-it (Spot)", 1],
        ["Ombor aravachasi", 0],
        ["Suvda dumini likillatib suzuvchi robot-baliq", 1],
        ["Yuk mashinasi", 0]
      ]
    },
    topic: [
      { e: "🦀", h: "Tabiat — eng ulug' muhandis", p: "Olimlar million yillardan beri yashab kelayotgan qisqichbaqa, it, gepard va ninachilarni kuzatib, murakkab joylardan o'ta oladigan bionik robotlar yaratadi.", q: "Qisqichbaqa nega ko'pincha yonlama yuradi?", a: "Oyoq bo'g'inlari yon tomonga bukilgani uchun yonlama juda chaqqon harakat qiladi!" },
      { e: "🔄", h: "Aylanishdan qadamga: Krivoship", p: "Velosipedda oyog'imiz tizzadan yuqori-pastga borib-keladi, pedal esa aylanadi. Robotimizda buning teskarisi: motor diskni aylantiradi, disk esa oyoqni oldinga-orqaga tortadi!", q: "Yana qayerda shunday mexanizm bor?", a: "Eski parovoz g'ildiraklarida va tikuv mashinasida!" },
      { e: "⚖️", h: "Muvozanat nuqtasi", p: "Yurayotgan paytda robot yiqilmasligi uchun kamida uchta tayanch nuqtasi stolga tegib turishi kerak.", q: "Oyoq uchiga rezina g'iloflar taqilsa nima o'zgaradi?", a: "Ishqalanish ortib, silliq partada oyoq sirpanmay dadil yuradi!" }
    ],
    prog: [{ t: "Qisqichbaqa qadami va raqsi", b: ["y:▶ Boshlash", "o:🔁 Takrorlash 4 [", "g:Motor ↻ tezlik 5 (2 s)", "r:🔊 Klap-klap!", "g:Motor ↺ tezlik 5 (2 s)", "o:]", "g:■ To'xta"] }],
    video: [["9yeE1JIxY_U", "Konstruktordan qadam tashlab yuradigan robot yasash"], ["BNfTCcFz6ak", "Tudao / Makerzoid bionik va mexanik modellari"]],
    yq: "walking crab robot lego mechanism kids",
    hw: ["Uyda yoki hovlida biror jonivor (mushuk, qush, chumoli) qanday qadam tashlashini kuzatib, nechta oyog'i borligini va qanday tartibda bosishini aytib keling."]
  },
  {
    n: 31, mod: 4, t: "Infraqizil (masofa) datchigi: «Aqlli avtoturargoh shlagbaumi»",
    goal: "O'quvchilar Tudao infraqizil (IQ / masofa) datchigining ishlash tamoyilini o'rganadi va o'yinchoq mashina yaqinlashganda o'zi ochilib-yopiladigan «Aqlli shlagbaum» yasaydi.",
    out: [
      "Infraqizil datchik qanday qilib oldidagi buyumni ko'rishini tushuntiradi",
      "Datchikni Smart Controller portiga to'g'ri ulab, ilovada ko'rsatkichini tekshiradi",
      "`Kutish (datchik yaqinni sezguncha)` yoki `Agar ... bo'lsa` bloki bilan shlagbaumni avtomatlashtiradi"
    ],
    need: ["Tudao to'plami (IQ / masofa datchigi bilan)", "Kichik o'yinchoq mashina (yoki Tudao g'ildirakli aravachasi)", "Planshet/kompyuter"],
    plan: [
      ["5", "Hayotiy suhbat: Savdo markazi avtoturargohida mashina kelganda shlagbaum qorovulsiz qanday ochiladi?"],
      ["10", "Tudao Infraqizil (IQ) datchigi: ikkita ko'zcha — biri nur otadi, ikkinchisi qaytgan nurni ushlaydi!"],
      ["18", "Amaliy ish: «Aqlli shlagbaum» yig'ish, ko'tarilish burchagini cheklagich bilan sozlash va dasturlash."],
      ["7", "«Tartibga sol» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Shlagbaum to'sini motor bilan 360° gir aylanib ketmasligi uchun vaqtni kichik (`0.4–0.6 soniya`) va quvvatni past (`3–4`) oling hamda orqa tomonga mexanik tirgak (stopper) shtift qo'ydiring.",
      "Qora mato va oq qog'ozni datchikka yaqinlashtirib ko'rsating: oq qog'oz nurni uzoqroqdan qaytarishini ko'rib bolalar hayratda qoladi!"
    ],
    pt: "Amaliy ish: «Aqlli avtoturargoh darvozasi»",
    steps: [
      "Mustahkam asos ustiga motorni gorizontal joylab, motor o'qiga uzun ola-bula shlagbaum to'sinini mahkamlang.",
      "Yoniga Tudao **Infraqizil (masofa) datchigi** ni «yo'l» tomonga qaratib o'rnating va Smart Controller sensor portiga ulang.",
      "Ilovada datchik qiymatini kuzating: qo'l yoki mashina yaqinlashganda datchik indikatori va soni qanday o'zgaradi?",
      "Dastur tuzing: `▶ Boshlash` → `🔁 Doimo takrorlash [` → `⏳ Kutish: IQ datchik narsani sezdi` → `🔊 Signal` → `Motor ↑ ko'tarish (0.5 s)` → `⏳ Kutish 3 soniya` → `Motor ↓ tushirish (0.5 s)` → `]`.",
      "O'yinchoq mashinani datchik oldiga olib keling: shlagbaum ochildimi? Mashinani o'tkazib yuboring — 3 soniyadan keyin o'zi yopiladi!"
    ],
    extra: ["Ekranda nechta mashina kirganini sanaydigan `Mashinalar soni` hisoblagichini qo'shing!"],
    ask: [
      ["Infraqizil datchikning nega ikkita «ko'zchasi» bor?", "Birinchisi ko'zga ko'rinmas infraqizil nur yuboradi, ikkinchisi narsaga urilib qaytgan nurni qabul qiladi."],
      ["Nima uchun shlagbaum ochilgach `Kutish 3 soniya` bloki qo'yildi?", "Mashina shlagbaum tagidan bemalol o'tib olguncha to'sin tushib mashina ustiga urilmasligi uchun!"],
      ["Shlagbaum to'sini juda katta tezlik (`10`) bilan tushirilsa nima bo'ladi?", "Qattiq zarba bilan urilib, detallar sochilib ketishi yoki o'yinchoqqa shikast yetkazishi mumkin."],
      ["Avtomatik shlagbaum yana qayerlarda ishlatiladi?", "Temiryo'l kesishmasida, pullik yo'llarda, maktab va shifoxona darvozalarida."]
    ],
    quiz: [
      ["Infraqizil masofa datchigi qanday ishlaydi?", "Ko'rinmas nur yuborib, to'siqdan qaytgan nurni sezadi", "Mashinaning og'irligini tortib ko'radi", "Haydovchining ismini so'raydi"],
      ["Shlagbaum ochilgandan so'ng darhol yopilib qolmasligi uchun qaysi blok kerak?", "Kutish (masalan, 3 soniya)", "Ovozni balandlatish", "Motorni tezlatish"],
      ["Shlagbaum darvozani ko'targandan keyin yopish uchun motor nima qiladi?", "Teskari yo'nalishda xuddi o'sha vaqt aylanadi", "Butunlay o'chib qoladi", "Ikki marta tezroq yuqoriga aylanadi"],
      ["Shlagbaum bitta mashinadan keyin to'xtab qolmay kun bo'yi ishlashi uchun dastur qayerga solinadi?", "Doimo takrorlash (Forever) sikli ichiga", "Faqat Tovush bloki ichiga", "Dastur oxiriga"],
      ["Qaysi sirt infraqizil nurni eng yaxshi qaytaradi?", "Oq va yorug' sirt", "Shaffof havo", "Uzoqdagi bulut"]
    ],
    game: {
      type: "order",
      title: "Tartibga sol: aqlli shlagbaum ishlash tartibi",
      steps: [
        "Shlagbaum yopiq holatda datchik yo'lni kuzatib turadi",
        "Infraqizil datchik yaqinlashgan mashinani sezadi",
        "Ogohlantirish ovozi chalinib, motor to'sinni yuqoriga ko'taradi",
        "Mashina o'tib ketishi uchun 3 soniya kutib turadi",
        "Motor teskari aylanib, to'sinni ohistalik bilan tushiradi"
      ]
    },
    topic: [
      { e: "👁", h: "Ko'rinmas nur — Infraqizil (IR)", p: "Televizor pulti oldidagi kichik lampochka ham infraqizil nur chiqaradi — odam ko'zi uni ko'rmaydi, lekin datchik va kamera ko'radi!", q: "Pult oldini kaftingiz bilan to'ssangiz televizor nega ishlamaydi?", a: "Chunki infraqizil nur kaftdan o'ta olmaydi, to'siqdan qaytadi!" },
      { e: "🚧", h: "Chegaralangan burchak (90°)", p: "Parrak va karusel to'xtovsiz gir aylanardi. Shlagbaum esa faqat yotiq holatdan tik holatgacha — chorak aylanish (90°) qiladi, xolos!", q: "Buning uchun quvvat va vaqt qanday tanlanadi?", a: "Kichik quvvat va juda qisqa vaqt (`0.5 soniya` atrofida)!" },
      { e: "🔄", h: "Avtomatlashtirish kuchi", p: "`Doimo takrorlash` va datchik birlashsa, tizim inson aralashuvisiz 100 ta mashinaga ham o'zi xizmat ko'rsataveradi.", q: "Haqiqiy shlagbaum tagida mashina to'xtab qolsa nima bo'ladi?", a: "Pastdagi xavfsizlik datchigi mashina ketmaguncha shlagbaumni tushirmay ushlab turadi!" }
    ],
    prog: [{ t: "Aqlli avtoturargoh shlagbaumi", b: ["y:▶ Boshlash", "o:🔁 Doimo [", "s:⏳ Kutish: IQ datchik yaqin", "r:🔊 Bip!", "g:Motor ↑ tezlik 3 (0.5 s)", "o:⏳ Kutish 3 s", "g:Motor ↓ tezlik 3 (0.5 s)", "o:]"] }],
    video: [["aPYi93fDfIQ", "Robot datchiklari qanday ishlaydi?"], ["BNfTCcFz6ak", "Tudao datchikli avtomatik modellar"]],
    yq: "smart barrier robot sensor kids project",
    hw: ["Shahar va binolarda datchik bilan o'zi ishlaydigan 3 ta qurilmani yozib keling (masalan: supermarket eshigi, sensorli kran...)."]
  },
  {
    n: 32, mod: 4, t: "To'siqdan qochuvchi Tudao-rover («Ehtiyotkor kashfiyotchi»)",
    goal: "O'quvchilar Tudao 2-motorli mashina oldiga infraqizil masofa datchigini o'rnatib, `Agar ... aks holda` (`if-else`) sharti yordamida devor va to'siqlarga urilmay yuradigan avtonom robot dasturlaydi.",
    out: [
      "Datchikni robotning old bamper qismiga to'g'ri yo'naltirib mahkamlaydi",
      "`Agar to'siq yaqin bo'lsa → orqaga yur va buril, aks holda → oldinga yur` mantig'ini tuzadi",
      "Robot changyutgich qanday qilib xonani aylanib chiqishini tushuntiradi"
    ],
    need: ["2 motorli Tudao to'plami + IQ masofa datchigi", "Planshet/kompyuter", "Kitoblar yoki qutilardan yasalgan kichik maydoncha"],
    plan: [
      ["5", "Savol: Uydagi robot-changyutgich devor va stul oyoqlariga qanday qilib qadalib qolmaydi?"],
      ["10", "Shart bloki: `Agar ... bo'lsa / aks holda` (`if / else`) — ikki yo'ldan birini tanlash!"],
      ["20", "Amaliy ish: Tudao-roverga «ko'z» o'rnatish va kitoblardan qurilgan maydonda avtonom sayohat!"],
      ["5", "«Saralash» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Muhim amaliy sir: to'siq ko'ringanda darhol joyida burilsa, robotning burchagi devorga tegib qolishi mumkin. Avval `0.5 soniya orqaga chekinish`, KEYIN `burilish` eng ishonchli muhandislik yechimidir!",
      "Rover tezligini o'rtacha (`5–6`) qiling — juda katta tezlikda (`10`) robot tormozlashga ulgurmay devorga tegib ketadi."
    ],
    pt: "Amaliy ish: «Xonani o'zi aylanuvchi robot»",
    steps: [
      "29-darsdagi ikki motorli Tudao mashinasining old qismiga IQ masofa datchigini oldinga tekis qaratib o'rnating.",
      "Pol yoki katta stol chetiga kitoblardan devorcha quring (robot tushib ketmasin!).",
      "`▶ Boshlash` → `🔁 Doimo takrorlash` ichiga `Agar <IQ datchik to'siqni sezdi> bo'lsa / aks holda` blokini joylang.",
      "`Agar` qismiga: `■ To'xta` → `🔊 Voy!` → `Orqaga (0.6 s)` → `O'ngga buril (0.6 s)`.",
      "`Aks holda` (yo'l ochiq!) qismiga: `Oldinga yurish (tezlik 5)`.",
      "Dasturni yoqing: robot kitob-devorga yaqinlashishi bilan o'zi orqaga chekinib, boshqa yo'lga burilib ketyaptimi!"
    ],
    extra: ["Har safar bir xil emas, goh chapga, goh o'ngga burilishi uchun `tasodifiy son (1 dan 2 gacha)` shartini qo'shib ko'ring!"],
    ask: [
      ["Nega datchik to'siqni ko'rishi bilan burilishdan oldin biroz orqaga yurdik?", "Burilayotganda mashinaning burni yoki g'ildiragi devorga ilinib qolmasligi uchun joy ochamiz."],
      ["`Agar ... aks holda` bloki oddiy `Agar` blokidan nimasi bilan farq qiladi?", "Ikki holatni ham boshqaradi: shart rost bo'lsa birinchi ishni, yolg'on bo'lsa ikkinchi ishni bajaradi."],
      ["Agar bu shartni `Doimo takrorlash` ichiga solmasak nima bo'ladi?", "Robot faqat dastur yoqilgan birinchi lahzada bir marta qaraydi-yu, keyin ko'zi yumuqdek ketaveradi!"],
      ["Mashina juda ingichka qalam oyog'ini ba'zan sezmay qolsa nima qilamiz?", "Datchik kengroq yuzani yaxshi ko'radi — to'siq sifatida quti yoki kitob qo'yamiz."]
    ],
    quiz: [
      ["To'siqdan qochuvchi robotning asosiy mantiqiy bloki qaysi?", "Agar ... bo'lsa / aks holda (if / else)", "Faqat Tovush bloki", "Fon rangi bloki"],
      ["Yo'l ochiq bo'lganda («aks holda» qismida) robot nima qiladi?", "Oldinga yurishda davom etadi", "Orqaga qochadi", "O'chib qoladi"],
      ["Devor yaqin ko'ringanda robotning eng to'g'ri ketma-ketligi qaysi?", "To'xtash → biroz orqaga qaytish → burilish", "Yanada tezroq oldinga bosish", "G'ildirakni chiqarib yuborish"],
      ["Nima uchun robot tezligini juda yuqori (10) qilmaslik tavsiya etiladi?", "Datchik sezgandan keyin inersiya bilan devorga urilib ketmasligi uchun", "Motor muzlab qolishi uchun", "Tovush eshitilmasligi uchun"],
      ["Qaysi uy jihozi aynan shu algoritm bilan ishlaydi?", "Avtonom robot-changyutgich", "Dazmol", "Choynak"]
    ],
    game: {
      type: "sort",
      title: "Datchik ko'rsatkichiga qarab robot nima qiladi?",
      cats: ["🟢 Oldinga dadil yur!", "🟠 Chekin va buril!"],
      items: [
        ["Oldinda yo'lak bo'm-bo'sh", 0],
        ["10 sm oldinda kitob devori chiqdi", 1],
        ["Robot oldiga kaftimizni tutdik", 1],
        ["To'siqqa hali 1 metr bor", 0],
        ["Burchakda quti turibdi", 1],
        ["Keng ochiq gilam o'rtasi", 0]
      ]
    },
    topic: [
      { e: "🧹", h: "Robot-changyutgich siri", p: "Robot-changyutgich uyingiz xaritasini oldindan bilmasa ham, «to'siq chiqsa — buril» qoidasi bilan butun xonani tozalab chiqa oladi!", q: "Zinadan tushib ketmasligi uchun uning tagida yana nima bor?", a: "Pastga qaragan datchiklar — pol yo'qolsa darhol orqaga qaytadi!" },
      { e: "🔀", h: "Ikki yo'l chorrahasi: If / Else", p: "`Agar` — savol beradi: «Oldimda to'siq bormi?». «Ha!» bo'lsa buriladi, «Yo'q!» (`aks holda`) bo'lsa to'g'riga yuradi.", q: "Robot bu savolni soniyasiga necha marta tekshiradi?", a: "O'nlab marta — shuning uchun to'siqni darrov payqaydi!" },
      { e: "🐢", h: "Xavfsiz tezlik — aniq tormoz", p: "Yugurib ketayotgan bola chiziqda birdan to'xtashi qiyin. Robot ham juda tez yursa sirpanib borib uriladi, o'rtacha tezlikda esa chaqqon buriladi.", q: "Buni fizikada nima deyishadi?", a: "Inersiya — harakatni davom ettirishga intilish!" }
    ],
    prog: [{ t: "To'siqdan qochuvchi rover", b: ["y:▶ Boshlash", "o:🔁 Doimo [", "o:❓ Agar IQ to'siq sezsa:", "g:  Orqaga 5 (0.6 s)", "g:  M1↑ M2↓ buril (0.6 s)", "o:Aks holda:", "g:  M1↑ M2↑ oldinga 5", "o:]"] }],
    video: [["NjLrP7b40qQ", "Datchikli kashfiyotchi rover yasash va sinash"], ["iPkRTvaDkQs", "Avtonom robotlar qanday ishlaydi? (o'zbek tilida)"]],
    yq: "obstacle avoiding robot kids block coding",
    hw: ["3 ta stul orasidan to'qnashmay o'tadigan robot uchun daftarga strelkalar bilan harakat chizmasini chizib keling."]
  },
  {
    n: 33, mod: 4, t: "Kulrang tus (yorug'lik) datchigi: «Qora chiziqda to'xtaydigan poyezd»",
    goal: "O'quvchilar Tudao kulrang tus / yorug'lik (`grayscale / line`) datchigi oq va qora rangni qanday ajratishini tajribada o'rganadi hamda qora bekat chizig'ida o'zi to'xtaydigan poyezd dasturlaydi.",
    out: [
      "Oq sirt yorug'likni ko'p qaytarishi, qora chiziq esa yorug'likni yutishini tushuntiradi",
      "Datchikni robot tagiga yerdan `0.5–1 sm` balandlikda to'g'ri o'rnatadi",
      "Ketma-ket 2 ta qora bekat chizig'ida to'xtab o'tadigan ekspress-poyezd dasturini tuzadi"
    ],
    need: ["Tudao to'plami + Kulrang tus (chiziq) datchigi", "Oq vatman qog'oz va qora izolyatsiya tasmasi (bekat chiziqlari uchun)", "Planshet/kompyuter"],
    plan: [
      ["5", "Savol: Yozning issiq kunida nima uchun oq futbolka kiyish salqinroq, qora futbolka esa tez qiziydi?"],
      ["10", "Fizika kashfiyoti: Oq rang nurni qaytaradi (ko'zgudek!), qora rang nurni yutib oladi! Tudao chiziq datchigi buni qanday o'qiydi?"],
      ["18", "Amaliy ish: Datchikni mashina burni ostiga pastga qaratib ulash va 2 ta qora chiziq-bekatda to'xtaydigan «Metro poyezdi»."],
      ["7", "«Juftini top» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Datchik polga juda yaqin (`5–8 mm`, taxminan bitta barmoq qalinligining yarmi) turishi shart! Agar `5 sm` balandga o'rnatilsa, xona chirog'i xalaqit berib qora chiziqni sezmay o'tib ketadi.",
      "Ikkinchi muhim sir: poyezd 1-qora chiziqda to'xtab kutgach, keyingi chiziqni qidirishdan oldin `0.4 soniya oldinga yurib` 1-chiziq ustidan o'tib olishi kerak, aks holda yana o'sha chiziqda qayta to'xtab qoladi!"
    ],
    pt: "Amaliy ish: «Avtomatik Metro poyezdi»",
    steps: [
      "Tudao g'ildirakli shassisining old-pastki qismiga **Kulrang tus (chiziq) datchigi** ni yerga tik qaratib (`~7 mm` balandlikda) mahkamlang.",
      "Oq vatman ustiga qora tasmadan ikkita ko'ndalang chiziq («1-bekat» va «2-bekat») yopishtiring.",
      "Poyezdni avval oq qog'oz ustiga, keyin qora chiziq ustiga qo'yib ilovada datchik holatini solishtiring!",
      "1-bekat dasturi: `▶ Boshlash` → `Oldinga tezlik 4` → `⏳ Kutish: datchik QORA chiziqni ko'rdi` → `■ To'xta` → `🔊 Bekat!` → `⏳ Kutish 2 s`.",
      "Endi 2-bekatni ulash uchun: avval `Oldinga 0.5 soniya` (1-chiziqdan chiqib olish!) → yana `⏳ Kutish: QORA chiziq` → `■ To'xta`!"
    ],
    extra: ["3 ta qora chiziq qo'yib, `Takrorlash 3 marta` bloki bilan barcha bekatlardan qisqa kodda o'ting!"],
    ask: [
      ["Oq qog'oz va qora tasmadan qaysi biri datchik nurini ko'proq qaytaradi?", "Oq qog'oz nurni kuchli qaytaradi, qora tasma esa deyarli qaytarmay yutib oladi."],
      ["Chiziq datchigi qayerga va qanday yo'nalishda o'rnatiladi?", "Robotning old-pastki qismiga, polga tik pastga qaratib, yerdan yarim-bir santimetr balandlikda."],
      ["1-qora chiziqda to'xtagandan keyin nega darhol «qora kutish» bermay avval 0.5 soniya oldinga yurdik?", "Chunki datchik hali 1-qora chiziq ustida turibdi — undan oq joyga chiqib olmasa, joyidan jilmay yana to'xtab qoladi!"],
      ["Haydovchisiz metro poyezdlari bekatda qanday qilib eshik qarshisida millimetr aniqlikda to'xtaydi?", "Rels yonidagi maxsus belgi va datchiklar yordamida!"]
    ],
    quiz: [
      ["Qora rang o'ziga tushgan yorug'likni nima qiladi?", "Yutib oladi (juda kam qaytaradi)", "Ko'zgudek 100% qaytaradi", "Ko'k rangga bo'yaydi"],
      ["Tudao chiziq (kulrang tus) datchigini polga nisbatan qanday o'rnatish to'g'ri?", "Pastga qaratib, poldan 0.5–1 sm balandlikda", "Osmonga qaratib", "G'ildirak ichiga berkitib"],
      ["Datchik poldan juda baland (masalan, 10 sm) o'rnatilsa nima yuz beradi?", "Qora chiziqni aniq sezmay o'tib ketadi", "Motor ikki marta tez ishlaydi", "Batareya o'zi quvvatlanadi"],
      ["Poyezd 1-chiziqda to'xtagach, 2-chiziqqa borishi uchun avval nima qilishi zarur?", "Biroz oldinga yurib 1-qora chiziq ustidan chiqib olishi kerak", "Orqaga qaytib ketishi kerak", "Datchik simini uzishi kerak"],
      ["3 ta bir xil bekatdan o'tish dasturini qisqartirish uchun qaysi blok ishlatiladi?", "Takrorlash 3 marta (Repeat 3)", "Faqat To'xta bloki", "Tovush o'chirish"]
    ],
    game: {
      type: "memory",
      title: "Juftini top: yorug'lik va datchik sirlari",
      pairs: [
        ["⬜ Oq qog'oz", "Yorug'likni kuchli qaytaradi"],
        ["⬛ Qora tasma", "Yorug'likni yutadi"],
        ["📏 5–8 mm masofa", "Chiziq datchigining eng qulay balandligi"],
        ["👀 Oldinga qaragan IQ datchik", "Devorni va to'siqni sezadi"],
        ["⬇️ Pastga qaragan datchik", "Poldagi chiziqni sezadi"],
        ["🚇 Avtomatik metro", "Bekat belgisida aniq to'xtaydi"]
      ]
    },
    topic: [
      { e: "☀️", h: "Oq va Qora fizikasi", p: "Chiziq datchigi polga yorug'lik sochadi. Oq qog'oz xuddi oq qordek nurni datchikka qaytaradi, qora chiziq esa nurni yutib oladi. Datchik shu farqni darrov biladi!", q: "Sariq yoki och ko'k qog'oz oqqa yaqinroq ko'rinadimi yoki qoraga?", a: "Oqqa yaqinroq — chunki och ranglar ham nurni yaxshi qaytaradi!" },
      { e: "🔍", h: "O'rnatish balandligi nega muhim?", p: "Lupa (kattalashtiruvchi oyna) ni harfga mos masofada tutsangiz tiniq ko'rasiz. Chiziq datchigi ham poldan yarim santimetr ustida tursa, qora chiziqni xatosiz o'qiydi.", q: "Datchik polga ishqalanib tegib qolsa-chi?", a: "Mashinaga tormoz berib xalaqit qiladi va qog'ozga ilinib qoladi!" },
      { e: "🚉", h: "Chiziq sanash siri", p: "Birinchi chiziqni sanab bo'lgach, robot «ko'zini» u chiziqdan olib o'tishi kerak — shundagina ikkinchi chiziqni yangi chiziq sifatida ko'radi!", q: "Bu usul musobaqalarda nimaga kerak bo'ladi?", a: "3-chorrahada buril yoki 4-xonaga yuk olib bor degan topshiriqlar uchun!" }
    ],
    prog: [{ t: "2 ta bekatda to'xtaydigan poyezd", b: ["y:▶ Boshlash", "o:🔁 Takrorlash 2 [", "g:Oldinga tezlik 4", "s:⏳ Kutish: Qora chiziq", "g:■ To'xta", "r:🔊 Bekat!", "o:⏳ Kutish 2 s", "g:Oldinga tezlik 4 (0.5 s)", "o:]", "g:■ To'xta"] }],
    video: [["AMBWV_HGYj4", "Rang va chiziq datchigi qanday o'qiydi?"], ["BNfTCcFz6ak", "Tudao datchikli robotlar namoyishi"]],
    yq: "grayscale line sensor robot kids",
    hw: ["Oq qog'ozga qora flomaster bilan kengligi 2 sm bo'lgan yo'lak chizib ko'ring — keyingi darsda robotimiz chiziq bo'ylab yuradi!"]
  },
  {
    n: 34, mod: 4, t: "Qora yo'lak izdoshi: Tudao chiziq bo'ylab yuruvchi robot",
    goal: "O'quvchilar Tudao robotini kulrang tus (chiziq) datchigi yordamida egri-bugri qora yo'lak bo'ylab mustaqil yuradigan («Line Follower») qilib dasturlaydi.",
    out: [
      "Robot chiziqning qoq markazida emas, **chegara qirrasida** yurishini tushunadi",
      "`Doimo` + `Agar qora ko'rinsa → chapga burilib yur, aks holda → o'ngga burilib yur` algoritmini tuzadi",
      "Zavod va shifoxonalardagi chiziq bo'ylab yuruvchi kuryer-robotlar ishini tushuntiradi"
    ],
    need: ["2 motorli Tudao shassisi + Chiziq datchigi", "Oq vatmanga yopishtirilgan oval qora izolyatsiya tasmasi (kengligi 2 sm)", "Planshet/kompyuter"],
    plan: [
      ["5", "Takrorlash: oq va qora rang. Bugun robotimiz haqiqiy poyga trassasini o'zi aylanib chiqadi!"],
      ["10", "Katta sir: 1 ta datchikli robot qora chiziqning ustida emas, **chap qirrasida** «o'rdak qadam» (zig-zag) qilib yuradi!"],
      ["20", "Amaliyot: Oval trassada Tudao chiziq izdoshini sozlash va davra vaqtini o'lchash."],
      ["5", "«Tartibga sol» o'yini."],
      ["5", "Test va yig'ishtirish."]
    ],
    tips: [
      "Buni doskada katta qora yo'lak chizib tushuntiring: barmog'ingiz datchik bo'lsin — qoraga kirsa chapga chiqadi, oqqa chiqsa o'ngga qoraga qaytadi, va shu tariqa oldinga siljib ketaveradi!",
      "Boshlanishida tezlikni kichik (`3` yoki `4`) bering: tezlik juda katta bo'lsa, keskin burilishda robot chiziq ustidan sakrab narigi oq tomonga o'tib ketadi."
    ],
    pt: "Amaliy ish: «Tudao Chiziq Izdoshi»",
    steps: [
      "Chiziq datchigi mashinaning old-o'rtasida, g'ildiraklar chizig'idan oldinroqda (`5–7 sm` oldinda) va poldan `6–8 mm` balandda ekanini tekshiring.",
      "Robotni oval trassaning qora chizig'ining **chap chetiga** (yarmi qora, yarmi oq joyga) qo'ying.",
      "Dastur tuzing: `▶ Boshlash` → `🔁 Doimo takrorlash` ichiga `Agar <Datchik QORA ni ko'rsa> bo'lsa / aks holda`.",
      "`Agar (Qora):` `Chap motor 1, O'ng motor 4` (chapga — oq tomonga siljib oldinga yur!).",
      "`Aks holda (Oq):` `Chap motor 4, O'ng motor 1` (o'ngga — qora chiziqqa qaytib oldinga yur!).",
      "Ishga tushiring! Robot boshini u yoq-bu yoqqa yengil chayqab butun oval trassani to'liq aylanib chiqdimi!"
    ],
    extra: ["Oldiga IQ masofa datchigini ham qo'shing: yo'lda odamcha (kubik) tursa to'xtab kutsin, olinsa yana chiziq bo'ylab davom etsin!"],
    ask: [
      ["Nega bitta datchikli robot qora chiziqning qoq o'rtasini emas, chetini kuzatadi?", "Chunki o'rtada tursa, chiziqdan chapga chiqdimi yoki o'ngga chiqdimi bila olmaydi; chap qirrada esa oq = chapda, qora = o'ngda ekani doim aniq!"],
      ["Chiziq kuzatishda nima uchun bir g'ildirak `4`, ikkinchisi `1` tezlikda aylanadi?", "Har burilishda robot to'xtab qolmay oldinga ham siljib ketaverishi uchun!"],
      ["Keskin burilishda robot chiziqni yo'qotib qo'ysa nima qilamiz?", "Umumiy tezlikni biroz pasaytiramiz yoki datchikni oldinroqqa va pastroqqa sozlaymiz."],
      ["Zamonaviy zavod va omborlarda poldagi chiziq bo'ylab yuradigan robotlar nima tashiydi?", "Og'ir qutilar, avtomobil qismlari va shifoxonada dori-darmon aravachalarini."]
    ],
    quiz: [
      ["Chiziq bo'ylab yuruvchi robot ingliz va xalqaro musobaqalarda nima deyiladi?", "Line Follower (Chiziq izdoshi)", "Vertolyot", "Suv osti kemasi"],
      ["1 ta datchikli robot qora tasma bo'ylab qanday usulda harakatlanadi?", "Chiziq chetida zig-zag («o'rdak qadam») qilib", "Ko'zini yumib to'g'riga", "Faqat orqaga sakrab"],
      ["Robot chiziqning chap chetida ketyapti va datchik OQ polni ko'rdi. U qayerga qayriladi?", "O'ngga — qora chiziq tomonga", "Orqaga startga", "Motorni o'chirib qo'yadi"],
      ["Datchik g'ildiraklar o'qidan orqaga o'rnatib qo'yilsa nima bo'ladi?", "Robot burilishni kechikib sezadi va chiziqdan chiqib ketadi", "Ikki marta tezroq yuradi", "Hech narsa o'zgarmaydi"],
      ["Chiziq kuzatish algoritmi qaysi sikl ichida ishlashi shart?", "Doimo takrorlash (Forever)", "1 soniya kutish", "Faqat Boshlash bloki"]
    ],
    game: {
      type: "order",
      title: "Tartibga sol: chiziq bo'ylab yurish qadamlari",
      steps: [
        "Chiziq datchigini robot oldiga pastga qaratib o'rnatish",
        "Robotni qora chiziq va oq pol chegarasiga qo'yish",
        "Doimo takrorlash sikli ichiga Agar / Aks holda shartini qo'yish",
        "Qora ko'ringanda chaproqqa, oq ko'ringanda o'ngroqqa yurgizish",
        "Trassada sinab, chiziqdan chiqmaydigan tezlikni tanlash"
      ]
    },
    topic: [
      { e: "🦆", h: "«O'rdak qadam» (Zig-zag) algoritmi", p: "Robot bir qadam qoraga, bir qadam oqqa egilib yuradi: chap-o'ng-chap-o'ng! Tashqaridan qaraganda xuddi chiziqni hidlab ketayotgan kuchukchaga o'xshaydi.", q: "Tezlik yaxshi sozlansa chayqalish qanday bo'ladi?", a: "Mayin va silliq bo'lib, robot tez oldinga olg'a yuradi!" },
      { e: "🏭", h: "Zavoddagi AGV kuryerlar", p: "Katta omborlarda yuzlab robot-aravachalar polga chizilgan rangli chiziqlar bo'ylab kecha-yu kunduz adashmay yuk tashiydi!", q: "Yo'lidan ishchi chiqib qolsa nima qiladi?", a: "Oldidagi masofa datchigi odamni ko'rib darhol to'xtaydi!" },
      { e: "🎮", h: "3D Simulyatorda ham sinab ko'ring!", p: "Saytimizning 3D Robot Simulyatoridagi «Oval trassa» maydonida ham xuddi shu chiziq bo'ylab yurish mashqini uyda kompyuterda sinab ko'rishingiz mumkin!", q: "Simulyatorda rang sensori nechanchi portda ulangan?", a: "3-portda!" }
    ],
    prog: [{ t: "Tudao chiziq izdoshi", b: ["y:▶ Boshlash", "o:🔁 Doimo [", "o:❓ Agar datchik = QORA:", "g:  M1(1) · M2(4) chaproqqa", "o:Aks holda (OQ):", "g:  M1(4) · M2(1) o'ngroqqa", "o:]"] }],
    video: [["AMBWV_HGYj4", "Chiziq bo'ylab yurish qanday ishlaydi?"], ["BNfTCcFz6ak", "Tudao robotlari harakatda"]],
    yq: "line follower robot kids block coding",
    hw: ["Saytimizdagi «Simulyator» bo'limini uyda ochib, «Oval trassa»da «Namuna dastur» qanday qilib chiziq bo'ylab yurishini kuzating!"]
  },
  {
    n: 35, mod: 4, t: "Aqlli yordamchi mexanizmlar: «Musiqachi Barabanchi» va «Yuk ko'taruvchi Kran»",
    goal: "O'quvchilar Tudao to'plamidan mushtumcha (`cam`) va g'altak (`pulley/winch`) mexanizmlarini qo'llab, datchik ishorasi bilan ishlaydigan ijodiy «Barabanchi robot» yoki «Minora kran» yasaydi.",
    out: [
      "Mushtumcha (`kulachok`) aylanib tayoqchani ritmik ko'tarib-tushirishini tushuntiradi",
      "G'altak va ip yordamida yuk savatchasini yuqoriga ko'tarib-tushiradi",
      "Datchik oldida qo'l silkitilganda musiqiy ritm yoki kran ishga tushadigan dastur yaratadi"
    ],
    need: ["Tudao to'plami, ip/g'altak (kran guruhlari uchun), qog'oz stakanlar (baraban uchun)", "Planshet/kompyuter"],
    plan: [
      ["5", "Tanlov: Bugun sinfimizda ikki xil muhandislik ustaxonasi — «Robot-orkestr (Barabanchi)» va «Qurilish maydoni (Kran)»!"],
      ["8", "Mexanizm siri: tuxumsimon mushtumcha (`cam`) tayoqchani qanday uradi va g'altak arqonni qanday o'raydi?"],
      ["20", "Juftlikda yig'ish va datchik bilan jonlantirish!"],
      ["7", "Mini-namoyish: kranlar barabanchilar musiqasi ostida yuk ko'taradi!"],
      ["5", "«Saralash» o'yini, test va yig'ishtirish."]
    ],
    tips: [
      "Barabanchi robot oldiga teskari to'nkarilgan ikkita har xil o'lchamli qog'oz yoki plastik stakan qo'ysangiz, tayoqcha urilganda haqiqiy baraban ovozi chiqadi — sinfda ajoyib kayfiyat uyg'otadi!",
      "Kran guruhlariga eslatma: kran orqasiga og'ir Smart Controllerni **qarshi yuk (posangi)** sifatida joylashtiring, shunda yuk ko'targanda kran oldinga ag'darilib ketmaydi!"
    ],
    pt: "Ustaxona: «Dirijyor ishorasi bilan ishlovchi mexanizm»",
    steps: [
      "Juftlik bilan modelni tanlang: **A) Ikki tayoqchali Barabanchi robot** yoki **B) G'altakli Yuk krani**.",
      "Barabanchi guruhi: motor o'qiga ikki tomondan mushtumcha o'rnating — ular aylanib ustidagi baraban tayoqchalarini navbat bilan ko'tarib tashlasin.",
      "Kran guruhi: Smart Controllerni asosning orqa qismiga mahkamlab, baland strela uchidan ip o'tkazing va motor g'altagiga bog'lang.",
      "IQ masofa datchigini «dirijyor / operator pulti» sifatida ulang.",
      "Dastur: datchik oldida qo'l silkitilganda (`IQ sezdi`) → Barabanchi `5 soniya` ritm chalsin (Kran esa savatchani `1.5 soniya` ko'tarib, `2 soniya` ushlab, `1.5 soniya` pastga tushirsin)!"
    ],
    extra: ["Ikki juftlik birlashing: Kran yukni ko'tarib Tudao-mashina ustiga qo'ysin, mashina esa uni narigi stolga eltib bersin!"],
    ask: [
      ["Mushtumcha (`kulachok`) yumaloq g'ildirakdan nimasi bilan farq qiladi?", "Uning bir tomoni cho'zinchoq (tuxumsimon) — aylanganda ustidagi tayoqchani ko'tarib, keyin pastga tashlab yuboradi."],
      ["Minora kran og'ir yuk ko'targanda nega oldinga yiqilib ketmaydi?", "Orqa tomonida og'ir qarshi yuk (bizning modelda Smart Controller!) muvozanatni ushlab turadi."],
      ["Kranda ip barabanga haddan ko'p o'ralib ketsa nima bo'ladi?", "Savatcha strela uchiga taqalib qolib, ip uzilishi yoki motor zo'riqishi mumkin — vaqtni aniq o'lchaymiz."],
      ["Datchik bu loyihada qanday vazifa bajardi?", "Tegmasdan qo'l ishorasi bilan ishga tushiruvchi aqlli tugma vazifasini!"]
    ],
    quiz: [
      ["Barabanchi robotda tayoqchani ko'tarib-tushiradigan tuxumsimon detal nima deyiladi?", "Mushtumcha (kulachok / cam)", "Shina", "Akkumulyator"],
      ["Minora krani oldinga ag'darilib ketmasligi uchun orqasiga nima qo'yiladi?", "Qarshi yuk (og'ir posangi / Controller)", "Qog'oz parrak", "Bo'sh quti"],
      ["Kran yukni yuqoriga ko'targach, qayta pastga tushirish uchun motor qanday ishlaydi?", "Teskari yo'nalishda aylanib ipni bo'shatadi", "Bluetooth'ni o'chiradi", "Tezlikni 10 barobar oshiradi"],
      ["Qo'lni tekkizmasdan ishora bilan robotni yoqish uchun qaysi qismdan foydalandik?", "Infraqizil masofa datchigidan", "Ajratgich asbobidan", "Oddiy g'ildirakdan"],
      ["Ikki robot (kran va mashina) birgalikda ishlashi nimaga misol bo'ladi?", "Avtomatlashtirilgan zavod va port ishiga", "Rasm chizishga", "Kitob javoniga"]
    ],
    game: {
      type: "sort",
      title: "Qaysi mexanizm qayerda ishlatilgan?",
      cats: ["🥁 Mushtumcha (Cam)", "🏗 G'altak va arqon (Pulley)", "⚙️ Tishli uzatma (Gears)"],
      items: [
        ["Baraban tayoqchasini ko'tarib urish", 0],
        ["Minora kranida savatchani yuqoriga tortish", 1],
        ["Oshxona mikserida tezlikni 3 marta oshirish", 2],
        ["Quduqdan chelakda suv tortib chiqarish", 1],
        ["O'yinchoq temirchi bolg'asini taqillatishi", 0],
        ["Qo'l soati millarini aylantirish", 2]
      ]
    },
    topic: [
      { e: "🥁", h: "Mushtumcha (Cam) — ritm ustasi", p: "Agar g'ildirak markazidan emas, chetidan o'qqa taqilsa yoki tuxumsimon bo'lsa, har aylanishda ustidagi richagni «taq-taq» ko'tarib tushiradi!", q: "2 ta mushtumchani qarama-qarshi qo'ysak tayoqchalar qanday uradi?", a: "Chap-o'ng-chap-o'ng bo'lib navbatma-navbat tez ritm chaladi!" },
      { e: "🏗", h: "G'altak va qarshi yuk", p: "Haqiqiy qurilish kranining orqa dumi uchida ulkan beton bloklar osilgan bo'ladi. Ular streladagi yukni tarozidek muvozanatlaydi.", q: "Tudao modelimizda eng og'ir detal qaysi?", a: "Batareyali Smart Controller — uni aynan kran asosiga qarshi yuk qilib qo'yamiz!" },
      { e: "🤝", h: "Jamoaviy robotlar", p: "Dengiz portlarida kran konteynerni kemadan olib robot-mashina ustiga qo'yadi, mashina esa uni chiziq bo'ylab omborga olib ketadi!", q: "Bugun sinfda shuni qila olamizmi?", a: "Albatta — ikki juftlik birlashib mini-port qurishi mumkin!" }
    ],
    prog: [{ t: "Ishora bilan ishlovchi kran", b: ["y:▶ Boshlash", "s:⏳ Kutish: IQ qo'l ishorasi", "r:🔊 Diqqat!", "g:Motor ↑ ko'tarish 4 (1.5 s)", "g:■ To'xta", "o:⏳ Kutish 2 s", "g:Motor ↓ tushirish 4 (1.5 s)", "g:■ To'xta"] }],
    video: [["xkyYoaaOIJA", "Minora kran mexanizmi va yig'ish tamoyili"], ["VzGoCo9Af38", "Konstruktordan kran va mexanizmlar yasash"]],
    yq: "lego cam drummer crane robot kids",
    hw: ["Yakuniy 36-dars — «Katta Robotlar Festivali»! Juftligingiz bilan qanday original Tudao roboti yasamoqchi ekaningizni kelishib, eskizini chizib keling."]
  },
  {
    n: 36, mod: 4, t: "2-sinf Katta Robotlar Festivali: Tudao erkin loyihasi va ko'rgazma",
    goal: "O'quvchilar butun kurs davomida egallagan konstruktorlik, mexanika, datchiklar va blokli dasturlash ko'nikmalarini birlashtirib, o'z mualliflik Tudao robotini yaratadi va ko'rgazmada himoya qiladi.",
    out: [
      "Muammoni hal qiluvchi yoki foydali ish bajaruvchi mustaqil Tudao modelini loyihalaydi",
      "Loyihada kamida 1 ta motor, 1 ta datchik va sikl/shartli dasturdan foydalanadi",
      "Jamoa bo'lib 1 daqiqalik muhandislik taqdimoti o'tkazadi va savollarga javob beradi"
    ],
    need: ["Tudao to'plamlari, planshet/kompyuterlar, bezak uchun qog'oz/stikerlar", "1-darsda chizilgan «Mening orzumdagi robotim» rasmlari", "Faxriy yorliqlar va sertifikatlar"],
    plan: [
      ["5", "Festival ochilishi! Loyiha g'oyalari: «Aqlli axlat qutisi», «Qo'riqchi ajdarho», «Qutqaruvchi mashina», «Avtomatik ko'prik»."],
      ["20", "Muhandislik vaqti: jamoaviy yig'ish, dasturlash va sinovdan o'tkazish."],
      ["12", "Ko'rgazma yurishi («Gallery Walk»): har juftlik o'z robotini ishlatib ko'rsatadi!"],
      ["5", "Yakuniy katta viktorina va 1-darsdagi ilk rasmlar bilan solishtirish: «Biz endi haqiqiy ixtirochilarmiz!»"],
      ["3", "Sertifikat va nominatsiyalarni topshirish, esdalik surati."]
    ],
    tips: [
      "Har bir jamoaga ijobiy nominatsiya bering: «Eng mustahkam konstruksiya», «Eng aqlli datchik dasturi», «Eng foydali ixtiro», «Eng ahil jamoa».",
      "Ota-onalar yoki maktab rahbariyatini oxirgi 15 daqiqalik ko'rgazmaga taklif qilsangiz, bolalarning fanga bo'lgan muhabbati bir umrga muhrlanadi!"
    ],
    pt: "Festival loyihasi mezonlari (Chek-list)",
    steps: [
      "**1-qadam (G'oya):** Robotingizga nom bering va u insonlarga qanday yordam berishini ayting.",
      "**2-qadam (Konstruksiya):** Asos va to'sinlarni kamida 2 tadan shtift bilan pishiq qilib yig'ing.",
      "**3-qadam (Harakat va Sezgi):** Motor va kamida bitta datchikni (IQ masofa yoki Chiziq datchigi) ulang.",
      "**4-qadam (Dastur):** `▶ Boshlash`, `Takrorlash` yoki `Agar` sharti hamda `Tovush / Chiroq` ishlating.",
      "**5-qadam (Sinov):** Taqdimot oldidan robotni 3 marta ishga tushirib tekshiring va simlarni tartibga keltiring.",
      "**6-qadam (Taqdimot):** «Salom! Bizning robotimiz — ..., u ... ishni bajaradi!» deb namoyish eting!"
    ],
    extra: ["Scratch sahnasida loyihangizning kichik reklama animatsiyasini ham ochib qo'yib, Tudao roboti bilan yonma-yon ko'rsating!"],
    ask: [
      ["1-darsda chizgan orzuingizdagi robot bilan bugun o'z qo'lingiz bilan yasagan robot orasida qanday farq ko'rdingiz?", "Endi biz robotning haqiqiy miyasi, motori, tishli g'ildiragi va dasturini o'zimiz ishlatishni bilamiz!"],
      ["WeDo 2.0, Scratch va Tudao to'plamlarining eng muhim umumiy jihati nima ekan?", "Uchalasida ham mantiqiy algoritm, ketma-ketlik, sikl va shartlar orqali g'oyani jonlantiramiz!"],
      ["Loyiha yig'ishda juftlikda qanday ishlaganda ish tez va sifatli bitdi?", "Vazifani bo'lishib, bir-birini tinglab va navbat bilan sinaganda."],
      ["3-sinfda qanday murakkabroq robotlar yasashni xohlaysiz?", "Erkin ijodiy javoblar."]
    ],
    quiz: [
      ["Tudao robotida to'siqni masofadan ko'ruvchi datchik qaysi?", "Infraqizil (IQ) masofa datchigi", "Xochsimon o'q", "Ajratgich"],
      ["Poldagi qora chiziqni qaysi datchik yordamida aniqladik?", "Kulrang tus (yorug'lik / chiziq) datchigi", "G'ildirak shinasi", "Tovush karnayi"],
      ["Motorda katta tishli g'ildirak kichigini aylantirsa nima ortadi?", "Aylanish tezligi", "Batareya vazni", "Bluetooth masofasi"],
      ["Ikki motorli robot joyida burilishi uchun g'ildiraklar qanday aylanadi?", "Biri oldinga, ikkinchisi teskari (orqaga)", "Ikkalasi ham to'xtab turadi", "Ikkalasi ham bir xil oldinga"],
      ["Haqiqiy muhandis robot birinchi sinovda kutilgandek ishlamasa nima qiladi?", "Sababini tekshirib, konstruksiya yoki dasturdagi xatoni tuzatadi", "Ishni tashlab ketadi", "Detallarni sindiradi"]
    ],
    game: [
      {
        type: "memory",
        title: "2-sinf Chempionlari: barcha modullar bo'yicha juftliklar",
        pairs: [
          ["🟦 Smart Controller", "Tudao robotining miyasi"],
          ["👀 IQ masofa datchigi", "Oldindagi to'siqni sezadi"],
          ["⬛ Chiziq datchigi", "Oq va qora yo'lakni farqlaydi"],
          ["🦀 Bionik robot", "Tabiatdagi jonzotdan ilhomlangan"],
          ["🐱 Scratch sprayti", "Ekrandagi dasturlanuvchi qahramon"],
          ["⚙️ Tishli reduktor", "Tezlik yoki kuchni o'zgartiradi"]
        ]
      },
      {
        type: "sort",
        title: "Qaysi modulga tegishli?",
        cats: ["🧱 WeDo 2.0", "🐱 Scratch", "🤖 Tudao Robototexnika"],
        items: [
          ["Milo ilmiy roveri va Egilish datchigi", 0],
          ["Sprayt kostyumlari va Yashil bayroq", 1],
          ["Teshikli to'sinlar, shtiftlar va Chiziq datchigi", 2],
          ["TDprogram 3D yig'ish va Bionik qisqichbaqa", 2],
          ["Olma terish sahna o'yini", 1],
          ["Qurbaqa metamorfozi modeli", 0]
        ]
      }
    ],
    topic: [
      { e: "🏆", h: "Yosh muhandis yo'li", p: "18 hafta ichida siz kompyutersiz algoritmlardan boshlab, LEGO WeDo 2.0, Scratch o'yinlari va Tudao avtonom robotlarigacha bo'lgan haqiqiy muhandislik maktabini bosib o'tdingiz!", q: "Muhandisning eng kuchli quroli nima?", a: "Qiziquvchanlik, sabr va «sinab ko'rib yanada yaxshilash» odati!" },
      { e: "🎤", h: "Chiroyli taqdimot formulasi", p: "1) Jamoa va robot nomi; 2) Robot qanday foydali ish qiladi; 3) Qaysi mexanizm va datchik ishlatildi; 4) Jonli namoyish!", q: "Namoyish paytida kutilmagan xato bo'lsa-chi?", a: "Xotirjamlik bilan sababini aytib, qayta ishga tushiramiz — bu professional muhandislarga xos!" },
      { e: "🚀", h: "Oldinda — 3-sinf!", p: "Keyingi bosqichda yanada murakkab uzatmalar, o'zgaruvchilar, koordinatalar va ko'p bosqichli o'yinlar hamda aqlli qurilmalar sizni kutmoqda!", q: "Ta'tilda bilimlarni qanday mustahkamlash mumkin?", a: "Scratch'da yangi o'yinlar va saytimizdagi 3D Simulyatorda robot dasturlari tuzib!" }
    ],
    prog: [{ t: "Erkin loyiha namunasi: «Aqlli axlat qutisi»", b: ["y:▶ Boshlash", "o:🔁 Doimo [", "s:⏳ Kutish: IQ qo'lni sezdi", "g:Qopqoqni och 4 (0.5 s)", "r:🔊 Rahmat!", "o:⏳ Kutish 3 s", "g:Qopqoqni yop 4 (0.5 s)", "o:]"] }],
    video: [["BNfTCcFz6ak", "Tudao / Makerzoid ijodiy robotlar paradi"], ["iPkRTvaDkQs", "Kelajak robotlari va ixtirolar (o'zbek tilida)"]],
    yq: "kids robotics festival showcase projects",
    hw: ["Yozgi yoki choraklik ta'tilda uyda ota-onangizga o'z robotingiz va Scratch o'yiningizni namoyish qilib bering!"]
  }
);
