// Tudao (Robot Master / Coding Master / Mechanical Master) bo'yicha mentorlar uchun o'zbekcha spravochnik (#/tudao).
window.QOLLANMA.tudao = {
  title: "Tudao Robototexnika spravochnigi",
  intro: "Boshlang'ich sinf mentorlari uchun Tudao (Robot Master / Coding Master) to'plami qo'llanmasi: qismlar va portlar, TDprogram hamda Scratch bilan Bluetooth ulanish, datchiklarni sozlash, uchraydigan muammolar va dars oldi chek-listi.",
  tabs: [
    {
      id: "jihozlar", icon: "🧩", title: "Jihozlar",
      parts: [
        {
          k: "cards", cards: [
            { e: "🟦", h: "Smart Controller — boshqaruv bloki", p: "Tudao robotining markaziy «miyasi». Ichida mikroprotsessor, Bluetooth moduli, ovoz chiqargich va batareya bo'lmasi (AA batareyalar yoki qayta quvvatlanuvchi akkumulyator) joylashgan. Ustidagi tugma bosilganda chiroq yonadi; yon portlariga motor va datchiklar ulanadi.", q: "Controller chirog'i miltillab tursa nimani bildiradi?", a: "Bluetooth ulanishni kutayotganini! Planshetga ulangach, chiroq doimiy yonib turadi." },
            { e: "⚙️", h: "Elektron motorlar (M1, M2)", p: "Xochsimon o'q (`axle`) kiydiriladigan reduktorli doimiy tok motorlari. Dastur orqali aylanish tezligi, yo'nalishi (`↻` va `↺`) hamda ishlash davomiyligini soniya aniqligida boshqarish mumkin. Ikki motorli modellarda chap va o'ng g'ildirakni alohida boshqarib joyida burilish hosil qilinadi.", q: "Mashina oldinga yurish o'rniga joyida chirpirak bo'lib aylansa-chi?", a: "Motorlardan biri teskari yo'nalishda o'rnatilgan — dasturda bitta motor yo'nalishini teskari qiling." },
            { e: "👀", h: "Infraqizil (IQ) masofa datchigi", p: "Oldidagi to'siqdan qaytgan ko'rinmas infraqizil nurni o'lchaydi (`5–20 sm` atrofida sezgir). Avtomatik shlagbaum, aqlli qopqoq, to'siqdan qochuvchi rover va qo'l ishorasi bilan ishga tushuvchi robotlarda qo'llanadi.", q: "Quyosh tushib turgan deraza yonida datchik nega adashishi mumkin?", a: "Quyosh nurida tabiiy infraqizil nurlar ko'p bo'ladi — sinovni soyaroq stolda o'tkazing." },
            { e: "⬛", h: "Kulrang tus (yorug'lik / chiziq) datchigi", p: "Polga yorug'lik sochib, qaytgan nur miqdorini tekshiradi: oq qog'oz nurni ko'p qaytaradi, qora izolyatsiya tasmasi esa nurni yutadi. Poyezdni bekat chizig'ida to'xtatish va qora yo'lak bo'ylab yurish (`Line Follower`) uchun ishlatiladi.", q: "Chiziq datchigi poldan qancha balandlikda turishi shart?", a: "`5–8 mm` (yarim santimetr atrofida)! Juda baland bo'lsa qora chiziqni sezmay qoladi." },
            { e: "📌", h: "To'sinlar, shtiftlar, o'qlar va tishli g'ildiraklar", p: "Tudao modellari standart LEGO o'lchamiga mos kubiklar hamda teshikli Technic-to'sinlar (`beam`), biriktiruvchi shtiftlar (`pin`), xochsimon o'qlar (`axle`), vtulkalar (`bushing`), tishli g'ildiraklar (`gears`) va mushtumchalar (`cam`) yordamida yig'iladi.", q: "1 ta shtift va 2 ta shtift ulashning asosiy farqi nima?", a: "1 ta shtiftda bo'g'in erkin qimirlaydi (oyoq/richag uchun), 2 ta shtiftda esa ramka qimirlamay qotadi!" }
          ]
        },
        {
          k: "box", h: "To'plam va batareyalarni saqlash qoidalari", list: [
            "Har bir qutiga va uning ichidagi Smart Controllerga bir xil raqamli stiker yopishtiring (`Tudao-1`, `Tudao-2`...).",
            "Detallarni ajratishda faqat maxsus plastik **ajratgich (separator)** ishlating — shtiftni tish bilan sug'urish qat'iyan taqiqlanadi.",
            "G'ildirak vtulkasini to'singa qattiq qisib qo'ymang: orada `0.5 mm` erkin tirqish qolsa, motor yengil aylanadi va batareya uzoqqa yetadi.",
            "Dars yakunida Smart Controllerni tugmasini bosib ushlab o'chiring; uzoq ta'tildan oldin AA batareyalarni chiqarib qo'ying."
          ]
        }
      ]
    },
    {
      id: "ulash", icon: "📲", title: "Ulash va Ilova",
      parts: [
        {
          k: "steps", h: "TDprogram / Makerzoid ilovasiga Bluetooth orqali ulash", steps: [
            "Planshet yoki smartfonda **Bluetooth** va (Android qurilmalarda BLE qidiruvi ishlashi uchun) **Joylashuv (Location)** ruxsatini yoqing.",
            "**TDprogram** (yoki to'plam qutisidagi QR-kodga mos **Makerzoid / Tudao Robot**) ilovasini oching va to'plam seriyasini (`Robot Master` / `Coding Master`) tanlang.",
            "3D yo'riqnoma bo'yicha modelni yig'ib bo'lgach, **«Coding / Dasturlash»** sahifasiga o'ting.",
            "Smart Controller ustidagi yoqish tugmasini bosing — indikator chirog'i miltillay boshlaydi.",
            "Ilovaning yuqori burchagidagi Bluetooth belgisini bosing va topilgan Controller ustiga bosing (ulanganda ovozli signal beradi va chiroq doimiy yonadi).",
            "Diqqat: Controllerni planshetning tizim sozlamalaridan emas, **bevosita ilova ichidagi** Bluetooth oynasidan ulang!"
          ]
        },
        {
          k: "steps", h: "Kompyuterda Scratch 3.0 bilan ishlash (WeDo-mos modellar uchun)", steps: [
            "Tudao'ning WeDo 2.0 protokolini qo'llab-quvvatlovchi to'plamlarida Smart Controllerni kompyuterdagi **Scratch Desktop** (yoki **Scratch Link** yoqilgan brauzer) ga ulash mumkin.",
            " Planshetdagi Tudao ilovasini to'liq yoping (bir vaqtda ikki qurilmaga ulanmaydi).",
            "Scratch 3.0 pastki chap burchagidagi **«Kengaytma qo'shish»** tugmasidan `LEGO Education WeDo 2.0` bo'limini tanlang va Controllerni yoqib bog'lang."
          ]
        }
      ]
    },
    {
      id: "bloklar", icon: "🧱", title: "Dastur bloklari",
      parts: [
        {
          k: "blocks", h: "Asosiy Tudao (TDprogram / Scratch) bloklari", rows: [
            { b: "y:▶ Boshlash (Start)", d: "Dastur ishga tushganda zanjirni birinchi bo'lib boshlab beradi." },
            { b: "g:Motor M1 ↻ tezlik (1..10)", d: "Tanlangan motorni ko'rsatilgan yo'nalish va quvvatda aylantiradi." },
            { b: "g:Motor M1 ↻ ... soniya", d: "Motorni belgilangan soniya (masalan `2.5 s`) aylantirib, so'ng avtomatik to'xtatadi." },
            { b: "g:■ Motorni to'xtatish", d: "Tanlangan yoki barcha motorlarni darhol to'xtatadi." },
            { b: "o:⏳ Kutish ... soniya", d: "Keyingi buyruqqa o'tishdan oldin dasturni ko'rsatilgan vaqt ushlab turadi." },
            { b: "o:🔁 Takrorlash N marta / Doimo", d: "Ichidagi bloklarni `N` marta yoki dastur to'xtatilguncha qayta-qayta bajaradi." },
            { b: "o:❓ Agar ... bo'lsa / aks holda", d: "Datchik shartini tekshiradi: rost bo'lsa birinchi bo'limni, aks holda ikkinchi bo'limni bajaradi." },
            { b: "s:👀 IQ / Chiziq datchigi sharti", d: "Oldinda to'siq borligini yoki pol ostida qora chiziq ko'ringanini tekshiradi." },
            { b: "r:🔊 Tovush / Ohang chalish", d: "Ogohlantirish signali, hayvon ovozi yoki musiqiy nota chiqaradi." }
          ]
        }
      ]
    },
    {
      id: "muammolar", icon: "🛠", title: "Muammo va Yechim",
      parts: [
        {
          k: "faq", h: "Darsda eng ko'p uchraydigan holatlar", items: [
            {
              q: "Smart Controller ilovada ko'rinmayapti yoki Bluetooth ulanmayapti",
              a: [
                "Android planshetda Bluetooth bilan birga **Location (GPS)** ham yoniq ekanini va ilovaga ruxsat berilganini tekshiring.",
                "Controller boshqa qo'shni guruh planshetiga ulanib qolmaganini ko'ring (chirog'i miltillamay doimiy yonib turgan bo'lsa — u allaqachon band!).",
                "Batareyalar kuchsizlangan bo'lsa Bluetooth birinchi bo'lib uziladi — yangi AA batareya qo'yib tekshiring."
              ]
            },
            {
              q: "Motor ovoz chiqaryapti, lekin mashina yoki mexanizm yurmayapti",
              a: [
                "Vtulka (`bushing`) to'singa juda qattiq qisilib qolgan — yarim millimetr bo'shating.",
                "Tishli g'ildiraklar bir-biriga haddan ziyod qadalgan yoki aksincha tishlari bir-biriga yetmayapti.",
                "G'ildirak silliq yumaloq shtiftga o'rnatilgan bo'lishi mumkin — harakat uzatish uchun albatta **xochsimon o'q (`axle`)** ishlatilishi kerak."
              ]
            },
            {
              q: "Chiziq bo'ylab yuruvchi robot qora tasmadan chiqib ketyapti",
              a: [
                "Chiziq datchigi poldan juda balandda — uni poldan `5–8 mm` masofagacha tushiring.",
                "Tezlik juda katta — motor quvvatini `3` yoki `4` ga pasaytiring.",
                "Datchik g'ildiraklar o'qidan oldinda (mashina burnida) turishi kerak."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "cheklist", icon: "✅", title: "Mentor chek-listi",
      parts: [
        {
          k: "check", id: "tudao-prep", h: "2-sinf Tudao darsi oldidan tayyorgarlik", list: [
            "Barcha Smart Controller batareyalari to'la va yoqib ko'rildi",
            "Qutilar va Controllerlar raqamlangan (1-guruh → Tudao-1)",
            "Planshetlarda TDprogram / Makerzoid ilovasi ochilib, 3D chizmalar yuklangan",
            "Har qutida detal ajratgich (separator) va motor/datchik kabellari butun",
            "Dars yakunida detallarni saralab yig'ishtirish uchun oxirgi 5 daqiqa ajratildi"
          ]
        }
      ]
    }
  ]
};
