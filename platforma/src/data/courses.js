import RU from './courses.ru.js';

// Kurslar mazmuni. Dars turlari:
//   text  — markdown matn
//   quiz  — test (o'tish bali: passPercent)
//   match — juftini topish (chap ↔ o'ng)
//   sim   — simulyator topshirig'i (field = simulyator maydoni, natija avtomatik qaytadi)

const VR = {
  slug: 'virtual-robototexnika',
  title: 'Virtual robototexnika',
  subtitle: "Brauzerda robotni bloklar bilan dasturlash: harakat, sensorlar va musobaqa topshiriqlari",
  level: "Boshlang'ich",
  status: 'open',
  free: true,
  color: 'from-brand-600 to-indigo-500',
  icon: 'robot',
  description: `Kurs davomida o'quvchi 3D simulyatordagi ikki g'ildirakli robotni dasturlaydi. Hech narsa o'rnatish shart emas: simulyator to'g'ridan-to'g'ri brauzerda ishlaydi.

Avval robotni harakatlantirishni, keyin rang sensori, masofa sensori va giroskopdan foydalanishni o'rganasiz. Har moduldan keyin simulyatorda amaliy topshiriq bajariladi va natija avtomatik tekshiriladi. Kurs oxirida FLL va WRO uslubidagi musobaqa topshiriqlari bor.`,
  outcomes: [
    "Robotni rul va ikki motor bilan aniq harakatlantirish",
    "Rang sensori bilan chiziq bo'ylab yuruvchi proporsional dastur yozish",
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

Simulyatordagi robot ikki g'ildirakli. Chap g'ildirakni **B** motor, o'ng g'ildirakni **C** motor aylantiradi. Robotda uchta sensor bor:

| Port | Sensor | Nimani o'lchaydi |
| --- | --- | --- |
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
- **Ekran** — robot ekraniga matn chiqarish

## Asosiy tugmalar

- **▶ Ishga tushirish** — dasturni bajaradi
- **■ To'xtatish** — dasturni darhol to'xtatadi
- **↺ Qayta boshlash** — robotni start joyiga qaytaradi
- **Qadam-baqadam** — dastur har blokdan oldin to'xtaydi; xatoni topishga juda yordam beradi

Dastur ishlamayotganda robotni klaviaturadagi **W A S D** tugmalari bilan boshqarish mumkin.

> **Maslahat.** Dasturingiz kutilganidek ishlamasa, avval qadam-baqadam rejimni yoqing va sensor qiymatlarini pastki panelda kuzating.`,
        },
        {
          id: 'l3', type: 'quiz', title: 'Tanishuv testi', minutes: 5, passPercent: 60,
          questions: [
            { q: 'Simulyatordagi robotning chap g\'ildiragini qaysi motor aylantiradi?', options: ['A', 'B', 'C', 'D'], answer: 1 },
            { q: 'Qaysi bloklar bajariladi?', options: ['Maydondagi barcha bloklar', '"Dastur boshlanganda" blokiga ulangan bloklar', 'Faqat eng oxirgi qo\'shilgan blok', 'Faqat rangli bloklar'], answer: 1 },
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
        {
          id: 'l6', type: 'sim', title: 'Amaliyot: kvadrat chizish', minutes: 15, field: 'square',
          task: "Robot tomoni 50 sm bo'lgan kvadrat bo'ylab 1 → 2 → 3 → 4 burchaklardan o'tib, startga 60 soniya ichida qaytishi kerak.",
          hints: [
            "Kvadratning to'rtta tomoni bir xil — \"… marta takrorlash\" blokidan foydalaning.",
            "50 sm ni 40% quvvatda yurish uchun ≈ 3,2 soniya kerak.",
            "Robot birinchi tomondan keyin chapga burilishi kerak: −90°.",
          ],
        },
      ],
    },
    {
      id: 'm3', title: 'Sensorlar',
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
        {
          id: 'l8', type: 'sim', title: "Amaliyot: chiziq bo'ylab bir aylana", minutes: 15, field: 'oval',
          task: "Robot qora chiziq bo'ylab yurib, 4 ta nazorat nuqtasidan o'tib, startga 90 soniya ichida qaytishi kerak.",
          hints: [
            "Proporsional formulani eslang: rul = (50 − yorug'lik) × 1,2.",
            "Quvvatni 30–40% atrofida tanlang: tez yursa burilishda chiziqdan chiqadi.",
            "Hisobni \"Doimo takrorlash\" bloki ichiga qo'ying.",
          ],
        },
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
            "Namuna dastur faqat o'rtadagi yukni olib boradi — qolgan ikkitasi uchun yo'l rejasini qog'ozda chizing.",
            "Har yukdan keyin startga qaytish shart emas: yukni bazaga itargach, orqaga chekinib, keyingisiga buriling.",
            "Giroskop bo'yicha burilish va vaqt bo'yicha yurish bloklarini birga ishlating.",
          ],
        },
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
  title: 'MINDSTORMS EV3 va Python',
  subtitle: "LEGO MINDSTORMS EV3 arxitekturasi, Python (Pybricks) tilida dasturlash, PD-regulyator va WRO/FLL musobaqa algoritmlari",
  level: "O'rta",
  status: 'open',
  free: true,
  color: 'from-emerald-500 to-teal-500',
  icon: 'code',
  description: `Ushbu kursda siz jahon maktab olimpiadalari (WRO va FLL) standarti bo'lgan **LEGO MINDSTORMS EV3** arxitekturasi hamda robotni matnli **Python** tilida dasturlashni o'rganasiz.

Har bir amaliy topshiriqda 3D simulyator bevosita **✎ Python muharriri** rejimida ochiladi: siz funksiyalar (\`def\`), sikllar, motor enkoderlari, giroskop va PD-regulyator kodini o'zingiz yozib, WRO hamda FLL uslubidagi musobaqa vazifalarini yechasiz.`,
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
            { q: 'while masofa.distance() > 12: sikli qachon tugaydi?', options: ['Masofa 12 sm yoki undan kichik bo\'lganda', 'Masofa 255 sm bo\'lganda', '12 soniya o\'tganda', 'Hech qachon tugamaydi'], answer: 0 },
            { q: 'Gyro Straight formulasida gyro.angle() +5° ga og\'ib ketsa, xato = 0 - gyro.angle() nechaga teng?', options: ['+5', '−5 (rulni chapga to\'g\'rilaydi)', '0', '+90'], answer: 1 },
            { q: 'Python da sikl va funksiya tanasi qanday ajratiladi?', options: ['Jingalak qavslar { } bilan', 'Qator boshida 4 ta bo\'sh joy (chekinish) bilan', 'Nuqtali vergul ; bilan', 'Qavs ichiga olib'], answer: 1 },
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
            "Namuna kodni ko'rish uchun Python muharririda «Namuna dastur» tugmasini bosib 1-yuk qanday olib borilganini tahlil qiling.",
            "Har yukni BAZAga kiritgach robot.move_for(0, -45, 1.5) bilan orqaga chekining, aks holda burilganda yukni bazadan chiqarib yuborasiz.",
            "robot.turn(gradus) va robot.move_for(0, quvvat, soniya) juftliklaridan foydalanib qolgan 2 ta yukni ham BAZAga yo'naltiring.",
          ],
        },
        {
          id: 'p12', type: 'quiz', title: 'Yakuniy MINDSTORMS EV3 va Python imtihoni', minutes: 6, passPercent: 60,
          questions: [
            { q: 'PD-regulyatordagi kd * (xato - eski_xato) hadining asosiy vazifasi nima?', options: ['Tebranish va chayqalishni so\'ndirish', 'Batareya kuchlanishini oshirish', 'Rang sensorini o\'chirish', 'Robotni to\'xtatib qo\'yish'], answer: 0 },
            { q: 'Rang sensori qizil rangni ko\'rguncha ishlovchi to\'g\'ri Python sharti qaysi?', options: ['while rang.color() == Color.RED:', 'while rang.color() != Color.RED:', 'if Color.RED:', 'for rang in Color.RED:'], answer: 1 },
            { q: 'quvvat = 42 - abs(xato) * 0.4 formulasida xato = -30 bo\'lsa, quvvat nechaga teng?', options: ['54', '30', '12', '-30'], answer: 1 },
            { q: 'WRO musobaqasi qoidasiga ko\'ra start oldidan EV3 roboti qanday o\'lchamga sig\'ishi shart?', options: ['250 × 250 × 250 mm (25×25×25 sm)', '500 × 500 × 500 mm', '100 × 100 × 100 mm', 'Cheklov yo\'q'], answer: 0 },
            { q: 'FLL da yukni BAZAga itarib kiritgandan keyin nima uchun avval orqaga chekinish kerak?', options: ['Burilayotganda kiritilgan yukni turtib chiqarib yubormaslik uchun', 'Giroskop ishlashi uchun', 'Motor sovishi uchun', 'Ekran tozalanishi uchun'], answer: 0 },
          ],
        },
      ],
    },
  ],
};

export const COURSES = [
  VR,
  EV3_PY,
  {
    slug: 'arduino-asoslari', title: 'Arduino asoslari',
    subtitle: 'Elektronika va mikrokontrollerlar: LED, tugma, sensorlar va servo motor',
    level: "Boshlang'ich", status: 'soon', color: 'from-amber-500 to-orange-500', icon: 'chip', modules: [],
  },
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
};
