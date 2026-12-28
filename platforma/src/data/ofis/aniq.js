// 5-modul: aniq va tez ishlash. Tuzilish izohi word.js boshida. then — ikki bosqichli qadamning ikkinchi yarmi, quiz — dars oxiridagi savollar
import { every, hasText, noDoubleSpaces, noEmpties, noSpaces, noText, numbered, once, para, signs, style, tabbed, tabStop } from '../../lessons/word/checks.js';
import { doc, full, p, t, tnr, withAttrs } from './hujjat.js';

const BOLD = { type: 'bold' }, UNDER = { type: 'underline' };
const RASMIY = { margins: { left: 3, right: 1.5, top: 2, bottom: 2 } };
const HEAD = { textAlign: 'center', before: 12, after: 6 }, BODY = { textAlign: 'justify', firstLine: 1.25, after: 6 };
const right = leader => ({ pos: 16.5, align: 'right', leader });
const head = text => full(text, HEAD, tnr(14, BOLD));
const body = (...parts) => p(parts.map(x => (typeof x === 'string' ? t(x, tnr(14)) : x)), BODY);

export const WORD_LESSONS = {
  'w5-1': {
    goal: "Hujjatdagi yashirin belgilarni o'qiysiz, begona bo'shliqlarni topib tozalaysiz va matnni bufer orqali ko'chirasiz.",
    body: `Hujjat ekranda joyida turadi-yu, boshqa kompyuterda yoki chop etilganda siljib ketadi. Sababi ko'pincha ko'rinmaydigan belgilarda: kimdir matnni probel bilan surgan, oraliqni esa bo'sh qatorlar bilan ochgan. «{marks}» tugmasi (¶) shularni ko'rsatadi. Bu belgilar faqat ekranda chiqadi, qog'ozga tushmaydi.

| Belgi | Nima | Qayerdan paydo bo'ladi |
| --- | --- | --- |
| · | Probel | Probel tugmasi |
| ¶ | Abzas oxiri | Enter |
| → | Tabulyatsiya | Tab |
| Разрыв страницы / Page Break | Sahifa uzilishi | Ctrl + Enter |

## Nega bu muhim

Word matnni harflab emas, abzaslab boshqaradi. Tekislash, chekinish va oraliq **abzas oxiridagi ¶ belgisida** saqlanadi. Ikki narsa shundan kelib chiqadi:

- Abzasni ¶ belgisi bilan birga belgilab ko'chirsangiz, sozlamasi ham ko'chadi. Belgisiz ko'chirsangiz, faqat matn ko'chadi.
- Abzas oxirida Delete bosilsa, ¶ o'chib, ikki abzas bittaga qo'shiladi.

Probelning eni esa shriftga bog'liq. O'nta probel Calibri'da bir xil, Times New Roman'da boshqa masofa beradi. Shuning uchun probel bilan tekislangan qator shrift almashishi bilan buziladi.

## Bufer

«{cut}» matnni joyidan oladi, «{copy}» nusxasini oladi, «{paste}» esa kursor turgan joyga qo'yadi. Oddiy buferda oxirgi olingan bo'lakkina turadi: yangisini olsangiz, avvalgisi almashadi.

| Tugma | Vazifasi |
| --- | --- |
| Ctrl + C, Ctrl + X, Ctrl + V | Nusxalash, kesish, qo'yish |
| Ctrl + Z, Ctrl + Y | Oxirgi amalni bekor qilish va qaytarish |
| Ctrl + Shift + 8 | Yashirin belgilarni ko'rsatish yoki yashirish |
| Ctrl + ← yoki → | Kursorni bir so'z surish. Shift bilan birga so'zni belgilaydi |
| Ctrl + Home, Ctrl + End | Hujjat boshi va oxiri |

Ctrl + Shift + 8 dagi 8 raqamli blokda emas, harflar ustidagi qatorda bosiladi. Mac'da Ctrl o'rnida ⌘ ishlatiladi.

## Ko'p uchraydigan xatolar

- **Matn yo'qoldi.** Kesib olingan bo'lak qo'yilmasdan yangisi nusxalangan. Ctrl + Z bilan orqaga qayting.
- **Jadval yangi sahifaga o'tib ketdi.** Undan oldin bo'sh ¶ lar turibdi. Belgilarni ko'rsating va ortiqchasini o'chiring.
- **Bo'sh ¶ o'chmayapti.** U jadvaldan keyingi oxirgi abzas bo'lishi mumkin: Word uni doim qoldiradi.`,
    guided: {
      doc: doc(
        p("Hurmatli hamkasblar!"), p(''),
        p("   Savollar uchun ichki telefon: 123. Axborot xavfsizligi bo'yicha mashg'ulot 2027-yil 4-fevral kuni soat 10:00 da katta majlislar zalida boshlanadi."), p(''),
        p("     Mashg'ulotga  barcha bo'limlar xodimlari  taklif etiladi."), p(''),
        p("Ishtirokchilar ro'yxatini kadrlar bo'limi tuzadi."),
      ),
      steps: [
        { say: "«{home}» bo'limida «{marks}» (¶) tugmasini bosing.", target: 'marks', why: "Endi har probel nuqta, har abzas oxiri ¶ bo'lib ko'rinadi. Matn oldidagi nuqtalar va bo'sh qatorlardagi ¶ — tozalanadigan joylar.", check: signs(true), solve: [['marks']] },
        { say: "Ikki abzas boshidagi probellarni o'chiring. Kursorni birinchi harf oldiga qo'yib, Backspace ni bosing.", target: null, why: "Abzas chapga surilishi kerak bo'lsa, u «{paraDialog}» oynasidagi birinchi qator chekinishi bilan beriladi. Shunda hamma abzas bir xil suriladi.", check: every(hasText('Hurmatli hamkasblar'), noSpaces()), solve: [{ trim: true }] },
        { say: "Yolg'iz ¶ turgan uchta bo'sh qatorni o'chiring.", target: null, why: "Abzaslar orasi qisqardi, lekin yo'qolmadi: oraliqni abzasning o'zi beradi. Bo'sh qator esa sahifa boshiga tushib qolib, bo'sh joy hosil qilishi mumkin edi.", check: noEmpties(), solve: [{ squeeze: true }] },
        { say: "Uchinchi abzasda ikki joyda ikkitadan nuqta bor. «{replace}» ni bosing: birinchi maydonga ikkita, ikkinchisiga bitta probel yozing.", target: 'replace', field: 'find', why: "Ortiqcha probellar butun hujjatdan bir amal bilan olindi. Uzun matnda ularni ko'z bilan qidirish shart emas.", check: noDoubleSpaces(), solve: [['replace', { find: '  ', to: ' ' }]] },
        { say: "Telefon haqidagi gap noto'g'ri joyda. Uni belgilab, «{cut}» ni bosing. Keyin kursorni oxirgi abzas oxiriga qo'yib, «{paste}» ni bosing.", select: 'Savollar uchun ichki telefon: 123.', target: 'cut', then: { at: "Ishtirokchilar ro'yxatini", target: 'paste' }, why: "Gap oxiriga ko'chdi, asosiy xabar esa birinchi o'ringa chiqdi. Word gap atrofidagi probellarni o'zi to'g'riladi.", check: every(once('Savollar uchun ichki telefon: 123.'), hasText("kadrlar bo'limi tuzadi. Savollar uchun ichki telefon: 123.")), solve: [['cut'], { at: "Ishtirokchilar ro'yxatini", run: ['paste', 'keep'] }] },
        { say: "«{marks}» ni yana bosib, belgilarni yashiring.", target: 'marks', why: "Hujjat toza. Kimdandir fayl olganda ishni shu tugmadan boshlang: matn qanday terilgani darhol bilinadi.", check: signs(false), solve: [['marks']] },
      ],
    },
    solo: {
      say: "Hamkorga yuboriladigan xabarnoma boshqa odamdan keldi. Uni tozalang va gaplarni tartibga soling.",
      doc: doc(
        p("15-K/2027-sonli shartnoma bo'yicha xabarnoma"), p(''),
        p("    Iltimos, javobni 12-fevralgacha yuboring. Yetkazib berish  muddati 2027-yil 20-fevralga ko'chirildi."), p(''), p(''),
        p("  Yuk omborga  soat 09:00 dan 17:00 gacha qabul qilinadi."),
        p("Muddat o'zgarishi narxga ta'sir qilmaydi."),
        p("Shartnoma raqami:"),
      ),
      items: [
        { say: "Yashirin belgilar ko'rinib turibdi", target: 'marks', check: signs(true), solve: [{ run: ['marks'] }] },
        { say: "Abzaslar boshidagi probellar o'chirilgan", target: null, check: noSpaces(), solve: [{ trim: true }] },
        { say: "Matnlar orasida bo'sh qator qolmagan", target: null, check: noEmpties(), solve: [{ squeeze: true }] },
        { say: "So'zlar orasida bittadan probel", target: null, check: noDoubleSpaces(), solve: [{ run: ['replace', { find: '  ', to: ' ' }] }] },
        { say: "Javob so'ralgan gap «Muddat o'zgarishi narxga ta'sir qilmaydi.» dan keyin turibdi, eski joyida qolmagan", target: null, check: every(once('Iltimos, javobni 12-fevralgacha yuboring.'), hasText("ta'sir qilmaydi. Iltimos, javobni 12-fevralgacha yuboring.")), solve: [{ select: 'Iltimos, javobni 12-fevralgacha yuboring.', run: ['cut'] }, { at: "Muddat o'zgarishi", run: ['paste', 'keep'] }] },
        { say: "Oxirgi qatorda shartnoma raqami yozilgan: birinchi qatordagi 15-K/2027", target: null, check: hasText('Shartnoma raqami: 15-K/2027'), solve: [{ select: '15-K/2027', run: ['copy'] }, { at: 'Shartnoma raqami:', run: ['paste', 'text'] }] },
      ],
    },
    quiz: [
      { q: "Yangi sahifa boshida kutilmagan bo'sh joy paydo bo'ldi. Avval nima qilasiz?", options: ["Matnni kichikroq shriftga o'tkazaman", "Yashirin belgilarni ko'rsatib, bo'sh ¶ yoki sahifa uzilishini qidiraman", "Yuqori hoshiyani kamaytiraman"], answer: 1, why: "Bo'sh joyning sababi hujjatdagi belgilarda ko'rinadi. Shrift va hoshiyani o'zgartirish sababni yashiradi, xolos." },
      { q: "Bir gapni kesib oldingiz, uni qo'ymasdan boshqa gapni nusxaladingiz. Ctrl + V nimani qo'yadi?", options: ["Oxirgi nusxalangan gapni", "Avval kesilgan gapni", "Ikkalasini ketma-ket"], answer: 0, why: "Ctrl + V oxirgi olingan bo'lakni qo'yadi. Kesilganini qaytarish uchun Ctrl + Z ni bosing." },
      { q: "¶ belgisini ko'rsatib qo'yib hujjatni chop etsangiz, nima bo'ladi?", options: ["Belgilar och rangda chiqadi", "Belgilar matn bilan birga chiqadi", "Belgilar chiqmaydi, ular faqat ekranda"], answer: 2, why: "Bu belgilar terish jarayoni uchun. Qog'oz va PDF ko'rinishi o'zgarmaydi." },
    ],
  },

  'w5-2': {
    goal: "Tayyor ko'rinishni bir joydan boshqasiga ko'chirasiz va boshqa manbadan olingan matnni begona bezaksiz qo'yasiz.",
    body: `Hujjatning bir qismi rasmiylashtirilgan, qolgani boshqa odamdan oddiy matn bo'lib kelgan. Shrift, o'lcham, qalinlik, tekislash va oraliqni har abzasda qaytadan sozlash shart emas: «{painter}» tugmasi tayyor ko'rinishni oladi va siz belgilagan joyga qo'yadi. Matnning o'zi o'zgarmaydi.

Tartibi doim bir xil: **namunani belgilash → «{painter}» → kerakli matnni belgilash**.

## Nima nusxalanadi

| Namunada nima belgilangan | Nima ko'chadi |
| --- | --- |
| Abzas ichidagi so'z | Harf ko'rinishi: shrift, o'lcham, qalinlik, rang |
| Butun abzas yoki abzasda turgan kursor | Harf ko'rinishi va abzas sozlamalari: tekislash, chekinish, oraliq |

Farqi muhim. Matn ichidagi qalin sanani namuna qilsangiz, boshqa abzasning tekislanishi o'zgarmaydi. Butun sarlavhani namuna qilsangiz, belgilangan abzas ham o'rtaga o'tadi.

**Bir necha joyga ketma-ket.** «{painter}» ni ikki marta tez bosing. U yoqilgan holda qoladi va har belgilagan joyingizga format qo'yaveradi. O'chirish uchun Esc ni bosing.

## Boshqa manbadan matn olish

Saytdan yoki boshqa hujjatdan olingan matn o'z shrifti va rangi bilan keladi. «{paste}» ro'yxatida tanlov bor:

- «{pv_keep}» — matn asl ko'rinishida qo'yiladi;
- «{pv_text}» — faqat matn qo'yiladi va atrofidagi yozuv ko'rinishini oladi. Ish hujjatlarida ko'pincha shu kerak.

| Tugma | Vazifasi |
| --- | --- |
| Ctrl + Alt + C, Ctrl + Alt + V | Formatni nusxalash va qo'yish. Eski versiyalarda Ctrl + Shift + C va Ctrl + Shift + V |
| Ctrl + Shift + V | Yangi versiyalarda faqat matnni qo'yish |
| Ctrl + probel | Belgilangan matndan qo'lda berilgan harf bezagini olib tashlash |

## Uslubmi yoki format nusxasi

Format nusxasi bir martalik ish: keyin namunani o'zgartirsangiz, nusxalar o'zgarmaydi. Uzun hujjat sarlavhalari uchun uslub to'g'riroq, chunki uni bir joydan boshqarasiz va mundarija shunga tayanadi. Bir-ikki betlik xat, jadval kataklari va matndagi ajratilgan so'zlar uchun esa format nusxasi tez va yetarli.

## Ko'p uchraydigan xatolar

- **Butun abzas qalin bo'lib qoldi.** Kerakli so'zdan ko'proq joy belgilangan. Ctrl + Z bosib, faqat so'zning o'zini belgilang.
- **Tekislash ko'chmadi.** Namunada abzasning bir qismi belgilangan. Butun abzasni belgilang yoki kursorni unga qo'ying.
- **Format boshqa joyga tushdi.** Tugma yoqilgan paytda tasodifan matn belgilangan. Ctrl + Z, keyin Esc.`,
    guided: {
      doc: withAttrs(doc(
        full("Kadrlar bo'limi", { textAlign: 'right', after: 12 }, tnr(16, BOLD)),
        head("Ish vaqti"),
        body("Ish kuni ", t('soat 09:00', tnr(14, BOLD, UNDER)), " da boshlanadi. Kechikish haqida bevosita rahbarga oldindan xabar beriladi."),
        p("Binoga kirish"),
        p("Ruxsatnoma kiraverishda ko'rsatiladi. Mehmonlar soat 18:00 gacha qabul qilinadi."),
        body("Savollar bilan murojaat qiling:"),
      ), RASMIY),
      steps: [
        { say: "«Ish vaqti» sarlavhasini belgilang va «{painter}» ni bosing. Keyin «Binoga kirish» ni belgilang.", select: 'Ish vaqti', target: 'painter', then: { select: 'Binoga kirish', target: null }, why: "Ikkinchi sarlavha birinchisi bilan bir xil bo'ldi: shrift, qalinlik, o'rtaga tekislash va oraliqlar birga ko'chdi.", check: every(style('Binoga kirish', { font: 'Times New Roman', size: 14, bold: true }), para('Binoga kirish', { align: 'center', before: 12, after: 6 })), solve: [['painter'], { select: 'Binoga kirish', run: ['paint'] }] },
        { say: "Kursorni «Ish kuni…» abzasining oxiriga qo'yib, «{painter}» ni bosing. Keyin «Ruxsatnoma…» abzasini boshidan oxirigacha belgilang.", at: 'Ish kuni', target: 'painter', then: { select: ['Ruxsatnoma', 'qabul qilinadi.'], target: null }, why: "Hech narsa belgilanmaganda namuna — kursor turgan abzas. Uning birinchi qator chekinishi va ikki tomonga tekislanishi ham ko'chdi.", check: every(style("Ruxsatnoma kiraverishda ko'rsatiladi.", { font: 'Times New Roman', size: 14, bold: false }), para('Ruxsatnoma', { align: 'justify', firstLine: 1.25, after: 6 })), solve: [['painter'], { select: ['Ruxsatnoma', 'qabul qilinadi.'], run: ['paint'] }] },
        { say: "«soat 09:00» ni belgilab, «{painter}» ni bosing. Keyin «soat 18:00» ni belgilang.", select: 'soat 09:00', target: 'painter', then: { select: 'soat 18:00', target: null }, why: "Abzasning bir qismi namuna bo'lgani uchun faqat harf ko'rinishi ko'chdi. Atrofdagi matn va abzas sozlamalari joyida qoldi.", check: every(style('soat 18:00', { bold: true, underline: true, size: 14 }), style('qabul qilinadi.', { bold: false, underline: false })), solve: [['painter'], { select: 'soat 18:00', run: ['paint'] }] },
        { say: "Yuqoridagi «Kadrlar bo'limi» ni belgilab, «{copy}» ni bosing. Kursorni oxirgi abzas oxiriga qo'ying va «{paste}» ro'yxatidan «{pv_text}» ni tanlang.", select: "Kadrlar bo'limi", target: 'copy', then: { at: 'Savollar bilan', target: 'paste' }, why: "Nom 16 o'lchamli qalin yozuvdan olindi, lekin atrofidagi 14 o'lchamli oddiy matn ko'rinishida qo'yildi.", check: every(hasText("murojaat qiling: Kadrlar bo'limi"), style("murojaat qiling: Kadrlar bo'limi", { bold: false, size: 14, font: 'Times New Roman' })), solve: [['copy'], { at: 'Savollar bilan', run: ['paste', 'text'] }] },
      ],
    },
    solo: {
      say: "Xavfsizlik bo'yicha eslatmaning birinchi bo'limi tayyor. Qolganini shu ko'rinishga keltiring.",
      doc: withAttrs(doc(
        full("Texnik xavfsizlik muhandisi", { textAlign: 'right', after: 12 }, tnr(16, BOLD)),
        head("Elektr jihozlari"),
        body("Nosoz jihoz ", t('darhol', tnr(14, BOLD, UNDER)), " tarmoqdan uziladi. Uni faqat elektrik ta'mirlaydi."),
        p("Yong'in chiqqanda"),
        p("Binodan zinapoya orqali chiqiladi. Liftdan foydalanish qat'iyan taqiqlanadi."),
        p("Tibbiy yordam"),
        p("Dori qutisi har qavatda, yo'lak boshida turadi."),
        body("Eslatma uchun javobgar:"),
      ), RASMIY),
      items: [
        { say: "«Yong'in chiqqanda» va «Tibbiy yordam» sarlavhalari «Elektr jihozlari» bilan bir xil ko'rinishda", target: null, check: every(...["Yong'in chiqqanda", 'Tibbiy yordam'].map(x => every(style(x, { font: 'Times New Roman', size: 14, bold: true }), para(x, { align: 'center', before: 12, after: 6 })))), solve: [{ select: 'Elektr jihozlari', run: ['painter', true] }, { select: "Yong'in chiqqanda", run: ['paint'] }, { select: 'Tibbiy yordam', run: ['paint'] }, { run: ['painter'] }] },
        { say: "Ularning tagidagi ikki abzas birinchi bo'lim matni bilan bir xil ko'rinishda", target: null, check: every(para(['Binodan zinapoya', 'Dori qutisi'], { align: 'justify', firstLine: 1.25, after: 6 }), style('Binodan zinapoya orqali chiqiladi.', { font: 'Times New Roman', size: 14, bold: false }), style("Dori qutisi har qavatda, yo'lak boshida turadi.", { font: 'Times New Roman', size: 14, bold: false })), solve: [{ at: 'Nosoz jihoz', run: ['painter', true] }, { select: ['Binodan zinapoya', 'taqiqlanadi.'], run: ['paint'] }, { select: ['Dori qutisi', 'turadi.'], run: ['paint'] }, { run: ['painter'] }] },
        { say: "«qat'iyan» so'zi «darhol» kabi ajratilgan, atrofidagi matn oddiy", target: null, check: every(style("qat'iyan", { bold: true, underline: true, size: 14 }), style('Liftdan foydalanish', { bold: false }), style('taqiqlanadi.', { bold: false })), solve: [{ select: 'darhol', run: ['painter'] }, { select: "qat'iyan", run: ['paint'] }] },
        { say: "Oxirgi qatorda javobgar yozilgan: «Texnik xavfsizlik muhandisi», atrofidagi matn ko'rinishida", target: null, check: every(hasText('javobgar: Texnik xavfsizlik muhandisi'), style('javobgar: Texnik xavfsizlik muhandisi', { bold: false, size: 14, font: 'Times New Roman' })), solve: [{ select: 'Texnik xavfsizlik muhandisi', run: ['copy'] }, { at: 'Eslatma uchun', run: ['paste', 'text'] }] },
      ],
    },
    quiz: [
      { q: "Sarlavhaning tekislanishi ham ko'chishi kerak. Namunani qanday olasiz?", options: ["Sarlavhadagi bitta so'zni belgilayman", "Butun sarlavhani belgilayman yoki kursorni unga qo'yaman", "Sarlavhani nusxalab, ustiga qo'yaman"], answer: 1, why: "Tekislash abzasga tegishli. U butun abzas yoki kursor turgan abzas namuna bo'lganda ko'chadi." },
      { q: "60 betlik hisobotda 25 ta bo'lim sarlavhasi bor. Ularni qanday rasmiylashtirgan ma'qul?", options: ["Format nusxasi bilan, birma-bir", "Har birini qo'lda", "Sarlavha uslubi bilan"], answer: 2, why: "Uslubni keyin bir joydan o'zgartirasiz va mundarija ham shundan yig'iladi. Format nusxasida bu ikkisi yo'q." },
      { q: "Saytdan ko'chirgan matn ko'k rangda va boshqa shriftda keldi. Qanday qo'yish kerak edi?", options: ["Faqat matnni saqlash varianti bilan", "Asl formatini saqlash varianti bilan", "Avval bo'sh hujjatga qo'yib"], answer: 0, why: "Faqat matn qo'yilganda u kursor turgan joydagi ko'rinishni oladi." },
    ],
  },

  'w5-3': {
    goal: "Bir qatordagi matnlarni tabulyatsiya bilan aniq joyga qo'yasiz: imzo qatori, nuqtali ro'yxat va qo'lda to'ldiriladigan chiziq.",
    body: `Imzo qatorida lavozim chapda, ism o'ngda turadi. Ko'pchilik orasini probel bilan to'ldiradi. Natijada ikki imzoning ismi bir-birining tagiga tushmaydi, shrift almashsa butunlay siljiydi. Buning to'g'ri vositasi — **tabulyatsiya**.

## Qanday ishlaydi

Tab tugmasi bitta belgi qo'yadi. U matnni qatordagi keyingi **to'xtash joyi**gacha suradi. To'xtash joyi abzasga beriladi va uchta sozlamasi bor:

| Sozlama | Ma'nosi |
| --- | --- |
| «{tabPos}» | Chap hoshiyadan necha santimetrda |
| «{align}» | Matn shu joydan boshlanadimi, shu joyda tugaydimi yoki o'rtasi shu yerga tushadimi |
| «{leader}» | Oraliq bo'sh qoladimi yoki nuqta, chiziq bilan to'ldiriladimi |

O'zingiz to'xtash joyi bermasangiz, Word har 1,27 sm da o'zining ko'rinmas to'xtashini ishlatadi.

**O'ng chetdagi joyni hisoblash.** A4 varaqning eni 21 sm. Chap hoshiya 3 sm, o'ngi 1,5 sm bo'lsa, matnga 21 − 3 − 1,5 = **16,5 sm** qoladi. To'xtash 16,5 sm ga qo'yilib, o'ngga tekislansa, matn aynan o'ng hoshiyada tugaydi. Boshqa hoshiyada bu sonni qayta hisoblang.

Yo'li: «{home}» → «{paraDialog}» → «{tabs}».

## Tabulyatsiyami yoki jadval

| Vaziyat | Vosita |
| --- | --- |
| Lavozim va ism, sana va joy, nom va sahifa raqami: bir qatorlik qisqa matnlar | Tabulyatsiya |
| Matn bir necha qatorga cho'zilishi mumkin | Chiziqsiz jadval |

Tabulyatsiyada uzun matn ikkinchi qatorga o'tsa, ustun buziladi. Jadval katagida esa matn o'z ustunida qoladi.

## Ko'p uchraydigan xatolar

- **Ism o'ng chetga yetmadi.** To'xtash chapga tekislangan. O'sha joyga o'ngga tekislangan to'xtash qo'ying.
- **Ism ikkinchi qatorga tushib ketdi.** Tab ortiqcha bosilgan. Yashirin belgilarni ko'rsating: ism oldida bitta → bo'lishi kerak.
- **Bitta qator to'g'rilandi, qolganlari yo'q.** To'xtash abzasga beriladi. Sozlashdan oldin hamma kerakli qatorni belgilang yoki «{painter}» bilan ko'chiring.`,
    guided: {
      doc: withAttrs(doc(
        full("Ilovalar:"), full("Smeta hisobi.............................. 3"), full("Xarid jadvali.......................... 12"),
        full("Direktor                                S. Karimov", { before: 24 }), full("Bosh hisobchi                        D. Rahimova"),
      ), RASMIY),
      steps: [
        { say: "«Direktor» dan keyingi probellarni belgilang va klaviaturada Tab ni bosing.", gap: 'Direktor', target: null, why: "Bir qator probel o'rnida bitta belgi turibdi. U hozircha matnni Word'ning o'z to'xtashigacha surdi.", check: tabbed('Direktor'), solve: [{ gap: 'Direktor', key: 'tab' }] },
        { say: "Kursor shu qatorda tursin. «{paraDialog}» oynasida «{tabs}» ni bosing: joyi 16,5 sm, tekislash «{sRight}», to'ldiruvchi yo'q.", at: 'Direktor', target: 'tabs', field: 'tabPos', why: "Ism o'ng hoshiyada tugayapti. Lavozim uzunroq bo'lsa ham, u shu joyda qoladi.", check: every(tabbed('Direktor'), tabStop('Direktor', right('none'))), solve: [['tabs', right('none')]] },
        { say: "«Bosh hisobchi» dan keyingi probellarni ham Tab bilan almashtiring.", gap: 'Bosh hisobchi', target: null, why: "Tab bor, lekin bu abzasda hali 16,5 sm dagi to'xtash yo'q. Shuning uchun ism yaqinroqda turibdi.", check: tabbed('Bosh hisobchi'), solve: [{ gap: 'Bosh hisobchi', key: 'tab' }] },
        { say: "Kursorni «Direktor» qatoriga qo'yib, «{painter}» ni bosing. Keyin «Bosh hisobchi» qatorini boshidan oxirigacha belgilang.", at: 'Direktor', target: 'painter', then: { select: ['Bosh hisobchi', 'D. Rahimova'], target: null }, why: "To'xtash joyi abzas sozlamasi bo'lgani uchun format bilan birga ko'chdi. Ikki ism bir chiziqda tugayapti.", check: every(tabbed('Bosh hisobchi'), tabStop('Bosh hisobchi', right('none'))), solve: [['painter'], { select: ['Bosh hisobchi', 'D. Rahimova'], run: ['paint'] }] },
        { say: "Ilovalar ro'yxatidagi ikki qatorda qo'lda terilgan nuqtalarni belgilab, Tab bilan almashtiring.", gap: 'Smeta hisobi', target: null, why: "Nuqtalar olib tashlandi. Endi ularni Word'ning o'zi chizadi.", check: tabbed(['Smeta hisobi', 'Xarid jadvali']), solve: [{ gap: 'Smeta hisobi', key: 'tab' }, { gap: 'Xarid jadvali', key: 'tab' }] },
        { say: "Ikkala qatorni birga belgilang. «{tabs}» oynasida joyi 16,5 sm, tekislash «{sRight}», to'ldiruvchi «{ld_dot}».", at: ['Smeta hisobi', 'Xarid jadvali'], target: 'tabs', field: 'tabPos', why: "Nuqtalar sahifa raqamigacha o'zi cho'zildi. Nomni uzaytirsangiz, nuqtalar kamayadi, raqam esa joyida qoladi.", check: every(tabbed(['Smeta hisobi', 'Xarid jadvali']), tabStop(['Smeta hisobi', 'Xarid jadvali'], right('dot'))), solve: [['tabs', right('dot')]] },
      ],
    },
    solo: {
      say: "Topshirish-qabul qilish dalolatnomasining oxirini rasmiylashtiring. Hoshiyalar: chapda 3 sm, o'ngda 1,5 sm.",
      doc: withAttrs(doc(
        full("Topshirilgan hujjatlar:"), full("Shaxsiy hujjatlar yig'majildi................ 48 varaq"), full("Mehnat shartnomalari............ 16 varaq"),
        full("Topshirdi                             N. Aliyeva", { before: 24 }), full("Qabul qildi                 B. Yusupov"),
        full("Sana: ____________________", { before: 12 }),
      ), RASMIY),
      items: [
        { say: "Ikki imzo qatorida probellar o'rnida bittadan Tab turibdi", target: null, check: tabbed(['Topshirdi', 'Qabul qildi']), solve: [{ gap: 'Topshirdi', key: 'tab' }, { gap: 'Qabul qildi', key: 'tab' }] },
        { say: "Ikkala ism o'ng hoshiyada tugaydi, oraliq bo'sh", target: null, check: every(tabbed(['Topshirdi', 'Qabul qildi']), tabStop(['Topshirdi', 'Qabul qildi'], right('none'))), solve: [{ at: ['Topshirdi', 'Qabul qildi'], run: ['tabs', right('none')] }], full: [{ gap: 'Topshirdi', key: 'tab' }, { gap: 'Qabul qildi', key: 'tab' }, { at: ['Topshirdi', 'Qabul qildi'], run: ['tabs', right('none')] }] },
        { say: "Hujjatlar ro'yxatida nuqtalar qo'lda terilmagan, varaqlar soni o'ng hoshiyada tugaydi, orasi avtomatik nuqta bilan to'lgan", target: null, check: every(tabbed(["yig'majildi", 'Mehnat shartnomalari']), tabStop(["yig'majildi", 'Mehnat shartnomalari'], right('dot'))), solve: [{ gap: "yig'majildi", key: 'tab' }, { gap: 'Mehnat shartnomalari', key: 'tab' }, { at: ['Shaxsiy hujjatlar', 'Mehnat shartnomalari'], run: ['tabs', right('dot')] }] },
        { say: "«Sana:» dan keyin 8 sm gacha chiziq bor, u pastki chiziqcha belgilari bilan emas, tabulyatsiya bilan chizilgan (to'xtash chapga tekislangan)", target: null, check: every(tabbed('Sana:'), tabStop('Sana:', { pos: 8, align: 'left', leader: 'line' })), solve: [{ gap: 'Sana:', key: 'tab' }, { at: 'Sana:', run: ['tabs', { pos: 8, align: 'left', leader: 'line' }] }] },
      ],
    },
    quiz: [
      { q: "Chap hoshiya 2,5 sm, o'ngi 1,5 sm. A4 varaqda matn o'ng hoshiyada tugashi uchun to'xtash qayerga qo'yiladi?", options: ["16,5 sm", "17 sm", "19,5 sm"], answer: 1, why: "21 − 2,5 − 1,5 = 17. To'xtash joyi varaq chetidan emas, chap hoshiyadan hisoblanadi." },
      { q: "To'xtash 16,5 sm da va chapga tekislangan. Ism qanday turadi?", options: ["Shu joydan boshlanadi va sig'may, keyingi qatorga o'tadi", "Shu joyda tugaydi", "O'rtasi shu joyga tushadi"], answer: 0, why: "Chapga tekislashda matn to'xtashdan boshlanadi. U yer esa hoshiya, ism uchun joy qolmagan." },
      { q: "Chap tomonda tashkilotning to'rt qatorli rekviziti, o'ngda ham shunday. Qaysi vosita mos?", options: ["Tabulyatsiya", "Probellar", "Chiziqsiz jadval"], answer: 2, why: "Ko'p qatorli matn ustunda turishi uchun jadval kerak: har katak o'z matnini alohida ko'chiradi." },
    ],
  },

  'w5-4': {
    goal: "Bo'lim, band va kichik bandlarni avtomatik raqamlaysiz: 1., 1.1., 1.1.1. Yangi band qo'shilganda raqamlar o'zi suriladi.",
    body: `Shartnoma, nizom va yo'riqnomada bandlar raqami bilan chaqiriladi: «3.2-bandga muvofiq». Raqamlar qo'lda yozilsa, o'rtaga bitta band qo'shish qolgan hammasini qayta raqamlashga majbur qiladi, bittasi unutilsa hujjatdagi havola noto'g'ri bandni ko'rsatadi. «{multi}» raqamlarni o'zi hisoblaydi.

## Darajalar

| Daraja | Raqam | Odatda nima |
| --- | --- | --- |
| 1 | 2. | Bo'lim |
| 2 | 2.1. | Band |
| 3 | 2.1.1. | Kichik band |

Raqamni siz yozmaysiz, faqat **darajani** belgilaysiz:

- «{indent}» yoki band boshida Tab — bir daraja ichkariga;
- «{outdent}» yoki Shift + Tab — bir daraja tashqariga;
- Enter — shu darajadagi yangi band.

Band o'zidan oldingi yuqori darajadagi bandga tegishli bo'ladi. Shuning uchun ro'yxatning birinchi bandini ichkariga o'tkazib bo'lmaydi: u kimningdir ichida bo'lishi kerak.

## Oddiy raqamli ro'yxatdan farqi

«{numbers}» har darajada hisobni yangidan boshlaydi va faqat o'z raqamini ko'rsatadi: 1., 2., 3. Ko'p darajali ro'yxatda band raqami bo'lim raqamini ham o'z ichiga oladi: 2.3. Bir betlik ro'yxat uchun birinchisi, rasmiy hujjat uchun ikkinchisi mos.

Haqiqiy Word'da «{multi}» ro'yxatida bir necha tayyor ko'rinish bor. Uzun hujjatda sarlavha uslublariga bog'langanini tanlasa ham bo'ladi: unda sarlavhaga uslub berishingiz bilan raqam o'zi chiqadi.

## Ko'p uchraydigan xatolar

- **«1. 1. Umumiy qoidalar» bo'lib qoldi.** Raqam matnda qo'lda ham yozilgan. Avtomatik raqam kursor bilan belgilanmaydi. Belgilanganini o'chiring.
- **Raqam 1 dan qayta boshlandi.** Ro'yxat ikkiga bo'lingan. Haqiqiy Word'da raqam ustida sichqonchaning o'ng tugmasini bosib, raqamlashni davom ettirishni tanlang («Продолжить нумерацию» / Continue Numbering).
- **Band noto'g'ri bo'limga tushdi.** Darajani emas, tartibni tekshiring: band o'zidan oldingi bo'limga tegishli.
- **Izoh ham raqam oldi.** Raqamsiz qator kerak bo'lsa, unda «{multi}» ni o'chiring yoki Shift + Enter bilan band ichida yangi qator oching.`,
    guided: {
      doc: withAttrs(doc(
        full("Masofadan ishlash tartibi", HEAD, tnr(14, BOLD)),
        ...["Umumiy qoidalar", "Tartibning maqsadi", "Kimlarga tegishli", "Ish vaqti", "Kunning boshlanishi", "Aloqada bo'lish", "Telefon orqali", "Elektron pochta orqali", "Javobgarlik"].map(x => full(x)),
      ), RASMIY),
      steps: [
        { say: "«Umumiy qoidalar» dan «Javobgarlik» gacha belgilang. «{multi}» ni bosib, 1. / 1.1. / 1.1.1. ko'rinishini tanlang.", at: ['Umumiy qoidalar', 'Javobgarlik'], target: 'multi', why: "Hamma qator birinchi darajada, 1 dan 9 gacha raqamlandi. Endi har birining darajasini belgilaymiz.", check: numbered({ 'Umumiy qoidalar': null, Javobgarlik: null }), solve: [['multi', 'legal']] },
        { say: "«Tartibning maqsadi» va «Kimlarga tegishli» ni belgilab, «{indent}» ni bosing.", at: ['Tartibning maqsadi', 'Kimlarga tegishli'], target: 'indent', why: "Ular 1.1. va 1.2. bo'ldi. «Ish vaqti» esa o'zi 4 dan 2 ga o'tdi.", check: numbered({ 'Tartibning maqsadi': '1.1.', 'Kimlarga tegishli': '1.2.', 'Ish vaqti': '2.' }), solve: [['indent']] },
        { say: "«Kunning boshlanishi» dan «Elektron pochta orqali» gacha to'rt qatorni belgilab, «{indent}» ni bosing.", at: ['Kunning boshlanishi', 'Elektron pochta orqali'], target: 'indent', why: "To'rttasi ikkinchi bo'limning bandlari bo'ldi: 2.1. dan 2.4. gacha. «Javobgarlik» uchinchi bo'limga aylandi.", check: numbered({ 'Kunning boshlanishi': '2.1.', "Aloqada bo'lish": '2.2.', Javobgarlik: '3.' }), solve: [['indent']] },
        { say: "«Telefon orqali» va «Elektron pochta orqali» ni belgilab, «{indent}» ni yana bosing.", at: ['Telefon orqali', 'Elektron pochta orqali'], target: 'indent', why: "Aloqa usullari 2.2-bandning ichiga tushdi: 2.2.1. va 2.2.2. Uchala daraja ham tayyor.", check: numbered({ 'Telefon orqali': '2.2.1.', 'Elektron pochta orqali': '2.2.2.' }), solve: [['indent']] },
        { say: "Kursorni «Tartibning maqsadi» oxiriga qo'yib, Enter ni bosing va «Asosiy tushunchalar» deb yozing.", at: 'Tartibning maqsadi', target: null, why: "Yangi band 1.2. raqamini oldi, «Kimlarga tegishli» esa o'zi 1.3. ga surildi. Qo'lda bittasini ham tuzatmadingiz.", check: numbered({ 'Asosiy tushunchalar': '1.2.', 'Kimlarga tegishli': '1.3.' }), solve: [{ at: 'Tartibning maqsadi', enter: 'keep', text: 'Asosiy tushunchalar' }] },
      ],
    },
    solo: {
      say: "Xizmat ko'rsatish shartnomasining tuzilmasini raqamlang. Bo'limlar: «Shartnoma predmeti», «Tomonlarning majburiyatlari», «Hisob-kitob».",
      doc: withAttrs(doc(
        full("Xizmat ko'rsatish shartnomasi", HEAD, tnr(14, BOLD)),
        ...["Shartnoma predmeti", "Xizmat turi va hajmi", "Tomonlarning majburiyatlari", "Ijrochining majburiyatlari", "Xizmatni muddatida ko'rsatish", "Kamchiliklarni bepul tuzatish", "Buyurtmachining majburiyatlari", "Hisob-kitob", "Xizmat narxi", "To'lov muddati"].map(x => full(x)),
      ), RASMIY),
      items: (() => {
        const all = { at: ['Shartnoma predmeti', "To'lov muddati"], run: ['multi', 'legal'] };
        const l1 = { at: 'Xizmat turi va hajmi', run: ['indent'] }, l2 = { at: ['Ijrochining majburiyatlari', 'Buyurtmachining majburiyatlari'], run: ['indent'] }, l3 = { at: ['Xizmatni muddatida', 'Kamchiliklarni bepul'], run: ['indent'] }, l4 = { at: ['Xizmat narxi', "To'lov muddati"], run: ['indent'] };
        const add = { at: 'Xizmat narxi', enter: 'keep', text: "To'lov tartibi" };
        return [
          { say: "Sarlavhadan keyingi hamma qator bitta ko'p darajali ro'yxatda", target: null, check: numbered({ 'Shartnoma predmeti': '1.', 'Xizmat turi': null, 'Hisob-kitob': null, "To'lov muddati": null }), solve: [all] },
          { say: "Uch bo'lim 1., 2., 3. raqamlarida, birinchi bo'limning bandi 1.1.", target: null, check: numbered({ 'Shartnoma predmeti': '1.', 'Xizmat turi': '1.1.', 'Tomonlarning majburiyatlari': '2.', 'Hisob-kitob': '3.' }), solve: [l1, l2], full: [all, l1, l2] },
          { say: "Ijrochi va buyurtmachi majburiyatlari 2.1. va 2.2., ijrochining ikki majburiyati 2.1.1. va 2.1.2.", target: null, check: numbered({ 'Ijrochining majburiyatlari': '2.1.', 'Buyurtmachining majburiyatlari': '2.2.', 'Xizmatni muddatida': '2.1.1.', 'Kamchiliklarni bepul': '2.1.2.' }), solve: [l3], full: [all, l1, l2, l3] },
          { say: "«Xizmat narxi» 3.1., undan keyin yangi «To'lov tartibi» bandi 3.2., «To'lov muddati» 3.3.", target: null, check: numbered({ 'Xizmat narxi': '3.1.', "To'lov tartibi": '3.2.', "To'lov muddati": '3.3.' }), solve: [l4, add], full: [all, l1, l2, l4, add] },
        ];
      })(),
    },
    quiz: [
      { q: "Tayyor shartnomaning 2.1. bandidan keyin yangi band qo'shdingiz. Avtomatik raqamlashda nima bo'ladi?", options: ["Yangi band 2.2. bo'ladi, keyingilari bittaga suriladi", "Yangi band raqamsiz qoladi", "Yangi band 2.1.1. bo'ladi"], answer: 0, why: "Enter shu darajadagi yangi band ochadi, qolgan raqamlar esa qayta hisoblanadi. Matnda qo'lda yozilgan «2.2-band» degan havolalarni esa o'zingiz tekshirasiz." },
      { q: "Ro'yxat «1. 1. Umumiy qoidalar» ko'rinishida chiqdi. Sababi nima?", options: ["Ikkinchi daraja tanlangan", "Ro'yxat ikkiga bo'lingan", "Raqam matnda qo'lda ham yozilgan"], answer: 2, why: "Birinchisi avtomatik, ikkinchisi terilgan raqam. Terilganini belgilab o'chiring." },
      { q: "Ro'yxatning birinchi bandi ichkariga o'tmayapti. Nega?", options: ["Avval bo'sh qator qo'shish kerak", "Undan oldin u tegishli bo'ladigan yuqori daraja yo'q", "Shrift boshqa"], answer: 1, why: "1.1. bandi bo'lishi uchun oldin 1. turishi kerak." },
    ],
  },
};
