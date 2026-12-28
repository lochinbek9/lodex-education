// 7-modul: birgalikda ishlash. Tuzilish izohi word.js boshida. find — joyni o'quvchi o'zi topadi, qayerdaligi aytilmaydi. Ismlar, tashkilotlar va raqamlar mashq uchun o'ylab topilgan
import { accepted, commented, counted, edited, every, exported, guarded, hasText, language, locked, maxWords, noEdits, noText, noThread, noTypos, replied, resolved, saved, settled, spelt, tracking, viewed } from '../../lessons/word/checks.js';
import { br, doc, p, t, tbl, TNR, withAttrs } from './hujjat.js';

const NORMAL = { font: TNR, size: 14, color: null, align: 'justify', line: 1.5, after: 0 };
const BASE = { margins: { left: 3, right: 1.5, top: 2, bottom: 2 }, styles: { normal: NORMAL, h1: { font: TNR, size: 14, bold: true, color: null, align: 'center', before: 0, after: 12 } } };
const work = (attrs, ...content) => withAttrs(doc(...content), { ...BASE, ...attrs });
const head = text => p(text, { styleId: 'h1' });
const say = (...content) => p(content, { firstLine: 1.25 });
// Hamkasbning tuzatishi va izoh qo'yilgan joy
const ins = (text, by, at) => t(text, [{ type: 'ins', attrs: { by, at } }]);
const del = (text, by, at) => t(text, [{ type: 'del', attrs: { by, at } }]);
const on = (id, text) => t(text, [{ type: 'comment', attrs: { id } }]);
const note = (id, by, at, text, more) => ({ id, by, at, text, done: false, replies: [], ...more });
const words = s => s.trim().split(/\s+/).length;

const SUMMARY = "Qisqacha mazmuni: birinchi chorakda bo'limga 214 ta murojaat keldi, shundan 198 tasi muddatida hal qilindi. Kechikkan murojaatlarning asosiy sababi ombordagi qoldiq haqidagi ma'lumotning kech yangilanishi bo'ldi.";

export const WORD_LESSONS = {
  'w7-1': {
    goal: "Matn tilini to'g'ri tanlab, imlo xatolarini tuzatasiz, dastur ko'rmaydigan xatoni o'zingiz topasiz va hajmni talabga keltirasiz.",
    body: `Imlo xatosi bor hisobot mazmuni to'g'ri bo'lsa ham ishonchni kamaytiradi. Word xatolarning bir qismini o'zi topadi, lekin buning uchun u **matn qaysi tilda yozilganini** bilishi kerak.

## Nega hamma so'z tagi qizil bo'lib qoladi

Word har so'zni tanlangan tilning lug'atidan qidiradi. Til ruscha bo'lib qolgan bo'lsa, o'zbekcha matnning har bir so'zi «lug'atda yo'q» deb chiqadi. Ko'pchilik shunda tekshiruvni butunlay o'chirib qo'yadi va haqiqiy xatolarni ham ko'rmaydi. To'g'ri yo'l boshqa: matnni belgilash → «{review}» bo'limida «{lang}» → kerakli tilni tanlash.

Til hujjatga emas, **matnga** beriladi. Bitta hujjatda o'zbekcha matn va inglizcha annotatsiya bo'lsa, har biriga o'z tili tanlanadi. Haqiqiy Word'da o'zbekcha (lotin) imlo tekshiruvi bor, lekin u kompyuterga qo'shimcha o'rnatilishi kerak bo'lishi mumkin. Grammatika esa o'zbekchada tekshirilmaydi.

## Tekshiruv oynasi

«{spell}» tugmasi yoki **F7** xatolarni birma-bir ko'rsatadi. Yangi versiyalarda bu oyna «Редактор» (Editor) deb ataladi, tugmalari esa shunga o'xshash.

| Tugma | Qachon bosiladi |
| --- | --- |
| «{sp_change}» | Faqat shu joydagi xato tuzatiladi |
| «{sp_all}» | Shu xato hujjatning hamma joyida bir xil tuzatiladi |
| «{sp_skip}» | So'z to'g'ri, lekin u faqat shu hujjatda uchraydi |
| «{sp_add}» | So'z to'g'ri va kelajakda ham uchraydi: familiya, tashkilot nomi |

Lug'atga qo'shishdan oldin so'zni harfma-harf o'qing. Xato yozilgan so'z qo'shilsa, Word uni boshqa hech qachon belgilamaydi.

## Word ko'rmaydigan xatolar

Tekshiruv so'zning **lug'atda borligini** qaraydi, ma'nosini emas. Shuning uchun bular belgilanmaydi:

- «bo'sh» o'rniga «bosh», «o'n» o'rniga «on»: ikkalasi ham haqiqiy so'z;
- noto'g'ri raqam, sana va summa;
- tushib qolgan yoki ikki marta yozilgan gap;
- ism-familiyadagi xato, agar u lug'atga qo'shilgan bo'lsa.

Muhim hujjatni yuborishdan oldin bir marta o'qib chiqing. Yaxshi usul: matnni chop etib yoki ovoz chiqarib o'qish, raqamlarni esa manba bilan alohida solishtirish.

## So'zlar soni

Annotatsiya, tezis, ariza xati va maqolalarda hajm cheklanadi: «150 so'zdan oshmasin» yoki «4 000 belgi, probellar bilan». «{stats}» tugmasi (Ctrl + Shift + G) so'z, belgi, abzas va sahifalarni sanaydi. **Matn belgilangan bo'lsa, faqat belgilangan qism sanaladi.** Talabda «belgi» deyilgan bo'lsa, probellar kiradimi, shuni aniqlang: farq odatda 10–15 foiz bo'ladi.

Mashq oynasi haqida: unda to'liq lug'at yo'q, u faqat shu darsdagi xatolarni biladi.

## Ko'p uchraydigan xatolar

- **Til almashtirildi, qizil chiziqlar qoldi.** Matn belgilanmagan. Avval Ctrl + A bosing.
- **«{sp_all}» keraksiz joyni ham o'zgartirdi.** U faqat aynan shu yozilishdagi so'zlarni almashtiradi, lekin iqtibos ichidagisini ham. Iqtibos bo'lsa, «{sp_change}» bilan bittalab o'ting.
- **Hisobda so'z ko'p chiqdi.** Butun hujjat sanalgan: sarlavha va snoskalar ham kirgan. Kerakli qismni belgilab, qaytadan sanang.`,
    guided: {
      doc: work({ lang: 'ru', spell: { words: { hisobat: ['hisobot', 'hisobat-faktura'], mijozlr: ['mijozlar', 'mijozlik'], Zarafbiznes: [] }, skip: [] } },
        head("Birinchi chorak bo'yicha hisobat"),
        p(SUMMARY, { firstLine: 1.25 }),
        say("Ushbu hisobat Zarafbiznes korxonasining xizmat ko'rsatish bo'limi uchun tayyorlandi. Doimiy mijozlr soni o'zgarmadi."),
        say("Bo'limda ikkita bosh ish o'rni bor. Ular to'ldirilsa, javob berish muddati qisqaradi."),
        p("Qisqacha mazmunidagi so'zlar soni:"),
      ),
      steps: [
        { say: "Hamma so'z tagi qizil: Word matnni ruscha deb o'ylayapti. Ctrl + A bilan butun hujjatni belgilang, «{review}» bo'limida «{lang}» ni bosib, «{lg_uz}» ni tanlang.", select: '*', target: 'lang', field: 'lang', why: "Qizil chiziqlar deyarli yo'qoldi. Qolganlari endi rostdan ham lug'atda yo'q so'zlar.", check: language('uz'), solve: [['lang', { lang: 'uz' }]] },
        { say: "«{spell}» ni bosing yoki F7. «hisobat» so'zi ikki joyda uchraydi: «hisobot» ni tanlab, «{sp_all}» ni bosing.", target: 'spell', why: "Sarlavhadagisi ham, matndagisi ham bir martada tuzaldi. Bir xil xato ko'p takrorlansa, shu tugma vaqtni tejaydi.", check: spelt('hisobat', 'hisobot', 2), solve: [['spell', { word: 'hisobat', act: 'all', to: 'hisobot' }]] },
        { say: "Endi «Zarafbiznes»: bu xato emas, korxona nomi. Harflarini tekshiring va «{sp_add}» ni bosing.", target: 'spell', why: "Nom endi hech bir hujjatda belgilanmaydi. Shuning uchun qo'shishdan oldin to'g'ri yozilganiga ishonch hosil qilinadi.", check: accepted('Zarafbiznes'), solve: [['spell', { word: 'Zarafbiznes', act: 'add' }]] },
        { say: "«mijozlr» uchun «mijozlar» ni tanlab, «{sp_change}» ni bosing.", target: 'spell', why: "Bu xato bitta joyda edi. Ro'yxat bo'shadi, lekin matnda yana bitta xato bor.", check: spelt('mijozlr', 'mijozlar'), solve: [['spell', { word: 'mijozlr', act: 'change', to: 'mijozlar' }]] },
        { say: "Oxirgi abzasni o'qing: «ikkita bosh ish o'rni». Tagida chiziq yo'q, lekin ma'no buzilgan. «bosh» ni belgilab, o'rniga «bo'sh» deb yozing.", select: 'bosh', target: null, why: "«Bosh» ham haqiqiy so'z, shuning uchun dastur jim turdi. Bunday xatoni faqat o'qigan odam topadi.", check: every(hasText("ikkita bo'sh ish o'rni"), noText('ikkita bosh ish')), solve: [{ select: 'bosh', text: "bo'sh" }] },
        { say: "«Qisqacha mazmuni» abzasini to'liq belgilab, «{stats}» ni bosing va so'zlar sonini ko'ring. Keyin eng oxirgi qatorga shu sonni yozing.", select: ['Qisqacha mazmuni:', "yangilanishi bo'ldi."], target: 'stats', then: { at: "so'zlar soni:", edge: 'after', target: null }, why: "Belgilangan qism sanaldi, sarlavha va qolgan matn hisobga kirmadi. Annotatsiya hajmi ham aynan shunday tekshiriladi.", check: counted("so'zlar soni:", 'Qisqacha mazmuni:'), solve: [['stats'], { at: "so'zlar soni:", edge: 'after', text: ` ${words(SUMMARY)}` }] },
      ],
    },
    solo: {
      say: "Konferensiya uchun annotatsiya. Tashkilotchilar talabi: matn xatosiz va 40 so'zdan oshmasin. Hamma xato ham qizil bilan belgilanmaydi.",
      doc: work({ lang: 'ru', spell: { words: { samaradorlgi: ['samaradorligi', 'samarador'], jarayoni: [], "ko'rsatkch": ["ko'rsatkich", "ko'rsatma"], Ergashboyeva: [] }, skip: [] } },
        head("Elektron navbat tizimining samaradorlgi"),
        p("Muallif: Ergashboyeva Dilorom", { textAlign: 'center' }),
        say("Annotatsiya. Maqolada elektron navbat joriy qilingan uchta poliklinika tajribasi o'rganildi. Kutish vaqti o'rtacha 42 daqiqadan 17 daqiqaga tushdi. Bu ko'rsatkch bemorlar soni oshgan oylarda ham saqlanib qoldi. Tizim samaradorlgi xodimlar tayyorgarligiga bog'liq. Shuni alohida ta'kidlab o'tish joizki, ushbu mavzu bugungi kunda juda ham dolzarb hisoblanadi va kelajakda ham dolzarb bo'lib qoladi."),
        say("Tadqiqot on oy davom etdi: 2026-yil yanvardan oktabrgacha."),
        p("Annotatsiyadagi so'zlar soni:"),
      ),
      items: [
        { say: "Butun hujjatning tekshiruv tili: o'zbekcha (lotin)", target: null, check: language('uz'), solve: [{ select: '*', run: ['lang', { lang: 'uz' }] }] },
        { say: "Muallifning familiyasi o'zgarmagan va endi xato deb belgilanmaydi", target: null, check: accepted('Ergashboyeva'), solve: [{ run: ['spell', { word: 'Ergashboyeva', act: 'add' }] }], full: [{ select: '*', run: ['lang', { lang: 'uz' }] }, { run: ['spell', { word: 'Ergashboyeva', act: 'add' }] }] },
        { say: "Matnda belgilangan imlo xatosi qolmagan", target: null, check: every(noTypos(), spelt('samaradorlgi', 'samaradorligi'), spelt("ko'rsatkch", "ko'rsatkich")), solve: [{ run: ['spell', { word: 'samaradorlgi', act: 'all', to: 'samaradorligi' }] }, { run: ['spell', { word: "ko'rsatkch", act: 'change', to: "ko'rsatkich" }] }], full: [{ select: '*', run: ['lang', { lang: 'uz' }] }, { run: ['spell', { word: 'samaradorlgi', act: 'all', to: 'samaradorligi' }] }, { run: ['spell', { word: 'Ergashboyeva', act: 'add' }] }, { run: ['spell', { word: "ko'rsatkch", act: 'change', to: "ko'rsatkich" }] }] },
        { say: "Dastur belgilamagan bitta xato ham tuzatilgan: tadqiqot muddatini sanalar bilan solishtiring", find: true, target: null, check: every(hasText("Tadqiqot o'n oy"), noText('Tadqiqot on oy')), solve: [{ select: 'on oy', text: "o'n oy" }] },
        { say: "Annotatsiya abzasi 40 so'zdan oshmaydi, raqamlar joyida qolgan", find: true, target: null, check: every(maxWords('Annotatsiya. Maqolada', 40, 20), hasText('42 daqiqadan 17 daqiqaga')), solve: [{ select: ["Shuni alohida", "dolzarb bo'lib qoladi."], run: ['cut'] }] },
        { say: "Oxirgi qatorga annotatsiya abzasidagi so'zlar soni yozilgan", target: null, check: counted("so'zlar soni:", 'Annotatsiya. Maqolada'), solve: [{ at: "so'zlar soni:", edge: 'after', text: ' 32' }] },
      ],
    },
    quiz: [
      { q: "O'zbekcha hisobotda har so'z tagida qizil chiziq bor. Birinchi navbatda nima qilasiz?", options: ["Imlo tekshiruvini o'chirib qo'yaman", "Matnni belgilab, tekshiruv tilini o'zbekchaga almashtiraman", "Har so'zni lug'atga qo'shaman"], answer: 1, why: "Word so'zlarni boshqa tilning lug'atidan qidiryapti. Til to'g'rilangach, faqat haqiqiy xatolar qoladi." },
      { q: "Qaysi xatoni imlo tekshiruvi topmaydi?", options: ["«shartnma muddati»", "«shartnoma muddtai»", "«on kunlik muddat» («o'n» o'rniga)"], answer: 2, why: "«On» lug'atda bor so'z. Tekshiruv ma'noni tushunmaydi, shuning uchun matn baribir o'qib chiqiladi." },
      { q: "Talab: «Annotatsiya 1 500 belgidan oshmasin, probellar bilan». Qanday tekshirasiz?", options: ["Annotatsiyani belgilab, statistikada probellar bilan sanalgan belgilarni ko'raman", "Hech narsa belgilamay, so'zlar soniga qarayman", "Sahifalar soniga qarayman"], answer: 0, why: "Belgilanmasa, butun hujjat sanaladi. Probelli va probelsiz son esa bir-biridan sezilarli farq qiladi." },
    ],
  },

  'w7-2': {
    goal: "Hamkasblar hujjatiga aniq izoh yozasiz, o'zingizga yozilganlariga javob berasiz va muhokamani tartib bilan yopasiz.",
    body: `Hujjat kamdan-kam bir kishining qo'lidan chiqadi: uni rahbar, buxgalter, yurist ko'radi. Fikrni alohida xatda yozsangiz («3-betning o'rtasidagi gap tushunarsiz»), muallif avval joyni qidiradi. **Izoh** aynan o'sha so'zga bog'lanadi va hujjat matnini o'zgartirmaydi.

## Izoh yozish

Matnni belgilash → «{review}» bo'limida «{comment}» → izohni yozish → «{post}». Tezroq yo'li: Ctrl + Alt + M, yozib bo'lgach Ctrl + Enter. Yangi versiyalarda tugma «Новое примечание» yoki «Новый комментарий» deb ham atalishi mumkin.

Izoh varaq yonidagi kartochkada chiqadi. Hech narsa belgilanmasa, u kursor turgan so'zga qo'yiladi. Butun abzasni emas, gap ketayotgan **so'z yoki raqamni** belgilang: javob beradigan odam nimani ko'zda tutganingizni darhol ko'radi.

## Foydali izoh qanday bo'ladi

| Yomon | Yaxshi |
| --- | --- |
| «Tushunarsiz» | «3 kun: ish kunimi yoki kalendar kunimi? Shuni aniqlashtiring.» |
| «Noto'g'ri» | «Buxgalteriyada 12 400 000. Qaysi raqam oxirgisi?» |
| «Qayta yozing» | «Bu gap 2-bandni takrorlayapti. Olib tashlasak bo'ladimi?» |

Qoida oddiy: izohda **nima** noaniq va **nima qilish kerakligi** bo'lsin. Imlo xatosi uchun izoh yozilmaydi, u tuzatishlarni kuzatish rejimida to'g'rilanadi (keyingi dars).

## Javob va yopish

Har kartochkada «{reply}» bor: javob shu izohning tagiga tushadi va yozishma bir joyda turadi. Ish bajarilgach «{resolve}» bosiladi. Bunda izoh o'chmaydi, faqat xiralashadi: keyin «nega bunday qilgan edik?» degan savolga javob topiladi, kerak bo'lsa qayta ochiladi.

- **Yopish** — masala hal bo'ldi, tarixi qolsin. Ichki ishda shu ishlatiladi.
- **O'chirish** — izoh ortiqcha edi yoki hujjat tashqariga ketyapti.

Kim yopishini jamoada kelishib oling. Ko'pincha savolni bergan odam yopadi: javob uni qoniqtirganini faqat o'zi biladi. Agar rahbar «tuzatib, yopib qo'ying» desa, muallif yopadi.

## Ko'p uchraydigan xatolar

- **Hujjat izohlari bilan mijozga ketdi.** Ichki muhokama begona odamga ko'rindi. Yuborishdan oldin «{delComment}» ro'yxatidan «{dc_all}» tanlanadi.
- **«{resolve}» bosildi va izoh yo'qoldi deb o'ylandi.** U faylda turibdi, uni hamma ocha oladi.
- **Izohga javob berildi, matn tuzatilmadi.** «Xo'p» degan javob hujjatni o'zgartirmaydi. Avval matnni tuzating, keyin javob yozing.
- **@ism ishlamadi.** Hamkasbni izohda belgilab chaqirish faqat umumiy bulutdagi (OneDrive, SharePoint) hujjatda ishlaydi.`,
    guided: {
      doc: work({ comments: [
        note(1, 'Nodira Saidova', '2027-03-01', "Summa QQS bilanmi yoki QQSsizmi? Matnda yozib qo'ying."),
        note(2, 'Jahongir Aliyev', '2027-03-01', "Bo'lim nomi to'liq yozilsin.", { replies: [{ by: 'Nodira Saidova', at: '2027-03-01', text: "To'liq nomini yozib qo'ydim." }] }),
        note(3, 'Jahongir Aliyev', '2027-02-26', "sinov"),
      ] },
        head("Jihoz xaridi haqida xizmat xati"),
        say(on(2, "Axborot texnologiyalari bo'limi"), " uchun ikkita noutbuk xarid qilish zarur. Mavjud kompyuterlar 2016-yilda olingan va yangi dasturlarni ishga tushirmaydi."),
        say("Taxminiy narxi ", on(1, "24 800 000 so'm"), ". Mablag' bo'limning yillik xarajatlar rejasida ko'zda tutilgan."),
        say("Yetkazib beruvchi jihozni ariza tasdiqlangandan keyin 3 kun ichida olib keladi. ", on(3, "Kafolat muddati"), " ikki yil."),
      ),
      steps: [
        { say: "«3 kun ichida» noaniq. Uni belgilab, «{review}» bo'limida «{comment}» ni bosing. Savolni yozib, «{post}» ni bosing: Ish kunimi yoki kalendar kunimi? Aniqlashtirish kerak.", select: '3 kun ichida', target: 'comment', why: "Izoh aynan shu uch so'zga bog'landi, matn esa o'zgarmadi.", check: commented('3 kun ichida', { min: 15 }), solve: [['comment', 'Ish kunimi yoki kalendar kunimi? Aniqlashtirish kerak.']] },
        { say: "Nodira summa haqida so'rayapti. Avval matnni to'g'rilang: kursorni «24 800 000 so'm» dan keyin qo'yib, vergul bilan «, QQS bilan» deb yozing.", at: "24 800 000 so'm", edge: 'after', target: null, why: "Savolga javob hujjatning o'zida paydo bo'ldi. Izohni o'qimagan odam ham endi summani to'g'ri tushunadi.", check: hasText("24 800 000 so'm, QQS bilan"), solve: [{ at: "24 800 000 so'm", edge: 'after', text: ', QQS bilan' }] },
        { say: "Endi Nodiraning kartochkasida javob yozing va «{reply}» ni bosing: Ha, QQS bilan. Matnga qo'shib qo'ydim.", target: 'reply', why: "Javob savolning tagiga tushdi. Nodira hujjatni ochganda nima o'zgarganini qidirib o'tirmaydi.", check: replied(1, { min: 10 }), solve: [['reply', { id: 1, text: "Ha, QQS bilan. Matnga qo'shib qo'ydim." }]] },
        { say: "Bo'lim nomi haqidagi masala hal bo'lgan: javob bor, matn ham to'g'ri. Shu kartochkada «{resolve}» ni bosing.", target: 'resolve', why: "Kartochka xiralashdi, lekin yozishma saqlandi. Yopilgan izohni qayta ochish ham mumkin.", check: resolved(2), solve: [['resolve', { id: 2 }]] },
        { say: "«sinov» degan izoh tasodifan qolgan. Uning kartochkasida «{delThread}» ni bosing.", target: 'delThread', why: "Bu izohning tarixi hech kimga kerak emas, shuning uchun u yopilmadi, o'chirildi.", check: noThread(3), solve: [['delThread', { id: 3 }]] },
      ],
    },
    solo: {
      say: "Siz tadbir rejasining muallifisiz. Ikki hamkasb izoh qoldirgan. Har birini oxirigacha yetkazing.",
      doc: work({ comments: [
        note(1, 'Kamola Yusupova', '2027-04-05', "Jadvalda 45 kishi, bu yerda 40. Qaysi biri to'g'ri? Jadvaldagisi bo'lsa, matnni tuzating."),
        note(2, 'Sardor Olimov', '2027-04-05', "Tushlikni olib tashlasak-chi? Xarajat kamayadi."),
        note(3, 'Kamola Yusupova', '2027-04-02', "Sanani 14-aprelga ko'chiring.", { replies: [{ by: null, at: '2027-04-03', text: "Ko'chirdim." }, { by: 'Kamola Yusupova', at: '2027-04-04', text: "Rahmat, endi to'g'ri." }] }),
      ] },
        head("Seminar rejasi"),
        say("Seminar ", on(3, "14-aprel"), " kuni soat 9:00 da boshlanadi. Unda ", on(1, "40 kishi"), " qatnashadi."),
        say("Dastur olti soatga mo'ljallangan, orada ", on(2, "tushlik"), " beriladi. Zal ijarasi bo'yicha kelishuv yaqin kunlarda imzolanadi."),
        tbl([['Guruh', 'Kishi'], ["O'qituvchilar", '30'], ['Mehmonlar', '15'], ['Jami', '45']]),
      ),
      items: [
        { say: "Matndagi qatnashchilar soni jadvaldagi jami songa teng", target: null, check: every(hasText('45 kishi'), noText('40 kishi')), solve: [{ select: '40', text: '45' }] },
        { say: "Kamolaning qatnashchilar haqidagi savoliga javob yozilgan (kamida 10 belgi)", target: null, check: replied(1, { min: 10 }), solve: [{ run: ['reply', { id: 1, text: "Jadvaldagi to'g'ri, matnni tuzatdim." }] }] },
        { say: "Sardorning taklifiga sababi bilan javob berilgan (kamida 25 belgi), izoh ochiq qolgan", target: null, check: every(replied(2, { min: 25 }), ({ doc: d }) => !resolved(2)({ doc: d })), solve: [{ run: ['reply', { id: 2, text: "Dastur olti soat davom etadi, tushliksiz bo'lmaydi. Xarajatni zal hisobidan kamaytirsak-chi?" }] }] },
        { say: "Sana haqidagi izoh hal qilingan deb belgilangan, lekin o'chirilmagan", target: null, check: resolved(3), solve: [{ run: ['resolve', { id: 3 }] }] },
        { say: "«yaqin kunlarda» so'zlariga savol qo'yilgan: aniq sana yoki mas'ul kim (kamida 15 belgi)", target: null, check: commented('yaqin kunlarda', { min: 15 }), solve: [{ select: 'yaqin kunlarda', run: ['comment', "Aniq sanasini va mas'ul xodimni yozish kerak."] }] },
      ],
    },
    quiz: [
      { q: "Qaysi izoh muallifga ko'proq yordam beradi?", options: ["«Shu joyi yoqmadi»", "«Muddat 1-bandda 10 kun, bu yerda 15. Qaysi biri qoladi?»", "«Diqqat bilan qarang!»"], answer: 1, why: "Unda muammo ham, kutilayotgan qaror ham aniq. Qolgan ikkitasini o'qigan odam baribir qayta so'raydi." },
      { q: "Hujjat ertaga mijozga yuboriladi. Ichki izohlar bilan nima qilasiz?", options: ["Hammasini yopib qo'yaman", "Kartochkalarni yashiraman", "Hammasini o'chiraman, ichki nusxani alohida saqlayman"], answer: 2, why: "Yopilgan yoki yashirilgan izoh faylda qoladi va mijoz uni ochib o'qiy oladi." },
      { q: "Rahbar izohida summani tuzatishni so'radi. To'g'ri tartib qaysi?", options: ["Matnni tuzataman, javob yozaman, kelishuvga qarab izohni yopaman", "«Xo'p» deb javob yozaman va izohni yopaman", "Izohni o'chirib, matnni keyinroq tuzataman"], answer: 0, why: "Javobning o'zi hujjatni o'zgartirmaydi. Avval ish bajariladi, keyin u haqda xabar beriladi." },
    ],
  },

  'w7-3': {
    goal: "O'zgarishlaringizni boshqalar ko'radigan qilib yozasiz, hamkasbning har tuzatishini esa asos bilan qabul yoki rad qilasiz.",
    body: `Hamkasb shartnomani «biroz to'g'rilab» qaytardi. Nima o'zgarganini bilish uchun ikki nusxani qatorma-qator solishtirish kerakmi? Yo'q, agar u **«{track}»** rejimini yoqqan bo'lsa. Bu rejimda o'chirilgan matn yo'qolmaydi, ustidan chiziladi, qo'shilgani esa rang va tag chiziq bilan ajraladi. Har o'zgarishda kim va qachon qilgani yozib boriladi.

Shartnoma, buyruq, nizom kabi hujjatlarda bu odob emas, talab: tomonlar bilmagan o'zgarish nizoga sabab bo'ladi.

## Ishlash tartibi

1. **Birinchi o'zgarishdan oldin** «{track}» ni yoqing (Ctrl + Shift + E). Yoqilgani holat qatorida ko'rinadi. Oldin qilingan ishlar yozilmaydi.
2. Odatdagidek tahrirlang.
3. Faylni saqlab yuboring. Tuzatishlar fayl ichida ketadi.
4. Qaror qabul qiladigan odam ularni birma-bir ko'radi: «{accept}» yoki «{reject}».

| Amal | Qo'shilgan matn | O'chirilgan matn |
| --- | --- | --- |
| «{accept}» | Oddiy matnga aylanadi | Butunlay ketadi |
| «{reject}» | Butunlay ketadi | Asl holiga qaytadi |

So'z boshqasiga **almashtirilgan** bo'lsa, bu ikki tuzatish: eskisi o'chirilgan, yangisi qo'shilgan. Ikkalasini birga belgilab hal qilish qulay. «{ac_next}» bosilganda kursor keyingi tuzatishga o'zi o'tadi, «{prevChange}» va «{nextChange}» esa qaror qilmasdan ko'rib chiqish uchun.

## Ko'rinish va haqiqiy holat

«{view}» ro'yxati faqat **ko'rinishni** o'zgartiradi:

- «{vw_all}» — hamma belgi ko'rinadi;
- «{vw_none}» — hammasi qabul qilingandagi matn;
- «{vw_orig}» — tuzatishlargacha bo'lgan matn.

«{vw_none}» da hujjat toza ko'rinadi, lekin tuzatishlar faylda turibdi. Uni shu holda yuborsangiz, boshqa odam eski narxni ham, kim o'zgartirganini ham ko'radi. Tuzatish faqat **qabul yoki rad qilinganda** yo'qoladi.

## Qaror qanday qilinadi

Hammasini ko'r-ko'rona qabul qilmang. Imlo va uslubga oid tuzatishlar odatda bahssiz. **Raqam, muddat, javobgarlik va «kerak / mumkin»** kabi so'zlar o'zgargan joyda esa asosini so'rang: xat, bayonnoma yoki kelishuv bo'lsin. Asosi yo'q bo'lsa, rad qiling yoki izoh yozib qoldiring.

## Ko'p uchraydigan xatolar

- **Hamkasb rejimni yoqishni unutgan.** «{review}» bo'limida «Сравнить» (Compare) bor: ikki fayl solishtirilib, farqlar tuzatish ko'rinishida chiqariladi.
- **Yangi tuzatishlar yozilyapti, lekin ko'rinmayapti.** «{view}» da «{vw_none}» qolgan.
- **Hammasi qabul qilindi, keyingi o'zgarish yana rangli.** Rejim hali yoqilgan. «{ac_stop}» ikkalasini birga bajaradi.
- **O'z tuzatishini o'zi qabul qildi.** Kelishuv kerak bo'lgan hujjatda qarorni ikkinchi odam qiladi.

Mashq oynasida matn qo'shish va o'chirish kuzatiladi. Haqiqiy Word shrift va abzas sozlamalari o'zgarganini ham yozib boradi. Yangi versiyalarda tugma «Отслеживание изменений» deb atalishi mumkin.`,
    guided: {
      doc: work({},
        head("Yetkazib berish shartnomasi (loyiha)"),
        say("1. Yetkazib beruvchi mahsulotni buyurtma olingandan keyin 10 kun ichida topshiradi."),
        say("2. Buyurtma ", ins('yozma ravishda ', 'Jahongir Aliyev', '2027-03-04'), "yuboriladi va ikki tomon uni tasdiqlaydi."),
        say("3. Xaridor sifatsiz mahsulotni ", del("besh kun ichida ", 'Jahongir Aliyev', '2027-03-04'), "qaytarish huquqiga ega."),
        say("4. To'lov hisob-faktura asosida o'tkaziladi. To'lov naqd pulda ham qabul qilinadi."),
      ),
      steps: [
        { say: "O'zgartirishdan oldin «{review}» bo'limida «{track}» ni bosing.", target: 'track', why: "Pastdagi holat qatorida rejim yoqilgani yozildi. Shu paytdan boshlab har o'zgarishingiz izi bilan qoladi.", check: tracking(true), solve: [['track']] },
        { say: "Muddat kelishuvga ko'ra 15 kun bo'lishi kerak. 1-banddagi «10» ni belgilab, o'rniga 15 deb yozing.", select: '10', target: null, why: "Eski raqam chizilgan holda qoldi, yangisi yonida turibdi. Bu bitta almashtirish, lekin ikki tuzatish.", check: edited('10', '15'), solve: [{ select: '10', text: '15' }] },
        { say: "4-bandda «To'lov naqd pulda ham qabul qilinadi.» gapini belgilab, «{cut}» ni yoki klaviaturada Delete ni bosing.", select: "To'lov naqd pulda ham qabul qilinadi.", target: null, why: "Gap yo'qolmadi: uni o'chirishni taklif qildingiz, qarorni esa ikkinchi tomon qiladi.", check: edited("naqd pulda", null), solve: [{ select: "To'lov naqd pulda ham qabul qilinadi.", run: ['cut'] }] },
        { say: "«{view}» ro'yxatidan «{vw_none}» ni tanlang va matnni toza holda o'qib chiqing.", target: 'view', why: "Matn tayyordek ko'rinadi, lekin bitta ham tuzatish hal qilinmagan. Bu faqat ko'rinish.", check: viewed('none'), solve: [['view', 'none']] },
        { say: "Tuzatishlarni ko'rish uchun «{vw_all}» ga qayting.", target: 'view', why: "Hammasi joyida turgan ekan. Faylni «toza» ko'rinishda yuborganingizda, qabul qiluvchi ham buni ochib ko'ra olardi.", check: viewed('all'), solve: [['view', 'all']] },
        { say: "2-bandda Jahongir «yozma ravishda» ni qo'shgan. Bu to'g'ri talab. Shu tuzatish ustiga bosib, «{accept}» ro'yxatidan «{ac_next}» ni tanlang.", change: 'yozma ravishda', target: 'accept', why: "So'zlar oddiy matnga aylandi va kursor keyingi tuzatishga o'tdi.", check: settled('yozma ravishda yuboriladi'), solve: [['accept', 'next']] },
        { say: "3-bandda u «besh kun ichida» ni o'chirgan. Muddatsiz qaytarish kelishilmagan. Shu tuzatishda «{reject}» → «{re_next}» ni tanlang.", change: 'besh kun ichida', target: 'reject', why: "O'chirish rad qilindi, muddat asl holiga qaytdi. E'tibor bering: o'chirilgan so'z ham huquq va majburiyatni o'zgartiradi.", check: settled('besh kun ichida qaytarish'), solve: [['reject', 'next']] },
        { say: "Ikkinchi tomon sizning tuzatishlaringizga ham rozi bo'ldi. «{accept}» ro'yxatidan «{ac_stop}» ni tanlang.", target: 'accept', why: "Hujjatda bitta ham tuzatish qolmadi va kuzatish o'chdi. Endi bu toza matn.", check: every(noEdits(), tracking(false), hasText('15 kun ichida topshiradi')), solve: [['accept', 'stop']] },
      ],
    },
    solo: {
      say: "Sardor Olimov xizmat ko'rsatish shartnomasini tuzatib qaytargan. Kelishuv bayonnomasida shunday yozilgan: oylik to'lov 6 500 000 so'm, xabar berish muddati 30 kun, javob vaqti 4 soat. Unga mos kelmagan tuzatishni rad qiling, keyin o'z o'zgarishingizni kuzatuvda qoldiring.",
      doc: work({},
        head("Texnik xizmat ko'rsatish shartnomasi (loyiha)"),
        say("1. Ijrochi buyurtmachining kompyuter va tarmoq qurilmalariga xizmat ko'rsatadi."),
        say("2. Oylik to'lov ", del('6 000 000', 'Sardor Olimov', '2027-05-11'), ins('6 500 000', 'Sardor Olimov', '2027-05-11'), " so'm."),
        say("3. Shartnomani bekor qilish haqida ", del('30', 'Sardor Olimov', '2027-05-11'), ins('10', 'Sardor Olimov', '2027-05-11'), " kun oldin xabar beriladi."),
        say("4. Nosozlik haqidagi murojaatga ", ins('ish vaqtida ', 'Sardor Olimov', '2027-05-11'), "4 soat ichida javob beriladi."),
        say("5. Nizolar muzokara yo'li bilan hal qilinadi."),
      ),
      items: [
        { say: "To'lov summasidagi tuzatish kelishuvga muvofiq hal qilingan", target: null, check: settled("Oylik to'lov 6 500 000 so'm"), solve: [{ change: '6 500 000', run: ['accept', 'next'] }] },
        { say: "Xabar berish muddatidagi tuzatish kelishuvga muvofiq hal qilingan", target: null, check: settled('haqida 30 kun oldin'), solve: [{ change: '30', run: ['reject', 'next'] }] },
        { say: "Javob vaqtiga qo'shilgan shart kelishuvda yo'q: u hujjatdan chiqarilgan", target: null, check: settled('murojaatga 4 soat ichida'), solve: [{ change: 'ish vaqtida', run: ['reject', 'next'] }] },
        { say: "Tuzatishlarni kuzatish yoqilgan", target: null, check: tracking(true), solve: [{ run: ['track'] }] },
        { say: "5-bandda «muzokara yo'li bilan» so'zlaridan keyin « 15 kun ichida» qo'shilgan va bu tuzatish kuzatuvda qolgan: qarorni Sardor qiladi", target: null, check: every(edited(null, '15 kun ichida'), hasText("muzokara yo'li bilan 15 kun ichida hal qilinadi")), solve: [{ at: "muzokara yo'li bilan", edge: 'after', text: ' 15 kun ichida' }], full: [{ run: ['track'] }, { at: "muzokara yo'li bilan", edge: 'after', text: ' 15 kun ichida' }] },
      ],
    },
    quiz: [
      { q: "«Без исправлений» ko'rinishida hujjat toza. Uni mijozga yuborsa bo'ladimi?", options: ["Ha, tuzatishlar o'chib ketgan", "Ha, faqat .docx qilib saqlansa", "Yo'q, tuzatishlar faylda turibdi, avval hal qilinadi"], answer: 2, why: "Bu ro'yxat faqat ko'rinishni boshqaradi. Mijoz ko'rinishni almashtirsa, hamma tuzatish va mualliflarini ko'radi." },
      { q: "Hamkasb gapni o'chirgan, siz esa u qolishini xohlaysiz. Qaysi amal?", options: ["Rad qilish: gap asl holiga qaytadi", "Qabul qilish: gap qaytadi", "Gapni qaytadan yozib qo'yish"], answer: 0, why: "O'chirishni rad qilish gapni tiklaydi. Qayta yozilsa, hujjatda ortiqcha yangi tuzatish paydo bo'ladi." },
      { q: "Hamkasb shartnomani kuzatuvsiz o'zgartirib yubordi. Farqni qanday topasiz?", options: ["Undan eslab yozib berishni so'rayman", "«Сравнить» orqali eski va yangi faylni solishtiraman", "Hammasini qabul qilaman"], answer: 1, why: "Solishtirish har farqni tuzatish ko'rinishida chiqaradi, xotiraga ishonish shart emas." },
    ],
  },

  'w7-4': {
    goal: "Hujjatni tashqariga xavfsiz yuborasiz: ichki izlarsiz, to'g'ri formatda va vazifasiga mos himoya bilan.",
    body: `Tayyor hujjat uch xil maqsadda yuboriladi: o'qish uchun, tahrirlash uchun yoki faqat ma'lum odam ko'rishi uchun. Har biriga alohida vosita bor, ular bir-birining o'rnini bosmaydi.

## 1. Avval tozalash

Yuborishdan oldin hujjatda ichki muhokama qolmasin: izohlar o'chiriladi, tuzatishlar hal qilinadi. Haqiqiy Word'da oxirgi tekshiruv uchun «Файл → Сведения → Поиск проблем → Инспектор документов» (Inspect Document) bor: u izoh, tuzatish, yashirin matn va muallif ma'lumotlarini topadi. Uni **nusxada** ishlating, o'chirilgan narsani qaytarib bo'lmasligi mumkin.

## 2. O'qish uchun: PDF

.docx boshqa kompyuterda boshqacha ko'rinishi mumkin: shrift yo'q bo'lsa almashadi, qatorlar suriladi. **PDF** hamma joyda bir xil ochiladi va tasodifan o'zgartirilmaydi. Yo'li: «{file}» → «{hExport}» → «{pdf}».

- Butun hujjat shart bo'lmasa, sahifalarni ko'rsating: 2 yoki 1-3.
- «{pdfA}» uzoq saqlanadigan nusxa uchun: shriftlar fayl ichiga joylanadi. Arxiv yoki portal talab qilsa, shuni belgilang.
- Fayl nomi mazmunini aytsin: \`Shartnoma_27_2027-03-12\`. «Yangi oxirgi 2» degan nomdan hech kim hech narsa topa olmaydi.

PDF himoya emas: uni maxsus dasturda tahrirlash mumkin. Asl .docx nusxani albatta saqlang, keyingi tuzatish o'shanda qilinadi.

## 3. Tahrirlash uchun: cheklov

Hamkor matnga o'zgartirish kiritishi kerak, lekin siz har bir o'zgarishni ko'rmoqchisiz. «{review}» bo'limidagi «{protect}» shunga xizmat qiladi:

| Ruxsat | Kimga beriladi |
| --- | --- |
| «{pr_read}» | Faqat o'qiydi |
| «{pr_comments}» | Izoh yozadi, matnga tegmaydi |
| «{pr_track}» | O'zgartiradi, lekin har o'zgarish izi bilan qoladi |
| «{pr_forms}» | Tayyor shakldagi maydonlarni to'ldiradi |

Tanlangach «{prStart}» bosiladi. Parol ixtiyoriy, lekin parolsiz cheklovni har kim «{unprotect}» bilan olib tashlaydi. Cheklov tasodifiy o'zgarishdan saqlaydi, sirni yashirmaydi: faylni hamma ochib o'qiy oladi.

## 4. Maxfiy hujjat: ochish paroli

Shaxsiy ma'lumot, maosh yoki narx bor faylga ochish paroli qo'yiladi: «{file}» → «{hInfo}» → «{encrypt}». Fayl shifrlanadi, parolsiz mazmunini o'qib bo'lmaydi.

- Microsoft yo'qolgan parolni **tiklab bera olmaydi**. Parol menejeriga yozib qo'ying.
- Katta va kichik harf farq qiladi.
- Parolni fayl bilan bitta xatda yubormang. Uni telefon yoki boshqa kanal orqali ayting.

## Ko'p uchraydigan xatolar

- **PDF'da qizil chiziqlar chiqdi.** Tuzatishlar hal qilinmagan.
- **Himoyalangan hujjatda hech narsa yozilmayapti.** Holat qatoriga qarang: cheklov yoqilgan. Bu buzilish emas.
- **«{pr_read}» qo'yildi va hujjat maxfiy deb o'ylandi.** Maxfiylik uchun faqat ochish paroli yaraydi.

Mashq oynasida PDF yaratilmaydi, fayl shifrlanmaydi va parol saqlanmaydi. Tartib va nomlar esa Word'dagidek. Bu yerda haqiqiy parolingizni yozmang. Word'ning brauzer va telefon versiyalarida tahrirlashni cheklash yo'q, u kompyuterdagi dasturda qilinadi.`,
    guided: {
      doc: work({ track: true, comments: [
        note(1, 'Nodira Saidova', '2027-03-09', "Chegirmani 7 foizgacha tushirsa ham bo'ladi, lekin mijozga hozircha aytmaymiz."),
        note(2, 'Jahongir Aliyev', '2027-03-10', "Yurist ko'rib chiqdi."),
      ] },
        head("Tijorat taklifi"),
        say("Kompaniyamiz ofis mebelini yetkazib berish va o'rnatishni taklif qiladi. Buyurtma 12 ish kunida bajariladi."),
        say("Buyurtma hajmi 50 million so'mdan oshsa, ", on(1, "5 foiz chegirma"), " beriladi. ", on(2, "Kafolat muddati"), " ", del('12', 'Jahongir Aliyev', '2027-03-10'), ins('24', 'Jahongir Aliyev', '2027-03-10'), " oy."),
        say("Taklif 2027-yil 31-martgacha amal qiladi."),
      ),
      steps: [
        { say: "Birinchi izohni o'qing: mijoz uni ko'rmasligi kerak. «{review}» bo'limida «{delComment}» ro'yxatidan «{dc_all}» ni tanlang.", target: 'delComment', why: "Ikkala izoh ham fayldan ketdi. Ularni faqat yopib qo'ysangiz, mijoz chegirma haqidagi gapni o'qiy olardi.", check: noThread(), solve: [['delComment', 'all']] },
        { say: "Kafolat bo'yicha tuzatish kelishilgan. «{accept}» ro'yxatidan «{ac_stop}» ni tanlang.", target: 'accept', why: "Eski muddat butunlay yo'qoldi. Aks holda mijoz kafolat 12 oydan 24 oyga oshirilganini ko'rib turardi.", check: every(noEdits(), tracking(false), hasText('24 oy')), solve: [['accept', 'stop']] },
        { say: "Mijozga o'qish uchun nusxa kerak. «{file}» → «{pdf}» ni oching, nomini Taklif_mebel_2027-03-11 deb yozing va «{publish}» ni bosing.", target: 'pdf', field: 'fileName', why: "Nomida nima va qaysi sanada ekani ko'rinib turibdi. Sahifalar bo'sh qoldirilgani uchun butun hujjat olindi.", check: every(hasText('Tijorat taklifi'), exported({ name: /^taklif_mebel_2027-03-11$/i })), solve: [['pdf', { name: 'Taklif_mebel_2027-03-11', pages: '', pdfA: false }]] },
        { say: "Hamkor esa matnga o'z shartlarini kiritadi. «{review}» bo'limida «{protect}» ni bosib, «{pr_track}» ni tanlang va himoyani yoqing.", target: 'protect', field: 'prKind', why: "Endi hamkor nimani o'zgartirsa, izi qoladi va u kuzatishni o'chira olmaydi.", check: guarded('track'), solve: [['protect', { kind: 'track', pass: '' }]] },
        { say: "Taklifdagi narxlar begonaga ko'rinmasin. «{file}» → «{encrypt}» ni oching va mashq uchun parol yozing: mashq-2027.", target: 'encrypt', field: 'pass', why: "Haqiqiy Word'da fayl endi parolsiz ochilmaydi. Parol hamkorga boshqa kanal orqali aytiladi.", check: locked(), solve: [['encrypt', { pass: 'mashq-2027' }]] },
      ],
    },
    solo: {
      say: "Shartnoma tayyor. Buxgalteriyaga faqat ilovaning PDF nusxasi, mijozning yuristiga esa izoh yozishi mumkin bo'lgan, matni o'zgarmaydigan .docx kerak.",
      doc: work({ track: true, comments: [note(1, 'Kamola Yusupova', '2027-03-11', "Narxni oshirishga urinib ko'ramiz, ular shoshilyapti.")] },
        head("27-sonli shartnoma"),
        say("Ijrochi ofis xonalarini ta'mirlaydi. Ish ", del('45', 'Kamola Yusupova', '2027-03-11'), ins('40', 'Kamola Yusupova', '2027-03-11'), " kunda topshiriladi."),
        say("Umumiy narx ", on(1, "86 000 000 so'm"), ", ilovadagi hisob asosida."),
        br,
        head("Ilova. Narxlar hisobi"),
        tbl([['Ish turi', "Summa, so'm"], ["Devor va shift", '38 000 000'], ['Pol', '31 000 000'], ['Elektr', '17 000 000']]),
      ),
      items: [
        { say: "Hujjatda ichki izoh qolmagan", target: null, check: every(noThread(), hasText('86 000 000')), solve: [{ run: ['delComment', 'all'] }] },
        { say: "Muddat 40 kun: tuzatish hal qilingan va kuzatish o'chirilgan", target: null, check: every(settled('Ish 40 kunda'), noEdits(), ({ doc: d }) => !d.attrs?.track || d.attrs?.protect != null), solve: [{ run: ['accept', 'stop'] }] },
        { say: "Faqat ilova varag'i (2-sahifa) PDF qilib chiqarilgan. Fayl nomi: Ilova_27_2027-03-12", target: null, check: every(hasText('Ilova. Narxlar hisobi'), exported({ name: /^ilova_27_2027-03-12$/i, pages: '2' })), solve: [{ run: ['pdf', { name: 'Ilova_27_2027-03-12', pages: '2', pdfA: false }] }] },
        { say: "Yurist faqat izoh yoza oladi, matnni o'zgartira olmaydi. Cheklov parol bilan qo'yilgan (haqiqiy parolingizni yozmang)", target: null, check: guarded('comments', true), solve: [{ run: ['protect', { kind: 'comments', pass: 'mashq-27' }] }] },
        { say: "Hujjat .docx qilib saqlangan", target: 'saveAs', check: every(hasText('27-sonli shartnoma'), saved()), solve: [{ run: ['save'] }] },
      ],
    },
    quiz: [
      { q: "Faylda xodimlarning maoshi bor. Qaysi himoya mazmunini begonadan yashiradi?", options: ["Ochish uchun parol", "«Только чтение» cheklovi", "PDF qilib saqlash"], answer: 0, why: "Faqat ochish paroli faylni shifrlaydi. Cheklov qo'yilgan hujjatni ham, oddiy PDF'ni ham hamma o'qiy oladi." },
      { q: "Hamkor shartnoma matnini o'zgartirishi mumkin, lekin siz hammasini ko'rmoqchisiz. Nimani tanlaysiz?", options: ["Faqat o'qish", "Faqat izoh", "Faqat kuzatiladigan tuzatishlar"], answer: 2, why: "Bunda hamkor matnni o'zgartira oladi, lekin har o'zgarish qabul qilish yoki rad qilish uchun belgilanib qoladi." },
      { q: "Parolli faylni xatda yubordingiz. Parolni qanday yetkazasiz?", options: ["O'sha xatning oxirida", "Telefon yoki boshqa kanal orqali", "Fayl nomiga yozib qo'yaman"], answer: 1, why: "Xat begona qo'lga tushsa, unda faylning o'zi ham, kaliti ham birga bo'lmasligi kerak." },
    ],
  },
};
