// 2-modul: uzun hujjat. Tuzilish izohi word.js boshida
import { band, every, newPage, noDirect, noEmpties, page, printed, sheet, styled, toc } from '../../lessons/word/checks.js';
import { br, doc, font, p, st, t, TNR } from './hujjat.js';

const MARGIN = { left: 3, right: 1.5, top: 2, bottom: 2 };

export const WORD_LESSONS = {
  'w2-1': {
    goal: "Hujjat nomi, bo'lim va bandlarni uslublar bilan belgilaysiz, qo'lda bezalgan sarlavhani haqiqiy sarlavhaga aylantirasiz.",
    body: `**Uslub** — nomi bor tayyor ko'rinish: shrift, o'lcham, rang, oraliqlar birga saqlanadi. Uslub berilganda Word abzasning ko'rinishini o'zgartiribgina qolmay, uning **vazifasini** ham biladi: bu bo'lim sarlavhasi, bu oddiy matn.

Qo'lda kattalashtirilgan va qalin qilingan qator odam ko'ziga sarlavha, Word uchun esa oddiy matn. Farqi uzun hujjatda bilinadi:

| Imkoniyat | Qo'lda bezalgan qator | «{s_h1}» uslubi |
| --- | --- | --- |
| Mundarija avtomatik yig'iladi | Yo'q | Ha |
| Hamma sarlavha bir joydan o'zgaradi | Yo'q | Ha |
| Yon paneldan bo'limga o'tish | Yo'q | Ha |

Darajalar tuzilishni bildiradi, chiroyni emas. «{s_title}» — hujjat nomi, bitta bo'ladi. «{s_h1}» — bo'limlar, «{s_h2}» — bo'lim ichidagi bandlar, «{s_h3}» — yana ham mayda bo'linish. Darajani tashlab o'tmang: «{s_h1}» dan keyin to'g'ridan-to'g'ri «{s_h3}» kelsa, tuzilish buziladi.

Uslub abzasga beriladi, shuning uchun kursor qatorda tursa yetarli. Klaviaturada: \`Ctrl+Alt+1\` — birinchi daraja, \`Ctrl+Alt+2\` — ikkinchi daraja (Mac'da \`⌘⌥1\`, \`⌘⌥2\`). Bu yorliqlar haqiqiy Word'da ishlaydi.

Word nusxasiga qarab sarlavhalarning rangi va o'lchami biroz boshqacha bo'lishi mumkin. Keyingi darsda ularni o'zingizga moslaysiz.`,
    guided: {
      doc: doc(
        p('Ichki mehnat tartibi qoidalari'),
        p('1. Umumiy qoidalar'),
        p("Ushbu qoidalar ish vaqti, dam olish vaqti va xodimlarning majburiyatlarini belgilaydi."),
        p('1.1. Qoidalar kimga tegishli'),
        p("Qoidalar lavozimidan qat'i nazar barcha xodimlarga, shu jumladan sinov muddatidagi xodimlarga tegishli."),
        p('1.2. Qoidalar bilan tanishtirish'),
        p("Har bir xodim ishga qabul qilinayotganda qoidalar bilan imzo qo'yib tanishadi."),
        p(t('2. Ish vaqti', [{ type: 'bold' }, font('Arial', '18pt', '#c00000')]), { textAlign: 'center' }),
        p("Ish kuni soat 9:00 da boshlanadi va 18:00 da tugaydi. Tushlik tanaffusi 13:00 dan 14:00 gacha."),
        p('3. Dam olish vaqti'),
        p("Shanba va yakshanba dam olish kunlari hisoblanadi. Navbatdagi ta'til jadval asosida beriladi."),
      ),
      steps: [
        { say: "Kursorni birinchi qatorga qo'ying va «{gStyles}» guruhida «{s_title}» uslubini bosing.", at: 'Ichki mehnat tartibi', target: 'style', why: "Hujjat nomi uchun alohida uslub bor. U mundarijaga kirmaydi, chunki bo'lim emas.", check: styled('Ichki mehnat tartibi', 'title'), solve: [['style', 'title']] },
        { say: "Kursorni «1. Umumiy qoidalar» qatoriga qo'yib, «{s_h1}» uslubini bosing.", at: '1. Umumiy qoidalar', target: 'style', why: "Shrift, rang va yuqoridagi oraliq birga o'zgardi. Eng muhimi, endi Word bu qatorni birinchi darajali bo'lim deb biladi.", check: styled('1. Umumiy qoidalar', 'h1'), solve: [['style', 'h1']] },
        { say: "«1.1. Qoidalar kimga tegishli» — bo'lim ichidagi band. Unga «{s_h2}» uslubini bering.", at: '1.1. Qoidalar kimga', target: 'style', why: "Ikkinchi daraja birinchisidan kichikroq ko'rinadi, o'quvchi tuzilishni raqamga qaramay ham ajratadi.", check: styled('1.1. Qoidalar kimga', 'h2'), solve: [['style', 'h2']] },
        { say: "«1.2. Qoidalar bilan tanishtirish» qatoriga ham «{s_h2}» uslubini bering.", at: '1.2. Qoidalar bilan', target: 'style', why: "Bir xil vazifadagi qatorlar bir xil uslubda. Ko'rinishini solishtirib o'tirish shart emas, ular aynan bir xil.", check: styled('1.2. Qoidalar bilan', 'h2'), solve: [['style', 'h2']] },
        { say: "«2. Ish vaqti» qatorini kimdir qo'lda bezagan: qizil, 18 o'lcham, o'rtada. Kursorni shu qatorga qo'yib, «{s_h1}» uslubini bosing.", at: '2. Ish vaqti', target: 'style', why: "Qo'lda berilgan rang, o'lcham va tekislash ketdi, qator qolgan bo'limlar bilan bir xil bo'ldi. Bezakni avval bittalab tozalash shart bo'lmadi.", check: styled('2. Ish vaqti', 'h1'), solve: [['style', 'h1']] },
        { say: "Oxirgi bo'lim — «3. Dam olish vaqti». Uni ham «{s_h1}» qiling.", at: '3. Dam olish vaqti', target: 'style', why: "Hujjat tuzilishi tayyor: bitta nom, uchta bo'lim, ikkita band. Shu tuzilishdan keyin mundarija yig'iladi.", check: styled('3. Dam olish vaqti', 'h1'), solve: [['style', 'h1']] },
      ],
    },
    solo: {
      say: "Xizmat safari tartibini uslublar bilan tuzing. Oddiy matn sarlavha uslubida qolib ketmasin.",
      doc: doc(
        p('Xizmat safariga yuborish tartibi'),
        p('1. Safarni rasmiylashtirish'),
        st('h1', "Xodim safarga rahbar buyrug'i asosida yuboriladi. Buyruqda manzil, muddat va maqsad ko'rsatiladi."),
        p(t('1.1. Buyruq loyihasi', [{ type: 'bold' }, font('Arial', '16pt', '#00b050')])),
        p("Buyruq loyihasini bo'lim boshlig'i safardan kamida besh ish kuni oldin tayyorlaydi."),
        p("1.2. Bo'nak berish"),
        p("Buxgalteriya xodimga yo'l, yashash va kunlik xarajatlar uchun bo'nak beradi."),
        p('2. Safar vaqtida'),
        p("Xodim xarajatlarni tasdiqlovchi hujjatlarni saqlaydi va topshiriq bajarilishini qayd etib boradi."),
        p('3. Safardan qaytgach'),
        p("Xodim uch ish kuni ichida hisobot va tasdiqlovchi hujjatlarni topshiradi."),
      ),
      items: [
        { say: "Hujjat nomi «{s_title}» uslubida", target: 'style', check: styled('Xizmat safariga yuborish', 'title'), solve: [{ at: 'Xizmat safariga yuborish', run: ['style', 'title'] }] },
        { say: "Uchta bo'lim (1, 2, 3) «{s_h1}» uslubida", target: 'style', check: styled(['1. Safarni', '2. Safar vaqtida', '3. Safardan'], 'h1'), solve: ['1. Safarni', '2. Safar vaqtida', '3. Safardan'].map(at => ({ at, run: ['style', 'h1'] })) },
        { say: "1.1 va 1.2 bandlari «{s_h2}» uslubida, qo'lda berilgan bezaksiz", target: 'style', check: every(styled(['1.1. Buyruq', "1.2. Bo'nak"], 'h2'), noDirect()), solve: ['1.1. Buyruq', "1.2. Bo'nak"].map(at => ({ at, run: ['style', 'h2'] })) },
        { say: "«Xodim safarga rahbar buyrug'i…» abzasi sarlavha emas, u «{s_normal}» uslubida", target: 'style', check: styled("Xodim safarga rahbar buyrug'i", 'normal'), solve: [{ at: "Xodim safarga rahbar buyrug'i", run: ['style', 'normal'] }] },
      ],
    },
  },

  'w2-2': {
    goal: "Uslubning o'zini o'zgartirib, butun hujjat ko'rinishini bir joydan boshqarasiz: matn, bo'lim va band sarlavhalari talabga moslanadi.",
    body: `Tashkilot talabi odatda shunday bo'ladi: «Matn Times New Roman, 14, oraliq 1,5; sarlavhalar qora va qalin». Yigirma sahifali hujjatda har sarlavhani bittalab to'g'rilash uzoq, bittasi esdan chiqishi ham aniq. To'g'ri yo'li — **uslubning o'zini o'zgartirish**. Shu uslubdagi hamma abzas birdan yangilanadi.

Qanday qilinadi: «{gStyles}» guruhida uslub ustida sichqonchaning **o'ng tugmasi** → «{styleEdit}».

| Uslub | Nimaga ta'sir qiladi |
| --- | --- |
| «{s_normal}» | Butun oddiy matnga. Boshqa uslublar ham undan meros oladi |
| «{s_h1}», «{s_h2}» | Faqat shu darajadagi sarlavhalarga |

**Meros.** Sarlavhada alohida yozilmagan xususiyat «{s_normal}» dan olinadi. Masalan, «{s_normal}» eniga tekislansa, sarlavhalar ham eniga tekislanadi, toki ularga boshqa tekislash berilmaguncha.

**Ishlash tartibi:** avval «{s_normal}», keyin «{s_h1}», keyin «{s_h2}». Teskarisi bo'lsa, merosni qayta tekshirishga to'g'ri keladi.

**Haqiqiy Word'da farqi.** Abzas oldidagi va keyingi oraliq oynaning o'zida emas, pastki chapdagi «Формат» → «Абзац» (inglizchada Format → Paragraph) ichida. Oyna tagidagi «Только в этом документе» («Only in this document») tanlangan holda qolsin: o'zgarish boshqa hujjatlaringizga tegmaydi.

Uslub ishlashi uchun matnga qo'lda shrift berilmagan bo'lishi kerak: qo'lda berilgan bezak uslubdan ustun turadi. Nusxa olingan matnni «{clear}» bilan tozalang.`,
    guided: {
      doc: doc(
        st('title', 'Hujjatlar bilan ishlash tartibi'),
        st('h1', '1. Kiruvchi hujjatlar'),
        p("Tashkilotga kelgan har bir hujjat shu kunning o'zida ro'yxatga olinadi va rahbarga taqdim etiladi."),
        st('h2', "1.1. Ro'yxatga olish"),
        p("Hujjatga kiruvchi raqam va sana qo'yiladi, qisqacha mazmuni jurnalga yoziladi."),
        st('h1', '2. Chiquvchi hujjatlar'),
        p("Chiquvchi hujjat ikki nusxada tayyorlanadi: biri manzilga yuboriladi, ikkinchisi ishda qoladi."),
        st('h2', '2.1. Kelishish'),
        p("Hujjat loyihasini tegishli bo'lim boshlig'i va huquqshunos ko'rib chiqadi."),
        p('3. Hujjatlarni saqlash'),
        p("Ijro etilgan hujjatlar yil yakunida arxivga topshiriladi."),
      ),
      steps: [
        { say: "«{s_normal}» uslubi ustida o'ng tugmani bosib, «{styleEdit}» ni tanlang. Shrift — Times New Roman, o'lcham — 14. OK ni bosing.", target: 'styleEdit', why: "Matnni belgilamadingiz ham, lekin hamma oddiy abzas o'zgardi: ular shu uslubda edi. Sarlavhalarning o'z shrifti bor, shuning uchun ular hozircha eskicha.", check: sheet('normal', { font: TNR, size: 14 }), solve: [['styleEdit', { id: 'normal', font: TNR, size: 14 }]] },
        { say: "Yana «{s_normal}» uslubini oching: «{align}» — «{sJustify}», «{lineSpacing}» — 1,5.", target: 'styleEdit', why: "Abzas sozlamalari ham uslubda saqlanadi. Endi yangi yozilgan matn ham shu ko'rinishda chiqadi.", check: sheet('normal', { align: 'justify', line: 1.5 }), solve: [['styleEdit', { id: 'normal', align: 'justify', line: 1.5 }]] },
        { say: "«{s_h1}» uslubini o'zgartiring: Times New Roman, 16, «{bold}» belgilansin, rangi — «{autoColor}» (qora).", target: 'styleEdit', why: "Ikkala bo'lim sarlavhasi birdan o'zgardi. Yuzta bo'lsa ham shu bitta amal yetardi.", check: sheet('h1', { font: TNR, size: 16, bold: true, color: null }), solve: [['styleEdit', { id: 'h1', font: TNR, size: 16, bold: true, color: null }]] },
        { say: "«{s_h2}» uslubi: Times New Roman, 14, «{bold}», rangi — «{autoColor}».", target: 'styleEdit', why: "Band sarlavhasi matn bilan bir o'lchamda, uni qalinligi ajratib turadi. Daraja farqi saqlandi.", check: sheet('h2', { font: TNR, size: 14, bold: true, color: null }), solve: [['styleEdit', { id: 'h2', font: TNR, size: 14, bold: true, color: null }]] },
        { say: "«{s_title}» uslubi: Times New Roman, 18, «{bold}», tekislash — «{sCenter}».", target: 'styleEdit', why: "Hujjat nomi o'rtaga o'tdi. Uning tekislashi alohida berilgani uchun «{s_normal}» dagi sozlama endi unga ta'sir qilmaydi.", check: sheet('title', { font: TNR, size: 18, bold: true, align: 'center' }), solve: [['styleEdit', { id: 'title', font: TNR, size: 18, bold: true, align: 'center' }]] },
        { say: "«3. Hujjatlarni saqlash» hali oddiy matn. Unga «{s_h1}» uslubini bering.", at: '3. Hujjatlarni saqlash', target: 'style', why: "Sarlavha darhol talabdagi ko'rinishda chiqdi. Uslub bir marta sozlansa, keyin faqat qo'llanadi.", check: styled('3. Hujjatlarni saqlash', 'h1'), solve: [['style', 'h1']] },
      ],
    },
    solo: {
      say: "Talab: matn Times New Roman 14, oraliq 1,5, eniga tekislangan; sarlavhalar qora va qalin. Hammasini uslublar orqali bajaring, matnga qo'lda shrift bermang.",
      doc: doc(
        st('title', 'Sinov muddati haqida nizom'),
        st('h1', '1. Maqsad'),
        p("Sinov muddati xodimning topshirilgan ishga muvofiqligini aniqlash uchun belgilanadi."),
        st('h1', '2. Tartib'),
        p(t("Sinov muddati mehnat shartnomasida ko'rsatiladi. Shartnomada yozilmagan bo'lsa, xodim sinovsiz qabul qilingan hisoblanadi.", [font('Verdana', '10pt', '#7030a0')])),
        st('h2', '2.1. Baholash'),
        p("Bevosita rahbar sinov davrida ikki marta yozma fikr beradi."),
        st('h1', '3. Yakunlash'),
        p("Sinov natijasi xodimga muddat tugashidan oldin ma'lum qilinadi."),
      ),
      items: [
        { say: "«{s_normal}»: Times New Roman, 14, «{sJustify}», oraliq 1,5", target: 'styleEdit', check: sheet('normal', { font: TNR, size: 14, align: 'justify', line: 1.5 }), solve: [{ run: ['styleEdit', { id: 'normal', font: TNR, size: 14, align: 'justify', line: 1.5 }] }] },
        { say: "«{s_h1}»: Times New Roman, 14, qalin, qora, «{sCenter}»", target: 'styleEdit', check: sheet('h1', { font: TNR, size: 14, bold: true, color: null, align: 'center' }), solve: [{ run: ['styleEdit', { id: 'h1', font: TNR, size: 14, bold: true, color: null, align: 'center' }] }] },
        { say: "«{s_h2}»: Times New Roman, 14, qalin, qora, «{sLeft}»", target: 'styleEdit', check: sheet('h2', { font: TNR, size: 14, bold: true, color: null, align: 'left' }), solve: [{ run: ['styleEdit', { id: 'h2', font: TNR, size: 14, bold: true, color: null, align: 'left' }] }] },
        { say: "«{s_title}»: Times New Roman, 16, qalin, «{sCenter}»", target: 'styleEdit', check: sheet('title', { font: TNR, size: 16, bold: true, align: 'center' }), solve: [{ run: ['styleEdit', { id: 'title', font: TNR, size: 16, bold: true, align: 'center' }] }] },
        { say: "Nusxa olingan abzasdagi begona shrift va rang tozalangan", target: 'clear', check: noDirect(), solve: [{ select: "Sinov muddati mehnat shartnomasida ko'rsatiladi. Shartnomada yozilmagan bo'lsa, xodim sinovsiz qabul qilingan hisoblanadi.", run: ['clear'] }] },
      ],
    },
  },

  'w2-3': {
    goal: "Bo'limni yangi sahifadan bo'sh qatorlarsiz boshlaysiz, sarlavhalardan mundarija yig'asiz va hujjat o'zgarganda uni yangilaysiz.",
    body: `**Yangi sahifa.** Bo'limni keyingi varaqdan boshlash uchun \`Enter\` ni ketma-ket bosish keng tarqalgan xato: yuqoridagi matnga bitta qator qo'shilsa, sarlavha yana siljiydi. «{pageBreak}» esa matn qancha o'zgarmasin, bo'limni varaq boshida ushlab turadi. Klaviaturada — \`Ctrl+Enter\` (Mac'da \`⌘Enter\`), haqiqiy Word'da.

**Mundarija.** Word uni «{s_h1}», «{s_h2}» va «{s_h3}» uslubidagi qatorlardan o'zi yig'adi: matnini ham, sahifa raqamini ham. Shuning uchun sarlavhalar uslub bilan belgilangan bo'lishi shart. Qalin qilingan oddiy qator mundarijaga tushmaydi.

Darajalar soni oynada so'raladi. Ko'p hujjatga ikki daraja yetadi: bo'limlar va bandlar.

**Eng muhim qoida: mundarija o'zi yangilanmaydi.** Matn yoki sahifa o'zgargach, «{tocUpdate}» ni bosish kerak. Haqiqiy Word bunda savol beradi: faqat sahifa raqamlari yangilansinmi yoki butun jadvalmi. Sarlavha matni o'zgargan yoki yangi bo'lim qo'shilgan bo'lsa, «Обновить целиком» («Update entire table») ni tanlang.

Mundarijadagi yozuvni qo'lda tuzatmang: keyingi yangilashda tuzatish yo'qoladi. Sarlavhaning o'zini to'g'rilab, keyin yangilang.

Mashq oynasida sahifa faqat siz qo'ygan uzilishda almashadi. Haqiqiy Word matn varaqqa sig'maganda ham keyingi sahifaga o'tadi, shuning uchun saqlangan faylni Word'da ochgach, mundarijani yana bir marta yangilang.`,
    guided: {
      doc: doc(
        st('title', 'Yillik hisobot'),
        p('MUNDARIJA'),
        st('h1', "1. Umumiy ma'lumot"),
        p("2026-yilda kompaniya uchta yangi filial ochdi, xodimlar soni 84 nafarga yetdi."),
        st('h1', '2. Moliyaviy natijalar'),
        p("Yillik tushum rejaning 104 foizini tashkil etdi."),
        st('h2', '2.1. Daromadlar'),
        p("Daromadning asosiy qismi ulgurji savdodan tushdi."),
        st('h2', '2.2. Xarajatlar'),
        p("Xarajatlar transport hisobiga oshdi."),
        st('h1', '3. Keyingi yil rejasi'),
        p("2027-yilda onlayn savdoni yo'lga qo'yish rejalashtirilgan."),
      ),
      steps: [
        { say: "Kursorni «1. Umumiy ma'lumot» sarlavhasining **boshiga** qo'ying. «{insert}» bo'limida «{pageBreak}» ni bosing.", at: "1. Umumiy ma'lumot", edge: 'start', target: 'pageBreak', why: "Hujjat nomi va mundarija alohida varaqda qoldi, birinchi bo'lim yangi sahifadan boshlandi.", check: newPage("1. Umumiy ma'lumot"), solve: [['pageBreak']] },
        { say: "Xuddi shunday «2. Moliyaviy natijalar» bo'limini ham yangi sahifadan boshlang.", at: '2. Moliyaviy natijalar', edge: 'start', target: 'pageBreak', why: "Birinchi bo'limga matn qo'shilsa ham, ikkinchisi doim varaq boshidan boshlanadi.", check: newPage('2. Moliyaviy natijalar'), solve: [['pageBreak']] },
        { say: "Kursorni «MUNDARIJA» so'zining oxiriga qo'ying. «{refs}» bo'limida «{toc}» → «{customToc}» ni tanlang, «{levels}» ga 2 yozib, OK ni bosing.", at: 'MUNDARIJA', target: 'toc', field: 'levels', why: "Besh sarlavha sahifa raqami bilan yig'ildi. Siz birorta qatorni qo'lda yozmadingiz.", check: toc(5), solve: [['toc', { levels: 2 }]] },
        { say: "Endi «3. Keyingi yil rejasi» bo'limini ham yangi sahifaga o'tkazing. Keyin mundarijaga qarang.", at: '3. Keyingi yil rejasi', edge: 'start', target: 'pageBreak', why: "Uchinchi bo'lim 4-sahifaga o'tdi, mundarijada esa eski raqam — 3 turibdi. Word uni o'zi yangilamaydi.", check: newPage('3. Keyingi yil rejasi'), solve: [['pageBreak']] },
        { say: "«{refs}» bo'limida «{tocUpdate}» ni bosing.", target: 'tocUpdate', why: "Raqam to'g'rilandi. Hujjatni yuborish yoki chop etishdan oldin oxirgi ish — mundarijani yangilash.", check: toc(5), solve: [['tocUpdate']] },
      ],
    },
    solo: {
      say: "O'quv dasturida bo'limlar bo'sh qatorlar bilan surilgan va bitta sarlavha qo'lda bezalgan. Tartibga keltirib, mundarija qo'ying.",
      doc: doc(
        st('title', "Malaka oshirish dasturi"),
        p('MUNDARIJA'),
        p(), p(), p(), p(),
        st('h1', '1. Maqsad va vazifalar'),
        p("Dastur o'qituvchilarning raqamli vositalardan foydalanish ko'nikmasini oshirishga qaratilgan."),
        st('h2', '1.1. Kutilayotgan natijalar'),
        p("Tinglovchi dars ishlanmasi, test va hisobotni mustaqil tayyorlay oladi."),
        p(), p(), p(),
        st('h1', '2. Mashg\'ulotlar tartibi'),
        p("Mashg'ulotlar haftada ikki marta, ikki soatdan o'tkaziladi."),
        p(t('3. Yakuniy baholash', [{ type: 'bold' }, font('Calibri', '16pt', null)])),
        p("Tinglovchi bitta to'liq dars ishlanmasini himoya qiladi."),
      ),
      items: [
        { say: "Bo'sh qatorlar o'chirilgan", target: null, check: noEmpties(), solve: [{ squeeze: true }] },
        { say: "«3. Yakuniy baholash» — «{s_h1}» uslubida", target: 'style', check: styled('3. Yakuniy baholash', 'h1'), solve: [{ at: '3. Yakuniy baholash', run: ['style', 'h1'] }] },
        { say: "Uchala bo'lim yangi sahifadan boshlanadi", target: 'pageBreak', check: newPage(['1. Maqsad', "2. Mashg'ulotlar", '3. Yakuniy']), solve: ['1. Maqsad', "2. Mashg'ulotlar", '3. Yakuniy'].map(at => ({ at, edge: 'start', run: ['pageBreak'] })) },
        { say: "«MUNDARIJA» ostida ikki darajali mundarija bor va u yangilangan: 4 ta sarlavha, raqamlari to'g'ri", target: 'toc', check: every(toc(4), styled('3. Yakuniy baholash', 'h1'), newPage('3. Yakuniy')), solve: [{ at: 'MUNDARIJA', run: ['toc', { levels: 2 }] }], full: [{ at: '3. Yakuniy', run: ['style', 'h1'] }, ...['1. Maqsad', "2. Mashg'ulotlar", '3. Yakuniy'].map(at => ({ at, edge: 'start', run: ['pageBreak'] })), { at: 'MUNDARIJA', run: ['toc', { levels: 2 }] }] },
      ],
    },
  },

  'w2-4': {
    goal: "Har sahifada takrorlanadigan matn va sahifa raqamini kolontitulga qo'yasiz, muqova sahifasini undan ozod qilasiz.",
    body: `**Kolontitul** — varaqning yuqori yoki pastki hoshiyasidagi joy. U yerga bir marta yozilgan matn hamma sahifada takrorlanadi. Odatda u yerda tashkilot nomi, hujjat nomi va sahifa raqami turadi: varaqlar aralashib ketsa ham, qaysi hujjatning nechanchi sahifasi ekani ko'rinadi.

Sahifa raqamini **qo'lda yozmang**. Kolontitulga qo'lda «5» deb yozilsa, hamma sahifada 5 chiqadi. «{pageNum}» esa har varaqda o'z raqamini ko'rsatadi.

Ishlash tartibi:

1. «{insert}» → «{header}» → «{hfBlank}». Kursor yuqori hoshiyaga o'tadi, asosiy matn xira ko'rinadi.
2. Matnni yozasiz.
3. «{closeHF}» — asosiy matnga qaytasiz. Haqiqiy Word'da \`Esc\` yoki matn ustida ikki marta bosish ham shu ishni qiladi.

Keyin o'zgartirish kerak bo'lsa, kolontitul ustida ikki marta bosing.

**Muqova.** Titul varaqda odatda raqam ham, takroriy matn ham bo'lmaydi. Kolontitul ochiq turganda chiqadigan «{titlePg}» belgisi birinchi sahifani ajratadi. Shunda raqamlash baribir muqovadan sanaladi: ikkinchi varaqda 2 chiqadi.

Hujjat o'rtasida kolontitul boshqacha bo'lishi kerak bo'lsa (masalan, ilovalarda), haqiqiy Word'da hujjat **bo'limlarga** ajratiladi: «Макет» → «Разрывы» → «Следующая страница».`,
    guided: {
      doc: doc(
        st('title', "2026-yil yakunlari bo'yicha hisobot"),
        p('Toshkent, 2027'),
        br,
        st('h1', '1. Asosiy natijalar'),
        p("Yil davomida 912 ta murojaat ko'rib chiqildi, ularning 96 foiziga muddatida javob berildi."),
        br,
        st('h1', '2. Muammolar'),
        p("Murojaatlarning bir qismi noto'g'ri bo'limga yo'naltirilgani sababli kechikdi."),
        br,
        st('h1', '3. Takliflar'),
        p("Murojaatlarni qabul qilishda yagona elektron shaklga o'tish taklif etiladi."),
      ),
      steps: [
        { say: "«{insert}» bo'limida «{header}» → «{hfBlank}» ni tanlang va yozing: **Baraka MCHJ. 2026-yil hisoboti**. Keyin «{closeHF}» ni bosing.", target: 'header', why: "Matn bir marta yozildi, lekin hamma sahifaning tepasida turibdi. Pastga aylantirib ko'ring.", check: band({ header: 'Baraka MCHJ. 2026-yil hisoboti' }), solve: [['header', 'Baraka MCHJ. 2026-yil hisoboti']] },
        { say: "Endi «{footer}» → «{hfBlank}» orqali pastki kolontitulga yozing: **Ichki foydalanish uchun**.", target: 'footer', why: "Hujjat maqomi har varaqda ko'rinadi: bitta sahifa alohida nusxalansa ham, u ichki hujjat ekani bilinadi.", check: band({ footer: 'Ichki foydalanish uchun' }), solve: [['footer', 'Ichki foydalanish uchun']] },
        { say: "«{pageNum}» tugmasini bosib, «{pn_br}» ni tanlang.", target: 'pageNum', why: "Har sahifada o'z raqami chiqdi. Sahifa qo'shilsa yoki o'chirilsa, raqamlar o'zi to'g'rilanadi.", check: band({ pageNum: 'br' }), solve: [['pageNum', 'br']] },
        { say: "Muqovada bular kerak emas. Kolontitulni oching («{header}» → «{editHeader}»), «{titlePg}» ni belgilang va kolontitulni yoping.", target: 'titlePg', why: "Birinchi sahifa toza qoldi, ikkinchi sahifa esa 2-raqam bilan davom etdi.", check: band({ titlePg: true }), solve: [['titlePg']] },
      ],
    },
    solo: {
      say: "Loyiha taklifiga kolontitul va raqam qo'ying. Muqova toza qolsin.",
      doc: doc(
        st('title', 'Kutubxonani raqamlashtirish loyihasi'),
        p('Loyiha taklifi, 2027'),
        st('h1', '1. Muammo'),
        p("Kutubxonadagi 14 000 ta kitobning faqat uchdan bir qismi elektron katalogga kiritilgan."),
        br,
        st('h1', '2. Yechim'),
        p("Ikki bosqichda to'liq elektron katalog tuziladi va o'quvchilarga masofadan buyurtma berish imkoni yaratiladi."),
        br,
        st('h1', '3. Byudjet'),
        p("Loyihaning umumiy qiymati 180 million so'm."),
      ),
      items: [
        { say: "«1. Muammo» yangi sahifadan boshlanadi, muqova alohida", target: 'pageBreak', check: newPage('1. Muammo'), solve: [{ at: '1. Muammo', edge: 'start', run: ['pageBreak'] }] },
        { say: "Yuqori kolontitul: Kutubxonani raqamlashtirish loyihasi", target: 'header', check: band({ header: 'Kutubxonani raqamlashtirish loyihasi' }), solve: [{ run: ['header', 'Kutubxonani raqamlashtirish loyihasi'] }] },
        { say: "Sahifa raqami — «{pn_bc}»", target: 'pageNum', check: band({ pageNum: 'bc' }), solve: [{ run: ['pageNum', 'bc'] }] },
        { say: "Muqovada kolontitul va raqam ko'rinmaydi", target: 'titlePg', check: band({ titlePg: true }), solve: [{ run: ['titlePg'] }] },
      ],
    },
  },

  'w2-5': {
    goal: "Hujjatni chop etishdan oldin tekshirasiz, sinov varag'ini chiqarasiz, kerakli sahifalarni kerakli nusxada yuborasiz.",
    body: `Chop etilgan hujjatdagi xato qog'oz va vaqtga tushadi. Shuning uchun avval tekshirish, keyin bitta sinov varag'i, undan keyin to'liq chop etish.

**Chop etishdan oldin:**

- Hoshiyalar talabga mosmi, matn chetga chiqib ketmaganmi?
- Sahifa raqamlari bormi?
- Mundarija yangilanganmi?
- Sarlavha varaq oxirida yolg'iz qolmaganmi?
- Imlo tekshirilganmi? Haqiqiy Word'da \`F7\`; o'zbek tili bo'lmasa, matnni o'zingiz o'qib chiqing.

**«{print}» oynasida:**

| Maydon | Nima yoziladi |
| --- | --- |
| «{copies}» | Necha nusxa kerakligi |
| «{pages}» | Bo'sh — hammasi; \`3\` — bitta sahifa; \`2-4\` — oraliq; \`1;5\` — alohida sahifalar |

Haqiqiy Word'da shu oynaning o'ng tomonida sahifalarning ko'rinishi ham turadi: yuborishdan oldin uni varaqlab chiqing. Ikki tomonlama chop etish ham shu yerda: «Двусторонняя печать» («Print on Both Sides»).

**PDF.** Hujjat o'zgartirilmasdan o'qilishi kerak bo'lsa (ariza yuborish, saytga qo'yish), uni PDF qiling: «{file}» → «{saveAs}» → fayl turi sifatida PDF. PDF boshqa kompyuterda ham aynan shunday ko'rinadi, Word fayli esa shrift yoki nusxa farqi tufayli siljishi mumkin. Tahrirlash uchun .docx nusxasini ham saqlab qo'ying.`,
    guided: {
      doc: doc(
        st('title', "Xavfsizlik texnikasi bo'yicha yo'riqnoma"),
        p('Tasdiqlangan: 2027-yil 11-yanvar'),
        br,
        st('h1', '1. Umumiy talablar'),
        p("Ishga faqat yo'riqnoma bilan tanishgan va jurnalga imzo qo'ygan xodim qo'yiladi."),
        br,
        st('h1', '2. Ish boshlashdan oldin'),
        p("Uskunaning simi, vilkasi va korpusi butunligini tekshiring. Shikast bo'lsa, uni yoqmang."),
        br,
        st('h1', '3. Favqulodda vaziyat'),
        p("Uskunani tarmoqdan uzing, rahbarga xabar bering va zarur bo'lsa, tez yordam chaqiring."),
      ),
      steps: [
        { say: "Yo'riqnoma papkaga tikiladi. «{layout}» → «{margins}» → «{customMargins}»: chap 3, o'ng 1,5, yuqori va past 2 sm.", target: 'margins', field: 'mLeft', why: "Tikilganda matn yopilib qolmaydi. Hoshiya chop etishdan oldingi birinchi tekshiruv, chunki u hamma sahifani siljitadi.", check: page(MARGIN), solve: [['margins', MARGIN]] },
        { say: "Varaqlar aralashib ketmasligi uchun «{insert}» → «{pageNum}» → «{pn_bc}» ni tanlang.", target: 'pageNum', why: "Raqam har varaqda chiqdi. Endi chop etilgan sahifalarni tartiblash oson.", check: band({ pageNum: 'bc' }), solve: [['pageNum', 'bc']] },
        { say: "Avval sinov varag'i. «{file}» → «{print}»: «{copies}» — 1, «{pages}» — 2. Keyin «{print}» tugmasini bosing.", target: 'print', field: 'pages', why: "Bitta varaqda hoshiya, shrift va raqam ko'rinadi. Xato bo'lsa, bitta qog'oz ketadi, o'nta emas.", check: printed({ copies: 1, pages: '2' }), solve: [['print', { copies: 1, pages: '2' }]] },
        { say: "Sinov joyida. Endi 2-sahifadan 4-sahifagacha uch nusxa: «{copies}» — 3, «{pages}» — 2-4.", target: 'print', field: 'pages', why: "Faqat kerakli sahifalar kerakli nusxada ketdi. Muqova bitta nusxada yetarli bo'lsa, uni alohida chiqarasiz.", check: printed({ copies: 3, pages: '2-4' }), solve: [['print', { copies: 3, pages: '2-4' }]] },
      ],
    },
    solo: {
      say: "Yig'ilish materialini chop etishga tayyorlang va yuboring. Chop etish oxirgi ish: undan keyin hujjat o'zgarsa, qayta yuborish kerak.",
      doc: doc(
        st('title', "Chorak yakuni: yig'ilish materiallari"),
        p('MUNDARIJA'),
        st('h1', '1. Savdo natijalari'),
        p("Chorak rejasi 98 foizga bajarildi."),
        st('h1', '2. Mijozlar fikri'),
        p("So'rovda 240 nafar mijoz qatnashdi, 87 foizi xizmatdan mamnun."),
      ),
      items: [
        { say: "Hoshiyalar: chap 3, o'ng 1,5, yuqori va past 2 sm", target: 'margins', field: 'mLeft', check: page(MARGIN), solve: [{ run: ['margins', MARGIN] }] },
        { say: "Ikkala bo'lim yangi sahifadan boshlanadi", target: 'pageBreak', check: newPage(['1. Savdo', '2. Mijozlar']), solve: ['1. Savdo', '2. Mijozlar'].map(at => ({ at, edge: 'start', run: ['pageBreak'] })) },
        { say: "Mundarija bor va raqamlari to'g'ri", target: 'toc', check: every(toc(2), newPage(['1. Savdo', '2. Mijozlar'])), solve: [{ at: 'MUNDARIJA', run: ['toc', { levels: 2 }] }], full: [...['1. Savdo', '2. Mijozlar'].map(at => ({ at, edge: 'start', run: ['pageBreak'] })), { at: 'MUNDARIJA', run: ['toc', { levels: 2 }] }] },
        { say: "Sahifa raqami — «{pn_br}»", target: 'pageNum', check: band({ pageNum: 'br' }), solve: [{ run: ['pageNum', 'br'] }] },
        { say: "Butun hujjat 5 nusxada chop etishga yuborilgan («{pages}» bo'sh)", target: 'print', field: 'copies', check: printed({ copies: 5, pages: '' }), solve: [{ run: ['print', { copies: 5, pages: '' }] }] },
      ],
    },
  },
};
