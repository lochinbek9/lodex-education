// 6-modul: kurs ishi va diplom. Tuzilish izohi word.js boshida. Manbalar va raqamlar mashq uchun o'ylab topilgan
import { apart, caption, every, formula, glued, hasText, list, newPage, noDirect, noText, noted, pages, raised, refers, saved, section, sheet, styled, toc } from '../../lessons/word/checks.js';
import { cap, doc, ol, p, pic, st, tbl, TNR, withAttrs } from './hujjat.js';

const MARGIN = { left: 3, right: 1.5, top: 2, bottom: 2 };
const NORMAL = { font: TNR, size: 14, color: null, align: 'justify', line: 1.5, after: 0 };
const H1 = { font: TNR, size: 14, bold: true, color: null, align: 'center', before: 0, after: 12 };
const H2 = { font: TNR, size: 14, bold: true, color: null, align: 'left', before: 12, after: 6 };
const LOOK = { margins: MARGIN, styles: { normal: NORMAL, h1: H1, h2: H2, caption: { font: TNR, size: 12, color: null, italic: false, align: 'center' } } };
const work = (...content) => withAttrs(doc(...content), LOOK);
const mid = (text, before = 0) => p(text, { textAlign: 'center', before });
const F9 = { select: '*', key: 'F9' };
const ref = (select, kind, show, item) => ({ select, run: ['xref', { kind, show, item }] });

export const WORD_LESSONS = {
  'w6-1': {
    goal: "Atama, manba yoki qo'shimcha izohni varaq tagidagi snoska qilib qo'yasiz va raqamlar tartibini Word'ga topshirasiz.",
    body: `Snoska — matndagi kichik raqam va varaq tagidagi unga tegishli izoh. U asosiy fikrni bo'lmaydi: kerak bo'lgan o'quvchi pastga qaraydi, qolganlar o'qishda davom etadi.

Snoskaga odatda uch narsa yoziladi:

- **atamaning izohi** — matnda birinchi uchragan joyida;
- **iqtibos manbasi** — kafedra manbani varaq tagida ko'rsatishni talab qilsa;
- **aniqlik** — hisoblash usuli, sana, istisno. Xulosaga ta'sir qiladigan gapni esa snoskaga yashirmang, u matnda turishi kerak.

## Nega raqamni qo'lda yozib bo'lmaydi

Qo'lda yozilgan «1)» va varaq tagiga terilgan izoh bir-birini bilmaydi. Yuqoriga bitta abzas qo'shsangiz, raqam keyingi varaqqa o'tadi, izoh esa eski joyida qoladi. «{note}» tugmasi ikkalasini bog'laydi: izoh doim o'z raqami turgan varaqda chiqadi, raqamlar esa matndagi tartib bo'yicha qayta hisoblanadi. Mashq oynasida izohlar matndan keyin darhol ko'rinadi, haqiqiy Word'da ular varaqning eng pastiga tushadi.

Tartibi: **kursorni so'zdan keyin qo'yish → «{note}» → izohni yozish**. Kursor o'zi varaq tagiga tushadi.

## Raqam qayerda turadi

Raqam izohlanayotgan so'zga tegib turadi, oldida probel bo'lmaydi. Izoh gapning hammasiga tegishli bo'lsa, raqam gap oxirida keladi. Nuqta va raqamning qaysi biri oldin turishini talabnomadan tekshiring: bizda ko'pincha raqam nuqtadan **oldin** qo'yiladi, inglizcha nashrlarda esa keyin.

| Tugma | Vazifasi |
| --- | --- |
| Ctrl + Alt + F | Snoska qo'yish. Mac'da ⌘ + Option + F |
| Raqam ustida ikki marta bosish | Haqiqiy Word'da matndan izohga va izohdan matnga o'tish |
| Delete | Matndagi raqam belgilab o'chirilsa, izohi ham o'chadi |

Izohlar varaq tagida emas, hujjat oxirida turishi kerak bo'lsa, Word'da ular «Концевые сноски» (Endnotes) deb ataladi. Ish tartibi bir xil.

## Ko'p uchraydigan xatolar

- **Izohning matni o'chirildi, raqam qoldi.** Snoska matndagi raqam orqali o'chiriladi. Varaq tagidagi matnni tozalash yetarli emas.
- **Raqamlar 1, 2, 4 bo'lib qoldi.** Bittasi qo'lda yozilgan. Uni o'chirib, o'rniga haqiqiy snoska qo'ying.
- **Bir manba o'n joyda qaytariladi.** Har safar to'liq yozilmaydi: ikkinchi martadan qisqa shakl ishlatiladi, masalan «Karimov A. O'sha asar, 51-b.».`,
    guided: {
      doc: work(
        st('h1', "1.1. Talaba va axborot"),
        p("Raqamli ta'lim muhiti oliy ta'limda tez kengaymoqda. Shu sababli talabaning raqamli savodxonligi kasbiy tayyorgarlikning bir qismiga aylandi.", { firstLine: 1.25 }),
        p("So'rovda 120 nafar talaba qatnashdi. Ularning 68 foizi matn muharririni mustaqil o'rgangan. LMS orqali topshiriq olish odatiy holga aylangan.", { firstLine: 1.25 }),
      ),
      steps: [
        { say: "Kursorni «raqamli savodxonligi» so'zidan keyin qo'ying. «{refs}» bo'limida «{note}» ni bosib, izohni yozing: Axborotni qidirish, baholash va yaratish ko'nikmasi.", at: 'raqamli savodxonligi', edge: 'after', target: 'note', why: "Matnda 1 raqami, varaq tagida esa unga tegishli izoh paydo bo'ldi. Chiziqni ham Word o'zi qo'ydi.", check: noted('raqamli savodxonligi', { min: 10 }), solve: [['note', "Axborotni qidirish, baholash va yaratish ko'nikmasi."]] },
        { say: "«68 foizi» dan keyin yana snoska qo'yib, so'rov qachon va qanday o'tganini yozing.", at: '68 foizi', edge: 'after', target: 'note', why: "Bu snoska o'zi 2 raqamini oldi. Usul haqidagi aniqlik matnni cho'zmadi, lekin o'quvchi raqam qayerdan kelganini biladi.", check: noted('68 foizi', { min: 10 }), solve: [['note', "So'rov 2027-yil yanvarda anonim shaklda o'tkazilgan."]] },
        { say: "Endi yuqoriroqqa: «Raqamli ta'lim muhiti» dan keyin snoska qo'yib, bu atamani izohlang. Raqamlarga qarang.", at: "Raqamli ta'lim muhiti", edge: 'after', target: 'note', why: "Yangi snoska 1 bo'ldi, avvalgi ikkitasi 2 va 3 ga surildi. Varaq tagidagi izohlar ham shu tartibda turibdi.", check: noted("Raqamli ta'lim muhiti", { min: 10 }), solve: [['note', "O'quv jarayonini ta'minlaydigan dastur, qurilma va materiallar majmui."]] },
        { say: "«LMS» qisqartmasidan keyin snoska qo'yib, uning to'liq nomini yozing.", at: 'LMS', edge: 'after', target: 'note', why: "Qisqartma birinchi uchragan joyida ochildi. U oxirida turgani uchun 4 raqamini oldi.", check: noted('LMS', { min: 10 }), solve: [['note', "LMS (Learning Management System) — o'qishni boshqarish tizimi."]] },
        { say: "LMS haqidagi gapni belgilab, «{cut}» ni bosing. Keyin kursorni «tez kengaymoqda.» dan keyin qo'yib, «{paste}» ni bosing.", select: ['LMS', 'odatiy holga aylangan.'], target: 'cut', then: { at: 'tez kengaymoqda.', edge: 'after', target: 'paste' }, why: "Izoh gap bilan birga ko'chdi va tartib qayta hisoblandi: LMS endi 2-snoska. Qo'lda yozilgan raqamlarda bu ishning hammasi sizga qolardi.", check: every(hasText("tez kengaymoqda. LMS orqali"), noted('LMS', { min: 10 })), solve: [['cut'], { at: 'tez kengaymoqda.', edge: 'after', run: ['paste', 'keep'] }] },
      ],
    },
    solo: {
      say: "Kurs ishining bir betida izohlar yetishmaydi, bittasi esa qo'lda terilgan. Ularni haqiqiy snoskaga aylantiring.",
      doc: work(
        st('h1', "1.2. Kichik biznesda hisob yuritish"),
        p("Mikrofirmalar ko'pincha hisobni bitta jadvalda yuritadi. Bunday usulda debitorlik qarzi (1) kechikib aniqlanadi.", { firstLine: 1.25 }),
        p("Tekshirilgan 40 ta korxonaning 27 tasida to'lov muddati umuman qayd etilmagan. CRM joriy qilinganda bu ko'rsatkich pasaygan.", { firstLine: 1.25 }),
        p("(1) Xaridorlarning korxonaga to'lashi kerak bo'lgan summasi."),
      ),
      items: [
        { say: "«debitorlik qarzi» dan keyin haqiqiy snoska bor, qo'lda yozilgan (1) belgisi ham, pastdagi qatori ham qolmagan", target: null, check: every(noted('debitorlik qarzi', { has: 'summa' }), noText('(1)')), solve: [{ select: "(1) Xaridorlarning korxonaga to'lashi kerak bo'lgan summasi.", run: ['cut'] }, { select: ' (1)', run: ['cut'] }, { at: 'debitorlik qarzi', edge: 'after', run: ['note', "Xaridorlarning korxonaga to'lashi kerak bo'lgan summasi."] }], full: [{ select: ' (1)', run: ['cut'] }, { at: 'debitorlik qarzi', edge: 'after', run: ['note', "Xaridorlarning korxonaga to'lashi kerak bo'lgan summasi."] }] },
        { say: "«Mikrofirmalar» so'ziga izoh berilgan (kamida 20 belgi)", target: null, check: noted('Mikrofirmalar', { min: 20 }), solve: [{ at: 'Mikrofirmalar', edge: 'after', run: ['note', "Xodimlari soni qonunda belgilangan chegaradan oshmaydigan korxonalar."] }] },
        { say: "«27 tasida» dan keyin ma'lumot qayerdan olingani yozilgan", target: null, check: noted('27 tasida', { min: 10 }), solve: [{ at: '27 tasida', edge: 'after', run: ['note', "Muallifning 2027-yil fevralda o'tkazgan so'rovi."] }] },
        { say: "«CRM» qisqartmasi snoskada ochilgan: Customer Relationship Management", target: null, check: noted('CRM', { has: 'Customer Relationship Management' }), solve: [{ at: 'CRM', edge: 'after', run: ['note', "CRM (Customer Relationship Management) — mijozlar bilan munosabatlarni boshqarish tizimi."] }] },
      ],
    },
    quiz: [
      { q: "3-snoska endi kerak emas. Uni qanday o'chirasiz?", options: ["Varaq tagidagi izoh matnini o'chiraman", "Matndagi 3 raqamini belgilab o'chiraman", "Ikkalasini ham bo'sh qatorga almashtiraman"], answer: 1, why: "Snoska matndagi belgiga bog'langan. U o'chsa, izoh ham ketadi, 4-snoska esa 3 bo'ladi." },
      { q: "Matnning yuqorisiga yangi abzas qo'shildi va snoskali gap keyingi varaqqa o'tdi. Izoh nima bo'ladi?", options: ["U ham keyingi varaqqa o'tadi", "Eski varaqda qoladi", "Hujjat oxiriga ko'chadi"], answer: 0, why: "Izoh doim o'z raqami turgan varaqda chiqadi. Shuning uchun u qo'lda terilmaydi." },
      { q: "Quyidagilardan qaysi biri snoskaga mos emas?", options: ["So'rov o'tkazilgan sana", "Atamaning ta'rifi", "Tadqiqotning asosiy xulosasi"], answer: 2, why: "Xulosa asosiy matnda turadi. Snoskani hamma ham o'qimaydi." },
    ],
  },

  'w6-2': {
    goal: "Foydalanilgan manbalar ro'yxatini tuzasiz va matndagi [2, 45-b.] ko'rinishidagi iqtiboslarni ro'yxat raqamiga bog'laysiz.",
    body: `Kurs ishida boshqa muallifning fikri, raqami yoki jadvali ishlatilsa, manbasi ko'rsatiladi. Ko'p kafedralar kvadrat qavs usulini so'raydi: matnda \`[2, 45-b.]\`, ya'ni ro'yxatdagi 2-manba, 45-bet.

Muammo shundaki, ro'yxat oxirigacha o'zgarib turadi. Alifbo tartibida o'rtaga bitta manba qo'shilsa, undan keyingilarning raqami suriladi. Matnda qo'lda yozilgan \`[2, 45-b.]\` esa endi boshqa kitobni ko'rsatadi, va buni hech kim sezmasligi mumkin.

## Yechim: raqamni yozmaymiz, unga havola qilamiz

1. Manbalar **avtomatik raqamli ro'yxatga** olinadi.
2. Matnda raqam o'rniga «{xref}» qo'yiladi: turi «{xk_num}», ko'rsatiladigani «{xs_num_num}».
3. Ro'yxat o'zgargach, butun hujjat belgilanadi (Ctrl + A) va **F9** bosiladi. Hamma raqam yangilanadi.

Havola matnda oddiy raqamga o'xshaydi, lekin aslida u **maydon**: Word uni ro'yxatdan o'qib turadi. Haqiqiy Word'da maydon bosilganda foni kulrang bo'ladi. Ba'zi noutbuklarda F9 uchun Fn tugmasi ham bosiladi. F9 o'rniga havola ustida o'ng tugmani bosib, «{fields}» ni tanlash ham mumkin.

## Manba qanday yoziladi

| Turi | Namuna |
| --- | --- |
| Kitob | Karimov A. Ish yuritish asoslari. — Toshkent: Fan, 2024. — 210 b. |
| Maqola | Aliyeva N. Elektron hujjatlar // Ta'lim va amaliyot. — 2026. — № 3. — B. 12–18. |
| Sayt | Ochiq ma'lumotlar portali. — URL: https://www.example.com (murojaat sanasi: 14.02.2027). |

Bu yerdagi manbalar mashq uchun o'ylab topilgan. Tinish belgilari, tartib (alifbo bo'yichami yoki matnda uchrashi bo'yichami) va qonun hujjatlarining o'rni har kafedrada farq qiladi: yozishdan oldin uslubiy ko'rsatmani oling.

## Iqtibos va qayta bayon

So'zma-so'z olingan gap qo'shtirnoqda, beti bilan beriladi. O'z so'zingiz bilan aytib berilgan fikr qo'shtirnoqsiz yoziladi, lekin **manbasi baribir ko'rsatiladi**. Manbasiz qayta bayon ham ko'chirmachilik hisoblanadi.

Word'da manbalar uchun alohida vosita ham bor: «Ссылки» (References) bo'limidagi «Управление источниками» (Manage Sources). Unda manba ma'lumotlari shaklga kiritiladi va ro'yxat tanlangan standart bo'yicha yig'iladi. Tayyor andozalar kafedra talabiga har doim ham mos kelmaydi, shuning uchun bu darsda har qanday talabga moslashadigan usulni o'rganasiz.

## Ko'p uchraydigan xatolar

- **«Ошибка! Источник ссылки не найден.»** Havola qilingan manba ro'yxatdan o'chirilgan. Havolani ham o'chiring yoki boshqa manbaga qaytadan bog'lang.
- **Raqamlar eskicha qoldi.** F9 bosilmagan yoki matn belgilanmagan.
- **Ro'yxatda matnda uchramaydigan manba bor.** Tekshiruvchi buni birinchi ko'radi: ro'yxatdagi har manbaga matnda kamida bitta havola bo'lsin.`,
    guided: {
      doc: work(
        st('h1', "1.1. Hujjat aylanishi tushunchasi"),
        p("Hujjat aylanishi — hujjat yaratilgan paytdan arxivga topshirilgunicha bosib o'tadigan yo'l [Karimov, 45-b.].", { firstLine: 1.25 }),
        p("Elektron shaklda bu yo'l ikki barobar qisqaradi [Aliyeva, 14-b.].", { firstLine: 1.25 }),
        p("Biroq xodimlar tayyorgarligi yetarli bo'lmasa, natija teskari bo'lishi mumkin [Rasulov, 8-b.].", { firstLine: 1.25 }),
        st('h1', "Foydalanilgan manbalar"),
        p("Aliyeva N. Elektron hujjatlar // Ta'lim va amaliyot. — 2026. — № 3. — B. 12–18."),
        p("Karimov A. Ish yuritish asoslari. — Toshkent: Fan, 2024. — 210 b."),
        p("Rasulov B. Raqamli idora. — Toshkent: Bilim, 2025. — 160 b."),
      ),
      steps: [
        { say: "Uchta manbani birga belgilab, «{home}» bo'limida «{numbers}» ni bosing.", at: ['Aliyeva N.', 'Rasulov B.'], target: 'numbers', why: "Manbalar 1, 2, 3 raqamini oldi. Havola faqat avtomatik raqamga bog'lanadi, qo'lda yozilganini Word ko'rmaydi.", check: list(['Aliyeva N.', 'Karimov A.', 'Rasulov B.'], 'orderedList'), solve: [['numbers']] },
        { say: "Birinchi abzasda qavs ichidagi «Karimov» so'zini belgilang. «{refs}» bo'limida «{xref}» ni bosing: «{xk_num}», «{xs_num_num}», keyin Karimov kitobini tanlang.", select: 'Karimov', target: 'xref', field: 'xrItem', why: "So'z o'rnida 2 raqami turibdi. U ro'yxatdan o'qilyapti, siz yozgan emas.", check: refers('Hujjat aylanishi —', 'Karimov A.', 'num'), solve: [['xref', { kind: 'num', show: 'num', item: 1 }]] },
        { say: "Ikkinchi abzasdagi «Aliyeva» so'zini ham shunday havolaga almashtiring.", select: 'Aliyeva', target: 'xref', field: 'xrItem', why: "Oynada manba nomi bilan tanlanadi. Raqamini eslab yurish shart emas.", check: refers('Elektron shaklda', 'Aliyeva N.', 'num'), solve: [['xref', { kind: 'num', show: 'num', item: 0 }]] },
        { say: "Uchinchi abzasda «Rasulov» ni ham havolaga almashtiring.", select: 'Rasulov', target: 'xref', field: 'xrItem', why: "Uch iqtibosning uchalasi ham ro'yxatga bog'landi.", check: refers('Biroq xodimlar', 'Rasulov B.', 'num'), solve: [['xref', { kind: 'num', show: 'num', item: 2 }]] },
        { say: "Yangi manba topildi. Kursorni Aliyeva qatorining oxiriga qo'yib, Enter ni bosing va yozing: Ergashev D. Arxiv ishi. — Toshkent: Fan, 2023. — 98 b.", at: 'Aliyeva N.', target: null, why: "Ro'yxatda Karimov 3, Rasulov 4 bo'ldi. Matnga qarang: u yerda hali eski raqamlar, ya'ni 2 va 3 turibdi. Maydon o'zi yangilanmaydi.", check: list(['Aliyeva N.', 'Ergashev D.', 'Karimov A.', 'Rasulov B.'], 'orderedList'), solve: [{ at: 'Aliyeva N.', enter: 'keep', text: "Ergashev D. Arxiv ishi. — Toshkent: Fan, 2023. — 98 b." }] },
        { say: "Ctrl + A bilan butun hujjatni belgilab, F9 ni bosing.", select: '*', target: null, why: "Matndagi raqamlar 3 va 4 ga o'zgardi va yana to'g'ri manbani ko'rsatyapti. Ishni topshirishdan oldin shu ikki tugmani bosishni odat qiling.", check: every(refers('Hujjat aylanishi —', 'Karimov A.', 'num'), refers('Biroq xodimlar', 'Rasulov B.', 'num'), hasText('Ergashev D.')), solve: [F9] },
      ],
    },
    solo: {
      say: "Boshqa mavzudagi matnning manbalarini rasmiylashtiring. Qavs ichidagi familiyalar o'rnida ro'yxat raqamlari turishi kerak.",
      doc: work(
        st('h1', "1.3. Masofaviy ish samaradorligi"),
        p("Masofaviy ishda natija vaqt bilan emas, topshiriq bilan o'lchanadi [Tursunov, 31-b.].", { firstLine: 1.25 }),
        p("Muloqot kamayishi yangi xodimlarning moslashuvini sekinlashtiradi [Hasanova, 22-b.].", { firstLine: 1.25 }),
        p("Haftasiga ikki kun idorada ishlash bu kamchilikni yumshatadi [Umarov, 5-b.].", { firstLine: 1.25 }),
        st('h1', "Foydalanilgan manbalar"),
        p("Hasanova M. Jamoada muloqot. — Toshkent: Bilim, 2025. — 140 b."),
        p("Tursunov K. Natijaga yo'naltirilgan boshqaruv. — Toshkent: Fan, 2024. — 188 b."),
        p("Umarov S. Aralash ish tartibi // Boshqaruv. — 2026. — № 2. — B. 3–9."),
      ),
      items: (() => {
        const rows = ['Hasanova M.', 'Tursunov K.', 'Umarov S.'];
        const num = { at: ['Hasanova M.', 'Umarov S.'], run: ['numbers'] }, refs = [ref('Tursunov', 'num', 'num', 1), ref('Hasanova', 'num', 'num', 0), ref('Umarov', 'num', 'num', 2)];
        const add = { at: 'Hasanova M.', enter: 'keep', text: "Nazarov I. Vaqtni rejalash. — Toshkent: Fan, 2022. — 120 b." };
        const linked = every(refers('Masofaviy ishda natija', 'Tursunov K.', 'num'), refers('Muloqot kamayishi', 'Hasanova M.', 'num'), refers('Haftasiga ikki kun', 'Umarov S.', 'num'));
        return [
          { say: "Manbalar avtomatik raqamlangan bitta ro'yxatda", target: null, check: ({ doc: d }) => list(rows, 'orderedList')({ doc: d }) || list([rows[0], 'Nazarov I.', ...rows.slice(1)], 'orderedList')({ doc: d }), solve: [num] },
          { say: "Matndagi uch familiya o'rnida ro'yxat raqamiga havola turibdi", target: null, check: linked, solve: refs, full: [num, ...refs] },
          { say: "Alifbo bo'yicha o'z o'rniga yangi manba qo'shilgan: Nazarov I. Vaqtni rejalash. — Toshkent: Fan, 2022. — 120 b.", target: null, check: list([rows[0], 'Nazarov I.', ...rows.slice(1)], 'orderedList'), solve: [add, F9], full: [num, add] },
          { say: "Yangi manbadan keyin havolalar yangilangan: Tursunov 3, Umarov 4", target: null, check: every(linked, hasText('[3, 31-b.]'), hasText('[4, 5-b.]')), solve: [F9], full: [num, ...refs, add, F9] },
        ];
      })(),
    },
    quiz: [
      { q: "Ro'yxatga yangi manba qo'shdingiz, matndagi raqamlar o'zgarmadi. Nega?", options: ["Havola noto'g'ri qo'yilgan", "Ro'yxatni qaytadan raqamlash kerak", "Maydonlar hali yangilanmagan: Ctrl + A, keyin F9"], answer: 2, why: "Word havolani har harfda qayta hisoblamaydi. F9 belgilangan joydagi hamma maydonni yangilaydi." },
      { q: "Muallifning fikrini o'z so'zingiz bilan yozdingiz. Manba kerakmi?", options: ["Ha, qo'shtirnoqsiz, lekin manbasi bilan", "Yo'q, faqat so'zma-so'z iqtibosga kerak", "Faqat raqam bo'lsa kerak"], answer: 0, why: "Fikr baribir boshqa muallifniki. Qo'shtirnoq so'zma-so'z olinganini, havola esa kimdan olinganini bildiradi." },
      { q: "Manba ro'yxatdan o'chirildi va F9 bosildi. Matnda nima chiqadi?", options: ["Keyingi manbaning raqami", "Xato matni: havola manbasi topilmadi", "Bo'sh joy"], answer: 1, why: "Bu foydali ogohlantirish. PDF qilishdan oldin hujjatdan «Ошибка» yoki «Error» so'zini qidirib chiqing." },
    ],
  },

  'w6-3': {
    goal: "Matndagi «2-rasm» kabi ishoralarni rasm va jadval nomiga bog'laysiz, rasmlar ro'yxatini avtomatik yig'asiz.",
    body: `Matnda ishora qilinmagan rasm o'quvchini to'xtatadi: u nima uchun turibdi? Shuning uchun qoida oddiy: har rasm va jadvalga matnda ishora bo'ladi va **ishora rasmdan oldin** keladi.

Ishora qo'lda yozilsa, manbalardagi muammo qaytariladi. Boshiga bitta rasm qo'shilishi bilan «Rasm 1» ikkinchiga aylanadi, matn esa hali birinchini ko'rsatadi.

## Uch vosita bir zanjirda

| Vosita | Nima qiladi | Nimaga tayanadi |
| --- | --- | --- |
| «{caption}» | Rasm yoki jadvalga raqamli nom beradi | Rasm yoki jadvalning o'ziga |
| «{xref}» | Matnga «Rasm 2» ishorasini qo'yadi | Nomga |
| «{tof}» | Hamma nomni sahifasi bilan bir joyga yig'adi | Nomlarga |

Zanjirning boshi — nom. U «{caption}» bilan qo'yilmagan bo'lsa, qolgan ikki vosita rasmni ko'rmaydi.

## Nimaga havola qilinadi

- «{xs_cap_label}» — «Rasm 2». Matn ichida deyarli doim shu kerak.
- «{xs_cap_text}» — nomi bilan birga, uzun chiqadi.
- «{xs_page}» — sahifa raqami: «23-betga qarang».

Shu oynada sarlavhaga ham havola qilinadi: turi «{xk_heading}» tanlansa, bo'lim nomi yoki uning sahifasi qo'yiladi.

Haqiqiy Word'da ro'yxatda «Рисунок» va «Таблица» kabi tayyor belgilar turadi. O'zbekcha «Rasm» yoki «Jadval» uchun nom qo'yish oynasida «Создать…» (New Label) bosib, belgini bir marta qo'shasiz. Kafedra «1-rasm» tartibini talab qilsa, uni tayyor vosita bermaydi: shaklni rahbaringiz bilan oldindan kelishing.

## Yangilash

Yangi rasm qo'yilganda nomlardagi raqam o'zi suriladi, matndagi havola va ro'yxatlar esa F9 ni kutadi. Faqat rasmlar ro'yxati eskirgan bo'lsa, «{tofUpdate}» yetarli. Butun hujjat uchun **Ctrl + A, F9**: havolalar, rasmlar ro'yxati va mundarija birga yangilanadi.

## Ko'p uchraydigan xatolar

- **Oynada rasm yo'q.** Nomi qo'lda terilgan. O'chirib, «{caption}» bilan qayta qo'ying.
- **Havola o'rnida butun nom chiqdi.** «{xs_cap_text}» tanlangan. Belgilab, «{xs_cap_label}» bilan qaytadan qo'ying.
- **Rasm bir varaqda, nomi keyingisida.** Rasm turgan abzasda «Не отрывать от следующего» (Keep with next) yoqiladi: abzas oynasining ikkinchi sahifasida.`,
    guided: {
      doc: work(
        mid("RASMLAR RO'YXATI"), p(),
        st('h1', "1. Murojaatlar bilan ishlash"),
        p("Kelgan xat to'rt bosqichdan o'tadi.", { firstLine: 1.25 }),
        pic('sxema'),
        st('h1', "2. So'rov natijalari"),
        p("Javoblarning taqsimoti [RASM] da, muddatlar esa [JADVAL] da berilgan.", { firstLine: 1.25 }),
        pic('diagramma'), cap("Rasm 1. Javoblarning taqsimoti"),
        cap("Jadval 1. Javob berish muddatlari"),
        tbl([['Murojaat turi', "O'rtacha muddat"], ['Ariza', '3 kun'], ['Shikoyat', '7 kun'], ['Taklif', '5 kun']]),
        p("Shikoyatlar eng uzoq ko'rib chiqiladi.", { firstLine: 1.25 }),
      ),
      steps: [
        { say: "Matndagi [RASM] ni qavslari bilan belgilang. «{refs}» bo'limida «{xref}» ni bosing: «{xk_Rasm}», «{xs_cap_label}», keyin rasm nomini tanlang.", select: '[RASM]', target: 'xref', field: 'xrKind', why: "«Rasm 1» yozuvi nomdan o'qildi. Qolgan matnni siz yozasiz, raqamni esa Word.", check: refers('Javoblarning taqsimoti', 'Javoblarning taqsimoti', 'label'), solve: [['xref', { kind: 'Rasm', show: 'label', item: 0 }]] },
        { say: "[JADVAL] ni ham havolaga almashtiring: «{xk_Jadval}», «{xs_cap_label}».", select: '[JADVAL]', target: 'xref', field: 'xrKind', why: "Jadvallar alohida sanaladi: bu «Jadval 1», rasm raqamiga aloqasi yo'q.", check: refers('muddatlar esa', 'Javob berish muddatlari', 'label'), solve: [['xref', { kind: 'Jadval', show: 'label', item: 0 }]] },
        { say: "1-bo'limdagi sxemaning nomi yo'q. Uni bosib belgilang va «{caption}» ni bosing: Rasm, «Murojaatning yo'li».", pic: 0, target: 'caption', field: 'capText', why: "Sxema yuqorida turgani uchun «Rasm 1» bo'ldi, diagramma o'zi «Rasm 2» ga o'tdi. Matndagi havola esa hali «Rasm 1» — endi u noto'g'ri rasmni ko'rsatyapti.", check: every(caption('Rasm'), hasText("Rasm 1. Murojaatning yo'li"), hasText('Rasm 2. Javoblarning taqsimoti')), solve: [['caption', { label: 'Rasm', text: "Murojaatning yo'li" }]] },
        { say: "Butun hujjatni Ctrl + A bilan belgilab, F9 ni bosing.", select: '*', target: null, why: "Havola yana diagrammani ko'rsatyapti: «Rasm 2».", check: every(hasText("Murojaatning yo'li"), refers('muddatlar esa', 'Javoblarning taqsimoti', 'label')), solve: [F9] },
        { say: "Kursorni «RASMLAR RO'YXATI» qatoriga qo'yib, «{tof}» ni bosing va belgi sifatida Rasm ni tanlang.", at: "RASMLAR RO'YXATI", target: 'tof', field: 'capLabel', why: "Ikkala nom sahifasi bilan chiqdi. Ro'yxat mundarijaga o'xshaydi, faqat sarlavhalarga emas, nomlarga tayanadi.", check: toc(2, 'Rasm'), solve: [['tof', { label: 'Rasm' }]] },
        { say: "«2. So'rov natijalari» ni yangi sahifadan boshlang: kursorni qator boshiga qo'yib, «{insert}» bo'limida «{pageBreak}» ni bosing.", at: "2. So'rov natijalari", edge: 'start', target: 'pageBreak', why: "Diagramma 2-sahifaga o'tdi, ro'yxatda esa hali 1 turibdi.", check: newPage("2. So'rov natijalari"), solve: [['pageBreak']] },
        { say: "«{refs}» bo'limida «{tofUpdate}» ni bosing.", target: 'tofUpdate', why: "Ro'yxatdagi sahifa to'g'rilandi. Hujjatga tegsangiz, topshirishdan oldin yana yangilang.", check: every(toc(2, 'Rasm'), newPage("2. So'rov natijalari")), solve: [['tofUpdate']] },
      ],
    },
    solo: {
      say: "Boshqa ishning bir bo'limi. Ishoralar, nomlar va ikki ro'yxat tayyor bo'lsin.",
      doc: work(
        mid("RASMLAR RO'YXATI"), mid("JADVALLAR RO'YXATI"),
        st('h1', "2.1. Xarajatlar tahlili"),
        p("Xarajat turlari [A] da keltirilgan, ularning ulushi [B] da ko'rinadi.", { firstLine: 1.25 }),
        tbl([['Xarajat', "Summa, so'm"], ['Ijara', '12 000 000'], ['Aloqa', '1 800 000'], ['Transport', '4 600 000']]),
        p("Ijara eng katta ulushni oladi.", { firstLine: 1.25 }),
        pic('diagramma'),
        st('h1', "2.2. Tasdiqlash tartibi"),
        p("Har xarajat to'rt bosqichda tasdiqlanadi ([V] ga qarang).", { firstLine: 1.25 }),
        pic('sxema'),
      ),
      items: (() => {
        const caps = [{ at: 'Aloqa', run: ['caption', { label: 'Jadval', text: 'Xarajat turlari' }] }, { pic: 0, run: ['caption', { label: 'Rasm', text: 'Xarajatlarning ulushi' }] }, { pic: 1, run: ['caption', { label: 'Rasm', text: 'Tasdiqlash bosqichlari' }] }];
        const refs = [ref('[A]', 'Jadval', 'label', 0), ref('[B]', 'Rasm', 'label', 0), ref('[V]', 'Rasm', 'label', 1)];
        const brk = { at: '2.2. Tasdiqlash', edge: 'start', run: ['pageBreak'] }, lists = [{ at: "RASMLAR RO'YXATI", run: ['tof', { label: 'Rasm' }] }, { at: "JADVALLAR RO'YXATI", run: ['tof', { label: 'Jadval' }] }];
        const near = 'Xarajat turlari';
        return [
          { say: "Jadval ustida «Xarajat turlari», diagramma ostida «Xarajatlarning ulushi», sxema ostida «Tasdiqlash bosqichlari» nomi bor. Raqamlar avtomatik", target: null, check: every(caption('Jadval'), caption('Rasm'), hasText('Jadval 1. Xarajat turlari'), hasText('Rasm 1. Xarajatlarning ulushi'), hasText('Rasm 2. Tasdiqlash bosqichlari')), solve: caps },
          { say: "[A], [B] va [V] o'rnida jadval, diagramma va sxemaga havola turibdi", target: null, check: every(refers(`${near} Jadval`, near, 'label'), refers('ularning ulushi', 'Xarajatlarning ulushi', 'label'), refers("to'rt bosqichda", 'Tasdiqlash bosqichlari', 'label'), noText('[A]'), noText('[B]'), noText('[V]')), solve: refs, full: [...caps, ...refs] },
          { say: "2.2-band yangi sahifadan boshlanadi", target: null, check: newPage('2.2. Tasdiqlash'), solve: [brk] },
          { say: "Rasmlar ro'yxatida ikkita, jadvallar ro'yxatida bitta yozuv bor, sahifalari to'g'ri", target: null, check: every(toc(2, 'Rasm'), toc(1, 'Jadval'), newPage('2.2. Tasdiqlash')), solve: lists, full: [...caps, brk, ...lists] },
        ];
      })(),
    },
    quiz: [
      { q: "«{xref}» oynasida jadvalingiz ko'rinmayapti. Eng ehtimoliy sabab?", options: ["Jadval nomi qo'lda terilgan", "Jadval juda katta", "Hujjat saqlanmagan"], answer: 0, why: "Oyna faqat «{caption}» bilan qo'yilgan nomlarni ko'radi. Qo'lda yozilgan qator uning uchun oddiy matn." },
      { q: "Matnga ishora qayerda qo'yiladi?", options: ["Rasm ostida, nomidan keyin", "Faqat rasmlar ro'yxatida", "Rasmdan oldingi matnda"], answer: 2, why: "O'quvchi rasmga yetganda nima uchun qarayotganini biladi." },
      { q: "Ishga ikki bet qo'shildi. Havola, rasmlar ro'yxati va mundarijani birga yangilash uchun nima qilasiz?", options: ["Har birini o'chirib qayta qo'yaman", "Ctrl + A, keyin F9", "Faylni yopib ochaman"], answer: 1, why: "Uchalasi ham maydon. F9 belgilangan joydagi hammasini yangilaydi. Mundarijada Word so'rasa, «Обновить целиком» (Update entire table) ni tanlang." },
    ],
  },

  'w6-4': {
    goal: "Hujjatni bo'limlarga ajratasiz: titulda raqam bo'lmaydi, mundarija rim raqamida, asosiy matn 1 dan, keng jadval esa yotiq varaqda.",
    body: `Hoshiya, varaq yo'nalishi, kolontitul va raqamlash **butun hujjatga** qo'llanadi. Bir varaqni yotiq qilsangiz, hammasi yotiq bo'ladi. Farqli varaqlar kerak bo'lsa, hujjat **bo'limlarga** ajratiladi: har bo'limning sahifa sozlamalari o'ziniki.

Sahifa uzilishi bilan bo'lim uzilishini farqlang:

| | «{br_page}» | «{br_next}» |
| --- | --- | --- |
| Yangi sahifa ochadi | Ha | Ha |
| Varaqni alohida yotiq qilish mumkin | Yo'q | Ha |
| Raqamlashni yangidan boshlash mumkin | Yo'q | Ha |
| Kolontitul boshqa bo'lishi mumkin | Yo'q | Ha |

Ikkalasi ham «{layout}» bo'limidagi «{breaks}» ro'yxatida. Varaq oralig'ida oddiy uzilish bitta, bo'lim uzilishi ikkita chiziq bilan ko'rinadi.

## Kolontitul nega hamma joyda birga o'zgaradi

Yangi bo'limning kolontituli avval oldingisiga **bog'langan** bo'ladi: birida yozganingiz ikkinchisida ham chiqadi. Kolontitul ochiq turganda «{hfTab}» bo'limidagi «{linkPrev}» tugmasi shuni bildiradi. Tugma o'chirilsa, bog'lanish uziladi va bo'limning o'z kolontituli bo'ladi. Yuqori va pastki kolontitul alohida uziladi.

Tartib muhim: **avval bog'lanishni uzing, keyin o'zgartiring**. Teskarisida oldingi bo'lim ham o'zgarib qoladi.

## Raqamlash

«{pageNum}» ro'yxatidagi «{pnFormat}» oynasida ikki sozlama bor. «{pnFmt}» — oddiy yoki rim raqami. «{pnStart}» — shu bo'lim qaysi raqamdan boshlanishi; maydon bo'sh qolsa, hisob oldingi bo'limdan davom etadi.

Oliygohlarda ikki tartib ko'p uchraydi:

- titul birinchi bet hisoblanadi, lekin raqami yozilmaydi, keyingi varaqda 2 turadi;
- titul va mundarija alohida, asosiy matn 1 dan boshlanadi.

Qaysi biri kerakligini uslubiy ko'rsatmadan oling. Mashqda ikkalasini ham bajarasiz.

## Bitta varaqni yotiq qilish

Keng jadval hujjat o'rtasida tursa, unga **ikkita** bo'lim uzilishi kerak: jadvaldan oldin va keyin. Bittasi qo'yilsa, jadvaldan keyingi hamma varaq ham yotiq bo'lib qoladi.

## Ko'p uchraydigan xatolar

- **Titulda raqam chiqib qoldi.** Pastki kolontitul oldingi bo'limga bog'langan. Keyingi bo'limda «{linkPrev}» ni o'chiring, so'ng tituldagi raqamni oling.
- **Yana hammasi yotiq bo'ldi.** Bo'lim uzilishi o'rniga oddiy sahifa uzilishi qo'yilgan. Yashirin belgilarni ko'rsatsangiz, turi yozilib turadi.
- **Uzilish o'chirilgach ko'rinish buzildi.** Bo'lim sozlamasi uning **oxiridagi** uzilishda saqlanadi. Haqiqiy Word'da uzilish o'chsa, undan oldingi matn keyingi bo'limning sozlamasini oladi.`,
    guided: {
      doc: work(
        mid('KURS ISHI', 200), mid("Mavzu: Ta'til jadvalini rejalashtirish"), mid('Toshkent — 2027', 200),
        mid('MUNDARIJA'), p("Qismlar ro'yxati shu yerda turadi."),
        st('h1', 'Kirish'), p("Ta'til jadvali yil boshida tuziladi va bo'limlar o'rtasida kelishiladi.", { firstLine: 1.25 }),
        st('h1', 'Ilova'),
        tbl([['Xodim', 'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun'], ['Karimova N.', '', '14 kun', '', '', '', '7 kun'], ['Aliyev S.', '', '', '21 kun', '', '', ''], ['Yusupov B.', '10 kun', '', '', '', '14 kun', '']]),
      ),
      steps: [
        { say: "Kursorni «MUNDARIJA» boshiga qo'ying. «{layout}» bo'limida «{breaks}» ni bosib, «{br_next}» ni tanlang.", at: 'MUNDARIJA', edge: 'start', target: 'breaks', why: "Titul alohida bo'lim bo'ldi. Ko'rinishi sahifa uzilishiga o'xshaydi, lekin endi uning sozlamalari alohida.", check: apart('KURS ISHI', 'MUNDARIJA'), solve: [['breaks', 'next']] },
        { say: "«Kirish» oldida ham shunday bo'lim oching.", at: 'Kirish', edge: 'start', target: 'breaks', why: "Mundarija ham alohida bo'lim bo'ldi: unga o'z raqamini berish mumkin.", check: apart('KURS ISHI', 'MUNDARIJA', "Ta'til jadvali yil"), solve: [['breaks', 'next']] },
        { say: "«Ilova» oldida ham.", at: 'Ilova', edge: 'start', target: 'breaks', why: "To'rt bo'lim tayyor: titul, mundarija, asosiy matn, ilova.", check: apart('KURS ISHI', 'MUNDARIJA', "Ta'til jadvali yil", 'Karimova N.'), solve: [['breaks', 'next']] },
        { say: "Kursor «Ilova» da tursin. «{orientation}» ni bosib, «{landscape}» ni tanlang.", at: 'Ilova', target: 'orientation', why: "Faqat ilova yotiq bo'ldi, qolgan varaqlar tik qoldi. Yetti ustunli jadval endi bemalol sig'adi.", check: every(section('Karimova N.', { landscape: true }), section("Ta'til jadvali yil", { landscape: false })), solve: [['orientation', 'landscape']] },
        { say: "Kursorni «MUNDARIJA» ga qo'ying. «{footer}» ni oching va «{linkPrev}» tugmasini o'chiring.", at: 'MUNDARIJA', target: 'linkPrev', why: "Pastki kolontitul tituldan uzildi. Endi bu yerga qo'yilgan raqam titulga o'tmaydi.", check: section('MUNDARIJA', { own: 'footer' }), solve: [['linkPrev', 'footer']] },
        { say: "Kursor shu bo'limda tursin. «{insert}» bo'limida «{pageNum}» ni bosib, «{pn_bc}» ni tanlang.", at: 'MUNDARIJA', target: 'pageNum', why: "Raqam mundarija, kirish va ilovada chiqdi, chunki ular bir-biriga bog'langan. Titul toza.", check: every(section('MUNDARIJA', { pageNum: 'bc' }), section('KURS ISHI', { pageNum: null })), solve: [['pageNum', 'bc']] },
        { say: "«{pageNum}» ro'yxatidan «{pnFormat}» ni oching: «{fm_roman}», «{pnStart}» — 1.", at: 'MUNDARIJA', target: 'pnFormat', field: 'pnFmt', why: "Mundarija beti endi i. Keyingi bo'limga bu format o'tmadi: raqam formati har bo'limda alohida.", check: section('MUNDARIJA', { label: 'i' }), solve: [['pnFormat', { fmt: 'roman', start: 1 }]] },
        { say: "Kursorni «Kirish» bo'limiga qo'ying va «{pnFormat}» oynasida «{fm_arabic}», «{pnStart}» — 1 qiling.", at: "Ta'til jadvali yil", target: 'pnFormat', field: 'pnStart', why: "Asosiy matn 1 dan boshlandi, ilova esa hisobni davom ettirib 2 bo'ldi.", check: every(section("Ta'til jadvali yil", { label: '1' }), section('Karimova N.', { label: '2' })), solve: [['pnFormat', { fmt: 'arabic', start: 1 }]] },
      ],
    },
    solo: {
      say: "Amaliyot hisobotini bo'limlarga ajrating. Bu yerda boshqa tartib so'ralgan: titul 1-bet hisoblanadi, raqami esa yozilmaydi. Keng jadval hujjat o'rtasida turibdi.",
      doc: work(
        mid('AMALIYOT HISOBOTI', 200), mid('Bajardi: Rahimova D.'), mid('Samarqand — 2027', 200),
        st('h1', '1. Amaliyot joyi'), p("Amaliyot kadrlar bo'limida to'rt hafta davom etdi.", { firstLine: 1.25 }),
        st('h1', '2. Haftalik jadval'),
        tbl([['Hafta', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'], ['1', 'Tanishuv', "Yo'riqnoma", 'Arxiv', 'Arxiv', 'Hisobot'], ['2', 'Buyruqlar', 'Buyruqlar', 'Xatlar', 'Xatlar', 'Hisobot']]),
        st('h1', '3. Xulosa'), p("Buyruq va xatlar bilan ishlash tartibi o'rganildi.", { firstLine: 1.25 }),
      ),
      items: (() => {
        const next = at => ({ at, edge: 'start', run: ['breaks', 'next'] }), a = next('1. Amaliyot joyi'), b = next('2. Haftalik jadval'), c = next('3. Xulosa');
        const land = { at: '2. Haftalik jadval', run: ['orientation', 'landscape'] };
        const un = { at: '1. Amaliyot joyi', run: ['linkPrev', 'footer'] }, num = { at: '1. Amaliyot joyi', run: ['pageNum', 'br'] };
        const head = [{ at: '3. Xulosa', run: ['linkPrev', 'header'] }, { at: '3. Xulosa', run: ['header', 'Yakuniy qism'] }];
        return [
          { say: "Titul, 1-qism, 2-qism va 3-qism to'rtta alohida bo'limda", target: null, check: apart('AMALIYOT HISOBOTI', '1. Amaliyot joyi', '2. Haftalik jadval', '3. Xulosa'), solve: [a, b, c] },
          { say: "Faqat haftalik jadval varag'i yotiq", target: null, check: every(section('2. Haftalik jadval', { landscape: true }), section('1. Amaliyot joyi', { landscape: false }), section('3. Xulosa', { landscape: false })), solve: [land], full: [a, b, c, land] },
          { say: "Pastda o'ngda raqam bor: 1-qismda 2, jadvalda 3, xulosada 4. Titulda raqam yo'q", target: null, check: every(section('AMALIYOT HISOBOTI', { pageNum: null }), section('1. Amaliyot joyi', { pageNum: 'br', label: '2' }), section('2. Haftalik jadval', { pageNum: 'br', label: '3' }), section('3. Xulosa', { pageNum: 'br', label: '4' })), solve: [un, num], full: [a, b, c, un, num] },
          { say: "Yuqori kolontitulda «Yakuniy qism» yozuvi faqat 3-qismda chiqadi", target: null, check: every(section('3. Xulosa', { header: 'Yakuniy qism' }), section('2. Haftalik jadval', { header: '' }), section('AMALIYOT HISOBOTI', { header: '' })), solve: head, full: [a, b, c, ...head] },
        ];
      })(),
    },
    quiz: [
      { q: "40 betlik ishning 17-beti yotiq bo'lishi kerak. Nechta bo'lim uzilishi qo'yasiz?", options: ["Bitta: 17-betdan oldin", "Ikkita: 17-betdan oldin va keyin", "Uzilish kerak emas"], answer: 1, why: "Birinchisi yotiq bo'limni ochadi, ikkinchisi yopadi. Aks holda 18-betdan keyin ham yotiq bo'ladi." },
      { q: "3-bo'limning yuqori kolontitulini o'zgartirdingiz, 2-bo'limniki ham o'zgardi. Sababi?", options: ["Sahifa uzilishi noto'g'ri turda", "Birinchi sahifa uchun alohida kolontitul yoqilgan", "Kolontitul oldingi bo'limga bog'langan"], answer: 2, why: "Ctrl + Z bosing, «{linkPrev}» ni o'chiring va keyin yozing." },
      { q: "Mundarija i, ii bilan raqamlangan, kirish esa 3 dan boshlanyapti. Nimani o'zgartirasiz?", options: ["Kirish bo'limida «{pnStart}» ni 1 qilaman", "Mundarijadagi raqamni o'chiraman", "Kirish oldiga yana bitta uzilish qo'yaman"], answer: 0, why: "Boshlanish raqami berilmagan bo'lim hisobni davom ettiradi: i, ii dan keyin 3 keladi." },
    ],
  },

  'w6-5': {
    goal: "Formula, indeks, daraja va klaviaturada yo'q belgilarni to'g'ri terasiz, birlik raqamidan ajralib qolmaydigan qilasiz.",
    body: `«m2», «H2O» yoki «x=(a+b)/2» deb terilgan matn tushunarli, lekin ilmiy ishda xato hisoblanadi. Word'da buning uchun uch vosita bor, har biri o'z joyida.

| Nima kerak | Vosita | Misol |
| --- | --- | --- |
| Bitta-ikkita daraja yoki indeks | «{sup}», «{sub}» | m², CO₂ |
| Klaviaturada yo'q belgi | «{symbol}» | №, §, °, ≤, — |
| Kasr, ildiz, yig'indi, raqamlangan formula | «{equation}» | alohida qatorda |

## Formula terish

«{insert}» bo'limidagi «{equation}» formula maydonini ochadi. Formula **chiziqli yozuvda** teriladi:

| Yoziladi | Chiqadi |
| --- | --- |
| \`a/b\` | kasr |
| \`(a+b)/2\` | surati a+b bo'lgan kasr: qavs ko'rinmaydi |
| \`x^2\`, \`x_1\` | daraja va indeks |
| \`√(a+b)\` | ildiz |
| \`∑_(i=1)^n\` | chegaralari bilan yig'indi |

Haqiqiy Word'da maydon varaqning o'zida ochiladi va probel bosilganda yozuv formulaga aylanadi. Ildiz va yig'indi belgisini u yerda \`\\sqrt\` va \`\\sum\` deb ham terish mumkin.

## Formula raqami

Matnda ishora qilinadigan formula alohida qatorda, o'rtada turadi, raqami esa o'ng chetda qavsda yoziladi. Formula oxiriga \`#(1)\` qo'shilsa, Word raqamni o'ngga o'zi suradi (haqiqiy Word'da keyin Enter bosiladi). Bu 2016 va undan yangi versiyalarda ishlaydi.

Formuladan keyin belgilar izohlanadi: «bu yerda *S* — yuza, m²; *a* — tomon uzunligi, m».

## Uzilmas probel

«25 kg» qator oxiriga to'g'ri kelsa, 25 bir qatorda, kg keyingisida qolishi mumkin. Oraga «{nbsp}» qo'yilsa, ikkalasi doim birga ko'chadi. U yashirin belgilar yoqilganda ° ko'rinishida chiqadi (mashq oynasida halqacha).

Qo'yiladigan joylari: raqam va birlik (25 kg), bosh harf va familiya (N. Aliyeva), «№» va raqam, sana va oy (5 mart).

| Tugma | Vazifasi |
| --- | --- |
| Alt + = | Formula qo'yish. Mac'da Control + = |
| Ctrl + Shift + = | Yuqori indeks |
| Ctrl + = | Pastki indeks |
| Ctrl + Shift + probel | Uzilmas probel. Mac'da Option + probel |

## Ko'p uchraydigan xatolar

- **Indeksdan keyingi matn ham kichik chiqyapti.** Tugma yoqilgan holda qolgan. Yana bir marta bosing.
- **Ko'paytirish o'rnida x harfi.** «×» belgisini «{symbol}» dan oling.
- **Tire o'rnida defis.** Gapda uzun tire (—), oraliqda qisqa tire (12–18), so'z ichida defis (o'n-o'n besh).
- **Formula rasm qilib qo'yilgan.** Uni tahrirlab ham, qidirib ham bo'lmaydi, chop etilganda xira chiqadi.`,
    guided: {
      doc: work(
        st('h1', "2.1. Xona havosini o'lchash"),
        p("O'lchov 48 m2 yuzali xonada, 22C haroratda o'tkazildi. Havodagi CO2 miqdori uch marta aniqlandi. Uskuna og'irligi 15kg.", { firstLine: 1.25 }),
        p("O'rtacha qiymat quyidagicha topiladi:", { firstLine: 1.25 }),
        p("bu yerda a, b, c — uch o'lchov natijasi."),
        p("O'rtacha kvadratik qiymat ikki o'lchov uchun:", { firstLine: 1.25 }),
      ),
      steps: [
        { say: "«m2» dagi faqat 2 ni belgilang va «{home}» bo'limida «{sup}» ni bosing.", select: 'm2', tail: 1, target: 'sup', why: "Endi bu kvadrat metr. Belgilash bitta raqam bilan cheklangani uchun m harfi o'zgarmadi.", check: raised('m2', 'sup'), solve: [['sup']] },
        { say: "«CO2» dagi 2 ni belgilab, «{sub}» ni bosing.", select: 'CO2', tail: 1, target: 'sub', why: "Kimyoviy formulada indeks pastda turadi, darajada esa yuqorida.", check: raised('CO2', 'sub'), solve: [['sub']] },
        { say: "Kursorni «22» dan keyin qo'ying. «{insert}» bo'limida «{symbol}» ni bosib, ° belgisini tanlang.", at: '22', edge: 'after', target: 'symbol', why: "Daraja belgisi nol yoki «o» harfini ko'tarib yasalmaydi: ular boshqa belgi, qidiruvda topilmaydi.", check: hasText('22°C'), solve: [['symbol', '°']] },
        { say: "«15» va «kg» yopishib qolgan. Kursorni 15 dan keyin qo'yib, «{symbol}» ro'yxatidan «{nbsp}» ni tanlang.", at: 'Uskuna og\'irligi 15', edge: 'after', target: 'symbol', why: "Oddiy probelga o'xshaydi, lekin 15 va kg endi hech qachon ikki qatorga bo'linmaydi.", check: glued('15', 'kg'), solve: [['symbol', '\u00a0']] },
        { say: "Kursorni «quyidagicha topiladi:» oxiriga qo'yib, Enter ni bosing. «{equation}» ni bosing va yozing: x=(a+b+c)/3#(1)", at: "O'rtacha qiymat quyidagicha", target: 'equation', field: 'eqSrc', why: "Qavs suratni birlashtirdi va ko'rinmay qoldi. (1) raqami o'ng chetda, matnda unga «(1) formula» deb ishora qilasiz.", check: formula('x=(a+b+c)/3#(1)'), solve: [{ at: "O'rtacha qiymat quyidagicha", enter: true, run: ['equation', { src: 'x=(a+b+c)/3#(1)' }] }] },
        { say: "Oxirgi abzasdan keyin ham yangi qator ochib, ildizli formulani kiriting: S=√((a^2+b^2)/2)#(2)", at: "O'rtacha kvadratik", target: 'equation', field: 'eqSrc', why: "Ildiz ichidagi hamma narsa qavsda berildi. Qavs unutilsa, ildiz faqat birinchi belgini qamraydi.", check: formula('S=√((a^2+b^2)/2)#(2)'), solve: [{ at: "O'rtacha kvadratik", enter: true, run: ['equation', { src: 'S=√((a^2+b^2)/2)#(2)' }] }] },
      ],
    },
    solo: {
      say: "Matndagi belgilarni to'g'rilang va kvadrat tenglama formulalarini kiriting.",
      doc: work(
        st('h1', "1.4. Hisoblash usuli"),
        p("Idishning hajmi 3 dm3, unga H2O quyiladi. Suv va idish 5kg keladi. Tajriba bayonnomasi 14 raqami bilan qayd etilgan.", { firstLine: 1.25 }),
        p("Diskriminant quyidagicha topiladi:", { firstLine: 1.25 }),
        p("Birinchi ildiz:", { firstLine: 1.25 }),
      ),
      items: [
        { say: "«dm3» da 3 yuqorida, «H2O» da 2 pastda", target: null, check: every(raised('dm3', 'sup'), raised('H2', 'sub')), solve: [{ select: 'dm3', tail: 1, run: ['sup'] }, { select: 'H2', tail: 1, run: ['sub'] }] },
        { say: "5 va kg orasida uzilmas probel turibdi", target: null, check: glued('5', 'kg'), solve: [{ at: 'Suv va idish 5', edge: 'after', run: ['symbol', '\u00a0'] }] },
        { say: "Bayonnoma raqami oldida № belgisi va uzilmas probel bor: № 14", target: null, check: glued('№', '14'), solve: [{ at: 'Tajriba bayonnomasi ', edge: 'after', run: ['symbol', '№'] }, { at: 'Tajriba bayonnomasi №', edge: 'after', run: ['symbol', '\u00a0'] }] },
        { say: "Birinchi formula alohida qatorda: D teng b kvadrat ayiruv 4ac. Raqami (1)", target: null, check: ({ doc: d }) => ['D=b^2-4ac#(1)', 'D=b^2-4a*c#(1)', 'D=b^2-4*a*c#(1)', 'D=b^2-4 a c#(1)'].some(f => formula(f)({ doc: d })), solve: [{ at: 'Diskriminant quyidagicha', enter: true, run: ['equation', { src: 'D=b^2-4ac#(1)' }] }] },
        { say: "Ikkinchi formula alohida qatorda: x₁ teng kasr, suratida minus b qo'shuv ildiz ostida D, maxrajida 2a. Raqami (2)", target: null, check: ({ doc: d }) => ['√D', '√(D)'].some(r => ['2a', '2*a', '2 a'].some(m => formula(`x_1=(-b+${r})/(${m})#(2)`)({ doc: d }))), solve: [{ at: 'Birinchi ildiz', enter: true, run: ['equation', { src: 'x_1=(-b+√D)/(2a)#(2)' }] }] },
      ],
    },
    quiz: [
      { q: "`a+b/2` deb terdingiz. Kasr suratida nima bo'ladi?", options: ["a+b", "Hech narsa, kasr chiqmaydi", "Faqat b"], answer: 2, why: "Kasr chizig'i faqat yonidagi bo'lakni oladi. Butun yig'indi suratda bo'lishi uchun (a+b)/2 deb yoziladi." },
      { q: "Qaysi holatda uzilmas probel kerak?", options: ["N. va Aliyeva orasida", "Har gap oxirida", "Sarlavha oldida"], answer: 0, why: "Bosh harf familiyadan ajralib, qator oxirida yolg'iz qolmasligi kerak." },
      { q: "Matnda bir marta «25 m²» uchraydi. Qaysi vosita qulay?", options: ["Alohida qatordagi formula", "2 raqamiga yuqori indeks", "Rasm qilib qo'yish"], answer: 1, why: "Bitta daraja uchun indeks yetarli. Formula maydoni kasr, ildiz va raqamlanadigan ifodalar uchun." },
    ],
  },

  'w6-6': {
    goal: "Xom matndan talabga mos kurs ishi yig'asiz: titul, mundarija, boblar, havolalar, snoska, manbalar va yotiq ilova.",
    body: `Bu darsda yangi tugma yo'q. Vazifa — ko'nikmalarni to'g'ri **tartibda** ishlatish. Kurs ishini buzadigan narsa odatda bitta sozlama emas, noto'g'ri navbat: mundarija erta yig'iladi, bo'lim uzilishidan keyin hoshiya faqat bitta bo'limda o'zgaradi.

| Navbat | Ish | Nega shu yerda |
| --- | --- | --- |
| 1 | Hoshiya va asosiy uslub | Keyin ochiladigan bo'limlar shu sozlamani oladi |
| 2 | Sarlavha uslublari | Mundarija va havolalar shunga tayanadi |
| 3 | Bo'limlar, yangi sahifalar, raqamlash | Tuzilma ma'lum bo'lgach |
| 4 | Manbalar ro'yxati, rasm va jadval nomlari | Havola qilinadigan narsa avval mavjud bo'lsin |
| 5 | Havolalar va snoskalar | Endi bog'lanadigan joyi bor |
| 6 | Mundarija, Ctrl + A va F9 | Hammasi joyiga tushgach, eng oxirida |

## Tekshiruvchi birinchi qaraydigan joylar

- Hoshiyalar hamma varaqda bir xilmi, jumladan yotiq varaqda ham?
- Mundarijadagi nom va sahifa matndagisi bilan harfma-harf mosmi?
- Har rasm va jadvalga matnda ishora bormi?
- Ro'yxatdagi har manba matnda uchraydimi va aksincha?
- «Ошибка!» yoki «Error!» yozuvi qolmaganmi? Uni qidiruv bilan tekshiring.

## Rahbarga yuborishdan oldin

Faylni mazmunini aytadigan nom bilan saqlang: \`Rahimova_kurs-ishi_2027-03-14.docx\`. Tuzatishdan keyin yangi sana bilan yangi nusxa oching: «oxirgi», «eng oxirgi» degan nomlar bir haftada chalkashadi. Bitta nusxa kompyuterdan tashqarida ham tursin.

Mashqdagi talablar ko'p uchraydigan qiymatlardan olingan: chap hoshiya 3 sm, Times New Roman 14, oraliq 1,5. O'zingizning ishingizda kafedra uslubiy ko'rsatmasi ustun turadi.

Avval kichik hujjatda oxirgi bosqichlarni takrorlaysiz, keyin to'liq ishni o'zingiz yig'asiz. Mustaqil ish o'n uch banddan iborat, unga 45–60 daqiqa ajrating.`,
    guided: {
      doc: work(
        mid('REFERAT', 200), mid('Mavzu: Elektron arxiv'), 
        mid('MUNDARIJA'),
        st('h1', 'Kirish'), p("Arxivga topshirish tartibi [RASM] da ko'rsatilgan. Saqlash muddati besh yil [Karimov, 60-b.].", { firstLine: 1.25 }), pic('sxema'),
        st('h1', 'Xulosa'), p("Elektron arxiv qidirish vaqtini qisqartiradi.", { firstLine: 1.25 }),
        st('h1', 'Manbalar'), ol("Aliyeva N. Elektron hujjatlar // Ta'lim va amaliyot. — 2026. — № 3. — B. 12–18.", "Karimov A. Ish yuritish asoslari. — Toshkent: Fan, 2024. — 210 b."),
      ),
      steps: [
        { say: "Asos va sarlavhalar tayyor. «MUNDARIJA» oldida yangi bo'lim oching: «{breaks}», «{br_next}».", at: 'MUNDARIJA', edge: 'start', target: 'breaks', why: "Titul ajraldi va hoshiyalar yangi bo'limga ham o'tdi, chunki ular avval sozlangan edi.", check: apart('REFERAT', 'MUNDARIJA'), solve: [['breaks', 'next']] },
        { say: "«Kirish» yangi sahifadan boshlansin. Bu yerda sozlama o'zgarmaydi, oddiy uzilish yetarli.", at: 'Kirish', edge: 'start', target: 'pageBreak', why: "Bo'lim faqat sozlama farq qiladigan joyda ochiladi. Ortiqcha bo'lim keyin har birida alohida tuzatishni talab qiladi.", check: newPage('Kirish'), solve: [['pageBreak']] },
        { say: "Sxemani belgilab, unga nom bering: Rasm, «Arxivga topshirish bosqichlari».", pic: 0, target: 'caption', field: 'capText', why: "Nom bor, demak unga havola qilish mumkin.", check: caption('Rasm'), solve: [['caption', { label: 'Rasm', text: 'Arxivga topshirish bosqichlari' }]] },
        { say: "[RASM] ni belgilab, rasm nomining belgisi va raqamiga havola qo'ying.", select: '[RASM]', target: 'xref', field: 'xrKind', why: "Ishora rasmdan oldingi matnda turibdi va nomga bog'langan.", check: refers('Arxivga topshirish tartibi', 'Arxivga topshirish bosqichlari', 'label'), solve: [['xref', { kind: 'Rasm', show: 'label', item: 0 }]] },
        { say: "Qavs ichidagi «Karimov» ni manbaning raqamiga havola qiling.", select: 'Karimov', target: 'xref', field: 'xrItem', why: "Matnda [2, 60-b.] chiqdi. Ro'yxat o'zgarsa, F9 yetarli.", check: refers('Arxivga topshirish tartibi', 'Karimov A.', 'num'), solve: [['xref', { kind: 'num', show: 'num', item: 1 }]] },
        { say: "Oxirida mundarija. Kursorni «MUNDARIJA» ga qo'yib, bir darajali mundarija qo'ying.", at: 'MUNDARIJA', target: 'toc', field: 'levels', why: "Sahifalar o'z joyini topgach yig'ildi, shuning uchun raqamlar darhol to'g'ri. Endi to'liq ish sizniki.", check: every(toc(3), newPage('Kirish')), solve: [['toc', { levels: 1 }]] },
      ],
    },
    solo: {
      say: "Yakuniy ish: kurs ishini topshirishga tayyor holga keltiring. Bandlar kafedra talabi o'rnida, tugma nomlari ataylab yozilmagan.",
      doc: doc(
        mid('IQTISODIYOT KAFEDRASI'), mid('KURS ISHI', 150), mid('Mavzu: Kichik ofisda hujjat aylanishini tashkil etish'), p('Bajardi: Rahimova D.', { textAlign: 'right', before: 60 }), mid('Toshkent — 2027', 150),
        mid('MUNDARIJA'),
        p('KIRISH'), p("Hujjat aylanishi kichik ofislarda ko'pincha og'zaki kelishuvga tayanadi. Bu ishda xat va buyruqlarning yo'li o'rganilib, ularni tezlashtirish usuli taklif etiladi."),
        p('1-BOB. NAZARIY ASOSLAR'), p('1.1. Hujjatning yo\'li'), p("Hujjat yaratilgan paytdan arxivgacha bir necha bosqichdan o'tadi [Karimov, 45-b.]. Kelgan xatning yo'li [RASM] da ko'rsatilgan."), p({ type: 'picture', attrs: { src: 'sxema', width: 14 } }, { textAlign: 'center' }),
        p('1.2. Elektron shaklning afzalligi'), p("Elektron ro'yxat qidirishni osonlashtiradi [Aliyeva, 14-b.]."),
        p('2-BOB. AMALIY QISM'), p('2.1. Vaqt sarfi'), p("Uch turdagi hujjat uchun sarflangan vaqt [JADVAL] da berilgan. O'rtacha vaqt formula bilan topildi:"),
        tbl([['Hujjat turi', 'Soni', 'Vaqt, daqiqa'], ['Kiruvchi xat', '24', '12'], ['Buyruq', '9', '30'], ['Ariza', '16', '8']]),
        p('XULOSA'), p("Ro'yxatga olish bir joyda yuritilsa, hujjatni topishga ketadigan vaqt kamayadi."),
        p('FOYDALANILGAN MANBALAR'), p("Aliyeva N. Elektron hujjatlar // Ta'lim va amaliyot. — 2026. — № 3. — B. 12–18."), p("Karimov A. Ish yuritish asoslari. — Toshkent: Fan, 2024. — 210 b."),
        p('ILOVA'), tbl([['Sana', 'Raqami', 'Kimdan', 'Mazmuni', 'Ijrochi', 'Muddat', 'Holati'], ['01.02.2027', '14', '«Baraka» MCHJ', 'Shartnoma loyihasi', 'Aliyev S.', '05.02.2027', 'Bajarildi'], ['03.02.2027', '15', 'Hokimlik', "So'rov", 'Yusupov B.', '10.02.2027', 'Jarayonda']]),
      ),
      items: (() => {
        const BIG = ['KIRISH', '1-BOB.', '2-BOB.', 'XULOSA', 'FOYDALANILGAN MANBALAR', 'ILOVA'], SUB = ["1.1. Hujjatning", '1.2. Elektron', '2.1. Vaqt'];
        const base = [{ run: ['margins', MARGIN] }, { run: ['styleEdit', { id: 'normal', ...NORMAL }] }];
        const heads = [...BIG.map(at => ({ at, run: ['style', 'h1'] })), ...SUB.map(at => ({ at, run: ['style', 'h2'] }))];
        const looks = [{ run: ['styleEdit', { id: 'h1', ...H1 }] }, { run: ['styleEdit', { id: 'h2', ...H2 }] }];
        const secs = [{ at: 'MUNDARIJA', edge: 'start', run: ['breaks', 'next'] }, { at: 'ILOVA', edge: 'start', run: ['breaks', 'next'] }, { at: 'ILOVA', run: ['orientation', 'landscape'] }];
        const brk = BIG.slice(0, 5).map(at => ({ at, edge: 'start', run: ['pageBreak'] }));
        const nums = [{ at: 'MUNDARIJA', run: ['linkPrev', 'footer'] }, { at: 'MUNDARIJA', run: ['pageNum', 'bc'] }];
        const caps = [{ pic: 0, run: ['caption', { label: 'Rasm', text: "Kelgan xatning yo'li" }] }, { at: 'Kiruvchi xat', run: ['caption', { label: 'Jadval', text: 'Hujjatga sarflangan vaqt' }] }];
        const src = { at: ['Aliyeva N.', 'Karimov A.'], run: ['numbers'] };
        const cites = [ref('Karimov', 'num', 'num', 1), ref('Aliyeva', 'num', 'num', 0)], shows = [ref('[RASM]', 'Rasm', 'label', 0), ref('[JADVAL]', 'Jadval', 'label', 0)];
        const contents = { at: 'MUNDARIJA', run: ['toc', { levels: 2 }] };
        return [
          { say: "Butun hujjatda hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm", target: null, check: every(hasText('KURS ISHI'), pages(MARGIN)), solve: [base[0]] },
          { say: "Asosiy matn uslubi: Times New Roman, 14, ikki chetga tekis, oraliq 1,5, keyingi oraliq 0. Matnga qo'lda shrift berilmagan", target: null, check: every(sheet('normal', NORMAL), noDirect()), solve: [base[1]] },
          { say: "Olti qism (KIRISH, ikki bob, XULOSA, MANBALAR, ILOVA) «{s_h1}», uch band «{s_h2}» uslubida", target: null, check: every(styled(BIG, 'h1'), styled(SUB, 'h2')), solve: heads },
          { say: "Ikkala sarlavha uslubi: Times New Roman, 14, qalin, qora. Birinchisi o'rtada, ikkinchisi chapda", target: null, check: every(...[['h1', 'center'], ['h2', 'left']].map(([id, align]) => sheet(id, { font: TNR, size: 14, bold: true, color: null, align }))), solve: looks },
          { say: "Titul va ILOVA alohida bo'limda, faqat ILOVA varag'i yotiq", target: null, check: every(apart('KURS ISHI', 'MUNDARIJA', 'ILOVA'), section('ILOVA', { landscape: true }), section('KIRISH', { landscape: false }), section('KURS ISHI', { landscape: false })), solve: secs },
          { say: "KIRISH, har bob, XULOSA va MANBALAR yangi sahifadan boshlanadi", target: null, check: newPage(BIG.slice(0, 5)), solve: brk },
          { say: "Sahifa raqami pastda o'rtada: titulda yo'q, MUNDARIJA da 2", target: null, check: every(section('KURS ISHI', { pageNum: null }), section('MUNDARIJA', { pageNum: 'bc', label: '2' }), section('ILOVA', { pageNum: 'bc' })), solve: nums, full: [...secs, ...nums] },
          { say: "Sxemaning nomi ostida, vaqt jadvalining nomi ustida", target: null, check: every(caption('Rasm'), caption('Jadval')), solve: caps },
          { say: "Ikki manba avtomatik raqamlangan, matndagi ikki familiya o'rnida ularga havola bor", target: null, check: every(list(['Aliyeva N.', 'Karimov A.'], 'orderedList'), refers('bir necha bosqichdan', 'Karimov A.', 'num'), refers("Elektron ro'yxat", 'Aliyeva N.', 'num')), solve: [src, ...cites] },
          { say: "[RASM] va [JADVAL] o'rnida rasm va jadval raqamiga havola bor", target: null, check: every(refers('Kelgan xatning', "", 'label'), refers('Uch turdagi hujjat', '', 'label'), noText('[RASM]'), noText('[JADVAL]')), solve: shows, full: [...caps, ...shows] },
          { say: "KIRISH dagi «Hujjat aylanishi» ga snoskada izoh berilgan (kamida 20 belgi). «formula bilan topildi:» dan keyin alohida qatorda formula turibdi: t teng kasr, surati t₁+t₂+t₃, maxraji 3, raqami (1)", target: null, check: every(noted('Hujjat aylanishi', { min: 20 }), formula('t=(t_1+t_2+t_3)/3#(1)')), solve: [{ at: 'Hujjat aylanishi', edge: 'after', run: ['note', "Hujjatning yaratilgandan arxivga topshirilgunicha bo'lgan harakati."] }, { at: 'Uch turdagi hujjat', enter: true, run: ['equation', { src: 't=(t_1+t_2+t_3)/3#(1)' }] }] },
          { say: "Mundarijada ikki daraja, jami to'qqiz sarlavha bor va sahifalar to'g'ri", target: null, check: every(toc(9), newPage(BIG.slice(0, 5))), solve: [contents], full: [...heads, ...secs, ...brk, contents] },
          { say: "Hujjat .docx qilib saqlangan", target: 'saveAs', check: every(hasText('KURS ISHI'), saved()), solve: [{ run: ['save'] }] },
        ];
      })(),
    },
    quiz: [
      { q: "Nega hoshiyani bo'limlarni ochishdan oldin sozlagan ma'qul?", options: ["Bo'lim ochilgach hoshiyani o'zgartirib bo'lmaydi", "Yangi bo'lim tayyor sozlamani oladi, keyin o'zgartirsangiz faqat bittasi o'zgaradi", "Hoshiya mundarijaga ta'sir qiladi"], answer: 1, why: "Keyin sozlash ham mumkin, lekin har bo'limda alohida qilinadi yoki oldin butun hujjat belgilanadi." },
      { q: "Rahbar 1-bobga ikki bet qo'shishni so'radi. Oxirida nima qilasiz?", options: ["Ctrl + A, F9 bosib, mundarijani to'liq yangilayman", "Mundarijadagi raqamlarni qo'lda tuzataman", "Hech narsa, hammasi o'zi yangilanadi"], answer: 0, why: "Mundarija va havolalar maydon: ular faqat buyruq bilan yangilanadi. Qo'lda tuzatilgani keyingi F9 da yo'qoladi." },
      { q: "Yangi bob boshlanadi, sozlama bir xil. Qaysi uzilish kerak?", options: ["Bo'lim uzilishi", "Bir nechta Enter", "Sahifa uzilishi"], answer: 2, why: "Bo'lim faqat yo'nalish, raqamlash yoki kolontitul farq qilganda ochiladi." },
    ],
  },
};
