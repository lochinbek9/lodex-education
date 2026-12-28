// 3-modul: jadval va rasm. Tuzilish izohi word.js boshida
import { every, hasText, linked, noDoubleSpaces, noText, page, picture, caption, table } from '../../lessons/word/checks.js';
import { doc, p, st, tbl } from './hujjat.js';

const jihoz = tbl([
  ['Ofis jihozlari, 2027-yil 1-chorak', '', '', ''],
  ['Nomi', 'Soni', "Narxi, so'm", "Jami, so'm"],
  ['Stol', '6', '900 000', '5 400 000'],
  ['Stul', '12', '350 000', '4 200 000'],
  ['Monitor', '4', '2 100 000', '8 400 000'],
]);
const xizmat = tbl([
  ['Xizmatlar narxi, 2027-yil yanvar', '', ''],
  ['Xizmat', 'Muddati', "Narxi, so'm"],
  ["Hujjat tarjimasi, 1 bet", '1 kun', '60 000'],
  ["Notarial tasdiq bilan tarjima, 1 bet", '2 kun', '140 000'],
  ["Taqdimot dizayni, 10 slayd", '3 kun', '450 000'],
]);
const tatil = tbl([
  ['№', 'F.I.Sh.', 'Lavozimi', 'Boshlanishi', 'Tugashi', 'Kun', "O'rnini bosuvchi"],
  ['1', 'Karimova Nodira', 'Bosh mutaxassis', '01.02.2027', '14.02.2027', '14', 'Aliyev S.'],
  ['2', 'Aliyev Sardor', 'Mutaxassis', '01.03.2027', '21.03.2027', '21', 'Karimova N.'],
  ['3', 'Rahimova Dilnoza', 'Buxgalter', '05.04.2027', '25.04.2027', '21', 'Yusupov B.'],
  ['4', 'Yusupov Bekzod', "Ta'minotchi", '10.05.2027', '24.05.2027', '15', 'Rahimova D.'],
]);
const jadval = tbl([
  ['Vaqti', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'],
  ['09:00', 'Ingliz tili', 'Word', 'Ingliz tili', 'Word', 'Amaliyot'],
  ['11:00', 'Word', 'Ish yuritish', 'Excel', 'Ish yuritish', 'Amaliyot'],
  ['14:00', 'Excel', 'Excel', 'Ish yuritish', 'Ingliz tili', 'Sinov'],
]);
const SITE = 'https://www.example.com', MAIL = 'mailto:info@example.com';

export const WORD_LESSONS = {
  'w3-1': {
    goal: "Jadvalga umumiy sarlavha qo'yasiz, ustun nomlarini ajratasiz, raqamlarni o'ngga tekislab, ustun enini aniq belgilaysiz.",
    body: `Jadvalning vazifasi — solishtirishni osonlashtirish. Bezak shunga xizmat qilsin: ustun nomlari ma'lumotdan ajralib tursin, raqamlar xonasi xonasiga to'g'ri kelsin.

| Qoida | Sababi |
| --- | --- |
| Matnli ustun chapga tekislanadi | Ko'z qator boshini bir joydan topadi |
| Raqamli ustun o'ngga tekislanadi | Birlar birlar, minglar minglar tagida turadi, katta-kichigi darhol ko'rinadi |
| O'lchov birligi ustun nomida yoziladi | «so'm» har katakda takrorlanmaydi |
| Bitta och rang yetadi | Qora-oq chop etilganda ham matn o'qiladi |

Kursor jadvalga kirganda lentada ikki bo'lim chiqadi: «{tableDesign}» — rang va chiziqlar, «{tableTab}» — qator, ustun, birlashtirish va o'lcham.

**Kataklarni belgilash:** birinchi katakdan oxirgisigacha sichqonchani bosib torting. Haqiqiy Word'da butun ustunni belgilash uchun uning yuqori chetiga borib, qora strelka chiqqanda bosiladi.

**Birlashtirishni kam ishlating.** Umumiy sarlavha uchun u mos, lekin ma'lumot qatorlaridagi birlashgan kataklar jadvalni saralash va Excel'ga ko'chirishda xalaqit beradi.`,
    guided: {
      doc: doc(p("Xarid uchun hisob-kitob:"), jihoz, p("Narxlar yetkazib berish bilan birga ko'rsatilgan.")),
      steps: [
        { say: "Birinchi qatordagi to'rtta katakni belgilab, «{tableTab}» bo'limida «{merge}» ni bosing.", cells: [0, 3], target: 'merge', why: "Umumiy sarlavha butun jadval ustida turibdi. Ustunlar soni o'zgarmadi, faqat birinchi qator bitta katak bo'ldi.", check: table({ cols: 4, merged: 'Ofis jihozlari, 2027-yil 1-chorak' }), solve: [['merge']] },
        { say: "Ustun nomlari turgan to'rtta katakni belgilang. «{tableDesign}» bo'limida «{fill}» ni bosib, och kulrangni tanlang.", cells: [1, 4], target: 'fill', why: "Ustun nomlari ma'lumotdan ajraldi. Och rang ustida qora matn chop etilganda ham o'qiladi.", check: table({ headRow: 1, merged: 'Ofis jihozlari, 2027-yil 1-chorak', fillHead: true }), solve: [['fill', '#d9d9d9']] },
        { say: "Shu kataklarni «{bold}» va «{center}» tugmalari bilan rasmiylashtiring.", cells: [1, 4], target: 'bold', why: "Ustun nomi ustun o'rtasida turadi va matndan qalinligi bilan farq qiladi.", check: table({ headRow: 1, merged: 'Ofis jihozlari, 2027-yil 1-chorak', boldHead: true, centerHead: true }), solve: [['bold'], ['center']] },
        { say: "Raqamli uch ustunni belgilang: «6» turgan katakdan «8 400 000» gacha torting. Keyin «{home}» bo'limida «{right}» ni bosing.", cells: [6, 16], target: 'right', why: "Endi 900 000 bilan 2 100 000 ning farqi raqamlarni o'qimasdan ham bilinadi.", check: every(...[1, 2, 3].map(right => table({ headRow: 1, cols: 4, right }))), solve: [['right']] },
        { say: "Kursorni «Stol» katagiga qo'ying. «{tableTab}» bo'limida «{colWidth}» ni bosib, 6 yozing.", at: 'Stol', target: 'colWidth', field: 'colWidth', why: "Birinchi ustun aniq 6 sm bo'ldi. O'lcham butun ustunga tegishli: uzunroq nom ham bitta qatorga sig'adi.", check: table({ headRow: 1, cols: 4, width: [0, 6] }), solve: [['colWidth', { width: 6 }]] },
      ],
    },
    solo: {
      say: "Xizmatlar narxi jadvalini mijozga yuboriladigan ko'rinishga keltiring.",
      doc: doc(p("Hurmatli mijoz! Yanvar oyi uchun narxlar quyidagicha:"), xizmat, p("Narxlar 31-yanvargacha amal qiladi.")),
      items: [
        { say: "Birinchi qator birlashtirilgan, sarlavha butun jadval ustida", target: 'merge', check: table({ cols: 3, merged: 'Xizmatlar narxi, 2027-yil yanvar' }), solve: [{ cells: [0, 2], run: ['merge'] }] },
        { say: "Ustun nomlari qalin va o'rtada", target: 'bold', check: table({ headRow: 1, head: ['Xizmat', 'Muddati', "Narxi, so'm"], boldHead: true, centerHead: true }), solve: [{ cells: [1, 3], run: ['bold'] }, { cells: [1, 3], run: ['center'] }], full: [{ cells: [0, 2], run: ['merge'] }, { cells: [1, 3], run: ['bold'] }, { cells: [1, 3], run: ['center'] }] },
        { say: "Ustun nomlari bo'yalgan (istalgan och rang)", target: 'fill', check: table({ headRow: 1, head: ['Xizmat', 'Muddati', "Narxi, so'm"], fillHead: true }), solve: [{ cells: [1, 3], run: ['fill', '#dae3f3'] }], full: [{ cells: [0, 2], run: ['merge'] }, { cells: [1, 3], run: ['fill', '#dae3f3'] }] },
        { say: "Narxlar ustuni o'ngga tekislangan", target: 'right', check: table({ headRow: 1, cols: 3, right: 2 }), solve: ['60 000', '140 000', '450 000'].map(at => ({ at, run: ['right'] })) },
        { say: "Birinchi ustunning eni 8 sm", target: 'colWidth', field: 'colWidth', check: table({ headRow: 1, cols: 3, width: [0, 8] }), solve: [{ at: 'Hujjat tarjimasi', run: ['colWidth', { width: 8 }] }] },
      ],
    },
  },

  'w3-2': {
    goal: "Hujjatga diagramma qo'yasiz, o'lchamini belgilaysiz, matnli ta'rif yozasiz, rasm va jadvalga raqamli nom berasiz.",
    body: `Ish hujjatidagi rasm matnni bezamaydi, uni isbotlaydi. Shuning uchun uchta narsa bo'lishi kerak: matnda rasmga ishora, rasmning o'zi va tagida **nomi**.

**Nom qanday beriladi.** «{refs}» bo'limida «{caption}» bosiladi. Raqamni Word o'zi qo'yadi. Qabul qilingan tartib:

- rasm nomi — rasm **ostida**: «Rasm 1. Murojaatlar soni oylar bo'yicha»;
- jadval nomi — jadval **ustida**: «Jadval 1. Murojaatlar mavzusi».

Haqiqiy Word'da ro'yxatda «Рисунок» va «Таблица» («Figure», «Table») turadi. «Rasm» va «Jadval» ni bir marta «Создать…» («New Label…») orqali qo'shib qo'yasiz.

**O'lcham.** Rasm burchagidan tortilsa, eni va bo'yi birga o'zgaradi. Yon tomonidan tortilsa, rasm cho'zilib, buziladi. Aniq o'lcham kerak bo'lsa, «{picWidth}» ga sm yozing: bo'yi o'zi moslashadi.

**Matnli ta'rif** («{alt}») rasm ochilmasa yoki o'quvchi ekranni ovoz chiqarib o'qiydigan dasturdan foydalansa kerak bo'ladi. «Diagramma» deb yozish kam: unda nima ko'rinishini ayting.

**Joylashuv.** Yangi rasm matn ichidagi katta harf kabi turadi, uni oddiy abzasdek o'rtaga tekislash mumkin. Rasm matn ustida «suzib» yursa, haqiqiy Word'da «Обтекание текстом» → «В тексте» («Wrap Text» → «In Line with Text») ni tanlang.

Mashqda uchta tayyor rasm beriladi. Haqiqiy Word o'z kompyuteringizdagi faylni so'raydi.`,
    guided: {
      doc: doc(
        st('h1', 'Murojaatlar tahlili'),
        p("Yilning ikkinchi yarmida 880 ta murojaat tushdi. Eng ko'p murojaat oktabr oyida qayd etildi: 187 ta."),
        p("Oylar bo'yicha taqsimot quyidagi diagrammada ko'rsatilgan."),
        p("Murojaatlar mavzusi bo'yicha taqsimot:"),
        tbl([['Mavzu', 'Soni'], ['Yetkazib berish', '412'], ["To'lov", '265'], ['Boshqa', '203']]),
        p("Murojaatlarning deyarli yarmi yetkazib berish bilan bog'liq."),
      ),
      steps: [
        { say: "Kursorni «Oylar bo'yicha taqsimot…» abzasining oxiriga qo'yib, Enter bosing. «{insert}» → «{picture}» orqali diagramma.png ni qo'ying.", at: "Oylar bo'yicha taqsimot", enter: true, target: 'picture', why: "Rasm o'ziga tegishli matndan keyin, alohida qatorda turibdi. O'quvchi avval nimaga qarashini biladi, keyin rasmni ko'radi.", check: picture({ src: 'diagramma' }), solve: [['picture', { src: 'diagramma' }]] },
        { say: "Rasmni bosib belgilang. «{picTab}» bo'limida «{picWidth}» ga 12 yozing.", pic: 0, target: 'picWidth', field: 'picWidth', why: "Eni 12 sm bo'ldi, bo'yi esa nisbatni saqlab o'zi moslashdi: rasm cho'zilmadi.", check: picture({ src: 'diagramma', width: 12 }), solve: [['picWidth', { width: 12 }]] },
        { say: "Rasm belgilangan holda «{home}» bo'limida «{center}» ni bosing.", pic: 0, target: 'center', why: "Rasm alohida abzasda turgani uchun uni matn kabi tekislash mumkin.", check: picture({ src: 'diagramma', width: 12, align: 'center' }), solve: [['center']] },
        { say: "Rasmni belgilab, «{alt}» ni bosing va diagrammada nima ko'rinishini bitta gapda yozing (kamida 20 belgi).", pic: 0, target: 'alt', field: 'alt', why: "Rasmni ko'rmagan odam ham asosiy xulosani bilib oladi: qaysi oyda ko'p, qaysi oyda kam.", check: picture({ src: 'diagramma', alt: 20 }), solve: [['alt', { text: "Oylik murojaatlar ustunli diagrammasi: avgustda eng kam, 96 ta, oktabrda eng ko'p, 187 ta." }]] },
        { say: "Rasm belgilangan holda «{refs}» → «{caption}» ni bosing. «{capLabel}» — Rasm, nomi: **Murojaatlar soni oylar bo'yicha**.", pic: 0, target: 'caption', field: 'capText', why: "«Rasm 1.» ni Word qo'ydi. Matnda endi «1-rasmga qarang» deb aniq ishora qilish mumkin.", check: caption('Rasm'), solve: [['caption', { label: 'Rasm', text: "Murojaatlar soni oylar bo'yicha" }]] },
        { say: "Kursorni jadvalning «Mavzu» katagiga qo'yib, yana «{caption}» ni bosing. «{capLabel}» — Jadval, nomi: **Murojaatlar mavzusi**.", at: 'Mavzu', target: 'caption', field: 'capText', why: "Jadval nomi ustida turadi: jadval keyingi sahifaga davom etsa ham, o'quvchi nomni birinchi ko'radi. Rasm va jadvallar alohida sanaladi.", check: caption('Jadval'), solve: [['caption', { label: 'Jadval', text: 'Murojaatlar mavzusi' }]] },
      ],
    },
    solo: {
      say: "Arizalar bilan ishlash tartibiga jarayon chizmasini qo'shing va uni to'liq rasmiylashtiring.",
      doc: doc(
        st('h1', 'Arizalarni qabul qilish tartibi'),
        p("Har bir ariza to'rt bosqichdan o'tadi. Bosqichlar ketma-ketligi quyidagi chizmada berilgan."),
        p("Bosqichlar uchun mas'ul xodimlar va muddatlar:"),
        tbl([['Bosqich', "Mas'ul", 'Muddat'], ["Ro'yxatga olish", 'Kotib', '1 kun'], ["Ko'rib chiqish", "Bo'lim boshlig'i", '10 kun'], ['Javob yuborish', 'Kotib', '1 kun']]),
        p("Muddat ariza ro'yxatga olingan kundan boshlab hisoblanadi."),
      ),
      items: [
        { say: "Birinchi abzasdan keyin alohida qatorda sxema.png rasmi bor", target: 'picture', check: picture({ src: 'sxema' }), solve: [{ at: "Har bir ariza to'rt", enter: true, run: ['picture', { src: 'sxema' }] }] },
        { say: "Rasmning eni 14 sm va u o'rtada", target: 'picWidth', field: 'picWidth', check: picture({ src: 'sxema', width: 14, align: 'center' }), solve: [{ pic: 0, run: ['picWidth', { width: 14 }] }, { pic: 0, run: ['center'] }] },
        { say: "Rasmga kamida 20 belgili matnli ta'rif yozilgan", target: 'alt', field: 'alt', check: picture({ src: 'sxema', alt: 20 }), solve: [{ pic: 0, run: ['alt', { text: "To'rt bosqichli chizma: qabul qilish, ro'yxatga olish, ko'rib chiqish, javob yuborish." }] }] },
        { say: "Rasm ostida «Rasm 1.» bilan boshlanadigan nom bor", target: 'caption', field: 'capText', check: caption('Rasm'), solve: [{ pic: 0, run: ['caption', { label: 'Rasm', text: 'Ariza bilan ishlash bosqichlari' }] }] },
        { say: "Jadval ustida «Jadval 1.» bilan boshlanadigan nom bor", target: 'caption', field: 'capText', check: caption('Jadval'), solve: [{ at: "Mas'ul", run: ['caption', { label: 'Jadval', text: "Bosqichlar, mas'ullar va muddatlar" }] }] },
      ],
    },
  },

  'w3-3': {
    goal: "Ko'p ustunli jadval uchun varaqni yotqizasiz, hoshiya va ustun enini moslaysiz, sarlavha qatorini har sahifada takrorlatasiz.",
    body: `Olti-yetti ustunli jadval tik varaqqa sig'maydi: kataklar torayadi, so'zlar harflab bo'linadi. Shriftni 7 ga tushirish yechim emas, uni chop etilganda o'qib bo'lmaydi. To'g'ri tartib:

1. **Varaqni yotqizish**: «{layout}» → «{orientation}» → «{landscape}». Matn uchun eni 29,7 sm li tomon ishlaydi.
2. **Hoshiyani kamaytirish**: papkaga tikilmaydigan jadvalda 1,5 sm yetadi. 1 sm dan kam qilmang, ko'p printer varaq chetiga chop eta olmaydi.
3. **Ustun enini taqsimlash**: tartib raqami uchun 1–1,5 sm, ism uchun kengroq.
4. **Sarlavhani takrorlash**: jadval keyingi sahifaga o'tsa, ustun nomlari u yerda ham chiqadi.

«{repeatHead}» faqat jadvalning **birinchi qatoridan** boshlab ishlaydi: kursorni o'sha qatorga qo'yib bosasiz. Ustun nomlarini ikkinchi sahifaga qo'lda ko'chirib yozmang: qator qo'shilsa, ular jadval o'rtasiga tushib qoladi.

**Hujjatning faqat bir qismi yotiq bo'lsa.** Mashq oynasida butun hujjat birga buriladi. Haqiqiy Word'da kerakli qismni belgilang, «Поля» → «Настраиваемые поля…» oynasida «Альбомная» ni tanlab, «Применить» ro'yxatidan «к выделенному тексту» ni ko'rsating (inglizchada Landscape va Apply to: Selected text). Word shu qismni alohida bo'limga ajratadi, qolgan sahifalar tik qoladi.`,
    guided: {
      doc: doc(p("Mehnat ta'tillari jadvali, 2027-yil"), tatil, p("Jadval xodimlar bilan kelishilgan.")),
      steps: [
        { say: "«{layout}» bo'limida «{orientation}» → «{landscape}» ni tanlang.", target: 'orientation', why: "Jadvalga eniga qariyb to'qqiz santimetr qo'shildi, sanalar bitta qatorga sig'adigan bo'ldi.", check: page({ landscape: true }), solve: [['orientation', 'landscape']] },
        { say: "«{margins}» → «{customMargins}»: to'rttala tomonga 1,5 yozing.", target: 'margins', field: 'mLeft', why: "Yana ikki santimetr joy ochildi. Bu varaq devorga osiladi yoki elektron yuboriladi, tikish uchun joy kerak emas.", check: page({ left: 1.5, right: 1.5, top: 1.5, bottom: 1.5 }), solve: [['margins', { left: 1.5, right: 1.5, top: 1.5, bottom: 1.5 }]] },
        { say: "Kursorni «№» katagiga qo'ying. «{tableTab}» → «{colWidth}» ga 1,2 yozing.", at: '№', target: 'colWidth', field: 'colWidth', why: "Tartib raqamiga keng ustun kerak emas. Bo'shagan joy qolgan ustunlarga bo'lindi.", check: table({ cols: 7, width: [0, 1.2] }), solve: [['colWidth', { width: 1.2 }]] },
        { say: "«F.I.Sh.» ustunining enini 5,5 sm qiling.", at: 'F.I.Sh.', target: 'colWidth', field: 'colWidth', why: "Ism-familiya bitta qatorda turibdi, qatorlar bir xil balandlikda.", check: table({ cols: 7, width: [1, 5.5] }), solve: [['colWidth', { width: 5.5 }]] },
        { say: "Kursor birinchi qatorda tursin. «{tableTab}» bo'limida «{repeatHead}» ni bosing.", at: 'Lavozimi', target: 'repeatHead', why: "Xodimlar ko'payib, jadval ikkinchi sahifaga o'tsa, ustun nomlari u yerda ham chiqadi. Hozir ko'rinishda farq yo'q, sozlama hujjatda saqlandi.", check: table({ cols: 7, repeatHead: true }), solve: [['repeatHead']] },
      ],
    },
    solo: {
      say: "O'quv markazining dars jadvalini e'lon taxtasiga chop etiladigan holga keltiring.",
      doc: doc(p("Dars jadvali, 2027-yil fevral"), jadval, p("O'zgarishlar bir kun oldin e'lon qilinadi.")),
      items: [
        { say: "Varaq yotiq", target: 'orientation', check: page({ landscape: true }), solve: [{ run: ['orientation', 'landscape'] }] },
        { say: "Hoshiyalar to'rttala tomondan 1,5 sm", target: 'margins', field: 'mLeft', check: page({ left: 1.5, right: 1.5, top: 1.5, bottom: 1.5 }), solve: [{ run: ['margins', { left: 1.5, right: 1.5, top: 1.5, bottom: 1.5 }] }] },
        { say: "«Vaqti» ustunining eni 2,5 sm", target: 'colWidth', field: 'colWidth', check: table({ cols: 6, width: [0, 2.5] }), solve: [{ at: 'Vaqti', run: ['colWidth', { width: 2.5 }] }] },
        { say: "Birinchi qator bo'yalgan va qalin", target: 'fill', check: table({ cols: 6, fillHead: true, boldHead: true }), solve: [{ cells: [0, 5], run: ['fill', '#e2efd9'] }, { cells: [0, 5], run: ['bold'] }] },
        { say: "Birinchi qator har sahifada takrorlanadi", target: 'repeatHead', check: table({ cols: 6, repeatHead: true }), solve: [{ at: 'Vaqti', run: ['repeatHead'] }] },
      ],
    },
  },

  'w3-4': {
    goal: "Takrorlangan xatoni butun hujjatda birdan tuzatasiz, almashtirishning xavfli tomonini bilasiz, sayt va pochta manziliga havola qo'yasiz.",
    body: `Shartnomada kompaniya nomi yigirma joyda xato yozilgan bo'lsa, ularni ko'z bilan qidirmang. «{replace}» oynasida «{find}» ga eskisini, «{replaceTo}» ga yangisini yozib, «{replaceAll}» ni bosasiz. Klaviaturada — \`Ctrl+H\` (haqiqiy Word'da).

**Foydali almashtirishlar:**

| «{find}» | «{replaceTo}» | Natija |
| --- | --- | --- |
| ikki probel | bitta probel | So'zlar orasidagi ortiqcha joy ketadi |
| eski nom | yangi nom | Hujjat boshidan oxirigacha bir xil |
| keraksiz so'z | bo'sh | So'z o'chadi |

**Xavfli tomoni.** Word so'zni emas, harflar ketma-ketligini qidiradi. «Karim» ni «Salim» ga almashtirsangiz, «Karimova» ham «Salimova» bo'lib qoladi. «2026» ni almashtirsangiz, shartnoma raqami yoki o'tgan yilgi hisobot sanasi ham o'zgaradi. Shuning uchun:

- iborani uzunroq yozing: «2026» emas, «2026-yil 1-martgacha»;
- shubha bo'lsa, «Найти далее» («Find Next») bilan bittalab ko'rib chiqing;
- natija kutilgandek bo'lmasa, darhol «{undo}» ni bosing: hamma almashtirish birga qaytadi.

**Havola.** Matn belgilanadi, «{insert}» → «{link}» bosiladi va manzil yoziladi. Havola uchun ma'noli so'z tanlang: «shu yerga bosing» emas, «narxlar ro'yxati». Hujjat qog'ozda ham o'qilsa, manzilning o'zini ko'rinadigan qilib yozing: qog'ozdagi havolani bosib bo'lmaydi.`,
    guided: {
      doc: doc(
        st('h1', 'Xizmat ko\'rsatish shartlari'),
        p("Baraka MChJ mijozlarga ofis  jihozlarini yetkazib beradi va  o'rnatadi."),
        p("Baraka MChJ jihozlarga 2025-yil 10-martdagi nizom asosida kafolat beradi. Buyurtmalar  2026-yil 31-dekabrgacha qabul qilinadi."),
        p("Nosozlik haqidagi xabarga Baraka MChJ bir ish  kuni ichida javob beradi. Chegirmalar ham 2026-yil 31-dekabrgacha amal qiladi."),
        p("Narxlar ro'yxati saytimizda. Savollar uchun: info@example.com"),
      ),
      steps: [
        { say: "«{home}» bo'limida «{replace}» ni bosing. «{find}» ga **Baraka MChJ**, «{replaceTo}» ga **«Baraka» MCHJ** yozib, «{replaceAll}» ni bosing.", target: 'replace', field: 'find', why: "Nom uch joyda birdan to'g'rilandi. Qo'lda tuzatganda bittasi ko'zdan qochishi oson.", check: every(noText('Baraka MChJ'), hasText('«Baraka» MCHJ', 3)), solve: [['replace', { find: 'Baraka MChJ', to: '«Baraka» MCHJ' }]] },
        { say: "Muddat bir yilga uzaydi. «{find}» ga **2026-yil 31-dekabrgacha**, «{replaceTo}» ga **2027-yil 31-dekabrgacha** yozing.", target: 'replace', field: 'find', why: "To'liq ibora yozilgani uchun faqat muddat o'zgardi. 2025-yilgi nizom sanasi joyida qoldi.", check: every(hasText('2027-yil 31-dekabrgacha', 2), noText('2026-yil 31-dekabrgacha'), hasText('2025-yil 10-martdagi')), solve: [['replace', { find: '2026-yil 31-dekabrgacha', to: '2027-yil 31-dekabrgacha' }]] },
        { say: "So'zlar orasida qo'sh probellar bor. «{find}» ga ikkita probel, «{replaceTo}» ga bitta probel yozib, hammasini almashtiring.", target: 'replace', field: 'find', why: "Ko'zga deyarli ko'rinmaydigan xato ketdi. Uch probelli joy qolsa, shu amal yana bir marta takrorlanadi.", check: noDoubleSpaces(), solve: [['replace', { find: '  ', to: ' ' }]] },
        { say: "«Narxlar ro'yxati» so'zlarini belgilang. «{insert}» → «{link}» ni bosib, manzilga **www.example.com** yozing.", select: "Narxlar ro'yxati", target: 'link', field: 'url', why: "Havola nomi o'zi nimaga olib borishini aytadi. https:// ni Word qo'shdi.", check: linked("Narxlar ro'yxati", SITE), solve: [['link', { url: 'www.example.com' }]] },
        { say: "Endi pochta manzilini belgilab, havola qiling: manzilga ham **info@example.com** yozing.", select: 'info@example.com', target: 'link', field: 'url', why: "Bosilganda yangi xat oynasi ochiladi. Manzil matnda ham ko'rinib turgani uchun qog'ozda ham foydali.", check: linked('info@example.com', MAIL), solve: [['link', { url: 'info@example.com' }]] },
      ],
    },
    solo: {
      say: "Eski shartnomadan nusxa olib tayyorlangan e'lonni yangilang. Shartnoma raqami (15-2026) o'zgarmasligi kerak.",
      doc: doc(
        st('h1', "Kursga qabul e'loni"),
        p("Bilim markazi  2026-yil bahorgi kurslariga qabulni boshlaydi."),
        p("Darslar 15-2026 raqamli shartnoma asosida o'tkaziladi. Bilim  markazi 2026-yil bahorgi guruhlarni 12 nafardan yig'adi."),
        p("Ariza shakli saytda.  Aloqa: qabul@example.com"),
      ),
      items: [
        { say: "Qo'sh probellar qolmagan", target: 'replace', field: 'find', check: noDoubleSpaces(), solve: [{ run: ['replace', { find: '  ', to: ' ' }] }] },
        { say: "«Bilim markazi» hamma joyda «Bilim» o'quv markazi deb yozilgan", target: 'replace', field: 'find', check: every(noText('Bilim markazi'), hasText("«Bilim» o'quv markazi", 2)), solve: [{ run: ['replace', { find: 'Bilim markazi', to: "«Bilim» o'quv markazi" }] }], full: [{ run: ['replace', { find: '  ', to: ' ' }] }, { run: ['replace', { find: 'Bilim markazi', to: "«Bilim» o'quv markazi" }] }] },
        { say: "Kurslar yili 2027 ga o'zgargan, shartnoma raqami 15-2026 joyida", target: 'replace', field: 'find', check: every(hasText('2027-yil bahorgi', 2), noText('2026-yil'), hasText('15-2026 raqamli')), solve: [{ run: ['replace', { find: '2026-yil', to: '2027-yil' }] }] },
        { say: "«Ariza shakli» so'zlari www.example.com ga havola", target: 'link', field: 'url', check: linked('Ariza shakli', SITE), solve: [{ select: 'Ariza shakli', run: ['link', { url: 'www.example.com' }] }] },
        { say: "Pochta manzili bosiladigan havola", target: 'link', field: 'url', check: linked('qabul@example.com', 'mailto:qabul@example.com'), solve: [{ select: 'qabul@example.com', run: ['link', { url: 'qabul@example.com' }] }] },
      ],
    },
  },
};
