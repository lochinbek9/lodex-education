// 4-modul: ish hujjatlari. Tuzilish izohi word.js boshida
import { band, caption, every, filled, linked, list, newPage, noBrackets, noDirect, noEmpties, page, para, picture, printed, saved, sheet, style, styled, table, toc } from '../../lessons/word/checks.js';
import { doc, p, st, tbl, TNR } from './hujjat.js';

const MARGIN = { left: 3, right: 1.5, top: 2, bottom: 2 };
const ALL2 = { left: 2, right: 2, top: 2, bottom: 2 };
const NORMAL = { font: TNR, size: 14 };
const HEAD = { font: TNR, size: 14, bold: true, color: null };

export const WORD_LESSONS = {
  'w4-1': {
    goal: "Tashkilot nomidan rasmiy xat tayyorlaysiz: blank, manzil qismi, mavzu, matn va imzo qatori siljimaydigan qilib joylashadi.",
    body: `Rasmiy xatni oluvchi avval uchta narsani ko'radi: kimdan, kimga va nima haqida. Matn ulardan keyin o'qiladi. Shuning uchun xat qismlari doimiy joyda turadi:

| Qism | Joyi |
| --- | --- |
| Blank: belgi, nomi, manzili | Yuqorida |
| Sana va chiquvchi raqam | Chapda |
| Kimga | O'ngda, sana bilan bir qatorda |
| Mavzu | Matndan oldin |
| Matn | Murojaat, sabab, aniq taklif yoki so'rov |
| Lavozim, imzo, ism | Oxirida, bitta qatorda |

**Ikki narsani bir qatorga qo'yish.** Sana chapda, oluvchi o'ngda tursin deb probel bosmang. Ikki ustunli jadval qo'yib, chiziqlarini olib tashlang: «{tableDesign}» → «{borders}» → «{b_none}». Matn uzaysa ham, har qism o'z ustunida qoladi. Mashq oynasida bunday jadval och uzuq chiziq bilan ko'rinadi, faylda va qog'ozda chiziq bo'lmaydi.

**Matn uzunligi.** Bitta xatda bitta masala. Birinchi gapda nima uchun yozayotganingizni, oxirgisida nimani va qachongacha kutayotganingizni ayting. «Sizga shuni ma'lum qilamizki» kabi kirish so'zlari ma'no qo'shmaydi.

Tashkilotingizning tasdiqlangan blanki bo'lsa, o'shani ishlating: bu yerdagi joylashuv umumiy namuna.`,
    guided: {
      doc: doc(
        p('[logotip]'),
        p("«Baraka» MCHJ. Toshkent shahri, Navoiy ko'chasi, 12-uy. info@example.com"),
        tbl([['2027-yil 18-yanvar, № 14/02', "«Nur» xususiy maktabi direktori D. Ergashevaga"]]),
        p("O'quv xonalarini jihozlash bo'yicha taklif"),
        p('Hurmatli Dilorom Ergasheva!'),
        p("«Baraka» MCHJ maktabingizning to'rtta o'quv xonasini stol, stul va monitorlar bilan jihozlashni taklif qiladi. Jihozlar o'n ish kuni ichida yetkazib beriladi va o'rnatiladi."),
        p("Taklif ma'qul bo'lsa, 1-fevralgacha uchrashuv kunini ma'lum qilishingizni so'raymiz."),
        tbl([['Direktor', 'B. Toshmatov']]),
      ),
      steps: [
        { say: "Hoshiyalarni qo'ying: chap 3, o'ng 1,5, yuqori va past 2 sm.", target: 'margins', field: 'mLeft', why: "Xat ro'yxatga olingach papkaga tikiladi, shuning uchun chap tomon keng.", check: page(MARGIN), solve: [['margins', MARGIN]] },
        { say: "«{s_normal}» uslubini o'zgartiring: Times New Roman, 14.", target: 'styleEdit', why: "Matnni belgilamasdan butun xatning shrifti o'zgardi. Yangi yozilgan qator ham shu shriftda chiqadi.", check: sheet('normal', NORMAL), solve: [['styleEdit', { id: 'normal', ...NORMAL }]] },
        { say: "«[logotip]» yozuvini belgilang va «{picture}» orqali logotip.png ni qo'ying.", select: '[logotip]', target: 'picture', why: "Belgilangan matn o'rniga rasm tushdi. Blankda vaqtincha yozuv qoldirib, keyin rasm bilan almashtirish qulay.", check: every(picture({ src: 'logotip' }), noBrackets()), solve: [['picture', { src: 'logotip' }]] },
        { say: "Kursorni sana turgan katakka qo'ying. «{tableDesign}» → «{borders}» → «{b_none}».", at: '2027-yil 18-yanvar', target: 'borders', why: "Jadval ko'rinmaydi, lekin sana bilan oluvchini bir qatorda ushlab turibdi.", check: table({ has: '№ 14/02', noBorders: true }), solve: [['borders', 'none']] },
        { say: "Kursorni «Direktor» katagiga qo'yib, imzo jadvalining chiziqlarini ham oling.", at: 'Direktor', target: 'borders', why: "Lavozim bilan ism orasida imzo uchun joy qoldi. Ism uzunroq bo'lsa ham, qator siljimaydi.", check: table({ has: 'B. Toshmatov', noBorders: true }), solve: [['borders', 'none']] },
        { say: "Oluvchi ko'rsatilgan katakka kursorni qo'yib, «{right}» ni bosing.", at: '«Nur» xususiy maktabi', target: 'right', why: "Kimga yozilgani o'ng yuqorida turadi: xatni taqsimlaydigan xodim avval shu joyga qaraydi.", check: para('«Nur» xususiy maktabi', { align: 'right' }), solve: [['right']] },
        { say: "Mavzu qatorini belgilab, qalin qiling.", select: "O'quv xonalarini jihozlash bo'yicha taklif", target: 'bold', why: "Rahbar xatni ochmasdan, mavzusiga qarab kimga topshirishni hal qiladi.", check: style("O'quv xonalarini jihozlash bo'yicha taklif", { bold: true }), solve: [['bold']] },
        { say: "Matnning ikki abzasini belgilang va abzas oynasida tekislashni «{sJustify}», «{firstLine}» ni 1,25 qiling.", at: ['«Baraka» MCHJ maktabingizning', "Taklif ma'qul"], target: 'paraDialog', field: 'firstLine', why: "Matn ikkala chetdan tekis, abzas boshi ajralib turibdi. Xat tayyor.", check: para(['«Baraka» MCHJ maktabingizning', "Taklif ma'qul"], { align: 'justify', firstLine: 1.25 }), solve: [['paraDialog', { textAlign: 'justify', firstLine: 1.25 }]] },
      ],
    },
    solo: {
      say: "Taklifga javob xatini tayyorlang. Qavs ichidagi joylarni to'ldiring, o'ylab topilgan ma'lumot yozsangiz bo'ladi.",
      doc: doc(
        p('«Nur» xususiy maktabi. Samarqand shahri, Registon ko\'chasi, 5-uy'),
        tbl([['2027-yil 25-yanvar, № 7', '«Baraka» MCHJ direktori B. Toshmatovga']]),
        p('Jihozlash taklifiga javob'),
        p("Taklifingizni ko'rib chiqdik. Uchrashuv uchun qulay vaqt: [kun va soat]"),
        p("Uchrashuvga quyidagi ma'lumotni olib kelishingizni so'raymiz: [kerakli ma'lumot]"),
        tbl([['Direktor', 'D. Ergasheva']]),
      ),
      items: [
        { say: "Hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm", target: 'margins', field: 'mLeft', check: page(MARGIN), solve: [{ run: ['margins', MARGIN] }] },
        { say: "«{s_normal}» uslubi: Times New Roman, 14", target: 'styleEdit', check: sheet('normal', NORMAL), solve: [{ run: ['styleEdit', { id: 'normal', ...NORMAL }] }] },
        { say: "Ikkala qavs o'rniga aniq ma'lumot yozilgan (har biri kamida 10 belgi)", target: null, check: every(filled('qulay vaqt:', 10), filled("so'raymiz:", 10)), solve: [{ select: '[kun va soat]', text: '2-fevral, soat 15:00.' }, { select: "[kerakli ma'lumot]", text: "narxlar ro'yxati va kafolat shartlari." }] },
        { say: "Ikkala jadvalning ham chiziqlari yo'q", target: 'borders', check: every(table({ has: '№ 7', noBorders: true }), table({ has: 'D. Ergasheva', noBorders: true })), solve: [{ at: '2027-yil 25-yanvar', run: ['borders', 'none'] }, { at: 'D. Ergasheva', run: ['borders', 'none'] }] },
        { say: "Oluvchi o'ngda, mavzu qalin", target: 'right', check: every(para('«Baraka» MCHJ direktori', { align: 'right' }), style('Jihozlash taklifiga javob', { bold: true })), solve: [{ at: '«Baraka» MCHJ direktori', run: ['right'] }, { select: 'Jihozlash taklifiga javob', run: ['bold'] }] },
        { say: "Matnning ikki abzasi eniga tekislangan, birinchi qatori 1,25 sm ichkarida", target: 'paraDialog', field: 'firstLine', check: para(["Taklifingizni ko'rib", 'Uchrashuvga quyidagi'], { align: 'justify', firstLine: 1.25 }), solve: [{ at: ["Taklifingizni ko'rib", 'Uchrashuvga quyidagi'], run: ['paraDialog', { textAlign: 'justify', firstLine: 1.25 }] }] },
      ],
    },
  },

  'w4-2': {
    goal: "Yig'ilish bayonnomasini tuzasiz: kun tartibi, muhokama va topshiriqlar jadvali, unda har ishning mas'uli va muddati ko'rinadi.",
    body: `Bayonnoma yig'ilishda bo'lgan gaplarning yozuvi emas, qabul qilingan qarorlarning hujjati. Bir oydan keyin uni ochgan odam uchta savolga javob topishi kerak: nima qaror qilindi, kim bajaradi, qachongacha.

**Tuzilishi:**

1. Nomi, raqami, sanasi, joyi.
2. Qatnashganlar.
3. **Kun tartibi** — raqamli ro'yxat, chunki muhokama shu tartibda boradi.
4. **Muhokama** — har masala bo'yicha bir-ikki gap: kim nima taklif qildi, xulosa nima bo'ldi.
5. **Qarorlar** — jadval: topshiriq, mas'ul, muddat.
6. Rais va kotib imzosi.

**Qarorni aniq yozing.** «Reklama masalasi ko'rib chiqilsin» — bajarilganini tekshirib bo'lmaydi. «Fevral uchun reklama rejasi tayyorlanib, rahbarga yuborilsin. Mas'ul: S. Aliyev. Muddat: 5-fevral» — tekshirib bo'ladi. Mas'ul bitta odam bo'lsin: ikki kishiga yozilgan ish ko'pincha hech kimniki bo'lmay qoladi.

**Vaqtni tejash.** Kun tartibi yig'ilishdan oldin ma'lum bo'ladi. Shaklni oldindan tayyorlab, yig'ilish paytida faqat muhokama va jadvalni to'ldiring. Bir marta sozlangan bayonnoma keyingi safar namuna bo'ladi: undan nusxa olib, eski matnni almashtirasiz.`,
    guided: {
      doc: doc(
        p("Bayonnoma № 3"),
        p("2027-yil 20-yanvar, Toshkent. Rais: B. Toshmatov, kotib: N. Karimova. Qatnashdi: 7 kishi."),
        p('Kun tartibi'),
        p('Yanvar oyi savdo natijalari'), p('Fevral oyi reklama rejasi'), p("Omborni ko'chirish"),
        p('Muhokama'),
        p("Savdo rejasi 98 foizga bajarilgan. Reklama uchun S. Aliyev uchta yo'nalishni taklif qildi, ulardan ikkitasi ma'qullandi."),
        st('h1', 'Qarorlar'),
        p('Yig\'ilish quyidagi topshiriqlarni belgiladi:'),
        p('Rais: ____________ B. Toshmatov'), p('Kotib: ____________ N. Karimova'),
      ),
      steps: [
        { say: "Birinchi qatorga «{s_title}» uslubini bering.", at: 'Bayonnoma № 3', target: 'style', why: "Hujjat turi va raqami birinchi ko'rinadi: arxivda bayonnomalar shu raqam bo'yicha topiladi.", check: styled('Bayonnoma № 3', 'title'), solve: [['style', 'title']] },
        { say: "«Kun tartibi» qatoriga «{s_h1}» uslubini bering.", at: 'Kun tartibi', target: 'style', why: "«Qarorlar» sarlavhasi allaqachon shu uslubda, ikkalasi bir xil ko'rinishda bo'ldi.", check: styled('Kun tartibi', 'h1'), solve: [['style', 'h1']] },
        { say: "«Muhokama» qatorini ham «{s_h1}» qiling.", at: 'Muhokama', target: 'style', why: "Bayonnoma uch qismga ajraldi va kerakli joyi tez topiladi.", check: styled('Muhokama', 'h1'), solve: [['style', 'h1']] },
        { say: "Kun tartibidagi uch masalani belgilab, «{numbers}» ni bosing.", at: ['Yanvar oyi savdo', "Omborni ko'chirish"], target: 'numbers', why: "Endi muhokamada «2-masala bo'yicha» deb qisqa ishora qilish mumkin.", check: list(['Yanvar oyi savdo', 'Fevral oyi reklama', "Omborni ko'chirish"], 'orderedList'), solve: [['numbers']] },
        { say: "Kursorni «Yig'ilish quyidagi topshiriqlarni belgiladi:» oxiriga qo'yib, 3 ustun va 3 qatorli jadval qo'ying.", at: "Yig'ilish quyidagi", target: 'table', why: "Har topshiriq alohida qatorda turadi, keyingi yig'ilishda ularni birma-bir tekshirish oson.", check: table({ rows: 3, cols: 3 }), solve: [['table', { rows: 3, cols: 3 }]] },
        { say: "Jadvalni to'ldiring. Birinchi qator: Topshiriq, Mas'ul, Muddat. Qolgan ikki qatorga muhokamadan kelib chiqadigan ikkita topshiriq yozing.", target: null, why: "Topshiriq fe'l bilan tugasa, natija aniq bo'ladi: tayyorlansin, yuborilsin, topshirilsin.", check: table({ rows: 3, cols: 3, head: ['Topshiriq', "Mas'ul", 'Muddat'], full: true }), solve: [['cells', ['Topshiriq', "Mas'ul", 'Muddat', 'Fevral uchun reklama rejasi tayyorlansin', 'S. Aliyev', '5-fevral', "Omborni ko'chirish xarajatlari hisoblab chiqilsin", 'D. Rahimova', '10-fevral']]] },
        { say: "Jadvalning birinchi qatorini belgilab, «{bold}» qiling.", cells: [0, 2], target: 'bold', why: "Ustun nomlari topshiriqlardan ajraldi. Bayonnoma imzoga tayyor.", check: table({ rows: 3, cols: 3, boldHead: true }), solve: [['bold']] },
      ],
    },
    solo: {
      say: "Ota-onalar yig'ilishi bayonnomasini tartibga keltiring. Jadvalni o'zingiz tuzasiz.",
      doc: doc(
        p("Bayonnoma № 2"),
        p("2027-yil 22-yanvar, 7-«A» sinf ota-onalar yig'ilishi. Qatnashdi: 24 kishi."),
        p('Kun tartibi'),
        p("Ikkinchi chorak natijalari"), p('Bahorgi ekskursiya'),
        p('Qarorlar'),
        p("Yig'ilish quyidagilarni belgiladi:"),
        p("Sinf rahbari: ____________"),
      ),
      items: [
        { say: "Birinchi qator «{s_title}» uslubida", target: 'style', check: styled('Bayonnoma № 2', 'title'), solve: [{ at: 'Bayonnoma № 2', run: ['style', 'title'] }] },
        { say: "«Kun tartibi» va «Qarorlar» — «{s_h1}»", target: 'style', check: styled(['Kun tartibi', 'Qarorlar'], 'h1'), solve: ['Kun tartibi', 'Qarorlar'].map(at => ({ at, run: ['style', 'h1'] })) },
        { say: "Kun tartibidagi ikki masala raqamli ro'yxatda", target: 'numbers', check: list(['Ikkinchi chorak', 'Bahorgi ekskursiya'], 'orderedList'), solve: [{ at: ['Ikkinchi chorak', 'Bahorgi ekskursiya'], run: ['numbers'] }] },
        { say: "Qarorlar ostida to'liq to'ldirilgan jadval: Topshiriq, Mas'ul, Muddat va kamida ikkita topshiriq", target: 'table', check: ctx => [3, 4, 5, 6].some(rows => table({ rows, cols: 3, head: ['Topshiriq', "Mas'ul", 'Muddat'], full: true })(ctx)), solve: [{ at: "Yig'ilish quyidagilarni", run: ['table', { rows: 3, cols: 3 }] }, { run: ['cells', ['Topshiriq', "Mas'ul", 'Muddat', "Ekskursiya yo'nalishi bo'yicha uchta taklif to'plansin", 'M. Usmonova', '1-fevral', "Transport narxi aniqlansin", 'A. Qodirov', '5-fevral']] }] },
        { say: "Jadvalning birinchi qatori qalin va bo'yalgan", target: 'fill', check: table({ cols: 3, head: ['Topshiriq', "Mas'ul", 'Muddat'], boldHead: true, fillHead: true }), solve: [{ cells: [0, 2], run: ['bold'] }, { cells: [0, 2], run: ['fill', '#f2f2f2'] }] },
        { say: "Sahifa raqami — «{pn_bc}»", target: 'pageNum', check: band({ pageNum: 'bc' }), solve: [{ run: ['pageNum', 'bc'] }] },
      ],
    },
  },

  'w4-3': {
    goal: "Bir sahifali rezyume tuzasiz: bo'limlari uslubda, tajriba natija bilan yozilgan, ko'rinishi bir necha soniyada o'qiladi.",
    body: `Rezyumeni birinchi ko'rishda ish beruvchi o'qimaydi, ko'z yugurtiradi: lavozim, oxirgi ish joyi, muddati, asosiy natija. Ko'rinish shu to'rt narsani darhol toptirishi kerak.

**Tartibi:** ism → aloqa → maqsad yoki qisqa tavsif → ish tajribasi → ta'lim → ko'nikmalar. Tajriba **oxirgi ish joyidan** boshlanadi.

**Vazifani emas, natijani yozing:**

| Zaif | Kuchli |
| --- | --- |
| Mijozlar bilan ishlaganman | Oyiga 60 ta mijozga xizmat ko'rsatib, shikoyatlarni ikki barobar kamaytirdim |
| Hisobot tayyorlaganman | Oylik hisobotni tayyorlash vaqtini uch kundan bir kunga tushirdim |

Raqamni faqat isbotlay olsangiz yozing: suhbatda albatta so'raladi. Raqam bo'lmasa, nima o'zgarganini ayting.

**Kiritilmaydi:** pasport ma'lumoti, uy manzilining to'liq ko'rinishi, «mas'uliyatli, tartibli» kabi dalilsiz sifatlar. Rasm e'londa so'ralgan bo'lsagina qo'yiladi.

**Ko'rinishi:** bitta shrift, bitta rang, bitta sahifa (katta tajriba bo'lsa, ikki). Murakkab jadval va matn oynalaridan qoching: ko'p kompaniyada rezyumeni avval dastur o'qiydi va ular tartibni buzib yuborishi mumkin.

**Yuborish:** faylni «Karimova_Nodira_rezyume.pdf» kabi nomlang va PDF qilib yuboring, .docx nusxasini o'zingizda saqlang. Har vakansiya uchun yuqoridagi tavsifni e'londagi talabga moslab qayta yozing.`,
    guided: {
      doc: doc(
        p('Nodira Karimova'),
        p('Toshkent. nodira@example.com'),
        p("Ofis menejeri. Olti yillik tajriba: hujjat aylanishi, xaridlar va yig'ilishlarni tashkil qilish."),
        p('Ish tajribasi'),
        p('Bosh mutaxassis, «Baraka» MCHJ, 2023–2027'),
        p("Oylik hisobotni tayyorlash vaqtini uch kundan bir kunga tushirdim"),
        p("Shartnomalar uchun yagona namuna joriy qildim, qaytarilgan hujjatlar kamaydi"),
        p("Ta'lim"),
        p("Toshkent davlat iqtisodiyot universiteti, menejment, 2016–2020"),
        p("Ko'nikmalar"),
        p("Word, Excel, elektron hujjat aylanishi. Rus tili — erkin, ingliz tili — o'rta daraja."),
      ),
      steps: [
        { say: "Ismga «{s_title}» uslubini bering.", at: 'Nodira Karimova', target: 'style', why: "Ismning o'zi hujjat nomi. Tepaga «Rezyume» deb yozish shart emas, bu shundoq ham ko'rinib turibdi.", check: styled('Nodira Karimova', 'title'), solve: [['style', 'title']] },
        { say: "«Ish tajribasi» ga «{s_h1}» uslubini bering.", at: 'Ish tajribasi', target: 'style', why: "Ko'z yugurtirgan odam bo'lim nomlariga tayanadi.", check: styled('Ish tajribasi', 'h1'), solve: [['style', 'h1']] },
        { say: "«Ta'lim» ga ham «{s_h1}» uslubini bering.", at: "Ta'lim", target: 'style', why: "Bir xil bo'limlar bir xil ko'rinishda.", check: styled("Ta'lim", 'h1'), solve: [['style', 'h1']] },
        { say: "Uchinchi bo'lim — «Ko'nikmalar». Uni ham «{s_h1}» qiling.", at: "Ko'nikmalar", target: 'style', why: "Rezyume uch bo'limga ajraldi. Endi ko'rinishini bitta joydan sozlaymiz.", check: styled("Ko'nikmalar", 'h1'), solve: [['style', 'h1']] },
        { say: "«{s_h1}» uslubini o'zgartiring: shrift Calibri, 14, «{bold}», rangi «{c_002060}», «{before}» 14 pt.", target: 'styleEdit', why: "Uchala bo'lim birdan yangilandi. To'q ko'k rang qora-oq chop etilganda ham aniq o'qiladi.", check: sheet('h1', { font: 'Calibri', size: 14, bold: true, color: '#002060', before: 14 }), solve: [['styleEdit', { id: 'h1', font: 'Calibri', size: 14, bold: true, color: '#002060', before: 14 }]] },
        { say: "Lavozim qatorini belgilab, qalin qiling.", select: 'Bosh mutaxassis, «Baraka» MCHJ, 2023–2027', target: 'bold', why: "Lavozim, tashkilot va yillar bitta qatorda: eng ko'p qidiriladigan ma'lumot birinchi topiladi.", check: style('Bosh mutaxassis, «Baraka» MCHJ, 2023–2027', { bold: true }), solve: [['bold']] },
        { say: "Uning ostidagi ikki natijani belgili ro'yxatga aylantiring.", at: ['Oylik hisobotni', 'Shartnomalar uchun'], target: 'bullets', why: "Har natija alohida qatorda, ularni o'qish uchun abzasni oxirigacha o'qish shart emas.", check: list(['Oylik hisobotni', 'Shartnomalar uchun'], 'bulletList'), solve: [['bullets']] },
        { say: "Pochta manzilini belgilab, unga havola qo'ying: **nodira@example.com**.", select: 'nodira@example.com', target: 'link', field: 'url', why: "Ish beruvchi manzilni ko'chirib yozmaydi, bosib xat yozadi.", check: linked('nodira@example.com', 'mailto:nodira@example.com'), solve: [['link', { url: 'nodira@example.com' }]] },
      ],
    },
    solo: {
      say: "Rezyume shaklini to'ldirib, rasmiylashtiring. O'zingiz haqingizda yoki o'ylab topilgan odam haqida yozing; haqiqiy telefon va manzil kiritish shart emas.",
      doc: doc(
        p('Jasur Aliyev'),
        p('Samarqand. jasur@example.com'),
        p('Qisqacha: [kim ekaningiz va qaysi lavozimga da\'vogarligingiz]'),
        p('Ish tajribasi'),
        p("Savdo menejeri, «Baraka» MCHJ, 2023–2026"),
        p('Birinchi natija: [nima qildingiz va nima o\'zgardi]'),
        p('Ikkinchi natija: [nima qildingiz va nima o\'zgardi]'),
        p("Ta'lim"),
        p('Samarqand davlat universiteti, iqtisodiyot, 2019–2023'),
      ),
      items: [
        { say: "Hoshiyalar to'rttala tomondan 2 sm", target: 'margins', field: 'mLeft', check: page(ALL2), solve: [{ run: ['margins', ALL2] }] },
        { say: "Ism — «{s_title}», ikki bo'lim nomi — «{s_h1}»", target: 'style', check: every(styled('Jasur Aliyev', 'title'), styled(['Ish tajribasi', "Ta'lim"], 'h1')), solve: [{ at: 'Jasur Aliyev', run: ['style', 'title'] }, { at: 'Ish tajribasi', run: ['style', 'h1'] }, { at: "Ta'lim", run: ['style', 'h1'] }] },
        { say: "Uchala qavs o'rniga matn yozilgan, natijalar kamida 30 belgidan", target: null, check: every(filled('Qisqacha:', 20), filled('Birinchi natija:', 30), filled('Ikkinchi natija:', 30), noBrackets()), solve: [{ select: "[kim ekaningiz va qaysi lavozimga da'vogarligingiz]", text: "savdo menejeri, savdo bo'limi boshlig'i lavozimiga da'vogar." }, { select: "[nima qildingiz va nima o'zgardi]", text: "doimiy mijozlar ro'yxatini tuzdim, takroriy buyurtmalar uchdan biriga ko'paydi." }, { select: "[nima qildingiz va nima o'zgardi]", text: "ikki yangi xodimni o'qitdim, ular bir oyda mustaqil ishlay boshladi." }] },
        { say: "Ikki natija belgili ro'yxatda", target: 'bullets', check: list(['Birinchi natija', 'Ikkinchi natija'], 'bulletList'), solve: [{ at: ['Birinchi natija', 'Ikkinchi natija'], run: ['bullets'] }] },
        { say: "«{s_h1}»: Calibri, 14, qalin, rangi «{c_002060}»", target: 'styleEdit', check: sheet('h1', { font: 'Calibri', size: 14, bold: true, color: '#002060' }), solve: [{ run: ['styleEdit', { id: 'h1', font: 'Calibri', size: 14, bold: true, color: '#002060' }] }] },
        { say: "Pochta manzili bosiladigan havola", target: 'link', field: 'url', check: linked('jasur@example.com', 'mailto:jasur@example.com'), solve: [{ select: 'jasur@example.com', run: ['link', { url: 'jasur@example.com' }] }] },
      ],
    },
  },

  'w4-4': {
    goal: "Tahliliy hisobot yig'asiz: tuzilishi uslubda, dalili rasm va jadvalda, muqovasi, mundarijasi va sahifa raqamlari bilan.",
    body: `Hisobotni rahbar odatda ikki marta ochadi: birinchi marta xulosani ko'rish uchun, ikkinchi marta bitta raqamni tekshirish uchun. Shuning uchun:

- **xulosa boshda** turadi, oxirida emas;
- har bo'lim bitta savolga javob beradi: nima bo'ldi, nega, nima qilish kerak;
- har raqamning manbasi yoki jadvali bor;
- taklif bajaruvchi va muddat bilan yoziladi.

**Yig'ish tartibi.** Bir amal keyingisini buzmasligi uchun shu ketma-ketlik qulay:

1. Matn va uslublar: hujjat nomi, bo'limlar.
2. Rasm va jadvallar, ularning nomi.
3. Sahifa uzilishlari: muqova va har bo'lim boshi.
4. Kolontitul va sahifa raqami.
5. Mundarija — **eng oxirida**, chunki u sahifalar joylashgandan keyin to'g'ri bo'ladi.

Oxirgi tekshiruv: mundarijadagi har raqamni hujjat bilan solishtiring, matndagi «1-rasm», «1-jadval» ishoralari haqiqatan o'sha obyektga to'g'ri kelishini ko'ring. Keyin hujjatni bir marta boshidan oxirigacha o'qing: imlo xatosi bo'lgan hisobotdagi raqamlarga ham ishonch kamayadi.`,
    guided: {
      doc: doc(
        st('title', 'Mijozlar murojaati tahlili'),
        p("«Baraka» MCHJ, 2026-yil ikkinchi yarmi"),
        p('MUNDARIJA'),
        st('h1', '1. Xulosa'),
        p("Yarim yilda 880 ta murojaat tushdi. Oktabrdagi o'sishga yetkazib berish muddatining uzaygani sabab bo'ldi."),
        st('h1', '2. Murojaatlar dinamikasi'),
        p("Avgustda 96 ta murojaat bo'lgan, oktabrda 187 taga yetgan (1-rasm)."),
        p('3. Takliflar'),
        p("Yetkazib berish bo'yicha ikkinchi hamkor bilan shartnoma tuzilsin. Mas'ul: D. Rahimova, muddat: 1-mart."),
      ),
      steps: [
        { say: "«3. Takliflar» hali oddiy matn. Unga «{s_h1}» uslubini bering.", at: '3. Takliflar', target: 'style', why: "Tuzilish to'liq bo'ldi. Bu qator uslubsiz qolsa, mundarijaga tushmas edi.", check: styled('3. Takliflar', 'h1'), solve: [['style', 'h1']] },
        { say: "Kursorni «Avgustda 96 ta…» abzasi oxiriga qo'yib, Enter bosing va diagramma.png ni qo'ying.", at: 'Avgustda 96 ta', enter: true, target: 'picture', why: "Gapdagi dalil yonida turibdi, o'quvchi uni qidirmaydi.", check: picture({ src: 'diagramma' }), solve: [['picture', { src: 'diagramma' }]] },
        { say: "Rasmni belgilab, nom bering: «{capLabel}» — Rasm, **Oylik murojaatlar soni**.", pic: 0, target: 'caption', field: 'capText', why: "Matndagi «1-rasm» ishorasi endi aniq obyektga olib boradi.", check: caption('Rasm'), solve: [['caption', { label: 'Rasm', text: 'Oylik murojaatlar soni' }]] },
        { say: "«1. Xulosa» sarlavhasining boshiga kursorni qo'yib, yangi sahifadan boshlang.", at: '1. Xulosa', edge: 'start', target: 'pageBreak', why: "Muqova va mundarija alohida varaqda qoldi.", check: newPage('1. Xulosa'), solve: [['pageBreak']] },
        { say: "«2. Murojaatlar dinamikasi» bo'limini ham yangi sahifadan boshlang.", at: '2. Murojaatlar', edge: 'start', target: 'pageBreak', why: "Xulosa bitta varaqda: uni alohida chop etib, rahbarga berish mumkin.", check: newPage('2. Murojaatlar'), solve: [['pageBreak']] },
        { say: "Sahifa raqamini qo'ying: «{pn_bc}».", target: 'pageNum', why: "Mundarijadagi raqamlar varaqdagi raqam bilan solishtiriladigan bo'ldi.", check: band({ pageNum: 'bc' }), solve: [['pageNum', 'bc']] },
        { say: "Muqovada raqam ko'rinmasin: «{header}» → «{editHeader}» → «{titlePg}».", target: 'titlePg', why: "Birinchi varaqda faqat hujjat nomi va mundarija qoldi.", check: band({ titlePg: true }), solve: [['titlePg']] },
        { say: "Endi kursorni «MUNDARIJA» oxiriga qo'yib, 1 darajali mundarija qo'ying.", at: 'MUNDARIJA', target: 'toc', field: 'levels', why: "Mundarija oxirida qo'yilgani uchun raqamlari darhol to'g'ri chiqdi.", check: toc(3), solve: [['toc', { levels: 1 }]] },
      ],
    },
    solo: {
      say: "Loyiha hisobotini to'liq yig'ing. Tartibni o'zingiz tanlaysiz, lekin mundarijani oxirida qo'yish qulay.",
      doc: doc(
        p('Arizalarni elektron qabul qilish loyihasi'),
        p("Loyiha hisoboti, 2027-yil yanvar"),
        p('MUNDARIJA'),
        p('1. Xulosa'),
        p("Elektron qabul ariza ko'rib chiqish muddatini o'rtacha to'qqiz kundan olti kunga tushirdi."),
        p('2. Yangi jarayon'),
        p("Ariza to'rt bosqichdan o'tadi (1-rasm)."),
        p('3. Keyingi qadamlar'),
        p("Mart oyida elektron qabul qolgan ikki bo'limda ham yo'lga qo'yiladi. Mas'ul: S. Aliyev."),
      ),
      items: [
        { say: "Hujjat nomi «{s_title}», uchta bo'lim «{s_h1}» uslubida", target: 'style', check: every(styled('Arizalarni elektron', 'title'), styled(['1. Xulosa', '2. Yangi jarayon', '3. Keyingi'], 'h1')), solve: [{ at: 'Arizalarni elektron', run: ['style', 'title'] }, ...['1. Xulosa', '2. Yangi jarayon', '3. Keyingi'].map(at => ({ at, run: ['style', 'h1'] }))] },
        { say: "2-bo'limda sxema.png rasmi va uning ostida nomi bor", target: 'picture', check: every(picture({ src: 'sxema' }), caption('Rasm')), solve: [{ at: "Ariza to'rt bosqichdan", enter: true, run: ['picture', { src: 'sxema' }] }, { pic: 0, run: ['caption', { label: 'Rasm', text: "Arizaning yo'li" }] }] },
        { say: "Uchala bo'lim yangi sahifadan boshlanadi", target: 'pageBreak', check: newPage(['1. Xulosa', '2. Yangi jarayon', '3. Keyingi']), solve: ['1. Xulosa', '2. Yangi jarayon', '3. Keyingi'].map(at => ({ at, edge: 'start', run: ['pageBreak'] })) },
        { say: "Yuqori kolontitulda «Loyiha hisoboti», pastda o'rtada sahifa raqami, muqovada ikkalasi ham yo'q", target: 'header', check: band({ header: 'Loyiha hisoboti', pageNum: 'bc', titlePg: true }), solve: [{ run: ['header', 'Loyiha hisoboti'] }, { run: ['pageNum', 'bc'] }, { run: ['titlePg'] }] },
        { say: "Mundarija bor, uchta bo'lim va to'g'ri raqamlar bilan", target: 'toc', check: every(toc(3), newPage(['1. Xulosa', '2. Yangi jarayon', '3. Keyingi'])), solve: [{ at: 'MUNDARIJA', run: ['toc', { levels: 1 }] }], full: [...['1. Xulosa', '2. Yangi jarayon', '3. Keyingi'].flatMap(at => [{ at, run: ['style', 'h1'] }, { at, edge: 'start', run: ['pageBreak'] }]), { at: 'MUNDARIJA', run: ['toc', { levels: 1 }] }] },
      ],
    },
  },

  'w4-5': {
    goal: "Xom matndan topshirishga tayyor hujjat qilasiz: talabni o'qib, ish tartibini o'zingiz belgilaysiz va natijani tekshirib saqlaysiz.",
    body: `Yakuniy ishda yangi tugma yo'q. Endi asosiy masala — **tartib**: qaysi sozlama butun hujjatga tegishli, qaysisi bitta joyga va qaysi biri oxirida qilinadi.

| Navbat | Ish | Nega shu yerda |
| --- | --- | --- |
| 1 | Tozalash: bo'sh qatorlar, begona shrift | Qolgan sozlamalar toza matnga tushadi |
| 2 | Hoshiya va uslublar | Butun hujjatning ko'rinishini belgilaydi |
| 3 | Sarlavhalar, ro'yxat, jadval, rasm | Mazmunning tuzilishi |
| 4 | Sahifa uzilishi, kolontitul, raqam | Hajmi ma'lum bo'lgach |
| 5 | Mundarija | Sahifalar o'z joyini topgach |
| 6 | Tekshirish, chop etish, saqlash | Tayyor hujjat bilan |

**Topshirishdan oldingi ro'yxat:**

- Talabdagi har band bajarilganmi? Xotiradan emas, talab matnini ochib tekshiring.
- Ism, sana va raqamlar to'g'rimi?
- Eski hujjatdan qolgan matn yo'qmi?
- Fayl nomi mazmunini aytadimi?

Avval qisqa hujjatda shu tartibni bir marta bosib o'tasiz, keyin to'liq nizomni o'zingiz yig'asiz. Mustaqil ish o'n bir banddan iborat, unga 30–40 daqiqa ajrating.`,
    guided: {
      doc: doc(
        p('Kompyuterdan foydalanish qoidalari'),
        p(), p(),
        p('1. Umumiy talablar'),
        p("Xodim ish kompyuteridan faqat xizmat vazifalari uchun foydalanadi."),
        p(),
        p('2. Parollar'),
        p("Parol kamida 12 belgidan iborat bo'ladi va hech kimga aytilmaydi."),
      ),
      steps: [
        { say: "Avval tozalash. Matnlar orasidagi uchta bo'sh qatorni o'chiring.", target: null, why: "Oraliqni bundan keyin uslub beradi, bo'sh qatorlar esa hisobni buzadi.", check: noEmpties(), solve: [{ squeeze: true }] },
        { say: "Hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm.", target: 'margins', field: 'mLeft', why: "Sahifa o'lchami boshida qo'yildi: keyinroq o'zgartirilsa, matn qayta siljiydi.", check: page(MARGIN), solve: [['margins', MARGIN]] },
        { say: "«{s_normal}» uslubi: Times New Roman, 14, «{sJustify}», oraliq 1,5.", target: 'styleEdit', why: "Butun hujjatning asosi tayyor.", check: sheet('normal', { ...NORMAL, align: 'justify', line: 1.5 }), solve: [['styleEdit', { id: 'normal', ...NORMAL, align: 'justify', line: 1.5 }]] },
        { say: "«1. Umumiy talablar» ga «{s_h1}» uslubini bering.", at: '1. Umumiy talablar', target: 'style', why: "Avval uslub qo'llanadi, ko'rinishi keyin bir marta sozlanadi.", check: styled('1. Umumiy talablar', 'h1'), solve: [['style', 'h1']] },
        { say: "«2. Parollar» ga ham «{s_h1}» uslubini bering.", at: '2. Parollar', target: 'style', why: "Ikki bo'lim bir xil uslubda.", check: styled('2. Parollar', 'h1'), solve: [['style', 'h1']] },
        { say: "«{s_h1}» uslubini talabga moslang: Times New Roman, 14, qalin, qora.", target: 'styleEdit', why: "Ikkala sarlavha birdan rasmiy ko'rinishga o'tdi.", check: sheet('h1', HEAD), solve: [['styleEdit', { id: 'h1', ...HEAD }]] },
        { say: "Hujjat nomiga «{s_title}» uslubini bering.", at: 'Kompyuterdan foydalanish', target: 'style', why: "Hujjat nomi bo'limlardan ajraldi.", check: styled('Kompyuterdan foydalanish', 'title'), solve: [['style', 'title']] },
        { say: "Oxirida sahifa raqami: «{pn_bc}».", target: 'pageNum', why: "Tartib shu: tozalash, asos, tuzilish, sahifa. Endi to'liq nizomni o'zingiz yig'asiz.", check: band({ pageNum: 'bc' }), solve: [['pageNum', 'bc']] },
      ],
    },
    solo: {
      say: "Yakuniy loyiha: masofaviy ish haqidagi nizomni topshirishga tayyor hujjat qiling. Ko'rsatma so'ramasdan bajarishga harakat qiling, bu bandlar haqiqiy topshiriqdagi talab o'rnida.",
      doc: doc(
        p('Masofaviy ish tartibi haqida nizom'),
        p("«Baraka» MCHJ, 2027-yil"),
        p('MUNDARIJA'),
        p(), p(), p(),
        p('1. Umumiy qoidalar'),
        p("Nizom masofadan ishlaydigan xodimlarning ish tartibini belgilaydi. U rahbar tasdiqlagan kundan kuchga kiradi."),
        p("2. Ruxsat olish tartibi"),
        p("Xodim masofaviy ishga o'tish uchun ariza beradi. Ariza to'rt bosqichdan o'tadi (1-rasm)."),
        p(),
        p('3. Xodimning majburiyatlari'),
        p('Xodim quyidagilarga rioya qiladi:'),
        p("ish vaqtida aloqada bo'ladi"), p('topshiriqni belgilangan muddatda topshiradi'), p("xizmat ma'lumotini begona qurilmada saqlamaydi"),
        p("4. Javob berish muddatlari"),
        p("Murojaat turiga qarab javob muddati:"),
        tbl([['Murojaat turi', 'Muddat'], ['Rahbar topshirig\'i', '1 soat'], ['Mijoz savoli', '2 soat'], ['Ichki xat', '1 ish kuni']]),
        p("Nizomga o'zgartirish direktor buyrug'i bilan kiritiladi."),
      ),
      items: [
        { say: "Matnlar orasida bo'sh qator qolmagan", target: null, check: noEmpties(), solve: [{ squeeze: true }] },
        { say: "Hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm", target: 'margins', field: 'mLeft', check: page(MARGIN), solve: [{ run: ['margins', MARGIN] }] },
        { say: "«{s_normal}»: Times New Roman, 14, «{sJustify}», oraliq 1,5. Matnga qo'lda shrift berilmagan", target: 'styleEdit', check: every(sheet('normal', { ...NORMAL, align: 'justify', line: 1.5 }), noDirect()), solve: [{ run: ['styleEdit', { id: 'normal', ...NORMAL, align: 'justify', line: 1.5 }] }] },
        { say: "Hujjat nomi «{s_title}», to'rtta bo'lim «{s_h1}» uslubida", target: 'style', check: every(styled('Masofaviy ish tartibi', 'title'), styled(['1. Umumiy', '2. Ruxsat', '3. Xodimning', '4. Javob'], 'h1')), solve: [{ at: 'Masofaviy ish tartibi', run: ['style', 'title'] }, ...['1. Umumiy', '2. Ruxsat', '3. Xodimning', '4. Javob'].map(at => ({ at, run: ['style', 'h1'] }))] },
        { say: "«{s_h1}»: Times New Roman, 14, qalin, qora, «{sLeft}»", target: 'styleEdit', check: sheet('h1', { ...HEAD, align: 'left' }), solve: [{ run: ['styleEdit', { id: 'h1', ...HEAD, align: 'left' }] }] },
        { say: "Uchta majburiyat belgili ro'yxatda", target: 'bullets', check: list(["ish vaqtida aloqada", 'topshiriqni belgilangan', "xizmat ma'lumotini"], 'bulletList'), solve: [{ at: ["ish vaqtida aloqada", "xizmat ma'lumotini"], run: ['bullets'] }] },
        { say: "2-bo'limda sxema.png: eni 14 sm, o'rtada, matnli ta'rifi va ostida nomi bor", target: 'picture', check: every(picture({ src: 'sxema', width: 14, alt: 20, align: 'center' }), caption('Rasm')), solve: [{ at: "Xodim masofaviy ishga", enter: true, run: ['picture', { src: 'sxema' }] }, { pic: 0, run: ['picWidth', { width: 14 }] }, { pic: 0, run: ['center'] }, { pic: 0, run: ['alt', { text: "Ariza yo'li: qabul qilish, ro'yxatga olish, ko'rib chiqish, javob yuborish." }] }, { pic: 0, run: ['caption', { label: 'Rasm', text: "Arizani ko'rib chiqish bosqichlari" }] }] },
        { say: "Jadval ustida nomi bor, birinchi qatori qalin va bo'yalgan", target: 'caption', field: 'capText', check: every(caption('Jadval'), table({ cols: 2, head: ['Murojaat turi', 'Muddat'], boldHead: true, fillHead: true })), solve: [{ cells: [0, 1], run: ['bold'] }, { cells: [0, 1], run: ['fill', '#d9d9d9'] }, { at: 'Mijoz savoli', run: ['caption', { label: 'Jadval', text: 'Javob berish muddatlari' }] }] },
        { say: "1-bo'lim yangi sahifadan boshlanadi. Pastda o'ngda sahifa raqami bor, muqovada raqam yo'q", target: 'pageBreak', check: every(newPage('1. Umumiy'), band({ pageNum: 'br', titlePg: true })), solve: [{ at: '1. Umumiy', edge: 'start', run: ['pageBreak'] }, { run: ['pageNum', 'br'] }, { run: ['titlePg'] }] },
        { say: "Mundarijada to'rtta bo'lim va to'g'ri raqamlar", target: 'toc', check: every(toc(4), newPage('1. Umumiy')), solve: [{ at: 'MUNDARIJA', run: ['toc', { levels: 1 }] }], full: [...['1. Umumiy', '2. Ruxsat', '3. Xodimning', '4. Javob'].map(at => ({ at, run: ['style', 'h1'] })), { at: '1. Umumiy', edge: 'start', run: ['pageBreak'] }, { at: 'MUNDARIJA', run: ['toc', { levels: 1 }] }] },
        { say: "Bir nusxa chop etishga yuborilgan va hujjat .docx qilib saqlangan", target: 'saveAs', check: every(printed({ copies: 1, pages: '' }), saved()), solve: [{ run: ['print', { copies: 1, pages: '' }] }, { run: ['save'] }] },
      ],
    },
  },
};
