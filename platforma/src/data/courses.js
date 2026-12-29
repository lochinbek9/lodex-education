import { PYTHON_BOLALAR } from './kidspy/index.js';
import RU from './courses.ru.js';
import { AI } from './ai/index.js';
import { WORD } from './ofis/index.js';
import { MASHQ } from './robot/mashqlar.js';
import { KIDS_7, KIDS_11, KIDS_14, KIDS_16 } from './kids/index.js';

// Kurslar mazmuni. Dars turlari:
//   text  — markdown matn
//   quiz  — test (o'tish bali: passPercent)
//   match — juftini topish (chap ↔ o'ng)
//   code  — Python topshirig'i: brauzerda yoziladi va tekshiriladi (ai/*.md, format: python/parse.js)
//   story — bolalar uchun hikoya: matn, suhbat va chizma (kids/*/*.md)
//   lab   — interaktiv mashq, turi `kind` (lessons/labs/, kids/*/*.md)
//   word  — Word mashq oynasi: ko'rsatib o'tiladigan qadamlar va mustaqil ish (ofis/word.js)
//   sim   — simulyator topshirig'i (field = simulyator maydoni, natija avtomatik qaytadi; body, guess, extra, real — ixtiyoriy)

const VR = {
  slug: 'virtual-robototexnika',
  track: 'robototexnika',
  guest: true, // 15 yoshgacha (8-sinfgacha): hisobsiz o'qiladi
  title: 'Virtual robototexnika',
  subtitle: "Brauzerda robotni bloklar bilan dasturlash: harakat, sensorlar va musobaqa topshiriqlari",
  level: "Boshlang'ich",
  status: 'open',
  free: true,
  color: 'from-brand-600 to-indigo-500',
  icon: 'robot',
  description: `Kurs davomida o'quvchi 3D simulyatordagi ikki g'ildirakli robotni dasturlaydi. Hech narsa o'rnatish shart emas: simulyator to'g'ridan-to'g'ri brauzerda ishlaydi.

Avval robotni harakatlantirishni, keyin sensorlarni bittadan o'rganasiz. So'ng robot o'zi qaror qabul qiladi: shart, o'zgaruvchi va o'z bloklaringiz bilan chiziq bo'ylab yuradi, noma'lum labirintdan chiqadi. Har mashqda qisqa tushuntirish, oldindan taxmin va simulyatorda amaliy topshiriq bor, natija avtomatik tekshiriladi. Kurs oxirida FLL va WRO uslubidagi musobaqa topshiriqlari bor.`,
  outcomes: [
    "Robotni rul va ikki motor bilan aniq harakatlantirish",
    "Rang sensori bilan chiziq bo'ylab yuruvchi proporsional dastur yozish",
    "Shart, o'zgaruvchi va o'z bloklari (funksiya) bilan qaror qabul qiladigan dastur tuzish",
    "Masofa sensori va giroskop yordamida labirintdan chiqish",
    "Musobaqa topshiriqlarini mustaqil rejalashtirish va bajarish",
  ],
  modules: [
    {
      id: 'm1', title: 'Simulyator bilan tanishuv',
      lessons: [
        {
          id: 'l1', type: 'text', title: 'Virtual robot nima?', minutes: 5,
          body: `Virtual robot — kompyuter ichidagi robot modeli. U haqiqiy robot kabi g'ildiraklar, motorlar va sensorlarga ega, fizika qonunlariga bo'ysunadi: tezlanadi, to'siqqa uriladi, burilganda inersiya bilan biroz siljiydi.

## Nima uchun simulyator?

- **Hamma uchun ochiq.** Robot to'plami kerak emas — kompyuter yoki planshet va brauzer yetarli.
- **Xato qilish qo'rqinchli emas.** Robot devorga ursa ham, hech narsa sinmaydi. "Qayta boshlash" tugmasi bir soniyada hammasini joyiga qaytaradi.
- **Tez sinov.** Dasturni o'zgartirib, darhol natijani ko'rasiz.

## Bizning robot

Simulyatordagi robot ikki g'ildirakli. Chap g'ildirakni **B** motor, o'ng g'ildirakni **C** motor aylantiradi. Robotda to'rtta sensor bor:

| Port | Sensor | Nimani o'lchaydi |
| --- | --- | --- |
| 1 | Tegish sensori | Robot biror narsaga tekkan yoki tegmagani |
| 2 | Giroskop | Robot qancha gradusga burilgani |
| 3 | Rang sensori | Pastdagi rang va yorug'lik (0–100%) |
| 4 | Masofa sensori | Oldindagi to'siqqacha masofa (sm) |

Keyingi darsda simulyator oynasi bilan tanishamiz.`,
        },
        {
          id: 'l2', type: 'text', title: 'Simulyator oynasi va birinchi dastur', minutes: 8,
          body: `Simulyator ikki qismdan iborat: chapda **bloklar muharriri**, o'ngda **3D maydon**.

## Dastur qanday tuziladi

Har bir dastur **▶ Dastur boshlanganda** blokidan boshlanadi. Faqat shu blokka ulangan bloklar bajariladi — alohida turgan bloklar e'tiborga olinmaydi.

Bloklar toifalarga bo'lingan:

- **Harakat** — robotni yurgizish va to'xtatish
- **Sensorlar** — sensor qiymatlarini o'qish
- **Boshqaruv** — takrorlash, kutish, shartlar
- **Mantiq** va **Matematika** — solishtirish va hisoblash
- **O'zgaruvchilar** va **O'z bloklarim** — qiymatni eslab qolish va yangi blok yasash (4-modulda o'rganamiz)
- **Ekran** — robot ekraniga matn chiqarish

## Asosiy tugmalar

- **▶ Ishga tushirish** — dasturni bajaradi
- **■ To'xtatish** — dasturni darhol to'xtatadi
- **↺ Qayta boshlash** — robotni start joyiga qaytaradi
- **Qadam-baqadam** — dastur har blokdan oldin to'xtaydi; xatoni topishga juda yordam beradi

Dastur ishlamayotganda robotni klaviaturadagi **W A S D** tugmalari bilan boshqarish mumkin.

> **Maslahat.** Dasturingiz kutilganidek ishlamasa, avval qadam-baqadam rejimni yoqing va sensor qiymatlarini pastki panelda kuzating.`,
        },
        MASHQ.s1,
        MASHQ.s2,
        {
          id: 'l3', type: 'quiz', title: 'Tanishuv testi', minutes: 5, passPercent: 60,
          questions: [
            { q: 'Simulyatordagi robotning chap g\'ildiragini qaysi motor aylantiradi?', options: ['A', 'B', 'C', 'D'], answer: 1 },
            { q: 'Qaysi bloklar bajariladi?', options: ['Maydonga qo\'yilgan barcha bloklar, ulanmagan bo\'lsa ham', '"Dastur boshlanganda" blokiga ulangan bloklar', 'Faqat eng oxirgi qo\'shilgan blok', 'Faqat rangli bloklar'], answer: 1 },
            { q: 'Masofa sensori odatda qaysi portga ulangan?', options: ['1-port', '2-port', '3-port', '4-port'], answer: 3 },
            { q: 'Robotni start joyiga qaytarish uchun qaysi tugma bosiladi?', options: ['■ To\'xtatish', '↺ Qayta boshlash', '▶ Ishga tushirish', 'Namuna dastur'], answer: 1 },
            { q: 'Dasturdagi xatoni topishga qaysi rejim eng ko\'p yordam beradi?', options: ['Qadam-baqadam', 'Kuzatish kamerasi', 'Bo\'sh maydon', 'Python (ko\'rish)'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'm2', title: 'Harakat',
      lessons: [
        {
          id: 'l4', type: 'text', title: 'Motorlar va rul bilan yurish', minutes: 10,
          body: `Robotni harakatlantirishning ikki usuli bor.

## 1. Rul bilan yurish

**Rul bilan yurish: rul … quvvat …** bloki ikkala motorni birga boshqaradi.

- **Quvvat** −100 dan 100 gacha. Musbat — oldinga, manfiy — orqaga. 100% quvvatda robot sekundiga taxminan 40 sm yuradi.
- **Rul** −100 dan 100 gacha:

| Rul | Robot nima qiladi |
| --- | --- |
| 0 | To'g'ri yuradi |
| 25 | O'ngga silliq buriladi |
| 50 | O'ng g'ildirak to'xtaydi, robot shu g'ildirak atrofida buriladi |
| 100 | G'ildiraklar qarama-qarshi aylanadi, robot joyida buriladi |

Manfiy qiymatlar xuddi shunday, faqat chapga.

## 2. Ikki motor

**Ikki motor: chap (B) … o'ng (C) …** bloki har bir motorga alohida quvvat beradi. Masalan, chap 30, o'ng −30 — robot joyida o'ngga buriladi.

## Vaqt bo'yicha yurish

**Rul … quvvat … bilan … soniya yurish** bloki belgilangan vaqt yurib, keyin o'zi to'xtaydi. Masofani hisoblash oson: 40% quvvatda tezlik ≈ 16 sm/s, demak 50 sm uchun ≈ 3,1 soniya kerak.

## Aniq burilish

**Giroskop bo'yicha … ° burilish** bloki robotni joyida aniq burchakka buradi: musbat qiymat — o'ngga, manfiy — chapga. Bu blok 2-portdagi giroskopdan foydalanadi.`,
        },
        {
          id: 'l5', type: 'match', title: 'Bloklar va vazifalar', minutes: 5,
          intro: 'Har bir blokni u bajaradigan ishga moslang: chapdan blokni, o\'ngdan vazifani tanlang.',
          pairs: [
            { left: 'Rul 0, quvvat 50', right: 'To\'g\'ri oldinga yuradi' },
            { left: 'Rul 100, quvvat 30', right: 'Joyida o\'ngga aylanadi' },
            { left: 'Giroskop bo\'yicha −90° burilish', right: 'Chapga chorak aylana buriladi' },
            { left: 'Rul 0, quvvat −40', right: 'Orqaga yuradi' },
            { left: 'Motorlarni to\'xtatish', right: 'Robot joyida qoladi' },
          ],
        },
        MASHQ.s3,
        MASHQ.s4,
        MASHQ.s5,
        {
          id: 'l6', type: 'sim', title: 'Amaliyot: kvadrat chizish', minutes: 15, field: 'square',
          task: "Robot tomoni 50 sm bo'lgan kvadrat bo'ylab 1 → 2 → 3 → 4 burchaklardan o'tib, startga 60 soniya ichida qaytishi kerak.",
          hints: [
            "Kvadratning to'rtta tomoni bir xil — \"… marta takrorlash\" blokidan foydalaning.",
            "50 sm ni 40% quvvatda yurish uchun ≈ 3,2 soniya kerak.",
            "Robot birinchi tomondan keyin chapga burilishi kerak: −90°.",
          ],
        },
        MASHQ.s6,
        MASHQ.s7,
        MASHQ.s8,
      ],
    },
    {
      id: 'm5', title: 'Sensorlar bittadan',
      lessons: [MASHQ.s9, MASHQ.s10, MASHQ.s11, MASHQ.s12, MASHQ.s13, MASHQ.s14],
    },
    {
      id: 'm6', title: 'Qaror qabul qilish',
      lessons: [MASHQ.s15, MASHQ.s16, MASHQ.s17, MASHQ.s18, MASHQ.s19],
    },
    {
      id: 'm3', title: "Chiziq bo'ylab yurish",
      lessons: [
        {
          id: 'l7', type: 'text', title: "Rang sensori va chiziq bo'ylab yurish", minutes: 12,
          body: `Rang sensori robotning old qismida, pastga qaragan. U ikki narsani o'lchaydi:

- **yorug'lik** — sirtdan qaytgan yorug'lik, 0–100%. Qora chiziqda ≈ 5, oq maydonda ≈ 100;
- **rang** — qora, oq, qizil, sariq, yashil yoki ko'k.

## Chiziq chetidan yurish

Sensor chiziqning o'rtasida emas, **chetida** yurgani ma'qul: yarmi qora, yarmi oq — o'lchov ≈ 50%. Agar robot chiziq ustiga ko'proq kirsa, qiymat kamayadi; oq tomonga chiqsa — ortadi. Demak, qiymat qaysi tomonga og'ganimizni ko'rsatadi.

## Proporsional boshqaruv

Eng oddiy va ishonchli usul — rulni xatoga proporsional qilish:

\`\`\`
xato = 50 − yorug'lik
rul  = xato × 1,2
\`\`\`

- Sensor qora ustida (yorug'lik 10): xato = 40, rul = 48 — robot o'ngga, chiziqdan uzoqlashadi.
- Sensor oq ustida (yorug'lik 90): xato = −40, rul = −48 — robot chapga, chiziqqa qaytadi.
- Chetda (yorug'lik 50): rul = 0 — to'g'ri yuradi.

Bu hisob **Doimo takrorlash** ichida turadi va sekundiga o'nlab marta qayta bajariladi. **1,2** soni — *koeffitsient*. Katta bo'lsa robot chayqaladi, kichik bo'lsa burilishlarda chiziqdan chiqib ketadi. Uni o'zgartirib tajriba qiling.`,
        },
        MASHQ.s20,
        {
          id: 'l8', type: 'sim', title: "Amaliyot: chiziq bo'ylab bir aylana", minutes: 15, field: 'oval',
          task: "Robot qora chiziq bo'ylab yurib, 4 ta nazorat nuqtasidan o'tib, startga 90 soniya ichida qaytishi kerak.",
          hints: [
            "Proporsional formulani eslang: rul = (50 − yorug'lik) × 1,2.",
            "Quvvatni 30–40% atrofida tanlang: tez yursa burilishda chiziqdan chiqadi.",
            "Hisobni \"Doimo takrorlash\" bloki ichiga qo'ying.",
          ],
        },
        MASHQ.s21,
        MASHQ.s22,
        MASHQ.s23,
      ],
    },
    {
      id: 'm7', title: 'Labirint',
      lessons: [
        {
          id: 'l9', type: 'text', title: 'Masofa sensori va giroskop', minutes: 10,
          body: `## Masofa sensori (4-port)

Masofa sensori robot oldidagi to'siqqacha bo'lgan masofani santimetrda o'lchaydi. Oldinda hech narsa bo'lmasa (2,5 m dan uzoq), u **255** ko'rsatadi. Simulyatorda sensorning nuri qizil chiziq bilan ko'rinadi.

Odatiy foydalanish — "devorga yaqinlashguncha yur":

1. Rul bilan yurish: rul 0, quvvat 40
2. **masofa sensori < 12 bo'lguncha kutish**
3. Motorlarni to'xtatish

## Giroskop (2-port)

Giroskop robot qancha gradusga burilganini ko'rsatadi. Soat strelkasi bo'yicha (o'ngga) burilish musbat, chapga — manfiy. To'liq aylana — 360°.

**Giroskopni nolga qaytarish** bloki hisobni boshidan boshlaydi. **Giroskop bo'yicha burilish** bloki esa giroskop qiymatini kuzatib, robotni kerakli burchakda o'zi to'xtatadi.

## Labirint strategiyasi

Labirintda devorlar qaerda ekanini bilsak, dastur oddiy ketma-ketlik bo'ladi: *devorgacha yur → buril → devorgacha yur → buril…* Har burilishni xatosiz bajarish uchun giroskopdan foydalaning — vaqt bo'yicha burilish g'ildirak sirpanishi sabab aniq chiqmaydi.

> **Port xatosi.** Sensor blokidagi port robotdagi ulanishga mos kelmasa, dastur to'xtaydi va qaysi portni tanlash kerakligini aytadi.`,
        },
        {
          id: 'l10', type: 'sim', title: 'Amaliyot: labirint', minutes: 20, field: 'maze',
          task: "Masofa sensori va giroskop yordamida devorlarga urilmasdan yashil MARRA zonasiga 120 soniya ichida yeting.",
          hints: [
            "Har bir yo'lak uchun: devorgacha yurish → to'xtash → burilish.",
            "Burilishlar ketma-ketligi: chapga, chapga, o'ngga, o'ngga.",
            "\"masofa sensori < 12 bo'lguncha kutish\" uchun \"… bo'lguncha kutish\" va solishtirish bloklarini birlashtiring.",
          ],
        },
        MASHQ.s24,
        {
          id: 'l11', type: 'quiz', title: 'Sensorlar testi', minutes: 6, passPercent: 60,
          questions: [
            { q: "Rang sensori qora chiziq ustida taxminan qancha yorug'lik ko'rsatadi?", options: ['≈ 5%', '≈ 50%', '≈ 100%', '255'], answer: 0 },
            { q: "Proporsional chiziq bo'ylab yurishda sensor qayerda bo'lishi kerak?", options: ['Chiziq o\'rtasida', 'Chiziq chetida', 'Oq maydonda', 'Robotning orqasida'], answer: 1 },
            { q: 'Masofa sensori oldida hech narsa bo\'lmasa nima ko\'rsatadi?', options: ['0', '−1', '100', '255'], answer: 3 },
            { q: 'Robot 90° o\'ngga burilsa, giroskop qiymati qanday o\'zgaradi?', options: ['+90', '−90', '0 bo\'lib qoladi', '+360'], answer: 0 },
            { q: 'Koeffitsient juda katta bo\'lsa robot o\'zini qanday tutadi?', options: ['Chiziqdan butunlay chiqib ketadi', 'Kuchli chayqaladi', 'To\'xtab qoladi', 'Orqaga yuradi'], answer: 1 },
          ],
        },
      ],
    },
    {
      id: 'm4', title: 'Musobaqa topshiriqlari',
      lessons: [
        {
          id: 'l12', type: 'sim', title: 'Murakkab trassa', minutes: 20, field: 'complex',
          task: "Chapga va o'ngga keskin burilishli trassada 4 ta nazorat nuqtasidan o'tib, startga 120 soniya ichida qayting.",
          hints: [
            "Oddiy aylanadagi dastur asos bo'ladi, lekin quvvatni pasaytiring (≈ 30%).",
            "O'ngga keskin burilishda robot chiziqni yo'qotsa, koeffitsientni biroz oshiring.",
          ],
        },
        {
          id: 'l13', type: 'sim', title: 'Rangni topish (WRO uslubida)', minutes: 15, field: 'color',
          task: "Chiziq yonida 4 ta rang belgisi bor. Robot chiziq bo'ylab yurib, rang sensori qizil belgida bo'lganda to'xtashi va 1 soniya turishi kerak.",
          hints: [
            "\"… gacha takrorlash\" blokiga \"rang sensori qizil rangni ko'rsa\" shartini qo'ying.",
            "Takrorlash ichida — chiziq bo'ylab yurish, undan keyin — motorlarni to'xtatish.",
          ],
        },
        {
          id: 'l14', type: 'sim', title: 'Yuk tashish (FLL uslubida)', minutes: 25, field: 'cargo',
          task: "3 ta to'q sariq yukni ko'k BAZA zonasiga 120 soniya ichida itarib olib boring.",
          hints: [
            "Avval o'rtadagi yukni olib boring: u robot bilan bir chiziqda. Qolgan ikkitasi uchun yo'l rejasini qog'ozda chizing.",
            "Har yukdan keyin startga qaytish shart emas: yukni bazaga itargach, orqaga chekinib, keyingisiga buriling.",
            "Giroskop bo'yicha burilish va vaqt bo'yicha yurish bloklarini birga ishlating.",
          ],
        },
        MASHQ.s25,
        MASHQ.s26,
        {
          id: 'l15', type: 'text', title: 'Keyingi qadam: Python', minutes: 8,
          body: `Tabriklaymiz — siz bloklar bilan robotni to'liq boshqarishni o'rgandingiz! Endi xuddi shu dasturlarni **Python** tilida yozib ko'rish vaqti.

## Bloklardan Pythonga

Simulyatorda **Python (ko'rish)** yorlig'ini oching: bloklaringiz qanday Python kodiga aylanishini ko'rasiz. Masalan, chiziq bo'ylab yurish dasturi:

\`\`\`python
from robot import *

robot = Robot(left=Port.B, right=Port.C)
rang = ColorSensor(Port.S3)

while True:
    xato = 50 - rang.reflection()
    robot.steer(xato * 1.2, 35)
\`\`\`

## Python muharriri

**✎ Python muharriri** yorlig'ida kodni o'zingiz yozasiz va ▶ tugmasi bilan ishga tushirasiz. Kod brauzerning o'zida bajariladi, xatolar o'zbekcha va qator raqami bilan ko'rsatiladi.

Mashq uchun: oddiy aylana topshirig'ini Pythonda bajaring, keyin koeffitsientni o'zgaruvchiga chiqarib, eng tez natijani toping.`,
        },
      ],
    },
  ],
};

const EV3_PY = {
  slug: 'python-robototexnika',
  track: 'robototexnika',
  guest: true, // 15 yoshgacha (8-sinfgacha): hisobsiz o'qiladi
  title: 'MINDSTORMS EV3 va Python',
  subtitle: "LEGO MINDSTORMS EV3 arxitekturasi, Python (Pybricks) tilida dasturlash, PD-regulyator va WRO/FLL musobaqa algoritmlari",
  level: "O'rta",
  status: 'open',
  free: true,
  color: 'from-emerald-500 to-teal-500',
  icon: 'code',
  description: `Ushbu kursda siz jahon maktab olimpiadalari (WRO va FLL) standarti bo'lgan LEGO MINDSTORMS EV3 arxitekturasi hamda robotni matnli Python tilida dasturlashni o'rganasiz.

Har bir amaliy topshiriqda 3D simulyator bevosita «✎ Python muharriri» rejimida ochiladi: siz funksiyalar (def), sikllar, motor enkoderlari, giroskop va PD-regulyator kodini o'zingiz yozib, WRO hamda FLL uslubidagi musobaqa vazifalarini yechasiz.`,
  outcomes: [
    "LEGO MINDSTORMS EV3 port tizimi (A–D motorlar va 1–4 sensorlar) va Pybricks API da ishlash",
    "Python funksiyalari (def), sikllari va shart operatorlari orqali toza robot kodi yozish",
    "Proporsional-Differensial (PD) regulyator va dinamik tezlik bilan murakkab trassadan o'tish",
    "WRO va FLL uslubidagi avtonom musobaqa topshiriqlarini Python tilida yechish",
  ],
  modules: [
    {
      id: 'pm1', title: 'MINDSTORMS EV3 va Python asoslari',
      lessons: [
        {
          id: 'p1', type: 'text', title: 'LEGO MINDSTORMS EV3 arxitekturasi va Python API', minutes: 8,
          body: `**LEGO MINDSTORMS Education EV3** — avtonom musobaqa robotlarini qurish uchun dunyodagi eng ommabop muhandislik platformasi. Bizning 3D simulyatorimiz aynan EV3 standartiga asoslangan.

## EV3 oltin port qoidasi

EV3 kompyuter blokida (Intelligent Brick) ikki xil port qatori bor:

| Portlar | Turi | Ulanadigan jihozlar | Python nomi |
| --- | --- | --- | --- |
| **A, B, C, D** | Chiqish (motorlar) | Chap g'ildirak (**B**), O'ng g'ildirak (**C**) | \`Port.B\`, \`Port.C\` |
| **1, 2, 3, 4** | Kirish (datchiklar) | **2** — Giroskop, **3** — Rang, **4** — Masofa | \`Port.S2\`, \`Port.S3\`, \`Port.S4\` |

## Birinchi Python robot dasturi

Simulyatorning **✎ Python muharriri** yorlig'ida har bir dastur \`robot\` modulini chaqirishdan boshlanadi:

\`\`\`python
from robot import *

robot = Robot(left=Port.B, right=Port.C)
screen.print("EV3 ishga tayyor!")

# 50% quvvat bilan 2 soniya to'g'ri yurish
robot.move_for(0, 50, 2)
# Giroskop yordamida 90 gradus o'ngga burilish
robot.turn(90)
robot.stop()
\`\`\`

## Asosiy harakat metodlari

- \`robot.steer(rul, quvvat)\` — uzluksiz yurish (\`rul\`: \`-100\` chapdan \`+100\` o'nggacha, \`0\` — to'g'ri)
- \`robot.tank(chap, ong)\` — har bir g'ildirakka alohida quvvat berish (\`-100…100\`)
- \`robot.move_for(rul, quvvat, soniya)\` — belgilangan soniya yurib, so'ng to'xtash
- \`robot.turn(gradus)\` — giroskop yordamida aniq burchakka burilish (musbat — o'ngga, manfiy — chapga)
- \`wait(soniya)\` — belgilangan soniya kutish (masalan, \`wait(0.5)\`)`,
        },
        {
          id: 'p2', type: 'match', title: 'EV3 buyruqlari Python tilida', minutes: 5,
          intro: 'Python qatorini u bajaradigan harakat bilan juftlang:',
          pairs: [
            { left: 'robot.move_for(0, 40, 3)', right: '3 soniya to\'g\'ri oldinga yurib to\'xtaydi' },
            { left: 'robot.turn(-90)', right: 'Giroskop bilan chapga 90° buriladi' },
            { left: 'robot.tank(35, -35)', right: 'G\'ildiraklarni qarama-qarshi aylantirib o\'ngga buriladi' },
            { left: 'rang = ColorSensor(Port.S3)', right: '3-portdagi rang datchigini ulaydi' },
            { left: 'wait(1.5)', right: 'Dasturni 1,5 soniya kutib turadi' },
          ],
        },
        {
          id: 'p3', type: 'sim', mode: 'pyedit', title: 'Amaliyot (Python): funksiya bilan kvadrat', minutes: 15, field: 'square',
          task: "Python muharririda for sikli va def funksiya yordamida 50 sm kvadratning 1 → 2 → 3 → 4 burchaklaridan o'tib, startga 60 soniya ichida qayting.",
          hints: [
            "Avval funksiyani e'lon qiling: def tomon(): va uning ichida 4 probel chekinish bilan robot.move_for(0, 45, 2.8) hamda robot.turn(-90) yozing.",
            "So'ng for i in range(4): sikli ichida tomon() funksiyasini chaqiring.",
            "Python muharririda ▶ Ishga tushirish (yoki Ctrl+Enter) tugmasini bosing.",
          ],
        },
      ],
    },
    {
      id: 'pm2', title: 'Enkoder, Giroskop va Labirint',
      lessons: [
        {
          id: 'p4', type: 'text', title: 'Enkoder, Masofa datchigi va Giroskop', minutes: 10,
          body: `Haqiqiy MINDSTORMS EV3 robotida vaqtga qarab yurish batareya zaryadiga qarab o'zgarib qoladi. Shuning uchun muhandislar **motor enkoderi**, **masofa sensori** va **giroskop**dan foydalanadi.

## Sensor obyektlarini e'lon qilish

\`\`\`python
from robot import *

robot = Robot(left=Port.B, right=Port.C)
gyro = GyroSensor(Port.S2)
masofa = DistanceSensor(Port.S4)
chap_motor = Motor(Port.B)
\`\`\`

## Devorgacha yurish shabloni

\`while\` sikli yordamida devorga \`12 sm\` qolguncha to'g'ri yurish:

\`\`\`python
def devorgacha_yur(chegara=12, quvvat=45):
    while masofa.distance() > chegara:
        robot.steer(0, quvvat)
    robot.stop()
\`\`\`

## Gyro Straight — lazerdek to'g'ri yurish

Uzoq yo'lakda robot chetga og'ib ketmasligi uchun giroskop burchagini nishon burchak bilan solishtiramiz:

\`\`\`python
gyro.reset_angle()
while masofa.distance() > 12:
    xato = 0 - gyro.angle()
    robot.steer(xato * 2, 45)
robot.stop()
\`\`\`

> **Eslab qoling:** Agar datchik portini adashtirsangiz (masalan, \`DistanceSensor(Port.S3)\`), simulyator \`PortError\` chiqarib, sensor aslida qaysi portda ulanganini aytadi.`,
        },
        {
          id: 'p5', type: 'sim', mode: 'pyedit', title: 'Amaliyot (Python): labirint navigatsiyasi', minutes: 20, field: 'maze',
          task: "Python tilida devorgacha_yur() funksiyasini yozib, masofa sensori (S4) va giroskop (S2) yordamida yashil MARRA zonasiga 120 soniya ichida yeting.",
          hints: [
            "masofa = DistanceSensor(Port.S4) hamda robot = Robot(left=Port.B, right=Port.C) obyektlarini yarating.",
            "def koridor(burchak): funksiyasida while masofa.distance() > 12: robot.steer(0, 45), keyin robot.stop() va robot.turn(burchak) yozsangiz kod juda qisqa chiqadi!",
            "Burilish burchaklari ro'yxati: for b in [-90, -90, 90, 90]: koridor(b) va oxirida MARRAga kirish!",
          ],
        },
        {
          id: 'p6', type: 'quiz', title: 'EV3 arxitekturasi va Python testi', minutes: 6, passPercent: 60,
          questions: [
            { q: 'LEGO MINDSTORMS EV3 da datchiklar (kirish) qaysi portlarga ulanadi?', options: ['A, B, C, D', '1, 2, 3, 4 (S1–S4)', 'Faqat USB portga', 'Batareya uyasiga'], answer: 1 },
            { q: 'Python tilida funksiya qaysi kalit so\'z bilan e\'lon qilinadi?', options: ['function', 'void', 'def', 'block'], answer: 2 },
            { q: 'while masofa.distance() > 12: sikli qachon tugaydi?', options: ['Masofa 12 sm yoki undan kichik bo\'lganda', 'Sensor 255 sm, ya\'ni eng uzoq masofani ko\'rsatganda', '12 soniya o\'tganda', 'Hech qachon tugamaydi'], answer: 0 },
            { q: 'Gyro Straight formulasida gyro.angle() +5° ga og\'ib ketsa, xato = 0 - gyro.angle() nechaga teng?', options: ['+5 (rulni o\'ngga, og\'ish tomonga buradi)', '−5 (rulni chapga to\'g\'rilaydi)', '0', '+90'], answer: 1 },
            { q: 'Python da sikl va funksiya tanasi qanday ajratiladi?', options: ['Boshida va oxirida jingalak qavslar { } qo\'yish bilan', 'Qator boshida 4 ta bo\'sh joy (chekinish) bilan', 'Nuqtali vergul ; bilan', 'Qavs ichiga olib'], answer: 1 },
          ],
        },
      ],
    },
    {
      id: 'pm3', title: 'PD-regulyator va yuqori tezlik',
      lessons: [
        {
          id: 'p7', type: 'text', title: 'Proporsionaldan PD-regulyatorga va dinamik tezlikka', minutes: 12,
          body: `Oddiy Proporsional (**P**) regulyator \`rul = kp * xato\` formulasida ishlaydi. Lekin tezlik oshirilganda robot qora chiziq atrofida chapga-o'ngga chayqala boshlaydi.

## Differensial («D») tormozlovchi qism

Chayqalishni so'ndirish uchun **xatoning o'zgarish tezligini** (\`xato - eski_xato\`) hisobga olamiz. Bu **PD-regulyator** deb ataladi:

\`\`\`python
from robot import *

robot = Robot(left=Port.B, right=Port.C)
rang = ColorSensor(Port.S3)

kp = 1.35
kd = 3.2
eski_xato = 0

while True:
    xato = 50 - rang.reflection()
    diff = xato - eski_xato
    rul = kp * xato + kd * diff

    # Dinamik quvvat: to'g'ri yo'lda tez, keskin burilishda ehtiyotkor!
    quvvat = 44 - abs(xato) * 0.35
    robot.steer(rul, quvvat)
    eski_xato = xato
\`\`\`

## Bu nega bunchalik samarali?

1. **\`kp * xato\`** — chiziqdan qancha uzoqlashsa, shuncha kuchli qaytaradi.
2. **\`kd * (xato - eski_xato)\`** — robot chiziqqa juda tez yaqinlashayotgan bo'lsa, narigi tomonga o'tib ketmasligi uchun rulni oldindan yumshatadi!
3. **\`44 - abs(xato) * 0.35\`** — Formula-1 poygachisi kabi to'g'ri uchastkada (\`xato ≈ 0\`) 44% tezlikda uchadi, o'tkir burilishda (\`abs(xato) ≈ 45\`) esa tezlikni avtomatik ~28% ga tushiradi!`,
        },
        {
          id: 'p8', type: 'sim', mode: 'pyedit', title: 'Amaliyot (Python): tezkor PD-aylana', minutes: 15, field: 'oval',
          task: "Python muharririda PD-regulyator va dinamik tezlik yordamida oddiy aylana trassasini to'liq bosib o'ting.",
          hints: [
            "rang = ColorSensor(Port.S3) va eski_xato = 0 dan boshlang.",
            "while True: ichida xato = 50 - rang.reflection(), rul = 1.3 * xato + 3.0 * (xato - eski_xato) hisoblang.",
            "Siklning eng oxirgi qatorida eski_xato = xato deb yangilashni unutmang!",
          ],
        },
        {
          id: 'p9', type: 'sim', mode: 'pyedit', title: 'Amaliyot (Python): murakkab trassa', minutes: 20, field: 'complex',
          task: "Keskin burilishli murakkab trassada 4 ta nazorat nuqtasidan o'tib, 120 soniya ichida STARTga Python PD-regulyatori bilan qayting.",
          hints: [
            "Keskin o'ng va chap burilishlardan chiqib ketmaslik uchun bazaviy tezlikni 34–38% atrofida oling: quvvat = 36 - abs(xato) * 0.25.",
            "kp = 1.45 va kd = 3.5 qiymatlarini sinab ko'ring.",
          ],
        },
      ],
    },
    {
      id: 'pm4', title: 'WRO va FLL musobaqa algoritmlari',
      lessons: [
        {
          id: 'p10', type: 'sim', mode: 'pyedit', title: 'WRO missiyasi (Python): rangli markerni topish', minutes: 15, field: 'color',
          task: "Python tilida chiziq bo'ylab yurib, 3-portdagi rang sensori qizil belgini (Color.RED) ko'rganda to'xtang va kamida 1 soniya turing.",
          hints: [
            "while rang.color() != Color.RED: sikli qizil rang ko'ringuncha chiziq bo'ylab yurishni davom ettiradi!",
            "Sikl ichida mo'tadil quvvat (30%) bilan proporsional chiziq kuzatishni ishlating.",
            "Sikldan chiqqach robot.stop() va wait(1.2) yozing.",
          ],
        },
        {
          id: 'p11', type: 'sim', mode: 'pyedit', title: 'FLL missiyasi (Python): 3 ta yukni BAZAga yig\'ish', minutes: 25, field: 'cargo',
          task: "Python funksiyalari yordamida maydondagi 3 ta to'q sariq yukni ko'k BAZA zonasiga 120 soniya ichida itarib kiriting.",
          hints: [
            "1-yuk robot bilan bir chiziqda turibdi: robot.move_for(0, 50, 7) bilan uni burilmasdan BAZAgacha itaring.",
            "Har yukni BAZAga kiritgach robot.move_for(0, -45, 1.5) bilan orqaga chekining, aks holda burilganda yukni bazadan chiqarib yuborasiz.",
            "robot.turn(gradus) va robot.move_for(0, quvvat, soniya) juftliklaridan foydalanib qolgan 2 ta yukni ham BAZAga yo'naltiring.",
          ],
        },
        {
          id: 'p11b', type: 'sim', mode: 'pyedit', title: 'Mini-Sumo turniri (Python): dohyo ustasi', minutes: 20, field: 'sumo',
          task: "Tegish (1-port), rang (3-port) va masofa (4-port) sensorlaridan foydalanib, 90 soniya ichida 3 ta raqib kubni dohyo halqasidan tashqariga itarib chiqaring — o'zingiz oq chegaradan chiqib ketmang!",
          hints: [
            "Obyektlarni e'lon qiling: tegish = TouchSensor(Port.S1), rang = ColorSensor(Port.S3), masofa = DistanceSensor(Port.S4). Eng birinchi ustuvorlik — oq chegara himoyasi: if rang.reflection() > 65: bo'lsa darhol robot.move_for(0, -55, 1.1) bilan orqaga qayting va robot.turn(125) bilan buriling.",
            "Agar oldingi bamper bosilsa (elif tegish.pressed():) yoki raqib yaqin ko'rinsa (masofa.distance() < 42), robot.tank(75, 75) bilan katta quvvatda hujum qiling! Masofani 42 dan katta olmang: robot ringdan chiqib ketgan kublarni ham ko'rib qoladi.",
            "Aks holda else: robot.tank(28, -28) yozib, joyida aylanib ultratovush radari bilan keyingi raqibni qidiring.",
          ],
        },
        {
          id: 'p12', type: 'quiz', title: 'Yakuniy MINDSTORMS EV3 va Python imtihoni', minutes: 6, passPercent: 60,
          questions: [
            { q: 'PD-regulyatordagi kd * (xato - eski_xato) hadining asosiy vazifasi nima?', options: ['Tebranish va chayqalishni so\'ndirish', 'Batareya kuchlanishi tushganda uni oshirib berish', 'Rang sensorini o\'chirish', 'Robotni to\'xtatib qo\'yish'], answer: 0 },
            { q: 'Rang sensori qizil rangni ko\'rguncha ishlovchi to\'g\'ri Python sharti qaysi?', options: ['while rang.color() == Color.RED:', 'while rang.color() != Color.RED:', 'if Color.RED:', 'for rang in Color.RED:'], answer: 1 },
            { q: 'quvvat = 42 - abs(xato) * 0.4 formulasida xato = -30 bo\'lsa, quvvat nechaga teng?', options: ['54', '30', '12', '-30'], answer: 1 },
            { q: 'WRO musobaqasi qoidasiga ko\'ra start oldidan EV3 roboti qanday o\'lchamga sig\'ishi shart?', options: ['250 × 250 × 250 mm (25×25×25 sm)', '500 × 500 × 500 mm (50×50×50 sm), kabellarsiz', '100 × 100 × 100 mm', 'Cheklov yo\'q'], answer: 0 },
            { q: 'FLL da yukni BAZAga itarib kiritgandan keyin nima uchun avval orqaga chekinish kerak?', options: ['Burilayotganda kiritilgan yukni turtib chiqarib yubormaslik uchun', 'Giroskop yangi burchakni o\'lchashdan oldin nolga qaytib olishi uchun', 'Motor sovishi uchun', 'Ekran tozalanishi uchun'], answer: 0 },
          ],
        },
      ],
    },
  ],
};

// Virtual Arduino stoli darslari: matni dars ochilganda yuklanadi (arduino/stol.js)
const stol = (id, title, minutes) => ({ id, type: 'arduino', title, minutes, load: () => import('./arduino/stol.js').then(m => ({ id, type: 'arduino', title, minutes, ...m.STOL[id] })) });

const ARDUINO = {
  slug: 'arduino-asoslari',
  track: 'robototexnika',
  guest: true, // 15 yoshgacha (8-sinfgacha): hisobsiz o'qiladi
  title: 'Arduino va Elektronika asoslari',
  subtitle: 'Elektr zanjiri, Om qonuni, datchiklar, servomotor va L298N mobil robotlarni C++ tilida dasturlash',
  level: "Boshlang'ich – O'rta",
  grade: '5–8 sinf',
  kit: true, // amaliyot uchun to'plam yoki onlayn simulyator kerak
  free: true,
  status: 'open',
  color: 'from-amber-500 to-orange-500',
  icon: 'chip',
  description: `Kurs elektronikaning eng asosiy tushunchalaridan boshlanadi: elektr toki, kuchlanish, qarshilik va Om qonuni, breadboard'da zanjir yig'ish va xavfsizlik qoidalari.

Keyin Arduino Uno platasi bilan tanishasiz: raqamli portlar, C++ dasturining tuzilishi va «aqlli svetofor» loyihasi. Uchinchi modulda analog signallar (ADC, 0–1023), PWM (0–255) va HC-SR04 ultratovush datchigi o'rganiladi. Oxirida SG90 servomotor va L298N drayveri yordamida avtonom mobil robot yig'iladi.

16 ta amaliy dars saytdagi virtual stolda o'tadi: sxemani breadboard'da yig'asiz, dasturni bloklarda yoki C++ da yozasiz, sayt ikkalasini ham tekshiradi. Oxirida o'zi yo'l topadigan robotni dasturlaysiz. Haqiqiy Arduino to'plami shart emas, lekin bo'lsa, o'sha dasturlar unda ham ishlaydi.`,
  outcomes: [
    "Om qonuni bilan hisoblash va breadboard'da xavfsiz elektr zanjiri yig'ish",
    "Arduino Uno raqamli portlarini C++ tilida boshqarish (LED, tugma, svetofor)",
    "Analog datchiklarni o'qish, PWM bilan yorug'lik va tezlikni boshqarish, HC-SR04 bilan masofa o'lchash",
    "Servomotor va L298N drayveri bilan avtonom mobil robot yasash",
  ],
  modules: [
    {
      id: 'am1', title: 'Elektr zanjiri, Om qonuni va Breadboard',
      lessons: [
        {
          id: 'a1', type: 'text', title: 'Elektr toki, Om qonuni va Breadboard sirlari', minutes: 8,
          body: `Har qanday haqiqiy robotning yuragi — **elektronika** va **mikrokontroller**. Arduino platasiga birinchi detalni ulashdan oldin uchta asosiy fizik kattalikni suv quvuri misolida tushunib olaylik.

## 1. Kuchlanish, Tok kuchi va Qarshilik

| Kattalik | Belgisi | O'lchov birligi | Suv quvuri o'xshashi |
|---|---|---|---|
| **Kuchlanish** | \`U\` | Volt (\`V\`) | Suv minorasidagi bosim (Arduino pinida \`5V\`) |
| **Tok kuchi** | \`I\` | Amper (\`A\`, \`mA\`) | Quvurdan oqib o'tayotgan suv miqdori |
| **Qarshilik** | \`R\` | Om (\`Ω\`, \`kΩ\`) | Quvurning tor joyi — oqimni cheklovchi **rezistor** |

Ushbu uch kattalik **Om qonuni** bilan bog'langan: \`I = U / R\` (yoki \`R = U / I\`).

## 2. Nima uchun LED chiroqqa albatta rezistor kerak?

Oddiy qizil svetodiod (**LED**) taxminan \`2 V\` kuchlanish va \`15 mA\` (\`0.015 A\`) tokda yorqin yonadi. Arduino raqamli pini esa \`5 V\` beradi! Agar LEDni to'g'ridan-to'g'ri ulasangiz, ortiqcha tok kristallni bir lahzada kuydiradi.

Kerakli rezistorni Om qonuni bilan hisoblaymiz:
- Ortiqcha kuchlanish: \`5 V - 2 V = 3 V\`
- Qarshilik: \`R = 3 V / 0.015 A = 200 Ω\` → eng yaqin standart nominal **\`220 Ω\`** (qizil-qizil-jigarrang halqalar)!

## 3. LED qutblari va Breadboard (Maket platasi)

- **LED qutblari:** Uzun oyog'i — **Anod (\`+\`)** signal piniga rezistor orqali ulanadi; kalta oyog'i — **Katod (\`-\`)** doim **\`GND\`** (umumiy minus) ga ulanadi.
- **Breadboard qoidasi:** Plataning chetidagi uzun \`+\` va \`-\` yo'laklar (shinalar) **bo'ylama** ulangan, o'rtadagi \`a–e\` va \`f–j\` kataklar esa har bir raqamli qatorda **5 tadan ko'ndalang** ulangan. O'rtadagi ariqcha mikrosxema va tugmalarni qisqa tutashuvsiz o'rnatish uchun ajratilgan.`,
        },
        {
          id: 'a2', type: 'match', title: "Elektronika kattaliklari va qismlarini moslang", minutes: 5,
          intro: "Chap ustundagi elektronika tushunchasini bosing, so'ng o'ng ustundan uning aniq ta'rifini tanlang.",
          pairs: [
            { left: 'Kuchlanish (U)', right: 'Volt (V) da o\'lchanadigan elektr bosimi' },
            { left: 'Tok kuchi (I)', right: 'Amper (A) da o\'lchanadigan zaryadlar oqimi' },
            { left: '220 Ω rezistor', right: '5V pinda LED kuyib qolmasligi uchun tokni cheklaydi' },
            { left: 'Anod (+)', right: 'Svetodiodning uzun (musbat) oyog\'i' },
            { left: 'GND (Ground)', right: 'Sxemadagi barcha qismlar ulanadigan 0V umumiy minus' },
          ],
        },
        stol('d1', 'Birinchi zanjir: LED va rezistor', 15),
        {
          id: 'a3', type: 'quiz', title: 'Sinov: Elektr zanjiri va xavfsizlik', minutes: 5, passPercent: 60,
          questions: [
            { q: 'Om qonunining to\'g\'ri formulasi qaysi?', options: ['I = U / R', 'I = U + R', 'R = U * I', 'U = I / R'], answer: 0 },
            { q: 'LEDning qaysi oyog\'i GND (minus) shinasiga ulanadi?', options: ['Uzun oyog\'i (Anod)', 'Kalta oyog\'i (Katod)', 'Ikkalasi ham 5V ga ulanadi', 'Farqi yo\'q'], answer: 1 },
            { q: 'Arduino 5V piniga qizil LED ulaganda qanday rezistor eng mos keladi?', options: ['0 Ω (to\'g\'ridan-to\'g\'ri sim)', '220 Ω – 330 Ω', '10 MegaOm', 'Rezistor faqat motor uchun kerak'], answer: 1 },
            { q: 'Manbaning +5V va GND simlari hech qanday yuklamasiz bir-biriga tegib ketsa nima yuz beradi?', options: ['Qisqa tutashuv (Short Circuit) — plata qiziydi va o\'chadi', 'LED yashil yonadi', 'Batareya quvvati ikki barobar oshadi', 'Hech narsa bo\'lmaydi'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'am2', title: 'Arduino Uno va Raqamli (Digital) boshqaruv',
      lessons: [
        {
          id: 'a4', type: 'text', title: 'Arduino Uno portlari, C++ tuzilmasi va Aqlli Svetofor', minutes: 10,
          body: `**Arduino Uno** — ATmega328P mikrokontrolleriga asoslangan ochiq muhandislik platasi. Uni **Tinkercad Circuits** yoki **Wokwi** virtual laboratoriyasida bepul sinashingiz ham, real to'plamda dasturlashingiz ham mumkin.

## 1. Plataning 3 ta asosiy portlar guruhi

- **Power (Quvvat):** \`5V\`, \`3.3V\`, \`GND\` (3 ta port) va tashqi akkumulyator uchun \`Vin\` (\`7–12V\`).
- **Digital (\`0–13\`):** Raqamli kirish/chiqish pinlari. Faqat ikki holatni biladi: **\`HIGH\` (\`5V\`, mantiqiy \`1\`)** va **\`LOW\` (\`0V\`, mantiqiy \`0\`)**. \`0 (RX)\` va \`1 (TX)\` kompyuter bilan aloqa uchun band bo'lgani sababli ularga LED/tugma ulamang!
- **Analog In (\`A0–A5\`):** O'zgaruvchan kuchlanishli sensorlarni o'qish portlari.

## 2. Har bir Arduino (C++) dasturining 2 ta yuragi

\`\`\`cpp
const int QIZIL = 10;
const int SARIQ = 9;
const int YASHIL = 8;
const int TUGMA = 2;

void setup() {
  // Plata yonganda FAQAT 1 MARTA bajariladi
  pinMode(QIZIL, OUTPUT);
  pinMode(SARIQ, OUTPUT);
  pinMode(YASHIL, OUTPUT);
  pinMode(TUGMA, INPUT_PULLUP); // ichki 20 kΩ rezistor bilan tugma!
}

void loop() {
  // Plata o'chguncha CHEKSIZ TAKRORLANADI
  if (digitalRead(TUGMA) == LOW) { // INPUT_PULLUP da bosilganda LOW bo'ladi!
    digitalWrite(YASHIL, LOW);
    digitalWrite(SARIQ, HIGH);
    delay(1000);
    digitalWrite(SARIQ, LOW);
    digitalWrite(QIZIL, HIGH);     // Piyoda o'tishi uchun qizil chiroq
    delay(4000);
    digitalWrite(QIZIL, LOW);
  } else {
    digitalWrite(YASHIL, HIGH);    // Odatiy holatda yashil chiroq
  }
}
\`\`\`

> **Muhim sir:** \`INPUT_PULLUP\` rejimida tugmaning bir oyog'i pinga (\`2\`), ikkinchi oyog'i to'g'ridan-to'g'ri \`GND\` ga ulanadi — tashqi rezistor ham kerak bo'lmaydi!`,
        },
        {
          id: 'a5', type: 'match', title: 'Arduino C++ buyruqlarini vazifasi bilan juftlang', minutes: 5,
          intro: 'Har bir C++ funksiyasi va rejimini uning bajaradigan ishi bilan bog\'lang.',
          pairs: [
            { left: 'void setup()', right: 'Plata yonganda faqat bir marta ishga tushuvchi sozlash bloki' },
            { left: 'pinMode(8, OUTPUT)', right: '8-raqamli pinni signal chiqaruvchi rejimga o\'tkazadi' },
            { left: 'digitalWrite(8, HIGH)', right: '8-pinga +5V kuchlanish berib chiroqni yoqadi' },
            { left: 'digitalRead(2)', right: '2-pindagi tugma bosilgan yoki yo\'qligini (0/1) o\'qiydi' },
            { left: 'delay(1000)', right: 'Mikrokontrollerni 1000 millisekund (1 s) kutdiradi' },
          ],
        },
        stol('d2', 'Miltillash: birinchi dastur', 15),
        stol('d3', 'Svetofor: uch chiroq navbati', 25),
        stol('d4', "Tugma: dastur tashqi dunyoni o'qiydi", 20),
        stol('d5', 'RGB LED: ranglarni aralashtirish', 20),
        stol('d6', "Ovoz: eshik qo'ng'irog'i", 20),
        {
          id: 'a6', type: 'quiz', title: 'Sinov: Raqamli portlar va C++ sintaksisi', minutes: 5, passPercent: 60,
          questions: [
            { q: 'Arduino C++ tilida deyarli har bir buyruq qatori qanday belgi bilan tugaydi?', options: ['Nuqtali vergul ; bilan', 'Ikki nuqta : bilan', 'Undov belgisi ! bilan', 'Hech qanday belgi qo\'yilmaydi'], answer: 0 },
            { q: 'Nima uchun 0 (RX) va 1 (TX) pinlariga odatda LED yoki tugma ulanmaydi?', options: ['Ular kuydirib yuboradi', 'Ular USB orqali kompyuter bilan dastur yuklash va Serial aloqa uchun band', 'Ular faqat 12V beradi', 'Ularda tok yo\'q'], answer: 1 },
            { q: 'pinMode(2, INPUT_PULLUP) rejimida ulangan tugma BOSILGANDA digitalRead(2) qanday qiymat qaytaradi?', options: ['LOW (0)', 'HIGH (1)', '1023', '255'], answer: 0 },
            { q: 'delay(2500); buyrug\'i dasturni necha soniyaga to\'xtatib turadi?', options: ['25 soniya', '2.5 soniya', '0.25 soniya', '250 soniya'], answer: 1 },
          ],
        },
      ],
    },
    {
      id: 'am3', title: 'Analog signallar, PWM va Aqlli Sensorlar',
      lessons: [
        {
          id: 'a7', type: 'text', title: 'ADC (0–1023), PWM (~0–255) va HC-SR04 Ultratovush radari', minutes: 12,
          body: `Tabiatdagi yorug'lik, harorat va masofa faqat «bor/yo'q» emas, balki uzluksiz o'zgaruvchan (**analog**) miqdorlardir.

## 1. Analog kirish (ADC) va ShIM chiqish (PWM) farqi

| Yo'nalish | Pinlar | Funksiya | Diapazon | Izoh |
|---|---|---|---|---|
| **Analog kirish (ADC)** | \`A0 – A5\` | \`analogRead(A0)\` | **\`0 .. 1023\`** (10-bit) | \`0V → 0\`, \`2.5V → 512\`, \`5V → 1023\` |
| **PWM chiqish (ShIM)** | \`~3, ~5, ~6, ~9, ~10, ~11\` | \`analogWrite(9, x)\` | **\`0 .. 255\`** (8-bit) | LED yorqinligi va motor tezligini silliq o'zgartiradi! |

\`0..1023\` ni \`0..255\` ga o'tkazish uchun tayyor proporsiya funksiyasi bor: \`int yorqinlik = map(analogRead(A0), 0, 1023, 0, 255);\`.

## 2. HC-SR04 Ultratovush masofa sensori (Avtomobil parktronigi)

Datchik ko'rshapalak exolokatsiyasidek ishlaydi: **\`TRIG\`** oyog'i \`10 mks\` ultratovush yuboradi, to'siqdan qaytgan aks-sadoni **\`ECHO\`** oyog'i ushlaydi. Tovush tezligi \`0.034 sm/mks\` bo'lgani va tovush **borib-qaytgani** uchun masofa 2 ga bo'linadi:

\`\`\`cpp
const int TRIG = 9;
const int ECHO = 10;
const int BUZZER = 6;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
  Serial.begin(9600); // Kompyuter ekraniga ma'lumot uzatishni yoqish
}

long masofaSm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long vaqt = pulseIn(ECHO, HIGH, 30000); // mks
  if (vaqt == 0) return 400;
  return vaqt * 0.034 / 2;
}

void loop() {
  long sm = masofaSm();
  Serial.print("Masofa: "); Serial.print(sm); Serial.println(" sm");
  if (sm < 15) tone(BUZZER, 1200, 100); // Yaqinlashsa signal chalish!
  delay(120);
}
\`\`\``,
        },
        {
          id: 'a8', type: 'match', title: 'Analog, PWM va Sensor funksiyalarini moslang', minutes: 5,
          intro: 'Funksiyalar va diapazonlarni ularning aniq texnik ma\'nosi bilan birlashtiring.',
          pairs: [
            { left: 'analogRead(A0)', right: '0V..5V kuchlanishni 0 dan 1023 gacha songa aylantiradi' },
            { left: 'analogWrite(6, 128)', right: '~6 PWM pinida 50% quvvat (yarim yorqinlik/tezlik) beradi' },
            { left: 'pulseIn(ECHO, HIGH)', right: 'Ultratovush aks-sadosi qaytgan vaqtni mikrosekundda o\'lchaydi' },
            { left: 'Serial.begin(9600)', right: 'Kompyuter Serial Monitori bilan 9600 bod tezlikda aloqa ochadi' },
            { left: 'tone(6, 1000)', right: 'Pyezo-buzzerga 1000 Gers chastotali tovush chiqaradi' },
          ],
        },
        stol('d7', "Potensiometr: 0 dan 1023 gacha", 20),
        stol('d8', "Serial Monitor: dastur nimani ko'rayotgani", 15),
        stol('d9', 'PWM: LED yorqinligini boshqarish', 20),
        stol('d10', 'Tungi chiroq: fotorezistor', 25),
        stol('d11', 'Masofa sensori: HC-SR04', 25),
        stol('d12', 'Parkovka signali', 25),
        {
          id: 'a9', type: 'quiz', title: 'Sinov: ADC, PWM va Ultratovush hisoblari', minutes: 6, passPercent: 60,
          questions: [
            { q: 'Arduino Uno\'da analogRead(A0) funksiyasi qaytaradigan eng katta son nechaga teng?', options: ['255', '1023', '5', '180'], answer: 1 },
            { q: 'Qaysi pinlarda analogWrite() (PWM) ishlaydi?', options: ['Oldida tilda (~) belgisi bor 3, 5, 6, 9, 10, 11 pinlarda', '0 dan 13 gacha hamma raqamli pinlarda, chunki ular bir xil ishlaydi', 'Faqat GND portida', 'Faqat 13-pinda'], answer: 0 },
            { q: 'HC-SR04 formulasidagi vaqt * 0.034 / 2 ifodasida nima uchun natija 2 ga bo\'linadi?', options: ['Chunki 2 ta ko\'zchasi bor', 'Tovush to\'siqqacha borib va orqaga qaytib 2 marta yo\'l bosgani uchun', 'Sensor 5V da, Arduino pini esa 2.5V da ishlagani uchun natija ham ikki barobar kichraytiriladi', 'Tezlikni sekinlashtirish uchun'], answer: 1 },
            { q: 'Fotorezistor (LDR) ustiga qorong\'ilik tushganda uning elektr qarshiligi qanday o\'zgaradi?', options: ['Keskin ortadi', 'Nolga tushadi', 'O\'zgarmaydi', 'Manfiy bo\'ladi'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'am4', title: 'Motor drayverlar, Mobil Robotlar va Yakuniy Imtihon',
      lessons: [
        {
          id: 'a10', type: 'text', title: 'SG90 Servomotor, L298N H-ko\'prik va Avtonom Arduino roboti', minutes: 12,
          body: `Arduino raqamli pini eng ko'pi bilan **\`20–40 mA\`** tok bera oladi, g'ildirakli **TT-motor** esa yurishi uchun **\`250–800 mA\`** tok so'raydi! Demak, motorni pinga to'g'ridan-to'g'ri ulash platani kuydiradi. Buning yechimi — **Servomotor** va **H-ko'prik motor drayveri (L298N / L293D)**.

## 1. SG90 Servomotor — aniq burchak ustasi (\`0° .. 180°\`)

Servomotor ichida tishli reduktor va burchak sensori bor. Uni \`<Servo.h>\` kutubxonasi bilan boshqaramiz (\`Jigarrang → GND\`, \`Qizil → 5V\`, \`To'q sariq → 3-pin\`):
\`\`\`cpp
#include <Servo.h>
Servo radar;
// setup ichida: radar.attach(3);
// loop ichida:  radar.write(90); // to'g'riga qaraydi!
\`\`\`

## 2. L298N H-ko'prik va «Common GND» oltin qoidasi

**L298N** drayveri kichik Arduino buyruqlarini olib, \`2 × 18650\` (\`7.4 V\`) akkumulyatorning katta kuchini ikkita motorga uzatadi va qutbni teskari almashtirib orqaga ham yurgizadi!

> **Oltin qoida (Common GND):** Akkumulyatorning \`-\` simi L298N \`GND\` siga VA u yerdan bitta sim **Arduino \`GND\`** portiga **albatta** ulanishi kerak! Umumiy minussiz drayver Arduino signallarini sezmaydi.

## 3. Avtonom robot uchun universal \`tank()\` funksiyasi

\`\`\`cpp
const int ENA = 5, IN1 = 7, IN2 = 8;   // Chap motor (ENA — PWM!)
const int ENB = 6, IN3 = 11, IN4 = 12; // O'ng motor (ENB — PWM!)

void tank(int chap, int ong) {
  chap = constrain(chap, -255, 255);
  ong  = constrain(ong,  -255, 255);
  digitalWrite(IN1, chap >= 0 ? HIGH : LOW);
  digitalWrite(IN2, chap >= 0 ? LOW  : HIGH);
  analogWrite(ENA, abs(chap));

  digitalWrite(IN3, ong >= 0 ? HIGH : LOW);
  digitalWrite(IN4, ong >= 0 ? LOW  : HIGH);
  analogWrite(ENB, abs(ong));
}
// Endi tank(200, 200) — oldinga, tank(-180, 180) — joyida chapga burilish!
\`\`\``,
        },
        {
          id: 'a11', type: 'match', title: 'Mobil robot modullarini vazifasi bilan moslang', minutes: 5,
          intro: 'Haqiqiy Arduino g\'ildirakli robotining har bir qismini o\'z vazifasi bilan bog\'lang.',
          pairs: [
            { left: 'L298N H-ko\'prik drayveri', right: 'Arduino signali asosida 2 ta DC motor yo\'nalishi va PWM tezligini boshqaradi' },
            { left: 'SG90 Servomotor', right: '0° dan 180° gacha buyurilgan aniq burchakka buriladi' },
            { left: 'TCRT5000 IQ datchik', right: 'Infraqizil nur yordamida pol ustidagi qora chiziqni sezadi' },
            { left: '2 × 18650 akkumulyator', right: 'Motorlar uchun zarur 7.4V kuchlanish va yuqori tok yetkazib beradi' },
            { left: 'Common GND ulanishi', right: 'Batareya minusi va Arduino GND portini yagona 0V nuqtaga birlashtiradi' },
          ],
        },
        stol('d13', 'Servo: shlagbaum', 20),
        stol('d14', 'Motorlar va L298N', 25),
        stol('d15', "To'siqdan qochuvchi robot", 30),
        stol('d16', "Yakuniy loyiha: qo'riqchi robot", 45),
        {
          id: 'a12', type: 'quiz', title: 'Yakuniy Arduino va Elektronika imtihoni', minutes: 7, passPercent: 60,
          questions: [
            { q: 'Nima uchun DC kollektorli motorni Arduino raqamli piniga to\'g\'ridan-to\'g\'ri ulab bo\'lmaydi?', options: ['Motor 250–800 mA tok tortadi va 40 mA chegarali Arduino pinini kuydiradi', 'Arduino pini faqat o\'zgaruvchan tok beradi, DC motor esa o\'zgarmas tokda ishlaydi', 'Motor faqat Wi-Fi orqali ishlaydi', 'DC motorda sim bo\'lmaydi'], answer: 0 },
            { q: 'Akkumulyator, L298N drayveri va Arduino Uno birgalikda ishlashi uchun qaysi ulanish SHART?', options: ['RX va TX bir-biriga ulanadi', '5V va GND bitta simga tutashtiriladi, shunda uchala qurilmaga bir xil kuchlanish boradi', 'Common GND — batareya minusi, L298N GND va Arduino GND bitta nuqtada birlashtiriladi', 'Barcha analog pinlar 5V ga ulanadi'], answer: 2 },
            { q: 'Yuqoridagi tank(chap, ong) funksiyasida robotni joyida o\'ngga (soat strelkasi bo\'ylab) aylantirish uchun qanday chaqiriladi?', options: ['tank(-200, -200)', 'tank(0, 0)', 'tank(200, 200)', 'tank(180, -180)'], answer: 3 },
            { q: 'SG90 servomotorini o\'rta (to\'g\'ri) holatga keltirish uchun Servo kutubxonasida qaysi burchak yoziladi?', options: ['radar.write(90);', 'radar.write(1023);', 'radar.write(500);', 'digitalWrite(3, HIGH);'], answer: 0 },
            { q: '5V zanjirda 2V tushuvchi LED orqali 15 mA (0.015 A) tok o\'tishi uchun R = (5 - 2) / 0.015 nechaga teng?', options: ['20 Ω', '200 Ω (standart 220 Ω)', '2000 Ω (standart 2.2 kΩ rezistor)', '5 Ω'], answer: 1 },
          ],
        },
      ],
    },
  ],
};

export const COURSES = [
  AI,
  KIDS_7,
  KIDS_11,
  KIDS_14,
  KIDS_16,
  PYTHON_BOLALAR,
  WORD,
  VR,
  EV3_PY,
  ARDUINO,
];

// Tarjima: tuzilma (id, tur, javob indekslari, simulyator maydoni) shu fayldan, matnlar tarjima faylidan
export function localizeCourse(course, lang) {
  const o = lang === 'ru' ? RU[course.slug] : null;
  if (!o) return course;
  const mergeLesson = l => {
    const tr = o.lessons?.[l.id];
    if (!tr) return l;
    const out = { ...l, ...tr };
    if (l.questions && tr.questions) out.questions = l.questions.map((q, i) => ({ ...q, ...(tr.questions[i] || {}) }));
    if (l.pairs && tr.pairs) out.pairs = l.pairs.map((p, i) => ({ ...p, ...(tr.pairs[i] || {}) }));
    return out;
  };
  return {
    ...course, ...o.course,
    modules: course.modules.map(m => ({ ...m, ...(o.modules?.[m.id] || {}), lessons: m.lessons.map(mergeLesson) })),
  };
}

export const courseLessons = course => course.modules.flatMap(m => m.lessons.map(l => ({ ...l, moduleId: m.id, moduleTitle: m.title })));
export const findCourse = slug => COURSES.find(c => c.slug === slug) || null;
export const courseMinutes = course => courseLessons(course).reduce((s, l) => s + (l.minutes || 0), 0);

export const LESSON_TYPE = {
  text: { icon: 'doc' },
  quiz: { icon: 'check' },
  match: { icon: 'puzzle' },
  sim: { icon: 'robot' },
  code: { icon: 'code' },
  turtle: { icon: 'sparkle' },
  story: { icon: 'book' },
  lab: { icon: 'sparkle' },
  arduino: { icon: 'chip' },
  word: { icon: 'doc' },
};
