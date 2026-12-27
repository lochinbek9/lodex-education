Siz katakchalarga chizilgan raqamni taniydigan model yasaysiz. Unda na sim, na ekran bor: hamma hisobni sinf bajaradi. Bu usul **namuna bilan solishtirish** deyiladi.

## Kerak bo'ladi

- Katak daftar va qalam.
- 10 o'quvchi yoki 2–3 raqamni o'z zimmasiga oladigan kichikroq guruh.

## 1-qadam. Namunalarni bo'lib oling

Mana modelning xotirasi: har bir raqam 3 × 5 katakda, jami 15 katak. Har bir o'quvchi bitta raqamni tanlab, daftariga ko'chiradi. Endi u shu raqamning **qorovuli**.

```katak
0 ###/#.#/#.#/#.#/###
1 .#./##./.#./.#./###
2 ###/..#/###/#../###
3 ###/..#/###/..#/###
4 #.#/#.#/###/..#/..#
5 ###/#../###/..#/###
6 ###/#../###/#.#/###
7 ###/..#/.#./.#./.#.
8 ###/#.#/###/#.#/###
9 ###/#.#/###/..#/###
```

## 2-qadam. Farqni sanash qoidasi

Yangi rasm kelganda har bir qorovul uni o'z namunasi bilan katakma-katak solishtiradi. Bir joyda bo'yalgan, ikkinchisida bo'sh bo'lsa — bu bitta farq. Oxirida qorovul farqlar sonini baland ovozda aytadi. **Eng kichik son aytgan qorovulning raqami — modelning javobi.**

Mashq qilib oling: 3 va 9 namunalari orasida nechta farq bor? 1 va 7 orasida-chi?

## 3-qadam. Modelni ishga tushiring

Mana beshta qo'lyozma. Ularni shoshib yozishgan: ba'zi kataklar tushib qolgan yoki ortiqcha bo'yalgan.

```katak
A #.#/#.#/##./..#/..#
B ###/#../###/..#/.##
C ##./..#/###/..#/.##
D ###/#.#/#.#/#.#/###
E ###/..#/..#/..#/..#
```

| Rasm | Eng kichik farq | Model javobi | Yozgan odam nimani nazarda tutgan? |
| --- | --- | --- | --- |
| A | | | 4 |
| B | | | 5 |
| C | | | 3 |
| D | | | 8 (o'rtadagi katak bo'yalmay qolgan) |
| E | | | 7 |

## Sinaymiz

Har bir guruh daftarda bittadan yangi raqam chizib, ikkita katagini buzadi va boshqa guruhga beradi. 10 ta rasmda sinab, aniqlikni hisoblang.

Keyin buzilgan kataklar sonini uchtaga oshiring. Aniqlik qanday o'zgardi?

## O'ylab ko'ring

1. D rasmda model nega **mutlaqo ishonch bilan** adashdi? Farq soni nechta edi?
2. E rasmdagi yettini siz darrov taniysiz. Nega model tanimadi? Namunalarga nima qo'shsa, taniydi?
3. Rasm bir katak o'ngga surilsa, nima bo'ladi? Odam uchun bu muhimmi, model uchun-chi?

## Davom ettiring

- 7 uchun ikkinchi namuna qo'shing (E rasmning o'zi). Beshta sinovni takrorlang. Boshqa raqamlarda yangi xato paydo bo'ldimi?
- Ismingizning bosh harfi uchun namuna chizing. U qaysi raqamga eng yaqin chiqdi?
- 14 yoshdan kattalar uchun: [shu modelning Python varianti](/bolalar/loyihalar/raqam-taniydigan-dastur) bir necha soniyada minglab rasmni sinaydi.

## O'qituvchiga

- **Javoblar.** Mashq: 3 va 9 orasida 1 ta, 1 va 7 orasida 7 ta farq bor.

| Rasm | Eng yaqin raqam | Farq |
| --- | --- | --- |
| A | 4 | 1 |
| B | 5 | 1 |
| C | 3 | 2 |
| D | 0 | 0 |
| E | 3 va 4 teng | 4 |

- **D rasm.** Sakkizning o'rtadagi katagi bo'yalmasa, u nolning namunasi bilan aynan bir xil. Ma'lumot yo'qolgan, uni hech qanday hisob qaytarmaydi. Bu yerda faqat yozgan odamdan so'rash yordam beradi.
- **E rasm.** Namunadagi yettining oyog'i o'rtada, rasmda esa o'ngda. Yetti 6 ta farq bilan orqada qoladi. Xulosa: bir narsaning turli ko'rinishlari uchun turli misollar kerak.
- **3-savolga.** Odam uchun surilgan raqam o'sha raqam. Model esa katakning o'rnini solishtiradi, shuning uchun farq keskin oshadi. Yechim: rasmni avval chetiga taqab olish yoki surilgan namunalarni qo'shish.
- **Durang.** Ikkita raqam teng chiqsa, model «bilmadim» desin. O'quvchilar tasodifiy tanlashni taklif qiladi, buning oqibatini so'rang (masalan, bankdagi chek raqami).
- **Vaqtni tejash.** Qorovullar bir vaqtda sanaydi. Kompyuter ham ko'p hisobni yonma-yon bajargani uchun tez ishlaydi.
