// 1-sinf · 3-modul (17–24-darslar): LEGO WeDo 2.0 bilan ilk jonlantirish
window.QOLLANMA.grades[1].lessons.push(
  {
    n: 17, mod: 3, t: "Sehrli yurak — Smarthub: Bluetooth ulash va birinchi blok",
    goal: "O'quvchilar LEGO WeDo 2.0 Smarthub blokini planshet/kompyuterga Bluetooth orqali simsiz ulashni va WeDo ilovasidagi birinchi rasm-bloklarni (`Boshlash` va `Chiroq`) ishga tushirishni o'rganadi.",
    out: ["Smarthub yashil tugmasini bosib, ilovadagi o'z guruhi nomiga ulaydi", "WeDo 2.0 dasturi sariq `▶ Boshlash` blokidan boshlanishini biladi", "Dastur orqali Smarthub chirog'ini yoqadi va dars oxirida uni to'g'ri o'chiradi"],
    need: ["LEGO WeDo 2.0 to'plami (Smarthub + batareyalar), WeDo 2.0 ilovasi o'rnatilgan planshet yoki kompyuter"],
    plan: [["6", "Hayajonli lahza: Qo'limizda sim yo'q, lekin planshetdagi tugmani bossak, stoldagi LEGO blokning chirog'i yonadi! Qanday qilib? Bluetooth ko'rinmas to'lqini!"], ["10", "Qadam-baqadam ulash qoidasi: har bir guruh faqat o'z raqamli Smarthub'iga (`Guruh-1`, `Guruh-2`) ulanadi!"], ["20", "Amaliyot: Smarthub'dan kichik «Mayoqcha» qurish va chirog'ini o'zimiz yoqtirgan rangda yoqish!"], ["5", "«Tartibga sol» o'yini: Smarthub ulash qadamlari."], ["4", "Smarthub'ni to'g'ri o'chirish mashqi va xulosa."]],
    tips: ["Darsdan oldin har bir Smarthub ustiga raqamli stiker (`1`, `2`, `3`...) yopishtirib, ilovada ham xuddi shunday nomlab qo'ying (batafsil yuqoridagi **🧱 WeDo spravochnigi**da!). Aks holda 1-guruh 2-guruhning robotini yoqib yuboraveradi!", "WeDo 2.0 bloklarida yozuv yo'q, faqat rasmli piktogrammalar bor — hali harf tanib ulgurmagan 1-sinf o'quvchisi ham ularni 1 daqiqada tushunadi!"],
    pt: "Amaliy ish: «Simsiz Sehrgarning Mayoqchasi»",
    steps: [
      "Smarthub korpusi ustidagi raqamni o'qing (masalan, `Guruh-2`) va g'ishtchalardan unga chiroyli mayoq minorachasi quring.",
      "Planshetda WeDo 2.0 ilovasini oching va yangi bo'sh loyiha (`+`) yarating.",
      "O'ng yuqori burchakdagi **Bluetooth (Smarthub)** belgisini bosing.",
      "Smarthub ustidagi yashil tugmani 1 marta bosing — uning chirog'i oq rangda miltillay boshlaydi («Meni ulab oling!» deyapti).",
      "Ekranda chiqqan ro'yxatdan o'z raqamingizni bosing — ko'k chiroq yondi, ulandik!",
      "Pastki palitradan yashil **Chiroq** blokini olib sariq **▶ Boshlash** blokiga ulang, rang raqamini (`9` — qizil yoki `3` — ko'k) tanlang va `▶` ni bosing!",
      "Dars yakunida Smarthub yashil tugmasini 5 soniya bosib turib chirog'i o'chganini tekshiring."
    ],
    extra: ["Barcha 10 ta rang raqamini (`0` dan `10` gacha) birma-bir sinab, qaysi raqam qaysi rang ekanini toping!", "Sherigingiz aytgan rangni 5 soniyada topib yoqish o'yinini o'ynang."],
    ask: [
      ["Smarthub va planshet o'rtasida sim bormi — ular qanday gaplashadi?", "Simsiz — Bluetooth radio to'lqinlari orqali!"],
      ["Smarthub ulanishni kutayotganda uning chirog'i qanday yonadi?", "Oq rangda miltillab turadi; ulangach doimiy ko'k yonadi."],
      ["Nima uchun har bir guruh faqat o'z raqami yozilgan Smarthub'ni tanlashi shart?", "Qo'shni partadagi do'stlarimizning robotiga adashib buyruq berib yubormaslik uchun!"],
      ["Dars tugaganda Smarthub yoqig'liq qolib ketsa nima bo'ladi?", "Ertangi darsgacha batareyasi bo'shab qoladi!"]
    ],
    quiz: [
      ["WeDo 2.0 da dasturni ishga tushiruvchi birinchi sariq blok qaysi?", "▶ Boshlash bloki", "Chiroq bloki", "Quti bloki"],
      ["Smarthub planshetga nima orqali ulanadi?", "Bluetooth (simsiz aloqa) orqali", "Ip bog'lash orqali", "Suv quvuri orqali"],
      ["Smarthub'da motor va datchik ulash uchun nechta port (uyacha) bor?", "2 ta port", "10 ta port", "Porti yo'q"],
      ["Smarthub ichiga qanday quvvat manbai qo'yiladi?", "2 ta AA batareya yoki maxsus akkumulyator", "Benzin", "Ko'mir"],
      ["`▶ Boshlash` blokiga ulanmay chetda qolib ketgan blok ishlaydimi?", "Yo'q, faqat `Boshlash` zanjiriga ulangan bloklargina bajariladi", "O'z-o'zidan ishlayveradi", "O'chib ketadi"]
    ],
    game: {
      type: "order",
      title: "Smarthub'ni ulash qadamlari",
      desc: "Ulash tartibini ketma-ket to'g'ri joylashtiring:",
      steps: [
        "Planshetda WeDo 2.0 ilovasini va ulanish oynasini ochish",
        "Smarthub ustidagi yashil tugmani bosish (chiroq miltillaydi)",
        "Ekrandagi ro'yxatdan o'z guruhimiz Smarthub raqamini tanlash",
        "Ko'k chiroq doimiy yonganini ko'rib dastur bloklarini terish"
      ]
    },
    topic: [
      { e: "📶", h: "Ko'rinmas ko'prik — Bluetooth", p: "Simsiz quloqchinlar va pultli mashinalar kabi Smarthub ham havodagi xavfsiz to'lqinlar orqali planshetning gapini eshitadi.", q: "Planshetni boshqa uzoq xonaga olib ketsak aloqa uziladimi?", a: "Ha, Bluetooth yaqin masofada (10 metr atrofida) yaxshi ishlaydi." },
      { e: "🎨", h: "Raqamlar ortidagi ranglar", p: "Kompyuter «qizil» yoki «yashil» so'zini emas, raqamlarni yaxshi ko'radi: har bir raqam ostiga bitta chiroyli rang yashiringan!", q: "0 raqami tanlansa chiroq nima qiladi?", a: "Chiroq o'chadi!" }
    ],
    prog: [{ t: "Birinchi dasturimiz", b: ["y:▶ Boshlash", "g:💡 Chiroq (rang 9)"] }],
    video: [["CsWSDOoxouM", "WeDo 2.0: Smarthub bilan birinchi tanishuv"]],
    yq: "LEGO WeDo 2.0 connect smarthub light block",
    hw: ["Ota-onangizga uyda Bluetooth bilan ishlaydigan qanday qurilmalar borligini topishda yordam bering."]
  },
  {
    n: 18, mod: 3, t: "Rangli chiroqlar va Kutish bloki: «Aqlli Svetofor»",
    goal: "O'quvchilar qum soati tasvirli **`Kutish` (Wait)** va **`Takrorlash` (Loop)** bloklarini o'rganib, Qizil → Sariq → Yashil ranglarni o'z vaqtida navbat bilan yoquvchi haqiqiy svetofor dasturini tuzadi.",
    out: ["Nima uchun ikki rang orasiga `Kutish` (qum soati) bloki qo'yilishini tushuntiradi", "Qizil, sariq va yashil chiroqlarni 2 soniyadan navbatma-navbat yoqadi", "Zanjirni `Takrorlash` bloki ichiga olib to'xtovsiz ishlaydigan svetofor yasaydi"],
    need: ["LEGO WeDo 2.0 to'plami, planshet/kompyuter"],
    plan: [["6", "Tajriba-topishmoq: `Qizil chiroq → Sariq chiroq → Yashil chiroq` ni ketma-ket qo'yib `▶` bossak nega faqat Yashil ko'rindi?! Chunki kompyuter ko'z ochib-yumguncha uchalasini o'tib ketdi!"], ["9", "Qutqaruvchi blok — **⏳ Qum soati (Kutish)** va **🔁 Takrorlash**."], ["20", "Amaliyot: Chorraha svetofori ustunini qurish va to'xtovsiz svetofor dasturini yozish!"], ["5", "«Tartibga sol» o'yini."], ["5", "Yo'l harakati qoidalari suhbati va test."]],
    tips: ["`Kutish` blokisiz chiroqlarni ketma-ket ulab ko'rsatish — eng ta'sirchan pedagogik usul! Bolalar dastur qanchalik yashin tezligida ishlashini darhol anglab yetadi.", "Ko'chadagi svetofor bilan bog'lang: Qizil — to'xta (`9`), Sariq — tayyorlan (`7`), Yashil — yo'l ochiq (`6` yoki yashil kod)!"],
    pt: "Amaliy ish: «Chorraha Svetofori»",
    steps: [
      "LEGO g'ishtchalaridan ko'cha chirog'i ustuni yasab, tepasiga Smarthub'ni o'rnating.",
      "WeDo ilovasida `▶ Boshlash` blokidan keyin `Chiroq (Qizil)` → `⏳ Kutish 2 soniya` bloklarini ulang.",
      "Davomidan `Chiroq (Sariq)` → `⏳ Kutish 1 soniya` qo'shing.",
      "Undan keyin `Chiroq (Yashil)` → `⏳ Kutish 2 soniya` bloklarini ulang va sinab ko'ring!",
      "Endi sariq **🔁 Takrorlash** halqa blokini olib, barcha chiroq va kutish bloklarini uning qorniga joylashtiring — svetofor to'xtovsiz ishlay boshladi!",
      "Partadoshingiz LEGO mashinasi bilan svetoforingiz oldida yashil yongandagina o'tish o'yinini o'ynasin!"
    ],
    extra: ["Yashil chiroq o'chishidan oldin 2 marta miltillab ogohlantiradigan haqiqiy shahar svetofori rejimini qo'shing!", "Politsiya mashinasi miltillagichi (`Qizil — 0.3 s — Ko'k — 0.3 s`) dasturini tuzing!"],
    ask: [
      ["Agar chiroq bloklari orasiga `⏳ Kutish` qo'yilmasa nima sodir bo'ladi?", "Birinchi ranglar ko'z ilg'amas tezlikda o'tib ketib, faqat eng oxirgi rang yonib qoladi!"],
      ["Qum soati rasmli blok nimani bildiradi?", "Belgilangan soniya davomida kutib turishni (`Wait`)."],
      ["Svetofor bir marta yonib to'xtab qolmasligi uchun qaysi blok kerak?", "Halqa ko'rinishidagi `Takrorlash` (Loop) bloki!"],
      ["Svetoforning qizil, sariq va yashil chiroqlari piyodaga nimani aytadi?", "Qizil — to'xta, Sariq — kut va tayyorlan, Yashil — chap-o'ngga qarab yo'ldan o't!"]
    ],
    quiz: [
      ["WeDo 2.0 da qum soati tasviri tushirilgan blok nima vazifa bajaradi?", "Dasturni belgilangan vaqt kutib turadi", "Motorni sindiradi", "Ovozni o'chiradi"],
      ["Svetoforda qizil chiroqdan keyin qaysi chiroq yonadi?", "Sariq chiroq", "Qora chiroq", "Pushti chiroq"],
      ["Politsiya chirog'i tez-tez miltillashi uchun kutish vaqtiga qanday son yozamiz?", "Kichik son (masalan, 1 yoki 0.5 soniya)", "100 soniya", "Kutish qo'ymaymiz"],
      ["Ichidagi bloklarni qayta-qayta aylantirib bajaruvchi sariq blok qaysi?", "Takrorlash (Sikl) bloki", "Boshlash bloki", "Ekran bloki"],
      ["Piyodalar yo'lning qayeridan kesib o'tishi shart?", "«Zebra» piyodalar o'tish joyidan, yashil chiroqda!", "Istalgan joydan yugurib", "Qizil chiroqda"]
    ],
    game: {
      type: "order",
      title: "Svetofor dasturi zanjiri",
      desc: "Bloklarni to'g'ri ishlash tartibida tizing:",
      steps: [
        "▶ Dasturni boshlash va Takrorlash halqasini ochish",
        "🔴 Qizil chiroqni yoqish va 2 soniya kutish",
        "🟡 Sariq chiroqni yoqish va 1 soniya kutish",
        "🟢 Yashil chiroqni yoqish va 2 soniya kutish"
      ]
    },
    topic: [
      { e: "🚦", h: "Dunyodagi birinchi svetofor", p: "Avtomobillar ko'paymasidan oldin chorrahada politsiyachi bayroqcha bilan turgan. Keyin muhandislar temiryo'l chiroqlariga qarab birinchi svetoforni yaratishgan — bugun u har kuni millionlab insonlar hayotini asraydi!", q: "Piyodalar svetoforida nechta rang bo'ladi?", a: "2 ta: Qizil turgan odamcha va Yashil yurayotgan odamcha!" },
      { e: "⏳", h: "Vaqt robot uchun qanchalik tez o'tadi?", p: "Biz «bir» degunimizcha (1 soniyada) kompyuter minglab amalni bajara oladi! Shuning uchun inson ko'zi ko'ra oladigan harakatlarda `Kutish` bloklari juda muhim.", q: "5 soniya kutish ko'proqmi yoki 2 soniyami?", a: "5 soniya ko'proq!" }
    ],
    prog: [{ t: "To'xtovsiz Svetofor", b: ["y:▶ Boshlash", "o:🔁 Takrorlash", "g:🔴 Qizil", "o:⏳ 2 s", "g:🟡 Sariq", "o:⏳ 1 s", "g:🟢 Yashil", "o:⏳ 2 s"] }],
    video: [["Traffic-WeDo", "WeDo 2.0 chiroq va kutish bloklari"]],
    yq: "LEGO WeDo 2.0 glowing snail light wait loop",
    hw: ["Maktabdan uyga qaytayotganda chorrahadagi svetofor yashil chirog'i necha soniya yonib turishini sanab ko'ring!"]
  },
  {
    n: 19, mod: 3, t: "Quvnoq parrak (Ventilyator): Motorni ulash, tezlik va yo'nalish",
    goal: "O'quvchilar birinchi marta **O'rta motorni** Smarthub portiga ulab, yashil motor bloklari yordamida parrakni turli tezlikda (`1` dan `10` gacha) hamda ikki tomonga aylantirishni o'rganadi.",
    out: ["O'rta motor simini Smarthub portiga to'g'ri ulaydi va xavfsiz parrak yig'adi", "`Motor quvvati`, `Motor yo'nalishi` va `Motor vaqti` bloklaridan foydalanadi", "Sekin shabada (`quvvat 3`) va kuchli shamol (`quvvat 10`) farqini ko'rsatadi"],
    need: ["LEGO WeDo 2.0 to'plami (Smarthub, O'rta motor, o'q va parrak qanotlari), planshet/kompyuter"],
    plan: [["5", "Yozning issiq kunida xonani salqin qiluvchi ventilyator va shamol tegirmoni ichida nima aylanadi?"], ["9", "Xavfsizlik qoidasi (aylanayotgan parrakka barmoq va sochni yaqinlashtirmaslik!) hamda yashil motor bloklari (`Quvvat 0..10`, `Yo'nalish`, `Soniya`, `To'xtash`)."], ["21", "Amaliy yig'ish va kodlash: 3 bosqichli tezlikka ega «Aqlli Ventilyator»!"], ["5", "«Saralash» o'yini."], ["5", "Qog'oz tasmasini uchirib shamol kuchini sinash va xulosa."]],
    tips: ["**Xavfsizlik eslatmasi:** Aylanayotgan parrak yuzga yoki uzun sochga tegib ketmasligi uchun ventilyatorni stolda bir qo'l masofada ushlab ishlatishni o'rgating.", "Qiziqarli tajriba: ingichka salfetka qog'oz tasmasini ventilyator oldiga tuting — `quvvat 2` da sekin hilpiraydi, `quvvat 10` da gorizontal ko'tarilib uchadi!"],
    pt: "Amaliy ish: «Uch tezlikli Stol Ventilyatori»",
    steps: [
      "Mustahkam poydevor ustiga ustuncha qurib, tepasiga **O'rta motorni** o'rnating.",
      "Motor o'qiga uzunroq o'q kiriting va uchiga silliq plastinalardan simmetrik 2 yoki 4 qanotli parrak mahkamlang.",
      "Motor simini Smarthub portiga oxirigacha kirgizib ulang.",
      "WeDo ilovasida dastur tuzing: `▶ Boshlash` → `Quvvat 3` → `Soat yo'nalishida` → `Motor 3 soniya ishlasin` (yengil shabada).",
      "Davomidan `Quvvat 9` → `Motor 3 soniya ishlasin` (kuchli shamol!) va oxirida `Motorni to'xtatish (✕)` blokini ulang!",
      "Endi `Teskari yo'nalish` blokini qo'yib, parrak qarshi tomonga aylanishini kuzating."
    ],
    extra: ["Parrakka 15-darsdagi katta (24 tishli) va kichik (8 tishli) tishli g'ildiraklarni qo'shib «Turbo-ventilyator» yasang — tezlik necha marta oshdi?!", "Har tezlik o'zgarganda Smarthub chirog'i ham o'zgarsin (sekin — ko'k, o'rtacha — sariq, tez — qizil)!"],
    ask: [
      ["WeDo 2.0 da motorning eng sekin va eng katta quvvati qaysi sonlar bilan beriladi?", "`1` — eng sekin, `10` — eng tez (`0` — to'xtab turadi)."],
      ["Parrak teskari tomonga aylanishi uchun nimani o'zgartiramiz?", "`Motor u tomonga` (teskari strelkali) blokini qo'yamiz!"],
      ["Aylanayotgan parrakni barmoq bilan ushlab to'xtatish mumkinmi?", "Yo'q! Barmoq og'rishi va motor qiynalishi mumkin — faqat `To'xtatish` bloki bilan to'xtatamiz."],
      ["Motor simini Smarthub'ning 1-portiga ulasa ham, 2-portiga ulasa ham ishlayveradimi?", "Ha, Smarthub ikkala portda ham motorni o'zi tanib oladi!"]
    ],
    quiz: [
      ["WeDo 2.0 ilovasida motor bloklari qaysi rangda bo'ladi?", "Yashil rangda", "Qora rangda", "Oq rangda"],
      ["Motor quvvatiga `10` yozilsa parrak qanday aylanadi?", "Eng katta tezlikda aylanadi", "Umuman aylanmaydi", "Sinib ketadi"],
      ["`Motor 4 soniya` bloki nima qiladi?", "Motorni 4 soniya aylantirib, so'ng o'zi to'xtatadi", "4 marta chiroq yoqadi", "4 soat kutadi"],
      ["Vertolyot va ventilyatorda havoni haydovchi qanotchalar nima deyiladi?", "Parrak (propeller)", "Shina", "G'isht"],
      ["Motor quvvatiga `0` qo'yilsa nima bo'ladi?", "Motor aylanmay turadi", "Juda tez aylanadi", "Musiqa chaladi"]
    ],
    game: {
      type: "sort",
      title: "Motor blokimi yoki Boshqaruv blokimi?",
      desc: "Har bir amal qaysi guruhga kirishini toping:",
      cats: ["🟢 Yashil Motor/Chiroq bloki", "🟡 Sariq Boshqaruv bloki"],
      items: [
        ["Motor quvvatini 8 ga o'rnatish", 0],
        ["▶ Dasturni boshlash", 1],
        ["Motor aylanish yo'nalishini o'zgartirish", 0],
        ["⏳ 3 soniya kutish", 1],
        ["Smarthub chirog'ini yoqish", 0],
        ["🔁 Cheksiz takrorlash", 1]
      ]
    },
    topic: [
      { e: "🌬", h: "Shamol tegirmonidan elektr stansiyasigacha", p: "Ventilyatorda elektr motor parrakni aylantirib shamol hosil qiladi. Cho'ldagi ulkan oq shamol parraklarida esa aksincha: shamol parrakni aylantirib uylarimizga elektr beradi!", q: "O'zbekistonning qaysi hududlarida katta shamol elektr stansiyalari qurilmoqda?", a: "Navoiy va Qoraqalpog'iston kabi shamolli hududlarida!" },
      { e: "🚁", h: "Vertolyot nega osmonga ko'tariladi?", p: "Vertolyot parragi qiya burchak ostida juda tez aylanib havoni pastga itaradi — havo esa vertolyotni yuqoriga ko'taradi!", q: "Vertolyotning dumidagi kichkina ikkinchi parrak nima uchun kerak?", a: "Vertolyotning o'zi chirpirak bo'lib aylanib ketmasligi uchun!" }
    ],
    prog: [{ t: "Ikki bosqichli ventilyator", b: ["y:▶ Boshlash", "g:🟢 Ko'k chiroq", "g:⚙️ Quvvat 3", "g:⏱ 3 s", "g:🔴 Qizil chiroq", "g:⚙️ Quvvat 9", "g:⏱ 3 s", "g:✕ To'xta"] }],
    video: [["CsWSDOoxouM", "WeDo 2.0 Sovutish ventilyatori modeli"]],
    yq: "LEGO WeDo 2.0 cooling fan motor tutorial",
    hw: ["Uyda ventilyator, fen yoki changyutgichda necha bosqichli tezlik tugmasi borligini kattalar bilan birga ko'ring."]
  },
  {
    n: 20, mod: 3, t: "Musiqachi va Raqqos robot: Tovush, Ekran va Ovoz yozish",
    goal: "O'quvchilar qizil **Tovush** va **Ekran** bloklarini motor harakati bilan birlashtirib, o'z ovozini yozib oluvchi va musiqa sadolari ostida raqsga tushuvchi robot-qo'g'irchoq yaratadi.",
    out: ["Qizil `🔊 Nota/Tovush` blokidan foydalanib quvnoq ohanglar chiqaradi", "Mikrofon belgisi orqali o'z ovozini («Salom, men robotman!») yozib dasturga qo'shadi", "Motor yordamida qo'l silkituvchi va gapiruvchi quvnoq personaj yasaydi"],
    need: ["LEGO WeDo 2.0 to'plami, ovozi yoqilgan planshet/kompyuter"],
    plan: [["6", "Qiziqarli namoyish: Ustoz robotni ishga tushiradi va robot ustozning ovozida «Salom, 1-sinf muhandislari!» deb qo'l silkitadi!"], ["8", "Qizil bloklar bilan tanishuv: tayyor tovushlar (`1..20`), mikrofon (`Ovoz yozish`) va `Ekran` rasmlari."], ["21", "Amaliyot: «Quvnoq Barabanchi / Salomlashuvchi Robot» yig'ish va ovoz berish!"], ["5", "«Juftini top» o'yini."], ["5", "Mini-konsert va xulosa."]],
    tips: ["Sinf juda shovqin bo'lib ketmasligi uchun ovoz yozish paytida «Sokin studiya!» o'yinini e'lon qiling: qaysi guruh ovoz yozayotgan bo'lsa, qolganlar 5 soniya jim turib beradi — bu o'zaro hurmatni ham tarbiyalaydi!", "Tovush Smarthub'ning o'zidan emas, planshet yoki kompyuter karnayidan chiqishini bolalarga tushuntiring."],
    pt: "Amaliy ish: «Salomlashuvchi Musiqachi Robot»",
    steps: [
      "O'rta motor o'qiga kichik balka-qo'lcha taqing va uni robot gavdasiga o'rnating.",
      "WeDo ilovasida qizil `🖼 Ekran` blokini qo'ying va kulib turgan rasm yoki yulduzlar fonini tanlang.",
      "Qizil `🔊 Tovush` blokini qo'shing: mikrofon belgisini bosib «Salom! Keling, do'st bo'lamiz!» deb o'z ovozingizni yozib oling.",
      "Undan keyin robot qo'l silkitishi uchun `Takrorlash (3 marta)` ichiga: `Motor o'ngga (0.3 s)` → `Motor chapga (0.3 s)` bloklarini joylang!",
      "Oxiriga quvnoq kuy (`Tovush 14`) va yashil chiroq qo'shib ishga tushiring!"
    ],
    extra: ["Ikki robot o'zaro «Salom! — Qalaysan?» deb navbat bilan suhbatlashadigan dialog tuzing (`Kutish` bloklari yordamida!).", "Ekranda 1, 2, 3 deb sanab start beruvchi hisoblagich qiling."],
    ask: [
      ["WeDo 2.0 da tovush Smarthub ichidan chiqadimi yoki planshet/kompyuterdanmi?", "Planshet yoki kompyuter dinamigidan chiqadi!"],
      ["O'z ovozimizni dasturga yozib olish uchun tovush blokidagi qaysi belgi bosiladi?", "Mikrofon belgisi!"],
      ["Robot qo'lini u yoqdan bu yoqqa silkitishi uchun qaysi bloklarni ketma-ket qo'ydik?", "`Motor shu tomonga` va `Motor u tomonga` bloklarini qisqa vaqt (`0.3 s`) bilan!"],
      ["Qizil `Ekran` bloki nima vazifa bajaradi?", "Planshet ekranida chiroyli rasm, matn yoki sonlarni ko'rsatadi."]
    ],
    quiz: [
      ["WeDo 2.0 da Tovush va Ekran bloklari qaysi rangda?", "Qizil rangda", "Yashil rangda", "Ko'k rangda"],
      ["Robot qo'lini 3 marta silkitishi uchun motor bloklarini nima ichiga solamiz?", "Takrorlash (Sikl) bloki ichiga, ustiga `3` yozib", "Chiroq bloki ichiga", "O'chirib tashlaymiz"],
      ["Ovoz yozayotgan paytda sinfda qanday qoidaga rioya qilamiz?", "Tinchlik saqlab do'stimizga xalaqit bermaymiz", "Qattiq baqiramiz", "Planshetni yopamiz"],
      ["Motorni juda katta vaqtga (`5 soniya`) bir tomonga qo'ysak robot qo'li nima qiladi?", "Silkitish o'rniga aylanib ketaveradi yoki korpusga taqalib qoladi", "Qo'shiq aytadi", "Chiroq yoqadi"],
      ["Multfilm va teatrlarda qo'g'irchoq robotlar nimaga ishlatiladi?", "Tomoshabinlarga hikoya va ertaklarni jonli ko'rsatish uchun", "Devor buzish uchun", "Yuk tashish uchun"]
    ],
    game: {
      type: "memory",
      title: "WeDo bloklari ranglari",
      desc: "Har bir blok rangini uning vazifasi bilan juftlang:",
      pairs: [
        ["🟡 Sariq bloklar", "Boshlash, Kutish va Takrorlash"],
        ["🟢 Yashil bloklar", "Motor va Smarthub chirog'i"],
        ["🔴 Qizil bloklar", "Tovush va Ekran rasmlari"],
        ["🎤 Mikrofon belgisi", "O'z ovozimizni yozib olish"],
        ["🔄 Shu va U tomonga", "Qo'l silkitish harakati"]
      ]
    },
    topic: [
      { e: "🎭", h: "Animatronika — kinodagi jonli robotlar", p: "Bog'lardagi gapiruvchi dinozavrlar va ertak qahramonlari ichida aynan siz bugun yasagandek motorlar va tovush dasturlari yashiringan! Bu san'at **animatronika** deb ataladi.", q: "Qo'l sekin va mayin silkinishi uchun motor quvvatini qanday tanlaymiz?", a: "Kichikroq quvvat (`3` yoki `4`) tanlaymiz!" },
      { e: "🎶", h: "Ritm va Dasturlash", p: "Musiqa ham dasturga o'xshaydi: notalar ketma-ket keladi, naqarot esa takrorlash sikli kabi qaytariladi!", q: "Barabanchi tayoqchasi barabanga urib qaytishi necha qadamdan iborat?", a: "2 qadamdan: pastga tushish va darhol yuqoriga ko'tarilish!" }
    ],
    prog: [{ t: "Salomlashuvchi robot", b: ["y:▶ Boshlash", "r:🖼 Quvnoq rasm", "r:🎤 Ovoz: Salom!", "o:🔁 3 marta", "g:↻ 0.3 s", "g:↺ 0.3 s"] }],
    video: [["CsWSDOoxouM", "WeDo 2.0 Tovush va harakat loyihalari"]],
    yq: "LEGO WeDo 2.0 sound block drumming monkey",
    hw: ["Keyingi darsda yig'adigan ilk yuruvchi robot-aravachamiz uchun quvnoq ism o'ylab keling!"]
  },
  {
    n: 21, mod: 3, t: "Birinchi yuruvchi robotim: «Kichik Sayohatchi Milo»",
    goal: "O'quvchilar motor aylanishini shkiv+tasma yoki tishli g'ildiraklar orqali g'ildirak o'qiga uzatib, dastur buyrug'i bilan mustaqil oldinga va orqaga yuradigan ilk mobil robotini («Milo») quradi.",
    out: ["Motor aylanishini rezina tasma va shkiv yordamida g'ildirak o'qiga uzatadi", "Robotni aniq chiziqqacha borib to'xtaydigan qilib dasturlaydi", "Oldinga borib, chiroq yoqib, yana startga qaytib keladigan dastur tuzadi"],
    need: ["LEGO WeDo 2.0 to'plami (Smarthub, motor, g'ildiraklar, shkiv va rezina tasma), planshet/kompyuter"],
    plan: [["6", "12-darsdagi mashinamizni qo'l bilan turtgan edik — bugun mashinamiz ichiga motor qo'yamiz va u **o'zi yuradi**!"], ["18", "Bosqichma-bosqich yig'ish: Kichik tadqiqotchi rover **Milo** (shassi + Smarthub + motor + tasma uzatmasi)."], ["12", "Dasturlash va poyga: Startdan chiqib «Mars toshi» oldida to'xtash va BAZAga qaytish!"], ["5", "«Tartibga sol» o'yini."], ["4", "Olqishlar va taassurotlar."]],
    tips: ["Milo — ko'pchilik bolalarning umridagi **birinchi o'zi yurgan roboti** bo'ladi! U yurgan lahzada sinfda bayramona kayfiyat bo'ladi — polga keng yo'lak ajratib bering, stoldan tushib ketmasin!", "Rezina tasma (belt) tishli g'ildirakdan xavfsizroq: agar Milo devorga tiralib qolsa ham tasma sirpanadi va motor buzilmaydi!"],
    pt: "Amaliy ish: «Kichik Sayohatchi Milo»",
    steps: [
      "WeDo 2.0 ilovasidagi **«Milo — Ilmiy rover»** chizmasi bo'yicha g'ildirakli shassini yig'ing.",
      "Old g'ildirak o'qiga ariqchali shkiv o'rnating.",
      "Ustiga Smarthub va O'rta motorni joylashtirib, motor shkivi bilan g'ildirak shkivini **rezina tasma** orqali tutashtiring.",
      "1-dastur: `▶ Boshlash` → `Quvvat 8` → `Oldinga yo'nalish` → `⏱ 2 soniya` → `✕ To'xtash`. Miloni polga qo'yib ishga tushiring!",
      "2-dastur (**Ekspeditsiya**): Milo 3 soniya oldinga borsin → yashil chiroq yoqib «topdim!» deb signal bersin → 1 soniya kutsin → teskari yo'nalishda 3 soniya yurib startga qaytib kelsin!"
    ],
    extra: ["Milo ikkita bo'lsa, ikki guruh Miloni bir-biriga ro'para qo'yib o'rtada uchrashib salomlashadigan va yana orqaga qaytadigan sinxron sahna tayyorlang!", "Quvvatni `4` va `10` qilib bir xil 2 soniyada qancha uzoqqa borishini o'lchang."],
    ask: [
      ["Motor aylanishini Milo g'ildiraklariga qaysi qism uzatib berdi?", "Ikki shkiv va ularga kiydirilgan cho'ziluvchan rezina tasma!"],
      ["Nima uchun Milo stol ustida emas, tekis polda sinovdan o'tkazilgani xavfsizroq?", "Stol chetidan tushib ketib sochilib yoki sinib ketmasligi uchun!"],
      ["Milo oldinga emas, kutilmaganda orqaga yurib ketsa dasturda nimani almashtiramiz?", "Motor aylanish yo'nalishi blokini teskarisiga almashtiramiz!"],
      ["Bir xil 8 quvvatda 2 soniya emas, 4 soniya yursa masofa qanday o'zgaradi?", "Ikki barobar uzoqroq masofaga boradi!"]
    ],
    quiz: [
      ["WeDo 2.0 dagi mashhur kichik kosmik tadqiqotchi robotning ismi nima?", "Milo", "Svetofor", "Minora"],
      ["Motor va g'ildirak shkivlarini tutashtirib turuvchi halqa nima?", "Rezina tasma ( kamar )", "Qog'oz ip", "Plastilin"],
      ["Milo oldinga borib yana joyiga qaytishi uchun qaysi blok almashtiriladi?", "Motor aylanish yo'nalishi bloki", "Ekran foni", "Planshet tili"],
      ["Rezina tasma uzilib yoki tushib qolsa nima yuz beradi?", "Motor aylanaveradi, lekin Milo joyidan yurmaydi", "Chiroq o'chadi", "Bluetooth uziladi"],
      ["Milo to'siqqa qadalib qolganda rezina tasmaning qanday foydasi tegadi?", "Tasma sirpanib, motorni zo'riqish va sinishdan asraydi!", "Tasma rangini o'zgartiradi", "Tovush chiqaradi"]
    ],
    game: {
      type: "order",
      title: "Milo ekspeditsiyasi dasturi",
      desc: "Milo borib qaytishi uchun bloklarni ketma-ket joylang:",
      steps: [
        "▶ Boshlash va Motor quvvatini 8 ga o'rnatish",
        "↻ Oldinga yo'nalishda 3 soniya yurib to'xtash",
        "🟢 Yashil chiroq yoqish va topilma tovushini chalish",
        "↺ Teskari yo'nalishda 3 soniya yurib BAZAga qaytish"
      ]
    },
    topic: [
      { e: "🛸", h: "Tasmali uzatma (Belt Drive)", p: "Tikuv mashinalari, zavod konveyerlari va avtomobil dvigateli ichida ham aynan shunday tasmali uzatma ishlatiladi — u shovqinsiz va yumshoq ishlaydi!", q: "Tasmani sakkiz (`∞`) shaklida aylantirib kiydirsak g'ildirak qaysi tomonga aylanadi?", a: "Teskari tomonga aylanadi!" },
      { e: "📏", h: "Vaqt va Yo'l", p: "Milo 1 soniyada 1 qadamcha yursa, 3 soniyada 3 qadamcha yuradi. Keyingi darsda esa Miloga «ko'z» taqamiz — shunda u devorni o'zi ko'rib to'xtaydi!", q: "Miloga qaysi datchik ko'z bo'ladi?", a: "Ikki ko'zli Harakat datchigi!" }
    ],
    prog: [{ t: "Milo borib-qaytishi", b: ["y:▶ Boshlash", "g:⚙️ Quvvat 8", "g:↻ 3 s", "g:🟢 Chiroq", "r:🔊 Signal", "g:↺ 3 s", "g:✕ To'xta"] }],
    video: [["CsWSDOoxouM", "LEGO WeDo 2.0 Milo ilmiy roveri"]],
    yq: "LEGO WeDo 2.0 Milo science rover build and code",
    hw: ["Daftaringizga Milo Marsda qanday sirli o'simlik yoki kristall topib olgani haqida kichik rasm chizing."]
  },
  {
    n: 22, mod: 3, t: "Robotning «ko'zi» (Harakat datchigi): To'siq oldida o'zi to'xtovchi Milo!",
    goal: "O'quvchilar Milo roveriga **Harakat datchigini (Motion Sensor)** ulab, `Kutish` bloki ichiga datchik belgisini joylashtirish orqali qo'l yoki gul ko'ringanda o'zi to'xtaydigan aqlli robot dasturini tuzadi.",
    out: ["Harakat datchigini Smarthub'ning ikkinchi bo'sh portiga ulaydi", "`⏳ Kutish` blokiga vaqt o'rniga `👀 Harakat datchigi` belgisini qo'yadi", "Oldidan qo'l yoki o'yinchoq chiqqanda tegmasdan o'zi to'xtab signal beruvchi robotni sinaydi"],
    need: ["Milo roboti, WeDo 2.0 Harakat datchigi, LEGO «gul» (nishon) modeli, planshet"],
    plan: [["6", "Mo''jiza namoyishi: Milo yurib kelyapti — ustoz uning oldiga kaftini tutishi bilan Milo hech kim tugma bosmasa ham o'zi «taq» etib to'xtadi! Qanday bildi?!"], ["9", "Harakat datchigi (~15 sm gacha ko'radi) va Oltin qoida: `Motorni yoqish` (vaqtsiz!) → `Datchik ko'rguncha kutish` → `To'xtash`."], ["20", "Amaliyot: Miloga ko'z o'rnatish va «Noyob gulni bosib ketmasdan topish» missiyasi!"], ["5", "«Saralash» o'yini."], ["5", "Savol-javob va test."]],
    tips: ["Eng muhim tushuntirish: kecha biz `Motor 3 soniya` blokini ishlatgan edik; bugun datchik bilan ishlaganda vaqtsiz **`Motor yoqish`** (`Motor On`) blokini qo'yamiz! Motor aylanaveradi, `⏳ Kutish (👀)` bloki esa ko'z narsani ko'rguncha poylab turadi va ko'rishi bilan `✕ To'xtash` ga o'tkazadi!", "Datchik oldiga narsani 1 metr uzoqqa emas, 10–15 sm yaqinlikda yo'l ustiga qo'yishni ko'rsating."],
    pt: "Amaliy ish: «Ehtiyotkor Kashfiyotchi Milo»",
    steps: [
      "Milo roverining old qismiga ikki ko'zli **Harakat datchigini** oldinga qaratib mahkamlang.",
      "Datchik simini Smarthub'ning bo'sh turgan 2-portiga ulang (endi ikkala port ham band: Motor + Datchik!).",
      "LEGO g'ishtchalaridan yo'l o'rtasiga qo'yish uchun chiroyli «Mars guli» yasang.",
      "Dastur tuzing: `▶ Boshlash` → `Quvvat 6` → `↻ Motor yoqish` (soat belgisisiz!).",
      "Ketidan `⏳ Kutish` blokini qo'ying va uning ustiga to'q sariq **👀 Harakat datchigi** belgisini tashlang!",
      "Undan keyin `✕ Motorni to'xtatish` → `🟢 Yashil chiroq` → `🔊 Quvonchli tovush` ulang!",
      "Miloni uzoqroqdan yo'lga qo'ying: u gul oldiga kelib, uni ezib yubormasdan o'zi to'xtaganini tekshiring!"
    ],
    extra: ["«Avtomatik shlagbaum» yoki «Qo'riqchi kuchukcha»: robot joyida tursin, datchik oldidan qo'l o'tsa vovullab chiroq yoqsin!", "Gulni ko'rib to'xtagach, 1 soniya kutib o'zi orqaga qaytib ketsin!"],
    ask: [
      ["Harakat datchigi taxminan qancha masofadagi to'siqni yaxshi ko'radi?", "Yaqin masofadagi — taxminan 15 santimetrgacha bo'lgan narsalarni!"],
      ["Nima uchun datchik oldidan `Motor 3 soniya` emas, vaqtsiz `Motor yoqish` blokini qo'ydik?", "Chunki gul qanchalik uzoqda turganini oldindan bilmaymiz — Milo gulni ko'rmaguncha yuraverishi kerak!"],
      ["Hayotda qayerlarda xuddi shunday yaqinlashish datchigini uchratgansiz?", "Supermarketning o'zi ochiladigan eshigida va qo'l tutsa suv tushadigan aqlli jo'mrakda!"],
      ["Datchik ko'zlarini LEGO g'ishtcha to'sib qolsa nima bo'ladi?", "Robot darhol «oldimda to'siq bor ekan!» deb joyidan yurmay to'xtab qoladi!"]
    ],
    quiz: [
      ["WeDo 2.0 Harakat datchigining ko'rinishi qanday?", "Oldida ikkita dumaloq «ko'zi» bor detal", "Qora shina", "Uzun o'q"],
      ["Milo to'siqni ko'rguncha kutib turishi uchun `Kutish` bloki ichiga nima qo'yiladi?", "To'q sariq Harakat datchigi belgisi", "G'ildirak rasmi", "Hech narsa"],
      ["Datchik to'siqni ko'rgandan keyin robot to'xtashi uchun qaysi blok bo'lishi shart?", "`✕ Motorni to'xtatish` bloki", "`Quvvat 10` bloki", "`Ekran` bloki"],
      ["Avtomatik savdo markazi eshigi odam kelganini nima bilan sezadi?", "Harakat datchigi bilan", "Deraza bilan", "Gilam bilan"],
      ["Harakat datchigi 5 metr naridagi devorni sezadimi?", "Yo'q, u faqat yaqin masofani (~15 sm gacha) sezadi", "Ha, 1 kilometrdan ko'radi", "Faqat ovozni eshitadi"]
    ],
    game: {
      type: "sort",
      title: "Datchik kerakmi yoki kerak emasmi?",
      desc: "Qaysi qurilmada sezuvchi datchik ishlaydi?",
      cats: ["👀 Datchikli aqlli qurilma", "🪵 Oddiy mexanik buyum"],
      items: [
        ["Odam yaqinlashsa o'zi ochiladigan eshik", 0],
        ["Oddiy yog'och stul", 1],
        ["Qo'l tutsa o'zi suv chiqaradigan jo'mrak", 0],
        ["To'siq oldida o'zi to'xtaydigan Milo", 0],
        ["Qog'oz daftar", 1],
        ["Yo'lakda odam o'tsa o'zi yonadigan chiroq", 0]
      ]
    },
    topic: [
      { e: "🚪", h: "Ko'rinmas qo'riqchi", p: "Aeroport va do'kon eshiklari tepasida kichik qora datchik bor: siz yaqinlashishingiz bilan u kompyuterga xabar beradi va motor eshikni ochadi. Siz bugun aynan shu texnologiyani dasturladingiz!", q: "Mashina orqaga yurganda «bip-bip» qiladigan tizim nima qiladi?", a: "Orqadagi daraxt yoki devorga urilib ketmaslik haqida haydovchini ogohlantiradi!" },
      { e: "🌱", h: "Tabiatni asrovchi robotlar", p: "Dala robotlari datchiklari yordamida foydali ekinni va begona o'tni bir-biridan ajratib, gul va sabzavotlarga zarar yetkazmasdan harakatlanadi.", q: "Datchik oynasi chang bo'lib qolsa uni nima bilan artamiz?", a: "Quruq va yumshoq mato bilan ehtiyotlab artamiz!" }
    ],
    prog: [{ t: "Gul oldida o'zi to'xtovchi Milo", b: ["y:▶ Boshlash", "g:⚙️ Quvvat 6", "g:↻ Motor yoqish", "o:⏳ Kutish 👀", "g:✕ To'xtash", "g:🟢 Chiroq", "r:🔊 Tovush!"] }],
    video: [["CsWSDOoxouM", "Milo va Harakat datchigi qanday ishlaydi?"]],
    yq: "LEGO WeDo 2.0 Milo motion sensor tutorial",
    hw: ["Ertangi darsda o'rganadigan ikkinchi datchigimiz — Egilish datchigi telefoningizda qayerda ishlashini o'ylab ko'ring (telefonni yonboshga bursangiz ekran nima qiladi?)."]
  },
  {
    n: 23, mod: 3, t: "Egilish datchigi (Tilt Sensor): «Sehrli pult» va Boshqariluvchi mashina",
    goal: "O'quvchilar WeDo 2.0 ning ikkinchi datchigi — **Egilish datchigi (Tilt Sensor)** bilan tanishib, uni qo'lda qiyshaytirish orqali robotni oldinga va orqaga boshqaruvchi simli pult (joystick) yasaydi.",
    out: ["Egilish datchigining asosiy holatlarini (oldinga egildi, orqaga egildi, tekis turibdi, silkindi) biladi", "Datchikdan qo'lda ushlanadigan rul-joystik yig'adi", "Datchik oldinga egilganda oldinga, orqaga egilganda orqaga yuradigan boshqariluvchi mashina dasturlaydi"],
    need: ["Milo roboti, WeDo 2.0 Egilish datchigi, planshet/kompyuter"],
    plan: [["6", "Telefon fokusi: Planshet yoki telefonni tik ushlasak rasm tik turadi, yonboshga bursak rasm ham aylanadi! Telefon qiyshayganini qanday sezdi? Egilish datchigi!"], ["9", "Egilish datchigi ustidagi strelkalar va 5 ta holat: `↗ Oldinga`, `↙ Orqaga`, `⬅ Chap`, `➡ O'ng`, `➖ Tekis`."], ["20", "Amaliyot: Miloni Egilish datchikli «Joystik» yordamida oldinga-orqaga haydash!"], ["5", "«Juftini top» o'yini."], ["5", "Ertangi 24-dars Bayram Festivaliga tayyorgarlik!"]],
    tips: ["Egilish datchigini robot ustiga mahkamlamasdan, uzunroq LEGO balka dastasiga o'rnatib **o'quvchining qo'liga bering**! Bola dastani oldinga egsa — stoldagi motor/mashina oldinga aylanadi, orqaga egsa — orqaga qaytadi, tekis tutsa — to'xtaydi! Bolalar bundan cheksiz zavq oladi!", "Ikki parallel `▶ Boshlash` zanjiri tuzishni ko'rsating: 1-zanjir oldinga egilishni, 2-zanjir orqaga egilishni poylaydi."],
    pt: "Amaliy ish: «Joystikli Robot-Mashina va Sehrli Tayoqcha»",
    steps: [
      "Egilish datchigini 8–10 bo'rtmachali LEGO balkaga mahkamlab, qulay qo'l pulti (joystik) yasang va Smarthub'ga ulang.",
      "**1-mashq (Sehrli tayoqcha):** `Takrorlash` ichida `Kutish (Silkitish holati)` → `Binafsha chiroq + Sehrli kuy` ulang — tayoqchani silkitsangiz mo''jiza ovozi chiqadi!",
      "**2-mashq (Mashina pulti):** Miloni polga qo'ying (sim uzunligi yetadigan joyda o'zi yuradi yoki g'ildirakli stendda aylanadi).",
      "1-zanjir: `▶ Boshlash` → `Takrorlash` → `Kutish (↗ Oldinga egildi)` → `↻ Oldinga 1 soniya`.",
      "2-zanjir: `▶ Boshlash` → `Takrorlash` → `Kutish (↙ Orqaga egildi)` → `↺ Orqaga 1 soniya`.",
      "Joystikni oldinga va orqaga qiyshaytirib robotingizni mahorat bilan boshqaring!"
    ],
    extra: ["Uchinchi zanjir qo'shing: datchik **tekis** tutilganda (`➖`) motor darhol to'xtasin va qizil chiroq yonsin!", "Qanot qoqadigan qushcha modelini yasab, qush burnini pastga ekkanda «chug'ur-chug'ur» ovoz chiqaradigan qiling."],
    ask: [
      ["Egilish datchigi nimani sezadi?", "Qaysi tomonga qiyshayganini (oldinga, orqaga, o'ngga, chapga) yoki silkinganini!"],
      ["Smartfon va o'yin pristavkasi pultlarida bu datchik nima ish qiladi?", "Qo'lni burib poyga mashinasini yoki samolyotni boshqarishga yordam beradi!"],
      ["Harakat datchigi bilan Egilish datchigining tashqi farqi nimada?", "Harakat datchigida ikkita «ko'z» bor, Egilish datchigining ustida esa yo'nalish strelkalari chizilgan."],
      ["Ertangi so'nggi 24-darsimizda qaysi sevimli modelingizni yig'ib ko'rsatmoqchisiz?", "O'quvchilarning tanlovi (Karusel, Kran, Svetofor, Ventilyator yoki Milo!)."]
    ],
    quiz: [
      ["Qaysi datchik qiyshayish va silkinishni sezadi?", "Egilish datchigi (Tilt Sensor)", "Oddiy g'ishtcha", "Shina"],
      ["Egilish datchigi tekis (gorizontal) turganda qaysi belgi mos keladi?", "Tekis chiziq (egilmagan holat)", "Sakrayotgan shar", "Qum soati"],
      ["Samolyot uchuvchisi kabinasidagi asboblar samolyot qiyshayganini nima orqali biladi?", "Egilish va giroskop datchiklari orqali", "Derazadan qo'l chiqarib", "Taxmin qilib"],
      ["Bir loyihada ikkita `▶ Boshlash` bloki bo'lsa ular qanday ishlaydi?", "Ikkalasi bir vaqtda (parallel) ishlaydi", "Faqat birinchisi ishlaydi", "Xato beradi"],
      ["WeDo 2.0 to'plamida jami nechta turdagi datchik bor?", "2 ta: Harakat datchigi va Egilish datchigi", "10 ta", "Datchik yo'q"]
    ],
    game: {
      type: "memory",
      title: "Egilish datchigi buyruqlari",
      desc: "Pult holatini robot harakati bilan juftlang:",
      pairs: [
        ["↗ Oldinga egish", "Mashina oldinga yuradi"],
        ["↙ Orqaga egish", "Mashina orqaga qaytadi"],
        ["➖ Tekis ushlash", "Mashina to'xtab turadi"],
        ["👋 Silkitish (Shake)", "Sehrli kuy chalinadi"],
        ["📱 Telefon ekrani", "Yonboshlatsa o'zi aylanadi"]
      ]
    },
    topic: [
      { e: "🕹", h: "Haqiqiy Joystik qanday ishlaydi?", p: "Kompyuter o'yinlari pulti, ekskavator richagi va dron boshqaruvida qo'lingizning har bir egilishi datchik orqali motorga tezlik va yo'nalish bo'lib boradi!", q: "O'yinchoq «uyquchi qo'g'irchoq»ni yotqizganda ko'zi yumilishi ham egilishga o'xshaydimi?", a: "Ha! Bu mexanik egilish muvozanatidir." },
      { e: "✈️", h: "Bulutlar ichida to'g'ri uchish", p: "Qalin tuman yoki bulut ichida uchuvchi yerni ko'rmaydi, lekin egilish datchigi samolyot qanotlari tep-tekis turganini ekranda ko'rsatib turadi.", q: "Kemalarda kuchli to'lqin qiyshayishini o'lchovchi asbob kerakmi?", a: "Albatta, yuk kemasi ag'darilib ketmasligi uchun!" }
    ],
    prog: [
      { t: "1-zanjir: Oldinga haydash", b: ["y:▶ Boshlash", "o:🔁 Takrorlash", "o:⏳ Egilish ↗", "g:↻ Motor 1 s"] },
      { t: "2-zanjir: Orqaga qaytarish", b: ["y:▶ Boshlash", "o:🔁 Takrorlash", "o:⏳ Egilish ↙", "g:↺ Motor 1 s"] }
    ],
    video: [["CsWSDOoxouM", "WeDo 2.0 Egilish datchigi bilan Milo boshqaruvi"]],
    yq: "LEGO WeDo 2.0 Milo tilt sensor tutorial",
    hw: ["Ertaga bo'lib o'tadigan 1-sinf «Mening birinchi jonli robotim!» bayram ko'rgazmasida qaysi loyihani yasashni partadoshingiz bilan kelishib oling!"]
  },
  {
    n: 24, mod: 3, t: "1-sinf Bayram Festivali: «Mening birinchi jonli robotim!»",
    goal: "O'quvchilar 3 oy davomida o'rgangan mexanik va dasturlash ko'nikmalarini birlashtirib, erkin tanlangan motorli va datchikli LEGO WeDo modelini mustaqil yig'adi, bezatadi va ko'rgazmada namoyish etadi.",
    out: ["Sherigi bilan ahil ishlab motor va datchikka ega to'liq ishchi model quradi", "Chiroq, tovush va datchikli dastur tuzib robotini jonlantiradi", "Mehmonlar va do'stlar oldida o'z robotining ishlashini quvonch bilan namoyish etadi"],
    need: ["LEGO WeDo 2.0 to'plamlari, planshetlar, bezak uchun LEGO detallari, «Yosh Robototexnik» sertifikatlari!"],
    plan: [["5", "Bayramona ochilish! Jamoalar bugungi festival uchun o'z loyihasini tanlaydi (Motorli Karusel, Aqlli Kran, Datchikli Milo yoki Darvozabon!)."], ["20", "Mustaqil jamoaviy ijod: Yig'ish + Motor va Datchik ulash + Chiroyli dastur va ovoz yozish!"], ["12", "Ko'rgazma-namoyish («Robotlar paradi»): Har bir jamoa o'z robotini ishga tushirib ko'rsatadi!"], ["4", "Katta bayramona yakuniy viktorina."], ["4", "«1-sinf Yosh Muhandisi» sertifikatlarini topshirish, esdalik rasm va qutini tartiblash!"]],
    tips: ["Bu darsda baho qo'yilmaydi — hamma g'olib! Har bir jamoaga alohida faxriy unvon bering: «Eng quvnoq karusel», «Eng baquvvat kran», «Eng ehtiyotkor Milo», «Eng ahil jamoa»!", "Bolalarga 2-sinfda ularni yanada murakkab WeDo 2.0 hayvonot va texnika olami hamda **Scratch** dasturlash tili kutayotganini aytib ilhomlantiring!"],
    pt: "Yakuniy ijodiy loyiha: «Orzuimdagi WeDo Roboti»",
    steps: [
      "Partadoshingiz bilan loyiha tanlang: **Motorli Karusel**, **Elektr Ko'tarma Kran**, **Datchikli Milo** yoki **Aqlli Shlagbaum**.",
      "1-o'quvchi korpus va mexanizmni (g'ildirak, tishli uzatma yoki shkiv) yig'adi, 2-o'quvchi Smarthub, motor va datchikni ulab dastur tayyorlaydi.",
      "Dasturingizda kamida 4 ta element qatnashsin: `Motor harakati`, `Datchik kutish`, `Smarthub chirog'i` va `Ovoz/Musiqa`!",
      "Robotingizni sinab ko'ring, xatosi («bag»i) bo'lsa birgalikda tuzating.",
      "Festival sahnasiga chiqib robotingizni namoyish qiling va sertifikatingizni qabul qilib oling!"
    ],
    extra: ["Ikki qo'shni jamoa modellarini bitta «Aqlli istirohat bog'i» yoki «Mars stansiyasi» shaharchasiga birlashtiring!", "Kichik bayram tabrigini mikrofon orqali yozib robotingizga ayttiring!"],
    ask: [
      ["1-sinf robototexnika darslarida eng ko'p qaysi mashg'ulot sizga yoqdi?", "O'quvchilarning erkin va samimiy fikrlari!"],
      ["Robot jonlanishi uchun unga qaysi asosiy qismlar kerak ekan?", "Mustahkam tana, Smarthub (miya va batareya), Motor (mushak), Datchik (ko'z) va biz yozgan Dastur!"],
      ["Agar birinchi urinishda model yurmay qolsa nima qilamiz?", "Xafa bo'lmasdan tishli g'ildirak, tasma va dasturni tekshirib tuzatamiz!"],
      ["2-sinfda yana yangi robotlar va o'yinlar yasashni xohlaysizmi?", "Ha, albatta!"]
    ],
    quiz: [
      ["Tartib bilan berilgan aniq buyruqlar ketma-ketligi nima deyiladi?", "Algoritm", "Tanaffus", "Bo'yoq"],
      ["Katta tishli g'ildirak kichik tishli g'ildirakni aylantirsa tezlik nima bo'ladi?", "Tezlik oshadi!", "To'xtab qoladi", "Sinadi"],
      ["WeDo 2.0 da Smarthub planshetga qanday ulanadi?", "Bluetooth orqali simsiz", "Arqon bilan", "Yelim bilan"],
      ["Oldidagi narsani ~15 sm masofadan ko'ruvchi qism qaysi?", "Harakat datchigi", "Shina", "Vtulka"],
      ["Dars tugaganda haqiqiy yosh muhandis nima qiladi?", "Smarthub'ni o'chirib, barcha detallarni o'z joyiga tartibli yig'ishtiradi!", "Detallarni sochib ketadi", "Chiroqni yoqib qoldiradi"]
    ],
    game: {
      type: "memory",
      title: "1-sinf Yillik Bilimlar Guldastasi",
      desc: "Yil davomida o'rgangan barcha do'stlarimizni juftlang:",
      pairs: [
        ["📜 Algoritm", "Qadam-baqadam aniq reja"],
        ["⚖️ Richag", "Og'ir yukni oson ko'taradi"],
        ["⚙️ Tishli g'ildirak", "Aylanishni va tezlikni uzatadi"],
        ["🟦 Smarthub", "WeDo robotining miyasi"],
        ["👀 Harakat datchigi", "To'siqni uzoqdan sezadi"],
        ["↗️ Egilish datchigi", "Qiyshayishni sezuvchi pult"]
      ]
    },
    topic: [
      { e: "🎓", h: "Tabriklaymiz, Yosh Muhandis!", p: "Siz birinchi sinfdayoq g'ishtli bog'lashdan tortib ko'prik, kran, karusel va datchikli Mars roverigacha o'z qo'lingiz bilan qurib dasturladingiz! Ota-onangiz va ustozingiz siz bilan faxrlanadi!", q: "Keyingi 2-sinfda bizni nimalar kutmoqda?", a: "Yangi WeDo 2.0 hayvonot olami, kuchli mexanizmlar va Scratch mushukchasi bilan o'yinlar yaratish!" },
      { e: "❤️", h: "Do'stlik — eng mustahkam ko'prik", p: "Eng chiroyli robot ham yolg'iz emas, do'st bilan yelkama-yelka ishlaganda yaraladi. Partadoshingizga «Rahmat, ajoyib jamoa bo'ldik!» deb qo'l bering!", q: "Ta'tilda uyda qanday ixtiro qilib ko'rasiz?", a: "Karton, LEGO va oddiy buyumlardan yangi ijodiy modellar!" }
    ],
    prog: [{ t: "Yosh muhandis g'alabasi!", b: ["y:💡 Orzu", "b:🧱 Qurish", "o:📱 Dasturlash", "g:🎉 Jonli Robot va Sertifikat!"] }],
    video: [["CsWSDOoxouM", "LEGO WeDo 2.0: Bolalar ijodi va loyihalari"]],
    yq: "LEGO WeDo 2.0 kids robotics festival projects",
    hw: ["Sertifikatingizni uydagilarga ko'rsating va yozda kelajak robotlari haqida yangi g'oyalar o'ylab yuring!"]
  }
);
