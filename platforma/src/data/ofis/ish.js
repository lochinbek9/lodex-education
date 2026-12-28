// 8-modul: ofis ishi. Tuzilish izohi word.js boshida. Oxirgi dars — imtihon: exam { minutes, pass, docs: [{ name, say, doc, items }] }, look — takrorlash uchun dars. Ismlar, tashkilotlar va raqamlar mashq uchun o'ylab topilgan
import { allText, band, caption, computed, every, fielded, hasText, list, mailed, merged, newPage, noBrackets, noEdits, noText, numbered, ordered, page, para, refers, replied, resolved, row, settled, style, styled, table, tabStop, tabbed, templated, toc, tracking } from '../../lessons/word/checks.js';
import { doc, p, t, tbl, TNR, withAttrs } from './hujjat.js';

const NORMAL = { font: TNR, size: 14, color: null, align: 'justify', line: 1.5, after: 0 };
const MARGINS = { left: 3, right: 1.5, top: 2, bottom: 2 };
const BASE = { margins: MARGINS, styles: { normal: NORMAL, title: { font: TNR, size: 14, bold: true, color: null, align: 'center', before: 0, after: 12 }, h1: { font: TNR, size: 14, bold: true, color: null, align: 'left', before: 12, after: 6 }, caption: { font: TNR, size: 12, color: null, align: 'left', before: 6, after: 6 } } };
const work = (attrs, ...content) => withAttrs(doc(...content), { ...BASE, ...attrs });
const head = text => p(text, { styleId: 'title' });
const say = (...content) => p(content, { firstLine: 1.25 });
const flat = text => p(text, { textAlign: 'left' });
const ins = (text, by, at) => t(text, [{ type: 'ins', attrs: { by, at } }]);
const del = (text, by, at) => t(text, [{ type: 'del', attrs: { by, at } }]);
const on = (id, text) => t(text, [{ type: 'comment', attrs: { id } }]);
const sum = (cell, expr, fmt = 'int') => ({ cells: [cell, cell], run: ['calc', { expr, fmt }] });
const field = (select, name) => ({ select, run: ['mailField', name] });
const RIGHT = { pos: 16.5, align: 'right', leader: 'none' };

// Shartnoma matni: tarkibi bir xil, sonlari boshqa
const PARTY = '«Baraka Savdo» MCHJ', TENANT = '«Yorqin Kitob» MCHJ';

export const WORD_LESSONS = {
  'w8-1': {
    goal: "Jadval qatorlarini kerakli tartibga keltirasiz, summa va jamini formula bilan hisoblaysiz va son o'zgarganda natijani yangilaysiz.",
    body: `Hisobotdagi kichik jadvalni Excel'ga ko'chirib o'tirish shart emas: Word qatorlarni saralaydi va oddiy hisobni o'zi bajaradi. Lekin uning ishlash qoidasi Excel'nikidan farq qiladi, va shu farqni bilmaslik hisobotda noto'g'ri summa qolishiga olib keladi.

## Saralash

Kursor jadvalda tursa, «{tableTab}» bo'limida «{sort}» tugmasi chiqadi. Oynada to'rt narsa so'raladi:

| Maydon | Nimani hal qiladi |
| --- | --- |
| «{soBy}» | Qaysi ustun bo'yicha tartiblanadi |
| «{soType}» | Qiymat qanday o'qiladi: matn, son yoki sana |
| «{soDir}» | O'sish yoki kamayish tartibida |
| «{soHead}» | Birinchi qator ustun nomlarimi yoki oddiy ma'lumotmi |

**Tur nega muhim.** «{so_text}» tanlansa, Word belgilarni chapdan o'ngga solishtiradi: «100» «9» dan oldin turadi, chunki 1 raqami 9 dan kichik. Sanada ham shunday: matn sifatida 02.03.2027 01.12.2027 dan keyin keladi. Son ustuni uchun «{so_number}», sana uchun «{so_date}» tanlanadi.

**«Jami» qatori.** Kursor jadvalda shunchaki tursa, Word butun jadvalni saralaydi, «Jami» qatori ham boshqalar orasiga kirib ketadi. Shuning uchun avval **faqat ma'lumot qatorlarini belgilang**. Sarlavha belgilanmagan bo'lsa, «{so_no}» tanlanadi.

Birlashtirilgan katagi bor qatorlarni Word saralamaydi. Bir ustunda qiymatlar takrorlansa (masalan, bo'lim nomi), haqiqiy Word'da ikkinchi ustun ham beriladi: «Затем по» (Then by).

## Formula

«{calc}» tugmasi kursor turgan katakka natija qo'yadi. Formula «=» bilan boshlanadi:

| Formula | Ma'nosi |
| --- | --- |
| =SUM(ABOVE) | Yuqoridagi sonlar yig'indisi |
| =SUM(LEFT) | Chapdagi sonlar yig'indisi |
| =AVERAGE(C2:C6) | C ustunining 2-qatoridan 6-qatorigacha o'rtachasi |
| =B2*C2 | Ikki katakning ko'paytmasi |

Kataklar Excel'dagidek nomlanadi: ustunlar A, B, C…, qatorlar 1, 2, 3… Sarlavha ham qator hisoblanadi, shuning uchun birinchi ma'lumot odatda 2-qatorda turadi. Funksiya nomlari ruscha Word'da ham inglizcha yoziladi. «{caFmt}» natijani o'qishli qiladi: «{ca_int}» tanlansa, 6575000 o'rniga 6 575 000 chiqadi.

ABOVE bo'sh katakkacha sanaydi. Ustun o'rtasida bo'sh katak bo'lsa, undan yuqoridagi sonlar yig'indiga kirmay qoladi. Qiymat yo'q joyga 0 yozing.

## Eng muhim farq: Word o'zi qayta hisoblamaydi

Excel'da son o'zgarsa, jami shu zahoti yangilanadi. Word'da natija **eskiligicha turadi**. Uni yangilash uchun jadvalni yoki butun hujjatni belgilab, **F9** bosiladi. Imzoga yuborishdan oldingi odat: Ctrl + A, F9, keyin jamini kalkulyatorda bir marta tekshirish.

## Tartib: avval saralash, keyin hisoblash

=B2*C2 formulasi qator bilan birga ko'chadi, lekin undagi manzil o'zgarmaydi. 2-qatordagi formula saralashdan keyin 5-qatorga tushsa ham, hali B2 va C2 ni ko'paytiradi, va F9 dan keyin noto'g'ri summa chiqadi. Avval qatorlarni joyiga qo'ying, keyin formula yozing.

Hisob ko'p yoki tez-tez o'zgaradigan bo'lsa, uni Excel'da qiling va Word'ga tayyor jadvalni qo'ying.

## Ko'p uchraydigan xatolar

- **«!Синтаксическая ошибка» chiqdi.** Formula noto'g'ri yozilgan: qavs yopilmagan yoki funksiya nomi xato.
- **Jami ustun nomidagi yilni ham qo'shib yubordi.** Ustun nomi «2026» bo'lsa, Word uni ham son deb oladi. Aniq oraliq bering: =SUM(B2:B6), yoki birinchi qatorga «{repeatHead}» ni yoqing: bunday qator hisobga kirmaydi.
- **O'rtacha noto'g'ri.** =AVERAGE(ABOVE) «Jami» qatoridan pastda tursa, jamini ham bitta qiymat deb oladi. Oraliqni o'zingiz yozing.`,
    guided: {
      doc: work({},
        head("Ofis uchun xarid ro'yxati"),
        tbl([['Mahsulot', 'Soni', "Narxi, so'm", "Summa, so'm"], ["Printer qog'ozi", '40', '58 000', ''], ['Kartrij', '12', '240 000', ''], ['Papka', '150', '4 500', ''], ['Stepler', '8', '35 000', ''], ['Doska markeri', '60', '7 000', ''], ['Jami', '', '', '']]),
        say("Xarid birinchi chorak byudjetidan amalga oshiriladi."),
      ),
      steps: [
        { say: "Mahsulotlarni alifbo tartibiga keltiramiz. Sarlavha va «Jami» ga tegmasdan, beshta mahsulot qatorini belgilang. «{tableTab}» bo'limida «{sort}» ni bosing: birinchi ustun, «{so_text}», «{so_asc}», «{so_no}».", cells: [4, 23], target: 'sort', field: 'soBy', why: "Beshta qator butunligicha ko'chdi: soni va narxi o'z mahsuloti bilan qoldi. «Jami» belgilanmagani uchun pastda turibdi.", check: ordered(['Doska markeri', 'Kartrij', 'Papka', "Printer qog'ozi", 'Stepler'], { last: 'Jami' }), solve: [['sort', { by: 0, type: 'text', dir: 'asc', head: 'no' }]] },
        { say: "Kursorni doska markerining summa katagiga qo'ying va «{calc}» ni bosing. Bu 2-qator: formula =B2*C2, ko'rinishi «{ca_int}».", cells: [7, 7], target: 'calc', field: 'calc', why: "60 × 7 000 = 420 000. Oynada Word o'zi =SUM(LEFT) ni taklif qildi, lekin u soni bilan narxini qo'shib yuborgan bo'lardi.", check: computed('Doska markeri', 420000, { fmt: 'int' }), solve: [['calc', { expr: '=B2*C2', fmt: 'int' }]] },
        { say: "Qolgan to'rt mahsulot summasini ham hisoblang. Qator raqami har safar bittaga oshadi: =B3*C3, =B4*C4, =B5*C5, =B6*C6.", cells: [11, 11], target: 'calc', field: 'calc', why: "Excel'dagi kabi pastga tortib ko'chirish Word'da yo'q. Shuning uchun uzun jadvallar Excel'da hisoblanadi.", check: every(computed('Kartrij', 2880000, { fmt: 'int' }), computed('Papka', 675000, { fmt: 'int' }), computed("Printer qog'ozi", 2320000, { fmt: 'int' }), computed('Stepler', 280000, { fmt: 'int' })), solve: [sum(11, '=B3*C3'), sum(15, '=B4*C4'), sum(19, '=B5*C5'), sum(23, '=B6*C6')] },
        { say: "Kursorni «Jami» qatorining oxirgi katagiga qo'yib, «{calc}» ni bosing: =SUM(ABOVE), ko'rinishi «{ca_int}».", cells: [27, 27], target: 'calc', field: 'calc', why: "Beshta summa qo'shildi: 6 575 000. Ustun nomida raqam yo'q, shuning uchun u hisobga kirmadi.", check: computed('Jami', 6575000, { fmt: 'int', fn: 'ABOVE' }), solve: [['calc', { expr: '=SUM(ABOVE)', fmt: 'int' }]] },
        { say: "Buyurtma o'zgardi: kartrij 12 emas, 20 dona kerak. «12» ni belgilab, «20» deb yozing va summalarga qarang.", select: '12', target: null, why: "Soni 20, summasi esa hali 2 880 000: Word o'zi qayta hisoblamadi. Shu holda chop etilsa, hujjatda xato ketadi.", check: row('Kartrij', ['Kartrij', '20', '240 000']), solve: [{ select: '12', text: '20' }] },
        { say: "Butun hujjatni belgilab (Ctrl + A), F9 ni bosing.", select: '*', target: 'fields', why: "Kartrij 4 800 000, jami 8 495 000 bo'ldi. Hujjatni topshirishdan oldin shu ikki tugmani odat qiling.", check: every(computed('Kartrij', 4800000), computed('Jami', 8495000)), solve: [{ select: '*', key: 'F9' }] },
      ],
    },
    solo: {
      say: "Filiallar savdosi jadvalini yakunlang. Summalar ming so'mda. Tartibga e'tibor bering: qaysi amal birinchi bo'lishi kerak?",
      doc: work({},
        head("Filiallar savdosi, dekabr"),
        tbl([['Filial', 'Reja', 'Amalda', 'Farq'], ['Chilonzor', '120 000', '131 400', ''], ['Yunusobod', '150 000', '142 800', ''], ['Samarqand', '90 000', '97 250', ''], ['Buxoro', '70 000', '61 900', ''], ['Andijon', '80 000', '88 300', ''], ['Jami', '', '', ''], ["O'rtacha", '', '', '']]),
        say("Eng yuqori savdo [FILIAL] filialida qayd etildi."),
      ),
      items: (() => {
        const order = { cells: [4, 23], run: ['sort', { by: 2, type: 'number', dir: 'desc', head: 'no' }] }, diffs = [7, 11, 15, 19, 23].map((c, i) => sum(c, `=C${i + 2}-B${i + 2}`)), totals = [25, 26, 27].map(c => sum(c, '=SUM(ABOVE)'));
        const farq = [['Yunusobod', -7200], ['Chilonzor', 11400], ['Samarqand', 7250], ['Andijon', 8300], ['Buxoro', -8100]];
        return [
          { say: "Filiallar amaldagi savdo bo'yicha kattadan kichikka tartiblangan, «Jami» va «O'rtacha» oxirida qolgan", target: null, check: ordered(['Yunusobod', 'Chilonzor', 'Samarqand', 'Andijon', 'Buxoro', 'Jami', "O'rtacha"]), solve: [order] },
          { say: "«Farq» ustunida har filial uchun amaldagi savdodan reja formula bilan ayrilgan, minglar ajratib yozilgan", target: null, check: every(...farq.map(([k, v]) => computed(k, v, { fmt: 'int' }))), solve: diffs, full: [order, ...diffs] },
          { say: "«Jami» qatorida uchala ustun yig'indisi formula bilan hisoblangan", target: null, check: every(computed('Jami', 510000, { fmt: 'int' }), computed('Jami', 521650, { fmt: 'int' }), computed('Jami', 11650, { fmt: 'int' })), solve: totals, full: [order, ...diffs, ...totals] },
          { say: "«O'rtacha» qatorida amaldagi savdoning beshta filial bo'yicha o'rtachasi turibdi («Jami» unga kirmagan)", target: null, check: computed("O'rtacha", 104330, { fmt: 'int', fn: 'AVERAGE' }), solve: [sum(30, '=AVERAGE(C2:C6)')] },
          { say: "Ustun nomlari qalin", target: null, check: table({ head: ['Filial', 'Reja', 'Amalda', 'Farq'], boldHead: true }), solve: [{ run: ['boldHead'] }] },
          { say: "Xulosa gapida [FILIAL] o'rniga jadvaldagi birinchi filial yozilgan", target: null, check: every(hasText('Eng yuqori savdo Yunusobod filialida'), noBrackets()), solve: [{ select: '[FILIAL]', text: 'Yunusobod' }] },
        ];
      })(),
    },
    quiz: [
      { q: "Sonlar ustuni «Текст» turi bilan o'sish tartibida saralandi: 9, 100, 25. Qanday tartib chiqadi?", options: ['9, 25, 100', '100, 25, 9', '25, 9, 100'], answer: 1, why: "Matn birinchi belgisidan solishtiriladi: 1 < 2 < 9. Son sifatida saralash uchun turini «Число» qiling." },
      { q: "Jadvaldagi sonni tuzatdingiz, «Jami» o'zgarmadi. Sababi nima?", options: ["Formula o'chib ketgan", "Word natijani faqat F9 bosilganda yangilaydi", "Jadvalni qayta saralash kerak"], answer: 1, why: "Formula joyida, lekin natija oxirgi hisoblangan holida turadi. Ctrl + A, keyin F9." },
      { q: "Avval =B2*C2 kabi formulalar yozildi, keyin jadval saralandi va F9 bosildi. Nima bo'lishi mumkin?", options: ["Summalar boshqa qatorning sonlaridan hisoblanadi", "Hech narsa, manzillar qator bilan birga o'zgaradi", "Word saralashni rad etadi"], answer: 0, why: "Word formula ichidagi manzilni o'zgartirmaydi. Shuning uchun avval saralanadi, keyin hisoblanadi." },
      { q: "Ustun o'rtasidagi bitta katak bo'sh. =SUM(ABOVE) nimani qo'shadi?", options: ["Hamma sonlarni", "Faqat bo'sh katakdan pastdagilarini", "Hech narsani"], answer: 1, why: "Sanash yuqoriga qarab birinchi bo'sh katakkacha boradi. Qiymat yo'q joyga 0 yozing." },
    ],
  },

  'w8-2': {
    goal: "Bitta xat matnidan ro'yxatdagi har bir odam uchun alohida xat tayyorlaysiz va matnni qayta ishlatish uchun shablon qilib saqlaysiz.",
    body: `O'ttizta hamkorga bir xil mazmunda xat yuborish kerak, faqat nomi, summasi va sanasi boshqa. Nusxa ko'chirib, har birini qo'lda tuzatish yarim kun oladi, va bitta xatda oldingi mijozning nomi qolib ketadi. **Ommaviy xat** (слияние, mail merge) buni o'zi bajaradi.

## Ikki manba: matn va ro'yxat

- **Asosiy hujjat**: hammaga bir xil matn. O'zgaradigan joylarda maydon turadi: «Rahbar», «Qarz».
- **Qabul qiluvchilar ro'yxati**: jadval, odatda Excel fayli. Birinchi qatorda ustun nomlari, keyin har qatorda bitta qabul qiluvchi.

Word har qator uchun matnning bitta nusxasini oladi va maydonlarga shu qatordagi qiymatlarni qo'yadi.

Excel jadvaliga talab: birinchi qator — ustun nomlari, ular ustida sarlavha yoki bo'sh qator yo'q; bitta ustunda bitta ma'lumot; birlashtirilgan katak yo'q. Ustun nomi qisqa bo'lsin: «Qarz», «Muddat».

## Ish tartibi

«{mail}» bo'limidagi tugmalar chapdan o'ngga ish tartibida turadi:

1. «{mailStart}» → «{ms_letters}».
2. «{mailList}» → «{mailOld}» va Excel fayli.
3. Matndagi joyni belgilab, «{mailField}» dan ustun nomi tanlanadi.
4. «{mailEdit}»: kerak bo'lmaganlarning belgisi olib tashlanadi.
5. «{mailShow}»: maydon o'rnida haqiqiy qiymat ko'rinadi. Yonidagi o'qlar bilan keyingi xatga o'tiladi.
6. «{mailDone}» → «{mailDocs}»: hamma xat bitta yangi hujjatda ochiladi.

Oxirida «Печать документов» (Print Documents) ham bor, lekin undan darhol foydalanmang: avval alohida hujjatda ko'zdan kechiring, keyin chop eting.

## Matnni har qanday qiymatga moslash

Maydonga qo'shimcha to'g'ridan-to'g'ri ulanadi: «Rahbar»ga → «Karimov Anvar Salimovichga». Tinish belgisi va probel ham matnda turadi, maydonda emas. «Ism» va «Familiya» alohida ustun bo'lsa, **oralaridagi probelni o'zingiz qoldirasiz**, aks holda «MalikaErgasheva» chiqadi.

## Shablon

Shu xat har chorakda kerak bo'lsa, uni **shablon** qilib saqlang: «{file}» → «{saveAs}», «{fileType}» ro'yxatida «{ft_dotx}». Shablon (.dotx) oddiy hujjatdan bitta jihati bilan farq qiladi: ustida ikki marta bosilsa, asl fayl emas, uning **yangi nusxasi** ochiladi. Shuning uchun namuna tasodifan buzilmaydi. Shablonning o'zini tuzatish uchun u Word ichidan «Открыть» (Open) orqali ochiladi.

Oylik hisobot, buyruq, dalolatnoma, taklif xati uchun ham shunday shablon qiling: hoshiya, uslub, kolontitul va doimiy matn tayyor turadi.

## Ko'p uchraydigan xatolar

- **Xatda 12400000 chiqdi.** Excel'dagi son ko'rinishi Word'ga o'tmaydi. Oddiy yo'li: Excel'da summa ustunini matn qilib, «12 400 000» ko'rinishida yozish.
- **Sana 1/20/2027 bo'lib qoldi.** Sabab va yechim xuddi shunday: sanani matn ko'rinishida yozing.
- **Maydon nomi qo'lda terilgan.** «Qarz» deb yozilgan oddiy matn hamma xatda shunday qoladi. Maydon faqat tugma bilan qo'yiladi.
- **Ortiqcha odamga xat ketdi.** Ro'yxatni birlashtirishdan oldin tekshiring: xatlar sonini kutilgan son bilan solishtiring.

Ro'yxatda odamlarning shaxsiy ma'lumotlari bo'ladi. Uni faqat ish uchun ruxsat berilgan joyda saqlang va xat bilan birga yubormang.`,
    guided: {
      doc: work({},
        flat("[TASHKILOT] rahbari"),
        flat("[RAHBAR]ga"),
        head("ESLATMA XATI"),
        say("Hurmatli [RAHBAR]!"),
        say("Tashkilotingiz bilan tuzilgan [SHARTNOMA]-sonli shartnoma bo'yicha [QARZ] so'm to'lov kutilmoqda. Ushbu summani [MUDDAT] gacha o'tkazishingizni so'raymiz."),
        say("To'lov amalga oshirilgan bo'lsa, xatni e'tiborsiz qoldiring."),
        flat("Bosh hisobchi Aliyeva M. K."),
      ),
      steps: [
        { say: "«{mail}» bo'limini oching. «{mailStart}» ni bosib, «{ms_letters}» ni tanlang.", target: 'mailStart', why: "Hujjat ko'rinishi o'zgarmadi, lekin u endi ommaviy xatning asosiy matni.", check: mailed({ type: 'letters' }), solve: [['mailStart', 'letters']] },
        { say: "«{mailList}» → «{mailOld}» ni bosib, «{li_qarzdorlar}» faylini tanlang.", target: 'mailList', field: 'fileName', why: "Ro'yxat ulandi: beshta tashkilot, beshta ustun. Endi matnga ustun nomlarini qo'ysa bo'ladi.", check: mailed({ list: 'qarzdorlar' }), solve: [['mailList', { list: 'qarzdorlar' }]] },
        { say: "Birinchi qatordagi «[TASHKILOT]» ni qavslari bilan belgilab, «{mailField}» dan «Tashkilot» ni tanlang.", select: '[TASHKILOT]', target: 'mailField', why: "Kulrang fonda «Tashkilot» turibdi. Bu matn emas, maydon: har xatda o'z qiymatini oladi.", check: fielded('rahbari', 'Tashkilot'), solve: [['mailField', 'Tashkilot']] },
        { say: "«[RAHBAR]» ikki joyda bor: manzilda va murojaatda. Ikkalasini ham «Rahbar» maydoniga almashtiring. «ga» qo'shimchasi va undov belgisi joyida qolsin.", select: '[RAHBAR]', target: 'mailField', why: "Bitta ustun matnda istalgancha takrorlanadi. Qo'shimcha maydonga yopishib turibdi, shuning uchun ism bilan qo'shilib o'qiladi.", check: every(fielded('Hurmatli', 'Rahbar'), hasText('«Rahbar»ga'), hasText('Hurmatli «Rahbar»!'), noText('[RAHBAR]')), solve: [field('[RAHBAR]', 'Rahbar'), field('[RAHBAR]', 'Rahbar')] },
        { say: "Asosiy abzasdagi uch joyni ham maydonga almashtiring: «Shartnoma», «Qarz» va «Muddat».", select: '[SHARTNOMA]', target: 'mailField', why: "Matnda qavsli joy qolmadi. Xat tayyor, endi kimga borishini aniqlaymiz.", check: every(fielded('Tashkilotingiz', 'Shartnoma', 'Qarz', 'Muddat'), noBrackets()), solve: [field('[SHARTNOMA]', 'Shartnoma'), field('[QARZ]', 'Qarz'), field('[MUDDAT]', 'Muddat')] },
        { say: "Ikki tashkilotning qarzi 0, ularga eslatma kerak emas. «{mailEdit}» ni bosib, qarzi 0 bo'lgan qatorlarning belgisini olib tashlang.", target: 'mailEdit', why: "Uchta xat qoldi. Qarzi yo'q mijozga eslatma yuborish — eng noqulay xatolardan biri, shuning uchun ro'yxat har safar ko'riladi.", check: mailed({ skip: [1, 4] }), solve: [['mailEdit', { skip: [1, 4] }]] },
        { say: "«{mailShow}» ni bosing. Yonidagi o'ngga qaragan o'q («{mailNext}») bilan uchala xatni ko'rib chiqing.", target: 'mailShow', why: "Maydonlar o'rnida haqiqiy ism va summa turibdi. Hujjatning o'zi o'zgarmadi: tugma yana bosilsa, maydon nomlari qaytadi.", check: mailed({ shown: true }), solve: [['mailShow']] },
        { say: "«{mailDone}» → «{mailDocs}» ni bosing va «{mr_all}» ni tanlang.", target: 'mailDone', field: 'mrRange', why: "Uch xat bitta yangi hujjatga yig'ildi, har biri o'z sahifasida. Yuborishdan oldin shu hujjat boshidan oxirigacha ko'riladi.", check: merged(3), solve: [['mailDone', { range: 'all' }]] },
        { say: "Matn keyingi chorakda ham kerak bo'ladi. «{file}» → «{saveAs}» ni bosing, «{fileType}» ro'yxatida «{ft_dotx}» ni tanlab saqlang.", target: 'saveAs', why: "Yuklab olingan .dotx fayl shablon. Haqiqiy Word'da ochilsa, maydonlar joyida turadi, faqat ro'yxatni qaytadan ulaysiz.", check: templated(), solve: [['save', 'dotx']] },
      ],
    },
    solo: {
      say: "Kadrlar bo'limi nomzodlarni suhbatga chaqirmoqda. Matn tayyor, ro'yxat **nomzodlar.xlsx** faylida. Xat faqat holati «taklif» bo'lganlarga boradi.",
      doc: work({},
        head("SUHBATGA TAKLIF"),
        say("Hurmatli [ISM FAMILIYA]!"),
        say("Siz [LAVOZIM] lavozimi uchun yuborgan hujjatlaringiz ko'rib chiqildi. Sizni suhbatga taklif qilamiz."),
        say("Suhbat [SANA] kuni soat [VAQT] da bo'ladi. Shaxsni tasdiqlovchi hujjatni olib keling."),
        flat("Kadrlar bo'limi boshlig'i Rahimova S. N."),
      ),
      items: (() => {
        const type = { run: ['mailStart', 'letters'] }, data = { run: ['mailList', { list: 'nomzodlar' }] }, skip = { run: ['mailEdit', { skip: [2, 4] }] };
        const name = [{ select: '[ISM FAMILIYA]', text: '[ISM] [FAMILIYA]' }, field('[ISM]', 'Ism'), field('[FAMILIYA]', 'Familiya')], work0 = field('[LAVOZIM]', 'Lavozim'), when = [field('[SANA]', 'Sana'), field('[VAQT]', 'Vaqt')];
        return [
          { say: "Hujjat ommaviy xat turiga o'tkazilgan va nomzodlar ro'yxati ulangan", target: null, check: mailed({ type: 'letters', list: 'nomzodlar' }), solve: [type, data] },
          { say: "Murojaatda ism va familiya alohida maydonlar, oralarida bitta probel, oxirida undov belgisi", target: null, check: every(fielded('Hurmatli', 'Ism', 'Familiya'), hasText('Hurmatli «Ism» «Familiya»!')), solve: name, full: [type, data, ...name] },
          { say: "Lavozim ro'yxatdan olinadi", target: null, check: fielded('hujjatlaringiz', 'Lavozim'), solve: [work0], full: [type, data, work0] },
          { say: "Suhbat sanasi va vaqti ham ro'yxatdan olinadi", target: null, check: fielded('Suhbat', 'Sana', 'Vaqt'), solve: when, full: [type, data, ...when] },
          { say: "Rad etilgan ikki nomzodga xat tayyorlanmaydi", target: null, check: mailed({ list: 'nomzodlar', skip: [2, 4] }), solve: [skip], full: [type, data, skip] },
          { say: "Hamma xat bitta yangi hujjatga yig'ilgan, ular to'rtta", target: 'mailDone', check: every(merged(4), noBrackets()), solve: [{ run: ['mailDone', { range: 'all' }] }], full: [type, data, ...name, work0, ...when, skip, { run: ['mailDone', { range: 'all' }] }] },
          { say: "Asosiy matn shablon (.dotx) qilib saqlangan", target: 'saveAs', check: templated(), solve: [{ run: ['save', 'dotx'] }] },
        ];
      })(),
    },
    quiz: [
      { q: "Tayyor xatda «MalikaErgasheva» chiqdi. Qayerda tuzatiladi?", options: ["Excel'da ismdan keyin probel qo'shiladi", "Asosiy hujjatda ikki maydon orasiga probel qo'yiladi", "Har bir tayyor xatda qo'lda ajratiladi"], answer: 1, why: "Oraliq va tinish belgilari asosiy matnga tegishli. Bir marta tuzatilsa, hamma xatda to'g'rilanadi." },
      { q: ".dotx faylining ustida ikki marta bosildi. Nima ochiladi?", options: ["Shablon asosidagi yangi nomsiz hujjat", "Shablonning o'zi", "Faqat o'qish uchun nusxa"], answer: 0, why: "Shu sababli namuna saqlanib qoladi. Shablonning o'zini o'zgartirish uchun uni Word ichidan ochasiz." },
      { q: "Xatlarni chop etishdan oldin nega alohida hujjatga yig'ish kerak?", options: ["Boshqa yo'l yo'q", "Chop etish tezlashadi", "Har xatni ko'rib, xatoni qog'ozga chiqmasdan topish uchun"], answer: 2, why: "Ro'yxatdagi bo'sh katak yoki noto'g'ri summa faqat tayyor xatda ko'rinadi." },
      { q: "Ro'yxat uchun qaysi jadval yaraydi?", options: ["Birinchi qatorida ustun nomlari, keyin har qatorda bitta qabul qiluvchi", "Tepasida katta sarlavha va sana bor jadval", "Tashkilot nomi birlashtirilgan katakda turgan jadval"], answer: 0, why: "Word birinchi qatorni maydon nomlari deb o'qiydi. Sarlavha yoki birlashtirilgan katak bo'lsa, maydonlar noto'g'ri chiqadi." },
    ],
  },

  'w8-3': {
    goal: "Shartnoma matnini avtomatik raqamlangan, ichki havolalari ishlaydigan va imzoga tayyor hujjatga aylantirasiz.",
    body: `Shartnomada shakl xatosi mazmunga ta'sir qiladi: band raqami surilib ketsa, «2.2-bandda ko'rsatilgan muddat» boshqa bandni ko'rsatib qoladi. Shu darsda oldingi modullarda o'rgangan usullaringiz bitta hujjatda birlashadi.

Bu dars hujjatni **rasmiylashtirish** haqida. Matndagi shartlar o'quv namunasi, haqiqiy shartnoma mazmunini yurist bilan kelishing.

## Shartnomaning tuzilishi

| Qism | Nimaga e'tibor beriladi |
| --- | --- |
| Nomi va raqami | O'rtada, qalin |
| Joy va sana | Bitta qatorda: shahar chapda, sana o'ngda |
| Kirish | Tomonlarning to'liq nomi va keyin ishlatiladigan qisqa nomi: Buyurtmachi, Ijrochi |
| Bo'lim va bandlar | Avtomatik raqam: 1., 1.1., 1.2. |
| Rekvizit va imzolar | Ikki ustun, chiziqsiz jadval |

## Nomlar bir xil bo'lsin

Kirishda «Buyurtmachi» deyilgan tomon keyin «Mijoz» yoki «Xaridor» deb atalmaydi. Boshqa nom boshqa tomon deb tushunilishi mumkin. Tashkilot nomi shablonda qavsli joy bo'lsa, uni «{replace}» bilan **hamma joyda birdan** almashtiring: qo'lda qilinganda bittasi qolib ketadi.

Summa raqam va so'z bilan yoziladi: 4 800 000 (to'rt million sakkiz yuz ming) so'm. Ikkalasi mos kelmasa, nizo chiqadi, shuning uchun summa o'zgarganda ikkalasini ham tuzating.

## Raqamlar va havolalar

Bandlar «{multi}» bilan raqamlanadi, matn ichidagi «…-bandda» esa «{xref}» bilan qo'yiladi. Muzokara paytida band qo'shiladi yoki olib tashlanadi: raqamlar o'zi suriladi, havolalar esa **F9** bosilganda yangilanadi. F9 ni unutsangiz, matnda eski raqam qoladi.

## Kelishish

Ikkinchi tomon tuzatishlarini kuzatuvda yuboradi. Har birini o'qib, qabul qiling yoki rad eting. Imzo oldidan tekshiring:

- hal qilinmagan tuzatish va izoh qolmagan;
- qavsli to'ldirilmagan joy yo'q;
- havolalar yangilangan (Ctrl + A, F9);
- har varaqda sahifa raqami bor;
- imzo qatori matndan ajralib, bo'sh sahifada yolg'iz qolmagan.

Yakuniy matn PDF qilib yuboriladi. Ikkinchi tomon Word faylini qaytarsa, unda kuzatuvsiz o'zgartirish bo'lishi mumkin. Haqiqiy Word'da ikki nusxani solishtirish uchun «Рецензирование» → «Сравнить» (Review → Compare) bor.

## Ko'p uchraydigan xatolar

- **Raqamlar qo'lda yozilgan.** Bitta band qo'shilsa, qolganining hammasi va havolalar qo'lda tuzatiladi.
- **Imzo qismi probellar bilan surilgan.** Nom uzunroq bo'lsa, qator buziladi. Ikki ustunli chiziqsiz jadval ishlating.
- **Eski shartnomadan nusxa olingan, oldingi mijoz nomi qolgan.** Shuning uchun toza shablon saqlanadi.`,
    guided: {
      doc: work({},
        head("XIZMAT KO'RSATISH SHARTNOMASI № 14"),
        flat("Toshkent shahri                    20.01.2027"),
        say("[BUYURTMACHI] (keyingi o'rinlarda Buyurtmachi) nomidan direktor Karimov A. S. va «Toza Ofis» MCHJ (keyingi o'rinlarda Ijrochi) nomidan direktor Sobirov D. T. ushbu shartnomani tuzdilar."),
        ...["Shartnoma predmeti", "Ijrochi Buyurtmachining ofisini har ish kuni tozalaydi.", "Xizmat maydoni 240 kvadrat metr.", "Narx va to'lov", "Bir oylik xizmat narxi 4 800 000 (to'rt million sakkiz yuz ming) so'm.", "Buyurtmachi to'lovni har oyning 10-sanasigacha o'tkazadi.", "Javobgarlik", "To'lov [BAND]-bandda ko'rsatilgan muddatdan kechiksa, Ijrochi xizmatni to'xtatib turishi mumkin.", "Xizmat sifatsiz ko'rsatilsa, Ijrochi kamchilikni bir ish kunida bepul tuzatadi.", "Tomonlarning rekvizitlari"].map(x => p(x)),
        tbl([['Buyurtmachi', 'Ijrochi'], ['[BUYURTMACHI]', '«Toza Ofis» MCHJ'], ['Direktor Karimov A. S.', 'Direktor Sobirov D. T.']]),
      ),
      steps: [
        { say: "Buyurtmachi nomi kirishda ham, rekvizitda ham kerak. «{home}» bo'limida «{replace}» ni bosing: «[BUYURTMACHI]» o'rniga «" + PARTY + "».", target: 'replace', why: "Ikkala joy bir martada to'ldi va aynan bir xil yozildi.", check: every(hasText(PARTY, 2), noText('[BUYURTMACHI]')), solve: [['replace', { find: '[BUYURTMACHI]', to: PARTY }]] },
        { say: "«Shartnoma predmeti» dan «Tomonlarning rekvizitlari» gacha belgilab, «{multi}» bilan 1. / 1.1. raqamlashni yoqing.", at: ['Shartnoma predmeti', 'Tomonlarning rekvizitlari'], target: 'multi', why: "O'nta qator hozircha bitta darajada. Bo'lim qaysi, band qaysi — endi shuni ko'rsatamiz.", check: numbered({ 'Shartnoma predmeti': '1.', 'Tomonlarning rekvizitlari': null }), solve: [['multi', 'legal']] },
        { say: "Bandlarni ichkariga o'tkazing. Birinchi bo'limning ikki bandini belgilab «{indent}» ni bosing, keyin ikkinchi va uchinchi bo'lim bandlarini ham shunday qiling.", at: ['Ijrochi Buyurtmachining', 'Xizmat maydoni'], target: 'indent', why: "To'rt bo'lim 1–4 raqamini oldi, bandlar esa 1.1. dan 3.2. gacha.", check: numbered({ 'Xizmat maydoni': '1.2.', 'Bir oylik xizmat': '2.1.', 'Buyurtmachi to\'lovni': '2.2.', 'Xizmat sifatsiz': '3.2.', 'Tomonlarning rekvizitlari': '4.' }), solve: [['indent'], { at: ['Bir oylik xizmat', "Buyurtmachi to'lovni"], run: ['indent'] }, { at: ["To'lov [BAND]", 'Xizmat sifatsiz'], run: ['indent'] }] },
        { say: "3.1-bandda «[BAND]» ni belgilang. «{refs}» bo'limida «{xref}» ni bosing: «{xk_num}», «{xs_num_num}», keyin to'lov muddati haqidagi 2.2-band.", select: '[BAND]', target: 'xref', field: 'xrItem', why: "Matnda 2.2 chiqdi. U qo'lda yozilmagan, bandning o'ziga bog'langan.", check: refers('kechiksa', "Buyurtmachi to'lovni", 'num'), solve: [['xref', { kind: 'num', show: 'num', item: 5 }]] },
        { say: "Muzokarada yangi shart qo'shildi. Kursorni 2.1-band oxiriga qo'yib, Enter ni bosing va «Narx yil davomida o'zgarmaydi.» deb yozing.", at: 'Bir oylik xizmat', target: null, why: "Yangi band 2.2. bo'ldi, to'lov muddati esa 2.3. ga surildi. 3.1-banddagi havolaga qarang: u hali 2.2 ni ko'rsatyapti.", check: numbered({ 'Narx yil davomida': '2.2.', "Buyurtmachi to'lovni": '2.3.' }), solve: [{ at: 'Bir oylik xizmat', enter: 'keep', text: "Narx yil davomida o'zgarmaydi." }] },
        { say: "Butun hujjatni belgilab (Ctrl + A), F9 ni bosing.", select: '*', target: 'fields', why: "Havola 2.3 bo'ldi. F9 bosilmaganda, shartnoma to'lov muddati o'rniga narx haqidagi bandni ko'rsatib qolardi.", check: every(refers('kechiksa', "Buyurtmachi to'lovni", 'num'), numbered({ "Buyurtmachi to'lovni": '2.3.' })), solve: [{ select: '*', key: 'F9' }] },
        { say: "Shahar bilan sana orasidagi probellarni belgilab, o'rniga Tab bosing. Keyin «{paraDialog}» → «{tabs}» da 16,5 sm ga «{sRight}» to'xtashini qo'ying.", gap: 'Toshkent shahri', target: 'tabs', field: 'tabPos', why: "Sana aynan o'ng hoshiyada tugaydi: 21 − 3 − 1,5 = 16,5 sm.", check: every(tabbed(['Toshkent shahri']), tabStop(['Toshkent shahri'], { pos: 16.5, align: 'right' })), solve: [{ gap: 'Toshkent shahri', key: 'tab' }, { at: 'Toshkent shahri', run: ['tabs', RIGHT] }] },
        { say: "Rekvizitlar jadvalining hamma kataklarini belgilang va «{tableDesign}» bo'limida «{borders}» → «{b_none}» ni tanlang.", cells: [0, 5], target: 'borders', why: "Ikki tomon yonma-yon turibdi, chiziqlar esa ko'rinmaydi. Nom uzunroq bo'lsa ham, ikkinchi ustun surilmaydi.", check: table({ rows: 3, cols: 2, noBorders: true }), solve: [['borders', 'none']] },
        { say: "Varaqlar almashtirib qo'yilmasligi uchun «{insert}» → «{pageNum}» dan pastda o'rtaga raqam qo'ying.", target: 'pageNum', why: "Shartnoma imzoga tayyor: raqamlar va havolalar avtomatik, tomonlar nomi bir xil, varaqlar raqamlangan.", check: band({ pageNum: 'bc' }), solve: [['pageNum', 'bc']] },
      ],
    },
    solo: {
      say: "Ijara shartnomasini imzoga tayyorlang. Ijaraga oluvchi: **" + TENANT + "**. Ikkinchi tomon matnga bitta tuzatish kiritgan.",
      doc: work({},
        head("IJARA SHARTNOMASI № 7"),
        flat("Samarqand shahri               25.01.2027"),
        say("«Registon Plaza» MCHJ (keyingi o'rinlarda Ijaraga beruvchi) nomidan direktor Hakimov U. B. va [IJARACHI] (keyingi o'rinlarda Ijarachi) nomidan direktor Saidova G. R. ushbu shartnomani tuzdilar."),
        ...["Shartnoma predmeti", "Ijaraga beruvchi 85 kvadrat metrli xonani Ijarachiga foydalanish uchun beradi.", "Ijara muddati 12 oy.", "Ijara haqi", "Bir oylik ijara haqi 6 500 000 ([SO'Z BILAN]) so'm."].map(x => p(x)),
        p(["Ijarachi haqni har oyning ", del('5', 'Saidova G. R.', '2027-01-18'), ins('20', 'Saidova G. R.', '2027-01-18'), '-sanasigacha to\'laydi.']),
        ...["Shartnomani bekor qilish", "Haq [BAND]-bandda ko'rsatilgan muddatda ikki oy ketma-ket to'lanmasa, shartnoma bekor qilinishi mumkin.", "Tomonlarning rekvizitlari"].map(x => p(x)),
        tbl([['Ijaraga beruvchi', 'Ijarachi'], ['«Registon Plaza» MCHJ', '[IJARACHI]'], ['Direktor Hakimov U. B.', 'Direktor Saidova G. R.']]),
      ),
      items: (() => {
        const no = { run: ['reject', 'all'] }, who = { run: ['replace', { find: '[IJARACHI]', to: TENANT }] };
        const nums = [{ at: ['Shartnoma predmeti', 'Tomonlarning rekvizitlari'], run: ['multi', 'legal'] }, { at: ['Ijaraga beruvchi 85', 'Ijara muddati 12'], run: ['indent'] }, { at: ['Bir oylik ijara', 'Ijarachi haqni'], run: ['indent'] }, { at: 'ikki oy ketma-ket', run: ['indent'] }];
        const link = { select: '[BAND]', run: ['xref', { kind: 'num', show: 'num', item: 5 }] };
        return [
          { say: "Rahbar to'lov sanasini o'zgartirishga rozi emas: 5-sana qolgan, hujjatda hal qilinmagan tuzatish yo'q", target: null, check: every(noEdits(), hasText('har oyning 5-sanasigacha')), solve: [no] },
          { say: "Ijarachining to'liq nomi ikkala joyda ham yozilgan", target: null, check: every(hasText(TENANT, 2), noText('[IJARACHI]')), solve: [who] },
          { say: "6 500 000 summasi so'z bilan ham yozilgan", target: null, check: hasText("6 500 000 (olti million besh yuz ming) so'm"), solve: [{ select: "[SO'Z BILAN]", text: 'olti million besh yuz ming' }] },
          { say: "To'rt bo'lim 1.–4., ularning bandlari 1.1., 1.2., 2.1., 2.2. va 3.1. deb avtomatik raqamlangan", target: null, check: numbered({ 'Shartnoma predmeti': '1.', 'Ijara muddati': '1.2.', 'Bir oylik ijara': '2.1.', 'Ijarachi haqni': '2.2.', 'Shartnomani bekor': '3.', 'ikki oy ketma-ket': '3.1.', 'Tomonlarning rekvizitlari': '4.' }), solve: nums, full: [no, ...nums] },
          { say: "Bekor qilish bandidagi [BAND] o'rnida to'lov muddati bandiga avtomatik havola turibdi", target: null, check: refers('ikki oy ketma-ket', 'Ijarachi haqni', 'num'), solve: [link], full: [no, ...nums, link] },
          { say: "Shahar chapda, sana o'ng hoshiyada, oralarida probel emas, Tab", target: null, check: every(tabbed(['Samarqand shahri']), tabStop(['Samarqand shahri'], { pos: 16.5, align: 'right' })), solve: [{ gap: 'Samarqand shahri', key: 'tab' }, { at: 'Samarqand shahri', run: ['tabs', RIGHT] }] },
          { say: "Rekvizitlar jadvali chiziqsiz", target: null, check: table({ rows: 3, cols: 2, noBorders: true }), solve: [{ cells: [0, 5], run: ['borders', 'none'] }] },
          { say: "Sahifa raqami pastda, o'rtada", target: null, check: band({ pageNum: 'bc' }), solve: [{ run: ['pageNum', 'bc'] }] },
        ];
      })(),
    },
    quiz: [
      { q: "Shartnomaga yangi 2.2-band qo'shildi, eski 2.2 esa 2.3 bo'ldi. Matndagi «2.2-bandda» avtomatik havolasi nima bo'ladi?", options: ["O'zi darhol 2.3 ga o'zgaradi", "F9 bosilguncha 2.2 bo'lib turadi", "O'chib ketadi"], answer: 1, why: "Raqamlash darhol yangilanadi, maydonlar esa yangilanguncha eski matnini ko'rsatadi." },
      { q: "Kirishda «Ijrochi», 3-bo'limda esa «Pudratchi» yozilgan. Nega bu xato?", options: ["So'z uzunroq", "Uslub har xil chiqadi", "Uchinchi tomon haqida gap ketayotgandek tushuniladi"], answer: 2, why: "Shartnomada bitta tomon boshidan oxirigacha bitta nom bilan ataladi." },
      { q: "Imzo oldidan qaysi biri tekshirilmasa ham bo'ladi?", options: ["Hal qilinmagan tuzatishlar", "Yashirin belgilar yoqilganmi", "Havolalar yangilanganmi"], answer: 1, why: "Yashirin belgilar chop etilmaydi va matnga ta'sir qilmaydi. Qolgan ikkitasi hujjat mazmunini o'zgartiradi." },
    ],
  },

  'w8-4': {
    goal: "Buyruq, hisobot va ommaviy xatni belgilangan vaqtda, ustoz yordamisiz talab bo'yicha tayyorlaysiz.",
    body: `Bu darsda yangi mavzu yo'q. Uchta hujjatni ishdagidek tayyorlaysiz: talablar yozilgan, qaysi tugma kerakligini o'zingiz hal qilasiz.

## Qanday o'tadi

- **Buyruq**: xom matnni rasmiy ko'rinishga keltirish.
- **Hisobot**: sarlavhalar, mundarija, jadval va hisob.
- **Taklif xati**: hamkasblar tuzatishi, izoh va ommaviy xat.

Hujjatlar orasida istalgancha o'tasiz. Talablar imtihon paytida belgilanib bormaydi: haqiqiy ishda ham hech kim har amaldan keyin «to'g'ri» demaydi.

## Vaqtni taqsimlash

1. Avval uchala topshiriqni ham o'qib chiqing, 2–3 daqiqa.
2. Butun hujjatga tegishli sozlamadan boshlang: hoshiya, shrift, oraliq. Keyin alohida qatorlar.
3. Tiqilib qolsangiz, o'sha talabni qoldiring va keyingisiga o'ting.
4. Oxirgi 5 daqiqani tekshirishga qoldiring.

## Topshirishdan oldin

- Qavsli joy, eski nom, ortiqcha probel qolmaganmi?
- Mundarija va jadvaldagi hisob yangilanganmi? Oxirgi o'zgarishdan keyin F9 bosilganmi?
- «Jami» qatori oxirida turibdimi?
- Hal qilinmagan tuzatish va ochiq izoh qolmaganmi?

Natijada har bir talab bo'yicha xulosa va bajarilmaganlari uchun takrorlanadigan dars ko'rsatiladi. Imtihonni istalgancha qayta topshirsa bo'ladi. Bu kurs ichidagi sinov: ish beruvchining talablari boshqacha bo'lishi mumkin.`,
    exam: {
      minutes: 60, pass: 80,
      docs: [{
        name: 'Buyruq',
        say: "Xom matnni rasmiy buyruq ko'rinishiga keltiring.",
        doc: doc(
          p('BUYRUQ'), p("Yillik inventarizatsiya to'g'risida"),
          p("«Hamkor Savdo» MCHJ omborlaridagi moddiy boyliklar hisobini aniqlashtirish va yillik hisobotni to'g'ri tuzish maqsadida"),
          p('BUYURAMAN:'),
          p("Inventarizatsiya 2027-yil 11–15 yanvar kunlari o'tkazilsin."), p("Komissiya raisi etib ombor mudiri Nazarov S. A. tayinlansin."), p("Natijalar 18-yanvargacha buxgalteriyaga topshirilsin."),
          p("«Hamkor Savdo» MCHJ filiallari rahbarlari komissiya ishiga ko'maklashsin. Buyruq ijrosi nazorati bosh hisobchiga yuklansin."),
          p('Direktor                         Karimov A. S.'),
        ),
        items: [
          { say: "Hoshiyalar: chap 3 sm, o'ng 1,5 sm, yuqori va pastki 2 sm", look: 'w3-3', check: page(MARGINS), solve: [{ run: ['margins', MARGINS] }] },
          { say: "Butun matn Times New Roman, 14", look: 'w1-1', check: allText({ font: TNR, size: 14 }), solve: [{ select: '*', run: ['font', TNR] }, { select: '*', run: ['size', 14] }] },
          { say: "Hamma qatorda oraliq 1,5", look: 'w1-2', check: para(['BUYRUQ', 'Yillik inventarizatsiya', 'aniqlashtirish', 'BUYURAMAN', '11–15 yanvar', 'Komissiya raisi', 'Natijalar', 'filiallari rahbarlari', 'Direktor'], { line: 1.5 }), solve: [{ select: '*', run: ['line', 1.5] }] },
          { say: "«BUYRUQ» so'zi va mavzu qatori o'rtada. «BUYRUQ» qalin, imzo qatori qalin emas", look: 'w1-2', check: every(para(['BUYRUQ', 'Yillik inventarizatsiya'], { align: 'center' }), style('BUYRUQ', { bold: true }), style('Direktor', { bold: false })), solve: [{ at: ['BUYRUQ', 'Yillik inventarizatsiya'], run: ['center'] }, { select: 'BUYRUQ', run: ['bold'] }] },
          { say: "Ikki matnli abzas («…maqsadida» va «…filiallari rahbarlari…») eni bo'yicha tekislangan, birinchi qatori 1,25 sm ichkarida, probelsiz", look: 'w1-2', check: every(para(['aniqlashtirish', 'filiallari rahbarlari'], { align: 'justify', firstLine: 1.25 }), hasText('hisobini aniqlashtirish')), solve: ['aniqlashtirish', 'filiallari rahbarlari'].map(at => ({ at, run: ['paraDialog', { textAlign: 'justify', firstLine: 1.25 }] })) },
          { say: "Uchta topshiriq avtomatik raqamlangan ro'yxatda", look: 'w1-3', check: list(['11–15 yanvar', 'Komissiya raisi', 'Natijalar'], 'orderedList'), solve: [{ at: ['Inventarizatsiya 2027', 'Natijalar'], run: ['numbers'] }] },
          { say: "Tashkilot nomi o'zgargan: hamma joyda «Hamkor Trade» MCHJ", look: 'w3-4', check: every(hasText('«Hamkor Trade» MCHJ', 2), noText('Hamkor Savdo')), solve: [{ run: ['replace', { find: 'Hamkor Savdo', to: 'Hamkor Trade' }] }] },
          { say: "Imzo qatorida lavozim chapda, ism aynan o'ng hoshiyada tugaydi, oraliq probel bilan surilmagan", look: 'w5-3', check: every(tabbed(['Direktor']), tabStop(['Direktor'], { pos: 16.5, align: 'right' })), solve: [{ gap: 'Direktor', key: 'tab' }, { at: 'Direktor', run: ['tabs', RIGHT] }] },
        ],
      }, {
        name: 'Hisobot',
        say: "Matn terilgan, tuzilishi va hisobi yo'q. Hisobotni yakunlang.",
        doc: work({},
          head("Yil yakunlari bo'yicha hisobot"),
          p('Kirish'), say("Hisobotda mahsulot guruhlari bo'yicha yillik savdo natijalari keltirilgan."),
          p('Savdo natijalari'), say("Tushum summalari ming so'mda berilgan."),
          tbl([['Mahsulot guruhi', 'Dona', 'Tushum'], ['Kanselyariya', '1 240', '18 600'], ['Ofis texnikasi', '86', '154 800'], ['Mebel', '42', '96 600'], ["Xo'jalik mollari", '930', '27 900'], ['Jami', '', '']]),
          p('Xulosa'), say("Tushumning yarmidan ko'pi ofis texnikasiga to'g'ri keldi. Kelgusi yilda shu guruh assortimenti kengaytiriladi."),
        ),
        items: [
          { say: "«Kirish», «Savdo natijalari» va «Xulosa» birinchi darajali sarlavha uslubida", look: 'w2-1', check: styled(['Kirish', 'Savdo natijalari', 'Xulosa'], 'h1'), solve: ['Kirish', 'Savdo natijalari', 'Xulosa'].map(at => ({ at, run: ['style', 'h1'] })) },
          { say: "Guruhlar tushum bo'yicha kattadan kichikka tartiblangan, «Jami» oxirida", look: 'w8-1', check: ordered(['Ofis texnikasi', 'Mebel', "Xo'jalik mollari", 'Kanselyariya'], { last: 'Jami' }), solve: [{ cells: [3, 14], run: ['sort', { by: 2, type: 'number', dir: 'desc', head: 'no' }] }] },
          { say: "«Jami» qatorida dona va tushum formula bilan hisoblangan, minglar ajratib yozilgan", look: 'w8-1', check: every(computed('Jami', 2298, { fmt: 'int' }), computed('Jami', 297900, { fmt: 'int' })), solve: [sum(16, '=SUM(ABOVE)'), sum(17, '=SUM(ABOVE)')] },
          { say: "Ustun nomlari qalin, jadval keyingi sahifaga o'tsa takrorlanadi", look: 'w3-3', check: table({ head: ['Mahsulot guruhi'], boldHead: true, repeatHead: true }), solve: [{ run: ['boldHead'] }, { cells: [0, 0], run: ['repeatHead'] }] },
          { say: "Jadval ustida avtomatik raqamli nomi bor («Jadval 1. …»), matni o'zingizniki", look: 'w3-2', check: caption('Jadval'), solve: [{ cells: [0, 0], run: ['caption', { label: 'Jadval', text: "Guruhlar bo'yicha tushum" }] }] },
          { say: "Sahifa raqami pastda, o'rtada", look: 'w2-4', check: band({ pageNum: 'bc' }), solve: [{ run: ['pageNum', 'bc'] }] },
          { say: "«Xulosa» yangi sahifadan boshlanadi", look: 'w2-3', check: newPage('Xulosa'), solve: [{ at: 'Xulosa', edge: 'start', run: ['pageBreak'] }] },
          { say: "Hisobot nomidan keyin avtomatik mundarija bor, uchala sarlavha va to'g'ri sahifalar ko'rsatilgan", look: 'w2-3', check: toc(3), solve: [{ at: 'Yil yakunlari', run: ['toc', { levels: 1 }] }] },
        ],
      }, {
        name: 'Taklif xati',
        say: "Hamkasblar matnni ko'rib chiqqan. Uni yakunlab, **qatnashchilar.xlsx** ro'yxatidagilarga xat tayyorlang.",
        doc: work({ track: true, comments: [{ id: 1, by: 'Sobirova L. A.', at: '2027-01-12', text: "Ishtirok haqi masalasi rahbar bilan kelishildimi?", done: false, replies: [] }] },
          head('TAKLIF XATI'),
          say('Hurmatli [VAKIL]!'),
          say("[TASHKILOT] vakilini «[MAVZU]» mavzusidagi amaliy mashg'ulotga taklif qilamiz."),
          say("Mashg'ulot 2027-yil ", del('12', 'Sobirova L. A.', '2027-01-12'), ins('19', 'Sobirova L. A.', '2027-01-12'), " fevral kuni soat 10:00 da [XONA]-xonada boshlanadi."),
          say('Ishtirok ', on(1, 'bepul'), ins(', tushlik qatnashchi hisobidan', 'Nazarov S. A.', '2027-01-13'), '.'),
          flat("O'quv bo'limi boshlig'i Rahimova S. N."),
        ),
        items: [
          { say: "Sana bo'yicha tuzatish qabul qilingan (19-fevral), tushlik haqidagisi rad etilgan, hal qilinmagan tuzatish yo'q, kuzatish o'chirilgan", look: 'w7-3', check: every(settled('2027-yil 19 fevral'), noText('tushlik'), noEdits(), tracking(false)), solve: [{ change: 'tushlik', run: ['reject', 'next'] }, { run: ['accept', 'all'] }, { run: ['track'] }] },
          { say: "Izohga ishtirok bepul qolishi haqida javob yozilgan va izoh hal qilingan deb belgilangan", look: 'w7-2', check: every(replied(1, { min: 5 }), resolved(1)), solve: [{ run: ['reply', { id: 1, text: 'Ha, ishtirok bepul qoladi.' }] }, { run: ['resolve', { id: 1 }] }] },
          { say: "Hujjat ommaviy xat turida, qatnashchilar ro'yxati ulangan", look: 'w8-2', check: mailed({ type: 'letters', list: 'qatnashchilar' }), solve: [{ run: ['mailStart', 'letters'] }, { run: ['mailList', { list: 'qatnashchilar' }] }] },
          { say: "Qavsli to'rt joy ro'yxatdagi maydonlar bilan almashtirilgan", look: 'w8-2', check: every(fielded('Hurmatli', 'Vakil'), fielded('vakilini', 'Tashkilot', 'Mavzu'), fielded("Mashg'ulot", 'Xona'), noBrackets()), solve: [field('[VAKIL]', 'Vakil'), field('[TASHKILOT]', 'Tashkilot'), field('[MAVZU]', 'Mavzu'), field('[XONA]', 'Xona')] },
          { say: "Xat faqat ishtiroki tasdiqlanganlarga («Tasdiq» ustunida «ha») tayyorlanadi", look: 'w8-2', check: mailed({ list: 'qatnashchilar', skip: [1] }), solve: [{ run: ['mailEdit', { skip: [1] }] }] },
          { say: "Varaqda maydon nomlari emas, haqiqiy qiymatlar ko'rinib turibdi", look: 'w8-2', check: mailed({ list: 'qatnashchilar', shown: true }), solve: [{ run: ['mailShow'] }] },
        ],
      }],
    },
  },
};
