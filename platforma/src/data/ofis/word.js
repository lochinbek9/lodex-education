// Word kursi darslari. Har dars: matn (body), ko'rsatib o'tiladigan qism (guided) va mustaqil ish (solo).
// {bold} kabi yozuv o'rniga tugmaning o'quvchi tanlagan tildagi nomi qo'yiladi (lessons/word/ribbon.js).
// Qadam: select — shu matn belgilanadi ('*' — hammasi, [a, b] — oralig'i), at — kursor shu abzasga qo'yiladi,
// target — yoritiladigan tugma, check — shart, why — bajarilgandan keyingi izoh.
// solve — namunaviy yechim [tugma, qiymat]: ustoz shuni varaqda bajarib ko'rsatadi, tekshiruv ham shunga solishtiradi (show — ko'rsatish uchun boshqacha bo'lsa)
import { allText, every, filled, list, noSpaces, page, para, saved, style, table } from '../../lessons/word/checks.js';

import { doc, font, full, p, t, TNR } from './hujjat.js';

export const WORD_LESSONS = {
  'w1-1': {
    goal: "Matn bo'lagini belgilab, shriftini, o'lchamini va ajratilishini hujjat talabiga moslaysiz; nusxa bilan kelgan keraksiz bezakni tozalaysiz.",
    body: `Word'da deyarli har bir amal ikki qadamdan iborat: **avval belgilaysiz, keyin tugmani bosasiz**. Hech narsa belgilanmagan bo'lsa, shrift tugmalari faqat keyin yoziladigan matnga ta'sir qiladi. «Tugmani bosdim, lekin hech narsa o'zgarmadi» degan holatning eng ko'p uchraydigan sababi shu.

| Nimani belgilash | Qanday |
| --- | --- |
| Bitta so'z | So'z ustida ikki marta bosing |
| Butun abzas | Abzas ustida uch marta bosing |
| Ixtiyoriy bo'lak | Boshidan oxirigacha sichqonchani bosib tortib boring |
| Butun hujjat | \`Ctrl+A\` (Mac'da \`⌘A\`) |

Rasmiy hujjatlarda odatda bitta shrift ishlatiladi, ko'pincha Times New Roman, 12 yoki 14 o'lchamda. Aniq talab tashkilotingizning ish yuritish qoidasida bo'ladi. Ajratish uchun esa qalin yozuvning o'zi yetarli: qalin, tagiga chizilgan va rangli yozuv birga kelsa, matn o'qilishi qiyinlashadi.

Boshqa joydan nusxa olingan matn o'zining rangi va shrifti bilan keladi. Uni qo'lda bittalab to'g'rilash shart emas: «{clear}» tugmasi matnni oddiy holatga qaytaradi.`,
    guided: {
      doc: doc(
        p("E'LON"),
        p(["Hurmatli hamkasblar! ", t("2027-yil 25-yanvar kuni soat 15:00 da"), " majlislar zalida yillik hisobot yig'ilishi o'tkaziladi."]),
        p([t("Bo'lim boshliqlari hisobotlarini 22-yanvargacha topshirishlari so'raladi.", [{ type: 'italic' }, font('Verdana', '9pt', '#7030a0'), { type: 'highlight', attrs: { color: '#ffff00' } }])]),
        p("Ma'muriyat"),
      ),
      steps: [
        { say: "Uchinchi abzas boshqa hujjatdan nusxa olingan, shuning uchun u ajralib turibdi. Uni belgilang va «{clear}» tugmasini bosing.", select: "Bo'lim boshliqlari hisobotlarini 22-yanvargacha topshirishlari so'raladi.", target: 'clear', why: "Nusxa bilan kelgan shrift, rang va qiyalik bir bosishda ketdi. Bezakni bittalab o'chirgandan ko'ra shu yo'l tezroq va hech narsa qolib ketmaydi.", check: style("Bo'lim boshliqlari hisobotlarini 22-yanvargacha topshirishlari so'raladi.", { italic: false, font: 'Calibri', size: 11, color: null, highlight: false }), solve: [['clear']] },
        { say: "Butun hujjatni belgilang (Ctrl+A yoki ⌘A) va «{font}» ro'yxatidan Times New Roman'ni tanlang.", select: '*', target: 'font', why: "Hujjat bitta shriftda bo'lsa, tartibli ko'rinadi. Rasmiy hujjatlarda odatda Times New Roman ishlatiladi.", check: allText({ font: TNR }), solve: [['font', TNR]] },
        { say: "Belgilash turgan holda «{size}» ro'yxatidan 12 ni tanlang.", select: '*', target: 'size', why: "Belgilash turgani uchun matnni qayta belgilash shart bo'lmadi: ketma-ket amallar bitta belgilashga ta'sir qiladi.", check: allText({ size: 12 }), solve: [['size', 12]] },
        { say: "Endi faqat sarlavhani, ya'ni «E'LON» so'zini belgilang va o'lchamini 16 qiling.", select: "E'LON", target: 'size', why: "Faqat belgilangan so'z kattalashdi, qolgan matn 12 ligicha qoldi. Tugma doim belgilangan joyga ta'sir qiladi.", check: style("E'LON", { size: 16 }), solve: [['size', 16]] },
        { say: "Sarlavha belgilangan holda «{bold}» tugmasini bosing. Xuddi shu ishni Ctrl+B ham bajaradi.", select: "E'LON", target: 'bold', why: "Sarlavha endi o'lchami bilan ham, qalinligi bilan ham ajraladi. Tugmani yana bir bosish qalinlikni olib tashlaydi.", check: style("E'LON", { bold: true }), solve: [['bold']] },
        { say: "Yig'ilish vaqti ko'zga tashlanishi kerak. «2027-yil 25-yanvar kuni soat 15:00 da» bo'lagini belgilab, qalin qiling.", select: '2027-yil 25-yanvar kuni soat 15:00 da', target: 'bold', why: "O'quvchi ko'zi avval qalin joyga tushadi. Shuning uchun faqat eng muhim bo'lak ajratiladi: hammasi qalin bo'lsa, hech narsa ajralmaydi.", check: style('2027-yil 25-yanvar kuni soat 15:00 da', { bold: true }), solve: [['bold']] },
      ],
    },
    solo: {
      say: "Seminar haqidagi e'lonni xuddi shunday tartibga keltiring. Amallar tartibi muhim emas.",
      doc: doc(
        p('SEMINARGA TAKLIF'),
        p(["Buxgalteriya xodimlari uchun «Elektron hisob-fakturalar» mavzusida bepul seminar o'tkaziladi. Seminar ", '2027-yil 3-fevral kuni soat 10:00 da', ' boshlanadi.']),
        p([t("Ishtirok etish uchun kadrlar bo'limida ro'yxatdan o'ting.", [{ type: 'strike' }, font('Courier New', '14pt', '#ff0000')])]),
        p("Tashkiliy qo'mita"),
      ),
      items: [
        { say: "Butun matn shrifti — Times New Roman", target: 'font', check: allText({ font: TNR }), solve: [{ select: "Ishtirok etish uchun kadrlar bo'limida ro'yxatdan o'ting.", run: ['clear'] }, { select: '*', run: ['font', TNR] }] },
        { say: "Sarlavha 16 o'lchamda va qalin", target: 'size', check: style('SEMINARGA TAKLIF', { size: 16, bold: true }), solve: [{ select: 'SEMINARGA TAKLIF', run: ['size', 16] }, { select: 'SEMINARGA TAKLIF', run: ['bold'] }] },
        { say: "Qolgan matn 12 o'lchamda", target: 'size', check: allText({ size: 12 }, ['SEMINARGA TAKLIF']), solve: [{ select: ['Buxgalteriya', "Tashkiliy qo'mita"], run: ['size', 12] }] },
        { say: "Seminar kuni va vaqti qalin, boshqa so'zlar oddiy", target: 'bold', check: every(style('2027-yil 3-fevral kuni soat 10:00 da', { bold: true }), allText({ bold: false }, ['SEMINARGA TAKLIF', '2027-yil 3-fevral kuni soat 10:00 da'])), solve: [{ select: '2027-yil 3-fevral kuni soat 10:00 da', run: ['bold'] }] },
        { say: "Uchinchi abzasdagi rang va ustidan chizilgan chiziq olib tashlangan", target: 'clear', check: allText({ color: null, strike: false }), solve: [], show: [{ select: "Ishtirok etish uchun kadrlar bo'limida ro'yxatdan o'ting.", run: ['clear'] }] },
      ],
    },
  },

  'w1-2': {
    goal: "Sarlavhani o'rtaga, matnni eniga tekislaysiz, birinchi qator chekinishi va qatorlar oralig'ini probelsiz, abzas sozlamalari orqali berasiz.",
    body: `**Abzas** — \`Enter\` bosilguncha yozilgan matn. Tekislash, chekinish va oraliqlar so'zga emas, butun abzasga tegishli. Shuning uchun abzasni to'liq belgilash shart emas: kursor uning istalgan joyida tursa, yetarli.

Eng ko'p uchraydigan xato — matnni bo'sh joy (probel) bilan surish. Sarlavha ekranda o'rtada ko'rinadi, lekin shrift yoki sahifa o'lchami o'zgarsa, joyidan siljiydi. To'g'ri yo'li:

| Kerakli ko'rinish | Noto'g'ri | To'g'ri |
| --- | --- | --- |
| Sarlavha o'rtada | Oldiga probel qo'yish | «{center}» |
| Birinchi qator ichkaridan | 5 ta probel | Abzas oynasida «{firstLine}»: 1,25 sm |
| Abzaslar orasi ochiq | Bo'sh \`Enter\` lar | Abzas oynasida «{after}» |

Abzas oynasi «{gPara}» guruhining o'ng pastki burchagidagi kichik belgi (↘) orqali ochiladi. Barcha aniq qiymatlar shu yerda.`,
    guided: {
      doc: doc(
        full("MA'LUMOTNOMA"),
        full("Ushbu ma'lumotnoma Karimova Nilufar Anvarovnaga berildi. U haqiqatan ham 2021-yil 1-sentabrdan buyon tashkilotimizda bosh mutaxassis lavozimida ishlaydi."),
        full("Ma'lumotnoma so'ralgan joyga taqdim etish uchun berildi va berilgan kundan boshlab bir oy davomida amal qiladi."),
        full("Kadrlar bo'limi boshlig'i S. Rahimov"),
      ),
      steps: [
        { say: "Kursorni «MA'LUMOTNOMA» so'ziga qo'ying va «{center}» tugmasini bosing.", at: "MA'LUMOTNOMA", target: 'center', why: "Tekislash butun abzasga ta'sir qiladi, shuning uchun so'zni belgilash shart emas, kursor abzasda tursa yetarli. Probel bilan o'rtaga surilgan sarlavha esa shrift o'zgarganda siljib ketadi.", check: para("MA'LUMOTNOMA", { align: 'center' }), solve: [['center']] },
        { say: "Ikkinchi va uchinchi abzasni birga belgilang va «{justify}» tugmasini bosing: matnning ikki cheti ham tekis bo'ladi.", at: ['Ushbu', "Ma'lumotnoma so'ralgan"], target: 'justify', why: "Matnning o'ng cheti ham tekislandi. Word buning uchun so'zlar orasini o'zi biroz kengaytiradi.", check: para(['Ushbu', "Ma'lumotnoma so'ralgan"], { align: 'justify' }), solve: [['justify']] },
        { say: "Ikki abzas belgilangan holda «{gPara}» guruhi burchagidagi ↘ belgisini bosing. Ochilgan oynada «{firstLine}» ga 1,25 yozib, OK ni bosing.", at: ['Ushbu', "Ma'lumotnoma so'ralgan"], target: 'paraDialog', field: 'firstLine', why: "Birinchi qator 1,25 sm ichkaridan boshlandi. Bu sozlama abzasga tegishli: matn o'zgarsa ham chekinish joyida qoladi, probellar esa siljiydi.", check: para(['Ushbu', "Ma'lumotnoma so'ralgan"], { firstLine: 1.25 }), solve: [['paraDialog', { firstLine: 1.25 }]] },
        { say: "Endi «{line}» tugmasini bosib, 1,5 ni tanlang. Shu ikki abzasning qatorlari orasi ochiladi.", at: ['Ushbu', "Ma'lumotnoma so'ralgan"], target: 'line', why: "Qatorlar orasi ochildi. Bir yarim oraliq rasmiy matnni o'qishni va qo'lda belgi qo'yishni osonlashtiradi.", check: para(['Ushbu', "Ma'lumotnoma so'ralgan"], { line: 1.5 }), solve: [['line', 1.5]] },
        { say: "Kursorni sarlavhaga qo'ying, abzas oynasini oching va «{after}» ga 12 yozing. Sarlavha matndan bo'sh qatorsiz ajraladi.", at: "MA'LUMOTNOMA", target: 'paraDialog', field: 'after', why: "Sarlavha matndan 12 punkt ajraldi. Bo'sh qator o'rniga oraliq ishlatilsa, masofa hamma joyda bir xil chiqadi.", check: para("MA'LUMOTNOMA", { after: 12 }), solve: [['paraDialog', { after: 12 }]] },
        { say: "Kursorni oxirgi abzasga qo'ying va «{right}» tugmasini bosing.", at: "Kadrlar bo'limi", target: 'right', why: "Imzo qismi o'ng chetga o'tdi va matn uzunligi o'zgarsa ham o'sha yerda qoladi.", check: para("Kadrlar bo'limi", { align: 'right' }), solve: [['right']] },
      ],
    },
    solo: {
      say: "Bu xatni kimdir probellar bilan «tekislagan». Uni to'g'rilang.",
      doc: doc(
        full('                              TAVSIYANOMA'),
        full("     Aliyev Jasur Botirovich 2023–2026-yillarda kompaniyamizda savdo bo'yicha menejer bo'lib ishladi. U topshiriqlarni muddatida bajaradi, mijozlar bilan muomalasi yaxshi."),
        full("     Jasur Botirovichni savdo sohasidagi mas'uliyatli lavozimga tavsiya etamiz."),
        full('                                                  Direktor M. Yusupova'),
      ),
      items: [
        { say: "Abzaslar boshidagi probellar o'chirilgan", target: null, check: noSpaces(), solve: [{ trim: true }] },
        { say: "Sarlavha o'rtada va undan keyingi oraliq 12 pt", target: 'paraDialog', field: 'after', check: para('TAVSIYANOMA', { align: 'center', after: 12 }), solve: [{ at: 'TAVSIYANOMA', run: ['paraDialog', { textAlign: 'center', after: 12 }] }] },
        { say: "Ikki asosiy abzas eniga tekislangan", target: 'justify', check: para(['Aliyev', 'Jasur Botirovichni'], { align: 'justify' }), solve: [{ at: ['Aliyev', 'Jasur Botirovichni'], run: ['justify'] }] },
        { say: "Ularning birinchi qatori 1,25 sm ichkarida, qatorlar oralig'i 1,5", target: 'paraDialog', field: 'firstLine', check: para(['Aliyev', 'Jasur Botirovichni'], { firstLine: 1.25, line: 1.5 }), solve: [{ at: ['Aliyev', 'Jasur Botirovichni'], run: ['paraDialog', { firstLine: 1.25, line: 1.5 }] }] },
        { say: "Imzo o'ng chetda", target: 'right', check: para('Direktor', { align: 'right' }), solve: [{ at: 'Direktor', run: ['right'] }] },
      ],
    },
  },

  'w1-3': {
    goal: "Belgili va raqamli ro'yxat tuzasiz, jadval qo'shib to'ldirasiz va unga yangi qator qo'shasiz.",
    body: `Ro'yxat belgilari va raqamlarini qo'lda yozish shart emas. Word'ning o'zi raqamlasa, o'rtadan band qo'shilganda yoki o'chirilganda qolgan raqamlar o'zi to'g'rilanadi.

- **Belgili ro'yxat** — tartib muhim bo'lmaganda: kerakli hujjatlar, talablar.
- **Raqamli ro'yxat** — tartib muhim bo'lganda: bosqichlar, ko'rsatmalar.

Bir-biriga bog'liq ma'lumot (nomi, soni, narxi) uchun **jadval** ishlating. Uni probel yoki \`Tab\` bilan ustun qilib yozsangiz, matn biroz o'zgarishi bilan ustunlar siljib ketadi.

Jadvalda ishlash:

- Keyingi katakka \`Tab\`, oldingisiga \`Shift+Tab\` bilan o'tiladi.
- Kursor jadval ichida turganda lentada yangi bo'lim — «{tableTab}» chiqadi. Qator va ustunlar shu yerdan qo'shiladi va o'chiriladi.
- Oxirgi katakda \`Tab\` bosilsa, yangi qator qo'shiladi.`,
    guided: {
      doc: doc(
        full("Ishga qabul qilish uchun kerakli hujjatlar:"),
        full('pasport nusxasi'), full("diplom nusxasi"), full('mehnat daftarchasi'),
        full('Topshirish tartibi:'),
        full("arizani to'ldiring"), full("hujjatlarni kadrlar bo'limiga topshiring"), full('suhbat kunini kuting'),
        full('Ish joyi uchun jihozlar:'),
      ),
      steps: [
        { say: "«pasport nusxasi» dan «mehnat daftarchasi» gacha uch qatorni belgilang va «{bullets}» tugmasini bosing.", at: ['pasport', 'mehnat daftarchasi'], target: 'bullets', why: "Tartibi muhim bo'lmagan narsalar belgili ro'yxatda beriladi. Oxirgi banddan keyin Enter bosilsa, yangi band o'zi qo'shiladi.", check: list(['pasport', 'diplom', 'mehnat daftarchasi'], 'bulletList'), solve: [['bullets']] },
        { say: "Bu yerda tartib muhim. «arizani to'ldiring» dan «suhbat kunini kuting» gacha belgilang va «{numbers}» tugmasini bosing.", at: ['arizani', 'suhbat'], target: 'numbers', why: "Bosqichlar raqamlandi. Orasiga band qo'shsangiz yoki o'chirsangiz, Word qolganini o'zi qayta raqamlaydi.", check: list(['arizani', "hujjatlarni kadrlar", 'suhbat'], 'orderedList'), solve: [['numbers']] },
        { say: "Kursorni «Ish joyi uchun jihozlar:» qatorining oxiriga qo'ying. «{insert}» bo'limida «{table}» tugmasini bosib, 3 ustun va 2 qatorli jadvalni tanlang.", at: 'Ish joyi uchun jihozlar:', target: 'table', why: "Jadval kursor turgan joyga tushdi. Kataklar soni keyin ham o'zgaradi, shuning uchun boshida aniq hisoblash shart emas.", check: table({ rows: 2, cols: 3 }), solve: [['table', { rows: 2, cols: 3 }]] },
        { say: "Birinchi qatorga ustun nomlarini yozing: Nomi, Soni, Narxi. Katakdan katakka Tab bilan o'ting.", target: null, why: "Tab keyingi katakka, Shift+Tab oldingisiga o'tkazadi. Oxirgi katakda Tab bosilsa, yangi qator qo'shiladi.", check: table({ cols: 3, head: ['Nomi', 'Soni', 'Narxi'] }), solve: [['cells', ['Nomi', 'Soni', 'Narxi']]] },
        { say: "Ustun nomlari turgan uchala katakni belgilab, «{bold}» tugmasini bosing.", select: ['Nomi', 'Narxi'], target: 'bold', why: "Ustun nomlari ma'lumotdan ajraldi, jadvalni o'qish osonlashdi.", check: table({ head: ['Nomi', 'Soni', 'Narxi'], boldHead: true }), solve: [['boldHead']] },
        { say: "Yana bir qator kerak. Kursor jadval ichida tursin, «{tableTab}» bo'limida «{rowBelow}» tugmasini bosing.", at: 'Nomi', target: 'rowBelow', why: "Qator kursor turgan qatorning tagiga qo'shildi va ustunlar soni saqlandi.", check: table({ rows: 3, cols: 3 }), solve: [['rowBelow']] },
      ],
    },
    solo: {
      say: "Buyurtma xatini tartibga keltiring va jadvalini o'zingiz tuzing.",
      doc: doc(
        full('Buyurtma shartlari:'),
        full('yetkazib berish — 5 ish kuni'), full('kafolat — 12 oy'),
        full("To'lov tartibi:"),
        full('shartnoma imzolanadi'), full("30 foiz oldindan to'lanadi"), full("qolgan summa yetkazib berilgach to'lanadi"),
        full("Buyurtma ro'yxati:"),
      ),
      items: [
        { say: "Ikki shart belgili ro'yxatda", target: 'bullets', check: list(['yetkazib berish —', 'kafolat'], 'bulletList'), solve: [{ at: ['yetkazib berish —', 'kafolat'], run: ['bullets'] }] },
        { say: "To'lovning uch bosqichi raqamli ro'yxatda", target: 'numbers', check: list(['shartnoma', '30 foiz', 'qolgan summa'], 'orderedList'), solve: [{ at: ['shartnoma', 'qolgan summa'], run: ['numbers'] }] },
        { say: "Oxirida 3 ustun va 3 qatorli jadval bor", target: 'table', check: table({ rows: 3, cols: 3 }), solve: [{ at: "Buyurtma ro'yxati:", run: ['table', { rows: 3, cols: 3 }] }] },
        { say: "Jadvalning birinchi qatori: Mahsulot, Soni, Narxi — qalin yozuvda", target: 'bold', check: table({ head: ['Mahsulot', 'Soni', 'Narxi'], boldHead: true }), solve: [{ run: ['cells', ['Mahsulot', 'Soni', 'Narxi']] }, { run: ['boldHead'] }] },
        { say: "Qolgan ikki qatorga istalgan mahsulotlar yozilgan, bo'sh katak yo'q", target: null, check: table({ rows: 3, cols: 3, full: true }), solve: [{ run: ['cells', ['Mahsulot', 'Soni', 'Narxi', 'Stol', '4', '900 000', 'Stul', '8', '350 000']] }, { run: ['boldHead'] }] },
      ],
    },
  },

  'w1-4': {
    goal: "Arizani boshidan oxirigacha rasmiylashtirasiz: sahifa hoshiyalari, manzil qismi, sarlavha, matn — va uni .docx faylga saqlaysiz.",
    body: `Bu darsda oldingi uch darsdagi amallar bitta hujjatda birlashadi. Ariza odatda to'rt qismdan iborat:

1. **Kimga va kimdan** — o'ng tomonda.
2. **Sarlavha** — o'rtada.
3. **Matn** — nima so'ralayotgani, sanasi va sababi.
4. **Sana va imzo.**

Yangi amal — **hoshiyalar**, ya'ni varaq cheti bilan matn orasidagi bo'sh joy. Hujjat papkaga tikilishi uchun chap hoshiya kengroq qoldiriladi: ko'pincha chapdan 3 sm, o'ngdan 1,5 sm, yuqori va pastdan 2 sm. Tashkilotingizda boshqa talab bo'lsa, o'shanga amal qiling.

**Tartib foydali.** Avval butun hujjatga tegishli sozlamalarni bering (hoshiya, shrift, o'lcham), keyin ayrim qismlarni. Teskarisini qilsangiz, umumiy sozlama ayrimlarini bosib ketadi.

Oxirida hujjatni «{saveAs}» orqali saqlaysiz. Fayl nomi mazmunini aytib tursin: «Ariza_Karimova_2027-01» bir yildan keyin ham topiladi, «Документ1» esa yo'q.`,
    guided: {
      doc: doc(
        p('«Baraka» MCHJ direktori'), p('B. Toshmatovga'), p("bosh mutaxassis N. Karimova tomonidan"),
        p('ARIZA'),
        p("Menga 2027-yil 1-fevraldan 14-fevralgacha navbatdagi mehnat ta'tili berishingizni so'rayman."),
        p("Ta'til davrida vazifalarimni S. Aliyev bajarib turadi, u bilan kelishilgan."),
        p('Sana: 2027-yil 15-yanvar'), p('Imzo: ____________ N. Karimova'),
      ),
      steps: [
        { say: "Avval sahifa. «{layout}» bo'limida «{margins}» → «{customMargins}» ni tanlang. Chapdan 3, o'ngdan 1,5, yuqori va pastdan 2 sm yozib, OK ni bosing.", target: 'margins', field: 'mLeft', why: "Chap hoshiya kengroq: hujjat shu tomondan papkaga tikiladi. Hoshiyani boshida qo'ygan ma'qul, keyin o'zgartirsangiz matn qayta joylashadi.", check: page({ left: 3, right: 1.5, top: 2, bottom: 2 }), solve: [['margins', { left: 3, right: 1.5, top: 2, bottom: 2 }]] },
        { say: "Butun hujjatni belgilang va shriftini Times New Roman qiling.", select: '*', target: 'font', why: "Butun hujjat bitta shriftga o'tdi, keyingi amallar faqat ko'rinishni aniqlashtiradi.", check: allText({ font: TNR }), solve: [['font', TNR]] },
        { say: "Belgilash turgan holda o'lchamni 14 qiling.", select: '*', target: 'size', why: "14 o'lcham bosma hujjatda bemalol o'qiladi.", check: allText({ size: 14 }), solve: [['size', 14]] },
        { say: "Birinchi uch qatorni belgilang va «{right}» tugmasini bosing.", at: ['«Baraka»', 'bosh mutaxassis'], target: 'right', why: "Arizada kimga va kimdan yozilgani o'ng yuqorida turadi: hujjatni qabul qilgan odam avval shuni ko'radi.", check: para(['«Baraka»', 'B. Toshmatovga', 'bosh mutaxassis'], { align: 'right' }), solve: [['right']] },
        { say: "Kursorni «ARIZA» so'ziga qo'yib, uni o'rtaga tekislang.", at: 'ARIZA', target: 'center', why: "Hujjat turi varaq o'rtasida turibdi va matn o'zgarsa ham o'rtada qoladi.", check: para('ARIZA', { align: 'center' }), solve: [['center']] },
        { say: "«ARIZA» so'zini belgilab, qalin qiling.", select: 'ARIZA', target: 'bold', why: "Hujjat nomi matndan ajraldi. Asosiy matn oddiy qalinlikda qoladi.", check: style('ARIZA', { bold: true }), solve: [['bold']] },
        { say: "Matnning ikki abzasini belgilang, abzas oynasini oching va «{firstLine}» ga 1,25 yozing.", at: ['Menga', "Ta'til davrida"], target: 'paraDialog', field: 'firstLine', why: "Ikki abzas bir xil chekindi: birga belgilangan abzaslarga sozlama birga qo'llanadi.", check: para(['Menga', "Ta'til davrida"], { firstLine: 1.25 }), solve: [['paraDialog', { firstLine: 1.25 }]] },
        { say: "Hujjat tayyor. «{file}» → «{saveAs}» ni bosing, faylga tushunarli nom bering va saqlang. Fayl kompyuteringizga tushadi, uni haqiqiy Word'da ochib ko'ring.", target: 'saveAs', why: "Fayl kompyuteringizga tushdi. Nomida hujjat turi va sana bo'lsa, keyin topish oson bo'ladi.", check: saved(), solve: [['save']] },
      ],
    },
    solo: {
      say: "Tushuntirish xatini rasmiylashtiring. Qavs ichidagi joyga sababni o'z so'zlaringiz bilan yozing, haqiqiy shaxsiy ma'lumot kiritish shart emas.",
      doc: doc(
        p("«Baraka» MCHJ kadrlar bo'limi boshlig'i"), p('S. Rahimovga'), p('menejer J. Aliyev tomonidan'),
        p('TUSHUNTIRISH XATI'),
        p("Men, Jasur Aliyev, 2027-yil 12-yanvar kuni ishga 40 daqiqa kechikib keldim. Sababi: [sababni yozing]"),
        p("Bundan keyin kechikish holati takrorlanmasligi uchun choralar ko'raman."),
        p('Sana: 2027-yil 13-yanvar'), p('Imzo: ____________ J. Aliyev'),
      ),
      items: [
        { say: "Hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm", target: 'margins', field: 'mLeft', check: page({ left: 3, right: 1.5, top: 2, bottom: 2 }), solve: [{ run: ['margins', { left: 3, right: 1.5, top: 2, bottom: 2 }] }] },
        { say: "Qavs o'rniga sabab yozilgan (kamida 20 belgi)", target: null, check: filled('Sababi:', 20), solve: [{ select: '[sababni yozing]', text: "avtobus yo'lda buzilib qoldi va keyingisini kutdim." }] },
        { say: "Butun matn Times New Roman, 14", target: 'font', check: allText({ font: TNR, size: 14 }), solve: [{ select: '*', run: ['font', TNR] }, { select: '*', run: ['size', 14] }] },
        { say: "Kimga va kimdan qismi (uch qator) o'ngda", target: 'right', check: para(['«Baraka»', 'S. Rahimovga', 'menejer'], { align: 'right' }), solve: [{ at: ['«Baraka»', 'menejer'], run: ['right'] }] },
        { say: "Sarlavha o'rtada va qalin, qolgan matn qalin emas", target: 'center', check: every(para('TUSHUNTIRISH XATI', { align: 'center' }), style('TUSHUNTIRISH XATI', { bold: true }), allText({ bold: false }, ['TUSHUNTIRISH XATI'])), solve: [{ at: 'TUSHUNTIRISH XATI', run: ['center'] }, { select: 'TUSHUNTIRISH XATI', run: ['bold'] }] },
        { say: "Ikki asosiy abzas eniga tekislangan, birinchi qatori 1,25 sm ichkarida", target: 'paraDialog', field: 'firstLine', check: para(['Men, Jasur', 'Bundan keyin'], { align: 'justify', firstLine: 1.25 }), solve: [{ at: ['Men, Jasur', 'Bundan keyin'], run: ['paraDialog', { textAlign: 'justify', firstLine: 1.25 }] }] },
        { say: "Oxirida hujjat .docx qilib saqlangan", target: 'saveAs', check: saved(), solve: [{ run: ['save'] }] },
      ],
    },
  },
};
