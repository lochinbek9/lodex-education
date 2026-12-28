// «Arduino va Elektronika asoslari» darslarining «Tushunmadim» izohlari (tuzilishi — robot.js boshida).
// Stol xabarlari so'zma-so'z keltiriladi: matn lessons/arduino yoki arduino/stol.js da o'zgarsa, shu yer ham yangilanadi
export default {
  a1: {
    oddiy: `Suv bog'langan shlangni tasavvur qiling:

- **kuchlanish** — jo'mrakdagi bosim;
- **tok** — shlangdan bir soniyada oqib o'tgan suv;
- **qarshilik** — shlangni qisib turgan barmog'ingiz.

Bosim ortsa, suv ko'payadi. Qattiqroq qissangiz, kamayadi. Om qonuni shu ikki gapni bitta bo'lishga aylantiradi: **I = U / R**.

LED — nozik gul: unga ozgina suv kerak, kuchli oqim sindirib qo'yadi. Rezistor — oqimni qisib turadigan barmoq. Hisobda 5 V emas, 3 V olinadi, chunki 2 V LED ning o'zida qoladi, rezistorga qolgani 3 V.

Breadboard'da esa bitta ustundagi 5 teshik — ichidan bitta simga ulangan. Bir ustunga qo'yilgan ikki oyoq shu zahoti ulangan bo'ladi.`,
    xato: [
      ["Kuchlanish va tok bitta narsa deb o'ylanadi", "Kuchlanish — bosim, tok — oqim. Jo'mrak yopiq bo'lsa, bosim bor, oqim yo'q. Uzilgan zanjirda ham shunday."],
      ["«Rezistor LED dan oldin turishi shart»", "Yo'q. Ketma-ket zanjirda tok hamma joyda bir xil, shuning uchun rezistor LED ning qaysi tomonida tursa ham tokni bir xil cheklaydi."],
      ["Hisobda mA amperga aylantirilmaydi: 3 / 15 = 0,2 Ω", "Formula amperda ishlaydi: 15 mA = 0,015 A. 3 / 0,015 = 200 Ω."],
    ],
  },
  d1: {
    oddiy: `Tok — aylana yo'lda yuguradigan poyezd. U 5V dan chiqib, GND ga **qaytib kelishi** shart. Yo'lning bitta joyi uzilsa, poyezd umuman yurmaydi, LED ham yonmaydi.

Barmog'ingizni 5V ga qo'ying va yo'lni kuzating: sim → ustun → rezistor → ustun → LED ning uzun oyog'i → kalta oyog'i → sim → GND. Har o'tishda so'rang: «keyingi oyoq **shu ustundami**?» Yo'q bo'lsa, uzilgan joyni topdingiz.

Bir qismning ikki oyog'i esa **har xil** ustunda bo'lishi kerak. Aks holda poyezd uning ichidan o'tmay, yonidan ketadi.`,
    xato: [
      ["«LED kuydi: tok juda katta. Zanjirda rezistor bormi?»", "Rezistor yo'q yoki uning ikki oyog'i bitta ustunda, tok uni chetlab o'tyapti."],
      ["«Qizil LED teskari qo'yilgan: uzun oyog'i (+) manba tomonda bo'lishi kerak»", "LED ni tanlab, «Oyoqlarini almashtirish» tugmasini bosing. Simlarga tegish shart emas."],
      ["«Qizil LED ning minus oyog'i GND gacha yetib bormagan»", "Kalta oyoq turgan ustundan GND ga sim yo'q yoki sim qo'shni ustunga tushgan. Ustun raqamlarini solishtiring."],
      ["«Qisqa tutashuv: 5V va GND orasida qarshilik yo'q. Plata himoyalanib o'chdi, ortiqcha simni toping»", "5V va GND simlari bir ustunda yoki bitta yo'lakda uchrashgan. Birini boshqa joyga ko'chiring."],
    ],
  },
  a4: {
    oddiy: `Maktab kunini eslang. Ertalab **bir marta** qo'ng'iroq bo'ladi, sinf ochiladi, doska artiladi — bu \`setup\`. Keyin dars, tanaffus, dars, tanaffus… qaytarilaveradi — bu \`loop\`. Farqi shuki, Arduino'da «kun» elektr o'chguncha tugamaydi.

**Pin** — ikki tomonlama eshik. \`pinMode\` u qaysi tomonga ochilishini aytadi: \`OUTPUT\` — biz tashqariga buyruq beramiz, \`INPUT\` — tashqaridan xabar olamiz.

Tugmaning «teskari» ishlashi ham sodda. \`INPUT_PULLUP\` pinni prujina kabi doim yuqoriga (HIGH) tortib turadi. Tugma bosilganda uni GND ga — pastga (LOW) bosib qo'yasiz. Qo'yib yuborsangiz, prujina yana yuqoriga ko'taradi.`,
    xato: [
      ["«setup ham takrorlanadi»", "Yo'q, u plata yonganda bir marta bajariladi. Takrorlanishi kerak bo'lgan hamma narsa `loop` ichida bo'ladi."],
      ["`=` va `==` adashtiriladi", "`=` qiymat beradi, `==` solishtiradi. `if (x = 5)` xato bermasligi mumkin, lekin shart doim rost bo'ladi."],
      ["«INPUT_PULLUP da bosilgan tugma HIGH beradi»", "Aksincha, LOW beradi: bosilganda pin GND ga ulanadi."],
    ],
  },
  d2: {
    oddiy: `Xona chirog'ini shunday o'yin bilan boshqaring: **yoq** — birgacha sana — **o'chir** — yarimgacha sana — yana boshidan. To'rtta ish, ikkitasi — kutish.

Kutishning birortasi tushib qolsa, ikki buyruq orasida vaqt qolmaydi. Masalan, o'chirib, shu zahoti yana yoqsangiz, chetdan qaragan odam chiroq o'chganini sezmaydi ham.

\`delay\` ichidagi son — **millisekund**, ya'ni soniyaning mingdan biri. 1000 — bir soniya, 500 — yarim soniya.`,
    xato: [
      ["«LED yondi, lekin o'chmayapti (yoki o'chgani sezilmayapti)»", "LOW dan keyin kutish yo'q. `loop` darhol boshidan boshlanib, LED ni yana yoqadi. Oxiriga `delay(500)` qo'ying."],
      ["«LED bir marta yonib o'chdi, takrorlanmadi. Buyruqlar loop ichidami?»", "Hamma buyruq `setup` ichida. U yerda faqat pinMode qolsin."],
      ["«Qizil LED yonmadi: 8-pin uchun pinMode( … , OUTPUT) yozilmagan»", "`setup` ichida pin rejimi aytilmagan. `pinMode(8, OUTPUT);` qo'shing."],
      ["«2-qator: qator oxirida ; yetishmayapti («)» dan keyin)»", "C++ da buyruq nuqtali vergul bilan tugaydi. Xabar aytgan qator oxiriga `;` qo'ying."],
    ],
  },
  d3: {
    oddiy: `Uch aktyor navbat bilan sahnaga chiqadi. Rejissyorning qoidasi bitta: **oldingisi sahnadan tushmaguncha, keyingisi chiqmaydi**. Dasturda «sahnaga chiqish» — HIGH, «tushish» — LOW.

Har chiroq uchun uch qator: yoq, kut, **o'chir**. Birinchi chiroqni yozib, uni ikki marta nusxalang va faqat pin raqami bilan vaqtni almashtiring.

Sxemada ham nusxalash ishlaydi: tayyor qizil chiroqqa qarang. Sariq va yashil uchun ham xuddi shu yo'l: o'z pini → o'z rezistori → LED → umumiy − yo'lak.`,
    xato: [
      ["«Qizil va yashil bir paytda yondi. Keyingisini yoqishdan oldin oldingisini o'chiring»", "Qizilning LOW buyrug'i yo'q yoki yashilning HIGH buyrug'idan keyin turibdi."],
      ["«Yashil LED yonmadi: 10-pin uchun pinMode( … , OUTPUT) yozilmagan»", "`setup` ichida uchta pinMode bo'lishi kerak, bittasi qolib ketgan."],
      ["«Qizildan keyin yashil kerak edi, sariq chiqdi»", "Navbat: qizil, yashil, sariq. Bloklar tartibini yoki qaysi pin qaysi rangga ulanganini tekshiring."],
      ["«Sariq LED ning minus oyog'i GND gacha yetib bormagan»", "Sariqning kalta oyog'idan − yo'lakka sim torting."],
    ],
  },
  d4: {
    oddiy: `Pinni eshikdagi yengil bayroqcha deb oling. Uni hech narsa ushlamasa, shamolda goh u yoqqa, goh bu yoqqa qimirlaydi — bu «havoda qolgan pin». \`INPUT_PULLUP\` bayroqchaga kuchsiz prujina ulab, uni doim yuqorida (HIGH) ushlaydi. Tugma esa — uni pastga (LOW) tortadigan qo'l.

Demak, dastur savoli shunday: «bayroqcha **pastdami**?» — ha bo'lsa, tugma bosilgan, LED yonadi.

Tugmaning to'rt oyog'i sizni chalg'itmasin: aslida ikkita sim uchi bor, har biri ikki oyoqqa chiqarilgan. Simlarni chap va o'ng ustunga ulang.`,
    xato: [
      ["«Teskari ishlayapti: bosilmaganda yonadi, bosilganda o'chadi. Bosilgan tugma LOW beradi»", "Shartda HIGH yozilgan. Uni LOW ga almashtiring yoki ikki tarmoqning ichini almashtiring."],
      ["«2-pin havoda qolgan: u hech narsaga ulanmagan paytda qiymati tasodifiy. INPUT_PULLUP yozing yoki simni tekshiring»", "Pin rejimi oddiy INPUT yoki umuman yozilmagan. `pinMode(2, INPUT_PULLUP);` kerak."],
      ["«Tugma qo'yib yuborilganda ham LED yonib turibdi»", "O'chirish buyrug'i yo'q («aks holda» bo'sh) yoki ikkala sim tugmaning bitta ustunida: ular doim ulangan, pin esa doim LOW ko'radi."],
    ],
  },
  d5: {
    oddiy: `Uchta qo'l fonari bor: qizil, yashil, ko'k. Hammasini oq devorning bitta joyiga tuting. Ikkitasi birga yonsa, ranglari qo'shiladi: qizil + yashil = sariq. Uchalasi — oq.

Pin buyruqni **eslab qoladi**: HIGH desangiz, LOW demaguningizcha yonib turadi. Shuning uchun har qadamda ikkita savol bering: «nima yonishi kerak?» va «nima **o'chishi** kerak?»

| Qadam | R | G | B |
| --- | --- | --- | --- |
| qizil | yoq | o'chir | o'chir |
| sariq | yoq | yoq | o'chir |
| binafsha | yoq | o'chir | yoq |

Boshida har qadamda uchala pinni ham yozing, ortiqchasini keyin olib tashlaysiz.`,
    xato: [
      ["«Sariqdan keyin binafsha kerak edi, oq chiqdi»", "Binafshaga o'tganda yashil o'chirilmagan. Ko'kni yoqishdan oldin yashilga LOW bering."],
      ["«RGB LED kuydi: tok juda katta. Zanjirda rezistor bormi?»", "Rangli oyoqlardan biri pinga rezistorsiz ulangan. Rezistor uchta bo'lishi kerak, umumiy minusdagi bittasi yetmaydi."],
      ["«RGB LED ning ko'k rangining plus oyog'i hech bir pingacha yetib bormagan»", "Ko'k (B) oyog'idan boshlab yo'lni kuzating: oyoq → rezistor → sim → pin."],
    ],
  },
  d6: {
    oddiy: `Pianinochiga «do ni bos, keyin re ni bos» desangiz, u birinchi notani tutib turishi kerakligini o'zi biladi. Arduino bilmaydi. \`tone\` — faqat **klavishni bosish**. Bosdi-yu, shu zahoti keyingi qatorga o'tib ketdi. Notani eshittirish uchun unga «endi kut» deyish kerak — bu \`delay\`.

Shuning uchun har nota ikki qatordan iborat: \`tone(6, 660, 300);\` va \`delay(300);\`. Ikki son bir xil: qancha chalinsa, shuncha kutiladi.

Butun ohang «agar tugma bosilgan bo'lsa» shartining **ichida** turadi. Tashqarida qolsa, buzzer o'z-o'zidan chalaveradi.`,
    xato: [
      ["«Birinchi nota 660 Hz bo'lishi kerak, 520 Hz 500 ms chalindi»", "Ikki `tone` orasida `delay` yo'q: ikkinchi nota birinchisini darhol almashtirgan."],
      ["«Ikki nota orasida 300 ms jimlik bor»", "Birinchi notadan keyingi kutish uning davomiyligidan uzun. 300 ms nota uchun 300 ms kuting."],
      ["«Tugma bosilmaganda ham tovush chiqdi»", "Tovush buyruqlari shart ichida emas, shart belgisi teskari yoki tugma pini INPUT_PULLUP qilinmagan."],
      ["«Tugma bosildi, lekin buzzer jim. Buzzer simlari va tugma pinini tekshiring»", "Sxemadagi pin raqami dasturdagi bilan bir xilmi? Buzzerning ikkinchi oyog'i GND ga ulanganmi?"],
    ],
  },
  a7: {
    oddiy: `**Raqamli** — oddiy kalit: yoniq yoki o'chiq. **Analog** — suv jo'mragi: ozgina, yarim, to'liq ochish mumkin.

- \`analogRead\` — jo'mrak qancha ochilganini **o'lchash**. Javob 0 dan 1023 gacha.
- \`analogWrite\` — jo'mrakni o'zimiz **ochish**. Buyruq 0 dan 255 gacha.

Ikki shkala har xil, xuddi santimetr va dyuym kabi. \`map\` birini ikkinchisiga o'tkazadi.

**HC-SR04** — tog'da qichqirib, aks-sadoni kutish. Qichqirdingiz, 2 soniyadan keyin javob keldi. Tovush toqqacha bordi **va qaytdi**, demak borishga 1 soniya ketgan. Formuladagi «/ 2» shundan.`,
    xato: [
      ["`analogWrite(9, 1023)` eng yorqin holat deb o'ylanadi", "`analogWrite` faqat 0–255 oladi. 255 — to'liq yorqin, undan kattasi noto'g'ri natija beradi."],
      ["«PWM pinda 2,5 V chiqadi»", "Pin faqat 0 V yoki 5 V beradi, lekin juda tez almashadi. 2,5 V — o'rtacha qiymat."],
      ["TRIG va ECHO almashtirib yuboriladi", "TRIG — biz buyruq beramiz (OUTPUT), ECHO — sensor javob beradi (INPUT)."],
    ],
  },
  d7: {
    oddiy: `Uzun sim ustida yuradigan barmoqni tasavvur qiling. Simning bir uchi 5V, ikkinchi uchi GND. Barmoq 5V ga yaqinlashsa, kattaroq kuchlanish, GND ga yaqinlashsa, kichikroq kuchlanish «sezadi». Potensiometrning o'rta oyog'i — o'sha barmoq, murvat esa uni suradi.

Dasturda \`delay(1000)\` o'rniga \`delay(analogRead(A0))\` yozsak, kutish vaqti endi qotib qolgan son emas: har safar **shu lahzadagi** murvat holati. \`analogRead\` ni son o'rniga qo'yiladigan savol deb o'qing: «hozir necha?»`,
    xato: [
      ["«Potensiometrning o'rta oyog'i analog pinga (A0–A5) ulanmagan»", "A0 ga chetki oyoq ulangan yoki sim boshqa ustunda. O'rtadagi ustundan torting."],
      ["«Potensiometrning ikki chetki oyog'i 5V va GND ga ulanishi kerak»", "Chetki oyoqlardan biri ulanmagan. Bittasi 5V ga, ikkinchisi − yo'lakka."],
      ["«Potensiometr burildi, miltillash tezligi esa o'zgarmadi»", "`delay` ichida oddiy son qolgan yoki qiymat `setup` da bir marta o'qilgan. Uni `loop` ichida o'qing."],
      ["«Yonish ham, o'chish ham analogRead qiymatiga teng bo'lsin»", "Ikki kutishdan bittasida oddiy son turibdi. Ikkalasiga ham A0 qiymatini qo'ying."],
    ],
  },
  d8: {
    oddiy: `Serial Monitor — robotning kundaligi. Dastur ichida nima bo'layotganini ko'rmaysiz, lekin undan «ko'rganingni yozib bor» deb so'rashingiz mumkin.

Qo'shtirnoq farqini shunday eslab qoling. O'qituvchi doskaga **«ismingiz»** deb yozing desa, i-s-m-i-n-g-i-z harflarini yozasiz. **Ismingizni** yozing desa, «Aziza» deb yozasiz.

- \`Serial.println("analogRead(A0)")\` — harflarning o'zi chiqadi.
- \`Serial.println(analogRead(A0))\` — o'lchangan son chiqadi.

\`ln\` — «line», qator: yozib bo'lgach, yangi qatorga o'tadi.`,
    xato: [
      ["«Serial Monitor bo'sh: dastur hech narsa yozmadi. Serial.print ishlashi uchun setup ichida Serial.begin(9600); kerak»", "Kundalik ochilmagan. `setup` ichiga `Serial.begin(9600);` qo'shing."],
      ["«Qiymatlar bitta qatorga ketma-ket yozilyapti: println yoki «va yangi qator» kerak»", "`print` qatorda qoladi. Sondan keyin yangi qator uchun `println` ishlating."],
      ["«Qatorlar orasi 0,05 soniya, 0,5 soniya kerak»", "`loop` oxiridagi kutish 50. Yarim soniya — 500 ms."],
    ],
  },
  d9: {
    oddiy: `Chiroq tugmasini juda tez bosib o'ynayapsiz: yarim soniya yoniq, yarim soniya o'chiq. Endi ming barobar tezroq qiling — ko'z miltillashni ko'rmaydi, faqat «xiraroq» deydi. Yoniq vaqti ko'paysa, yorqinroq. **PWM** aynan shu.

\`map\` ni ikki chizg'ich deb oling: birida 0 dan 1023 gacha, ikkinchisida 0 dan 255 gacha belgi bor, uzunligi bir xil. Birinchi chizg'ichda o'rtani ko'rsatsangiz, ikkinchisida ham o'rta chiqadi: 512 → 127.

Yo'l bitta zanjir: **o'qi → o'tkaz → yoz**. Hech qanday kutish kerak emas.`,
    xato: [
      ["«8-pinda PWM yo'q: analogWrite faqat ~ belgili 3, 5, 6, 9, 10, 11-pinlarda ishlaydi»", "Simni 8-pindan olib, 9-pinga torting va dasturda ham 9 yozing."],
      ["«Murvat o'rtada, LED esa to'liq yoniq. analogWrite 0–255 oladi, analogRead esa 1023 gacha beradi: oraliqni o'tkazish kerak»", "`map` ishlatilmagan yoki PWM o'rniga oddiy HIGH/LOW bilan solishtirilgan."],
      ["«Eng yorqin holat 71%: to'liq (255) bo'lishi kerak»", "`map` ning oxirgi soni 255 emas. To'liq ko'rinishi: `map(qiymat, 0, 1023, 0, 255)`."],
    ],
  },
  d10: {
    oddiy: `Ikki kishi bitta kosadagi 5 ta konfetni bo'lib oladi: kim «kattaroq» bo'lsa, ko'pini oladi. Bu yerda konfet — volt, ikki kishi — fotorezistor va 10 kΩ rezistor.

- Yorug'da fotorezistor «kichik»: oz oladi, 10 kΩ ga ko'p qoladi. A0 aynan 10 kΩ dagi kuchlanishni o'lchaydi — son **katta**.
- Qorong'ida fotorezistor «ulkan»: deyarli hammasini oladi, A0 da son **kichik**.

Rezistor nega kerak? Usiz bo'lishadigan ikkinchi odam yo'q: A0 doim bir xil sonni ko'radi.

Chegarani esa ko'zingiz bilan toping: yorug'dagi va qorong'idagi sonni yozib oling, o'rtasini tanlang.`,
    xato: [
      ["«Teskari ishlayapti: yorug'da yonadi, qorong'ida o'chadi. Shart belgisini almashtiring»", "Yorug'da son katta. Chiroq son chegaradan **kichik** bo'lganda yonishi kerak. Fotorezistor va rezistor o'rni almashgan bo'lsa ham shu xabar chiqadi."],
      ["«Yorug'lik o'zgarsa ham pin kuchlanishi o'zgarmayapti: fotorezistor va 10 kΩ rezistor 5V bilan GND orasida ketma-ket turishi, pin esa ularning o'rtasiga ulanishi kerak»", "10 kΩ rezistor yo'q yoki A0 simi ikki qism uchrashgan ustunda emas."],
      ["«Yorug'da ham LED yonib turibdi: chegara juda baland yoki shart noto'g'ri»", "Chegara yorug'dagi sondan ham katta. Serial Monitordagi ikki sonning o'rtasini oling."],
    ],
  },
  d11: {
    oddiy: `Quduqqa tosh tashlab, ovozini kutgan odam vaqtga qarab chuqurlikni biladi. Sensor ham vaqt o'lchaydi, faqat tosh o'rniga ovozi bor.

To'rt oyoq — to'rt vazifa: **VCC** va **GND** ovqatlantiradi, **TRIG** — «boshla!» degan qo'ng'iroq (Arduino bosadi), **ECHO** — javob (sensor beradi).

1000 mikrosekund × 0,034 = 34 sm. Lekin tovush bu yo'lni borib **va qaytib** bosgan. To'siqqacha yarmi — 17 sm.

\`loop\` uch ish qiladi: o'lcha va saqla → yoz → solishtir. Bitta o'lchovni o'zgaruvchiga saqlasangiz, ekrandagi son bilan LED hech qachon «bahslashmaydi».`,
    xato: [
      ["«To'siq 60 sm da, dastur esa 120 yozdi»", "Natija aynan ikki barobar katta: 2 ga bo'lish unutilgan."],
      ["«Masofa sensori quvvat olmayapti: VCC 5V ga, GND esa GND ga ulanadi»", "Ikki quvvat simidan biri yo'q yoki qo'shni ustunga tushgan."],
      ["«TRIG 9-pinga ulangan, dastur esa bu pinga signal bermayapti»", "Dasturdagi TRIG raqami boshqa yoki TRIG bilan ECHO almashgan."],
      ["«Qatorlar juda tez chiqyapti: loop oxirida 200 ms kuting»", "`loop` oxirida kutish yo'q. `delay(200);` qo'shing."],
    ],
  },
  d12: {
    oddiy: `Sharsharadagi to'siqlarni tasavvur qiling: suv yuqoridan tushadi va **birinchi ochiq eshikdan** chiqib ketadi, pastdagilarga yetib bormaydi. \`if … else if\` zanjirida qiymat ham shunday.

Shuning uchun eng tor eshik yuqorida turadi: avval «10 dan kichikmi?», keyin «20 dan kichikmi?», keyin «50 dan kichikmi?». Teskari qo'ysangiz, 5 sm ham birinchi eshikdan — «50 dan kichik»dan — chiqib ketadi.

Signal tezligi pauzaga bog'liq: tovushlar orasi 500 ms bo'lsa, sekundiga 2 marta, 200 ms bo'lsa, 5 marta. Uzluksiz tovush esa o'zi to'xtamaydi, uzoq tarmoqda \`noTone\` kerak.`,
    xato: [
      ["«To'siq uzoqlashdi, tovush esa to'xtamadi: noTone kerak»", "Eng oxirgi «aks holda» bo'sh. Unga `noTone(6);` yozing."],
      ["«To'siq 14 sm da: sekundiga 1,8 marta signal, taxminan 5 marta kerak»", "Shartlar teskari tartibda: 14 birinchi «50 dan kichik» shartiga tushib qolgan. Eng kichik sondan boshlang."],
      ["«To'siq 35 sm da: sekundiga 4,9 marta signal, taxminan 2 marta kerak»", "Bu tarmoqdagi kutish juda qisqa. Sekundiga 2 marta uchun 500 ms."],
      ["«Buzzer butunlay jim. Uning simlari va dasturdagi pin raqamini tekshiring»", "Buzzer boshqa pinga ulangan yoki uning minusi GND ga yetmagan."],
    ],
  },
  a10: {
    oddiy: `Direktor o'zi yuk tashimaydi: u yuk mashinasi haydovchisiga «oldinga» deb qo'l ishorasi qiladi. Arduino — direktor, **L298N** — haydovchi, batareya — yoqilg'i, motor — g'ildirak. Ishora uchun ozgina kuch yetadi, yukni esa mashina tortadi.

**Umumiy GND** — ikkalasi bir xil «nol»dan sanashi. Biri dengiz sathidan, ikkinchisi tog' cho'qqisidan o'lchasa, «5 metr yuqori» degan gap ikkisi uchun ikki xil joy. GND lar ulanmasa, drayver Arduino'ning «5 volt»ini tushunmaydi.

**Servo** esa boshqacha: unga tezlik emas, **manzil** aytiladi — «90 gradusga bor». U borib, o'sha yerda ushlab turadi.`,
    xato: [
      ["Motor to'g'ridan-to'g'ri pinga ulanadi", "Pin eng ko'pi 20–40 mA beradi, motor esa yuzlab milliamper so'raydi. Pin kuyadi. Orada drayver bo'lishi shart."],
      ["Batareya minusi Arduino bilan ulanmaydi", "Dastur to'g'ri bo'lsa ham motorlar yurmaydi yoki tasodifiy qimirlaydi. Batareya, L298N va Arduino GND lari bitta nuqtada birlashadi."],
      ["`tank(-180, 180)` orqaga yurish deb o'ylanadi", "Chap g'ildirak orqaga, o'ng g'ildirak oldinga: robot joyida chapga buriladi. Orqaga yurish — `tank(-180, -180)`."],
    ],
  },
  d13: {
    oddiy: `Oddiy motorga «yugur» deyiladi, servoga esa «**falon joyga bor va turib tur**». Shuning uchun unga tezlik emas, burchak beriladi: 0 — yopiq, 90 — ochiq.

\`write(90)\` — aytilgan so'z, bajarilgan ish emas. Servo yetib borishi uchun vaqt kerak, dastur esa kutmay keyingi qatorga o'tadi. 3 soniya ochiq turishi uchun ham \`delay(3000)\` ni o'zingiz yozasiz.

Kutubxona bilan ishlash har doim to'rt qadam: ulash (\`#include\`) → nom berish (\`Servo darvoza;\`) → pinini aytish (\`attach\`) → burish (\`write\`). Bittasi tushib qolsa, qolgani ishlamaydi.`,
    xato: [
      ["«Tugma bosilmagan, shlagbaum esa 90° da: boshida 0° bo'lishi kerak»", "`attach` dan keyin servo 90° ga o'tadi. `setup` ichida darhol `write(0)` yozing."],
      ["«2-qator: Servo ishlashi uchun dastur tepasida #include <Servo.h> kerak»", "Kutubxona ulanmagan. Uni dasturning eng birinchi qatoriga yozing."],
      ["«Servo 3-pinga ulangan, dasturda esa attach(3) yo'q»", "`setup` ichiga `darvoza.attach(3);` qo'shing. Raqam sxemadagi pin bilan bir xil bo'lsin."],
      ["«Shlagbaum erta yopildi: 2,7 soniyadan keyin 0° da, 3 soniya ochiq turishi kerak»", "90 va 0 orasidagi kutish qisqa. 3 soniya — 3000 ms."],
    ],
  },
  d14: {
    oddiy: `Har motorning uchta boshqaruv simi bor. Ularni mashina bilan solishtiring: **IN1 va IN2** — uzatma dastagi (oldinga yoki orqaga), **ENA** — gaz pedali (qancha tez).

Dastak «oldinga»da, gaz bosilmagan bo'lsa, mashina turadi. Gaz bosilgan, dastak neytralda bo'lsa ham turadi. Shuning uchun uchala sim ham kerak.

\`tank(chap, ong)\` bularning hammasini ikki songa yig'adi: ishorasi — yo'nalish, kattaligi — gaz. \`tank(180, 180)\` oldinga, \`tank(-180, -180)\` orqaga. 60 dan past gaz esa motorni joyidan qo'zg'ata olmaydi.`,
    xato: [
      ["«L298N ning GND oyog'i Arduino GND siga ulanmagan: umumiy minussiz drayver signallarni sezmaydi»", "Drayverning GND ustunidan − yo'lakka sim torting."],
      ["«L298N ning ENA oyog'i ulanmagan»", "Gaz pedali yo'q. ENA ni 5-pinga ulang."],
      ["«Motorlar qo'zg'almadi: tezlik 60 dan katta bo'lsin (masalan, 180)»", "Qiymat juda kichik, motor ishqalanishni yengolmaydi. 170–180 bering."],
      ["«To'xtashdan keyin orqaga yurish kerak edi, burilish chiqdi»", "Ikki qiymatdan faqat bittasi manfiy. Orqaga yurishda ikkalasi ham manfiy bo'ladi."],
    ],
  },
  d15: {
    oddiy: `Ko'zingizni yumib yuryapsiz va vaqti-vaqti bilan ochib qaraysiz. Har soniyada bir qarasangiz, orada devorga urilasiz. Sekundiga yigirma marta qarasangiz, deyarli ko'zi ochiqdek yurasiz.

\`delay\` — ko'z yumilgan vaqt, **chegara** — devorni ko'rgach, to'xtashga qoladigan joy. Ikkalasi birga ishlaydi: ko'z uzoqroq yumilsa, chegara kattaroq bo'lishi kerak.

Dastur bitta savoldan iborat: «oldinda yaqin narsa bormi?» Bor — ozgina buril va **yana so'ra**. Yo'q — yur va yana so'ra. Yo'lni oldindan hisoblash shart emas.`,
    xato: [
      ["«Robot 6,3 soniya o'tganda urildi. Chegarani kattaroq qiling yoki tez-tez o'lchang»", "`loop` oxiridagi kutishni 30–50 ms ga tushiring, chegarani 25 atrofida oling."],
      ["«Robot faqat joyida aylanyapti: yo'l ochiq bo'lsa, oldinga yursin»", "«Aks holda» tarmog'ida ham burilish turibdi, chegara haddan tashqari katta yoki belgi teskari."],
      ["«Robot joyidan qo'zg'almadi»", "`tank` chaqirilmagan yoki tezlik 60 dan kichik."],
      ["«TRIG 9-pinga ulangan, dastur esa bu pinga signal bermayapti»", "Masofa umuman o'lchanmayapti yoki dasturda boshqa pin yozilgan. TRIG — 9, ECHO — 10."],
    ],
  },
  d16: {
    oddiy: `Oshxonada to'rt xil taom pishirayotgan odam hammasini bitta qozonga solmaydi. Har birini alohida tayyorlaydi, tatib ko'radi, keyin dasturxonga birga qo'yadi. Loyiha ham shunday: tugma, motor, sensor, signal — har biri alohida ishlagach, birlashtiriladi.

Dasturda faqat ikki yangi joy bor, qolgani oldingi darsniki:

- **\`setup\` oxirida** — tugmani kutish. \`while\` bosilmaguncha dasturni shu yerda ushlab turadi, bosilgach qo'yib yuboradi.
- **To'siq tarmog'ining boshida** — signal. Ochiq yo'l tarmog'ida u bo'lmasligi kerak.

Ishlamasa, oxirgi qo'shgan qismingizni olib tashlab ko'ring: xato o'sha yerda.`,
    xato: [
      ["«Robot tugma bosilmasdan yurib ketdi»", "Kutish sikli yo'q, sharti teskari yoki 2-pin INPUT_PULLUP qilinmagan. Kutish tugma **HIGH** (bosilmagan) ekan davom etadi."],
      ["«Robot to'g'ri yurdi, lekin buzzer signal bermadi»", "To'siq tarmog'ida `tone` yo'q yoki buzzer sxemada boshqa pinda."],
      ["«Yo'l ochiq (63 sm), signal esa chalindi»", "`tone` shartdan tashqarida yoki «aks holda» ichida. Uni to'siq tarmog'iga ko'chiring."],
      ["«ENA 5-pinga ulangan, dastur esa bu pinni boshqarmayapti»", "Dasturda `tank` chaqirilmagan yoki pin raqamlari almashgan."],
    ],
  },
};
