Funksiya yozganda uni bir necha qiymat bilan ishga tushirib ko'ramiz. Muammosi: `f(1)` ishladi, tuzatdik, `f(2)` ham ishladi, lekin endi `f(1)` buzilganini sezmadik. **Avtomatik test** kod tekshiruvini alohida dasturga aylantiradi, uni har o'zgarishdan keyin bir buyruq bilan ishga tushirish mumkin.

## Avval tavsif

**BDD** (xatti-harakatga asoslangan ishlab chiqish) uch narsani birlashtiradi: test, hujjat va misol. `pow(x, n)` funksiyasini yozmoqchimiz. Kodidan oldin u nima qilishi kerakligini yozamiz:

```js
describe("pow", function () {

  it("n-darajaga ko'taradi", function () {
    assert.equal(pow(2, 3), 8);
  });

});
```

- `describe("nom", ...)` — nimani tekshirayotganimiz, guruh;
- `it("tavsif", ...)` — bitta xatti-harakat, odam tilida;
- `assert.equal(a, b)` — natija kutilganday bo'lmasa, xato beradi.

Bunday faylni **spetsifikatsiya** (spec) deyishadi.

## Ishlash tartibi

1. Birinchi spec yoziladi, u hali ishlamaydi (kod yo'q).
2. Eng sodda kod yoziladi.
3. Testlar ishga tushiriladi. Xato bo'lsa, tuzatiladi.
4. Yangi talab uchun yana bitta test qo'shiladi. 3-bandga qaytiladi.

«Qizil — yashil — tartibga keltirish» deb ham aytiladi. Qizil bosqich muhim: **avval test yiqilishini ko'ring**. Hech qachon yiqilmagan test hech narsani tekshirmayotgan bo'lishi mumkin.

## O'zimiz sinab ko'ramiz

Kutubxonalar (Vitest, Jest, Mocha) ichida sehr yo'q. Eng sodda shaklini o'zimiz yozamiz:

```js run
function it(tavsif, sinov) {
  try {
    sinov();
    console.log("✓", tavsif);
  } catch (xato) {
    console.log("✗", tavsif, "—", xato.message);
  }
}
function teng(olindi, kutildi) {
  if (olindi !== kutildi) throw new Error(`${kutildi} kutildi, ${olindi} chiqdi`);
}

function pow(x, n) {
  return 8; // hiyla: birinchi testdan o'tadi
}

it("2 ning kubi 8", () => teng(pow(2, 3), 8));
it("3 ning to'rtinchi darajasi 81", () => teng(pow(3, 4), 81));
```

Ikkinchi test hiylani fosh qildi. Endi haqiqiy kod kerak.

## Bitta test — bitta narsa

Ikkita tekshiruvni bitta `it` ichiga ham yozish mumkin, lekin birinchisi yiqilsa, ikkinchisining natijasi ko'rinmaydi. Ajratilsa, yiqilgan test nomining o'zi muammoni aytadi.

Bir xil testlarni sikl bilan yaratish mumkin:

```js
describe("pow", () => {
  for (let x = 1; x <= 5; x++) {
    it(`${x} ning kubi ${x * x * x}`, () => {
      assert.equal(pow(x, 3), x * x * x);
    });
  }
});
```

`before`/`after` barcha testlardan oldin va keyin bir marta, `beforeEach`/`afterEach` har testdan oldin va keyin ishlaydi. Ular umumiy tayyorgarlik uchun.

## Talabni kengaytirish

Funksiya manfiy va kasr darajada `NaN` qaytarsin deb kelishdik. Avval test:

```js
it("manfiy n uchun NaN", () => assert.isNaN(pow(2, -1)));
it("kasr n uchun NaN", () => assert.isNaN(pow(2, 1.5)));
```

`assert` ning boshqa tekshiruvlari: `strictEqual` — `===` bilan, `isTrue`, `deepEqual` — obyekt va massiv ichini solishtirish. Oddiy `===` ikki xil massivni teng demaydi, shuning uchun ularga `deepEqual` kerak.

## Haqiqiy loyihada

Bugun keng tarqalgan tanlov — **Vitest** (Vite loyihalarida) va **Jest**. Yozuvi deyarli bir xil:

```js
// pow.test.js
import { describe, it, expect } from "vitest";
import { pow } from "./pow.js";

describe("pow", () => {
  it("n-darajaga ko'taradi", () => {
    expect(pow(2, 3)).toBe(8);
  });
  it("kasr n uchun NaN", () => {
    expect(pow(2, 1.5)).toBeNaN();
  });
});
```

```text
npm install --save-dev vitest
npx vitest
```

Node.js'ning o'zida ham tayyor vosita bor, hech narsa o'rnatmasdan: `node --test`.

## Nimani tekshirish kerak?

- **Odatiy holat** — bitta-ikkita.
- **Chegaralar**: bo'sh massiv, `0`, bitta element, eng katta qiymat. Xatolar shu yerda yashaydi.
- **Noto'g'ri kirish**: `null`, noto'g'ri tur.
- **Topilgan har bir xato** — avval uni takrorlaydigan test, keyin tuzatish. Xato qaytib kelmaydi.

## Nega bu arziydi?

Testsiz loyihada katta funksiyani o'zgartirishdan qo'rqishadi: nima buzilishini hech kim bilmaydi. Kod asta-sekin eskiradi. Test bor joyda esa bemalol o'zgartirib, bir necha soniyada tekshirib olasiz. Yana bir foydasi: testlash oson bo'lgan kod, odatda, mayda va aniq vazifali funksiyalardan iborat bo'ladi.

## Xulosa

- Spec bir vaqtda test, hujjat va misol.
- Avval yiqiladigan test, keyin uni o'tkazadigan kod.
- Chegara holatlari va topilgan xatolar uchun albatta test yozing.

--- task
`sinovlar(slug)` funksiyasini yozing: u berilgan `slug` funksiyasini tekshirib, hammasi to'g'ri bo'lsa `true`, birortasi noto'g'ri bo'lsa `false` qaytarsin.

`slug(matn)` talablari: `"Salom Dunyo"` → `"salom-dunyo"`; chetdagi bo'sh joylar olib tashlanadi; ketma-ket bir nechta bo'sh joy **bitta** chiziqcha bo'ladi; bo'sh matn uchun `""`.

Sinovlaringiz to'g'ri funksiyani o'tkazib, tekshiruvdagi to'rtta xato funksiyaning **har birini** ushlashi kerak.
--- starter
function sinovlar(slug) {
  if (slug("Salom Dunyo") !== "salom-dunyo") return false;

  return true;
}

const togri = matn => matn.trim().toLowerCase().replace(/\s+/g, "-");
console.log(sinovlar(togri));
--- checks
const toza = m => m.trim().toLowerCase().replace(/\s+/g, "-");
teng(sinovlar(toza), true, "To'g'ri funksiya");
teng(sinovlar(m => m.trim().replace(/\s+/g, "-")), false, "Kichik harfga o'tkazmaydigan funksiya");
teng(sinovlar(m => m.toLowerCase().replace(/\s+/g, "-")), false, "Chetdagi bo'sh joyni qoldiradigan funksiya");
teng(sinovlar(m => m.trim().toLowerCase().replace(/\s/g, "-")), false, "Ketma-ket bo'sh joylarni birlashtirmaydigan funksiya");
teng(sinovlar(m => toza(m) || "nomsiz"), false, "Bo'sh matnga «nomsiz» qaytaradigan funksiya");
--- solution
function sinovlar(slug) {
  if (slug("Salom Dunyo") !== "salom-dunyo") return false;
  if (slug("  Salom ") !== "salom") return false;
  if (slug("Salom   Dunyo") !== "salom-dunyo") return false;
  if (slug("") !== "") return false;

  return true;
}

const togri = matn => matn.trim().toLowerCase().replace(/\s+/g, "-");
console.log(sinovlar(togri));
--- expected
true
--- hints
- Har talab uchun bittadan sinov yozing.
- Ketma-ket bo'sh joy uchun: slug("a   b") "a-b" bo'lishi kerak.

--- task
Testlar tayyor, funksiya yo'q. `oraliqqa(son, min, max)` ni shunday yozingki, hamma sinov `✓` bo'lsin. Sinovlarni o'zgartirmang.
--- starter
function it(tavsif, ok) {
  console.log(ok ? "✓" : "✗", tavsif);
}

function oraliqqa(son, min, max) {

}

it("oraliqdagi son o'zgarmaydi", oraliqqa(5, 1, 10) === 5);
it("kichik son min bo'ladi", oraliqqa(-3, 1, 10) === 1);
it("katta son max bo'ladi", oraliqqa(99, 1, 10) === 10);
it("min va max teskari berilsa ham ishlaydi", oraliqqa(99, 10, 1) === 10);
it("NaN uchun min qaytadi", oraliqqa(NaN, 1, 10) === 1);
--- checks
tekshir(!chiqish.includes("✗"), "Hali yiqilgan sinov bor, chiqishga qarang");
teng((chiqish.match(/✓/g) || []).length, 5, "O'tgan sinovlar soni");
teng(oraliqqa(0, -5, 5), 0, "oraliqqa(0, -5, 5)");
teng(oraliqqa(-9, 5, -5), -5, "oraliqqa(-9, 5, -5)");
--- solution
function it(tavsif, ok) {
  console.log(ok ? "✓" : "✗", tavsif);
}

function oraliqqa(son, min, max) {
  if (min > max) [min, max] = [max, min];
  if (Number.isNaN(son) || son < min) return min;
  if (son > max) return max;
  return son;
}

it("oraliqdagi son o'zgarmaydi", oraliqqa(5, 1, 10) === 5);
it("kichik son min bo'ladi", oraliqqa(-3, 1, 10) === 1);
it("katta son max bo'ladi", oraliqqa(99, 1, 10) === 10);
it("min va max teskari berilsa ham ishlaydi", oraliqqa(99, 10, 1) === 10);
it("NaN uchun min qaytadi", oraliqqa(NaN, 1, 10) === 1);
--- expected
✓ oraliqdagi son o'zgarmaydi
✓ kichik son min bo'ladi
✓ katta son max bo'ladi
✓ min va max teskari berilsa ham ishlaydi
✓ NaN uchun min qaytadi
--- hints
- Sinovlarni bittalab o'tkazing: avval birinchi uchtasi.
- Teskari chegarani boshida almashtiring.
