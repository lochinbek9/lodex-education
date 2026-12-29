Dastur kattalashgach, uni fayllarga bo'lish kerak bo'ladi. **Modul** — bitta fayl. U nimani tashqariga berishini `export`, nimani olishini `import` bilan aytadi.

## export va import

```js
// salom.js
export function salom(ism) {
  return `Salom, ${ism}!`;
}
```

```js
// asosiy.js
import { salom } from "./salom.js";
console.log(salom("Aziza"));
```

Brauzerga bu modul ekanini aytish kerak: `type="module"`:

```html
<script type="module" src="asosiy.js"></script>
```

Brauzer `asosiy.js` ni ochib, undagi importlarni ko'radi, `salom.js` ni ham yuklaydi, keyin hammasini tartib bilan bajaradi.

Modullar faqat **HTTP** orqali ishlaydi. Faylni ikki marta bosib ochsangiz (`file://`), brauzer importni rad etadi. Lokal server kerak: `npx vite`, `npx serve` yoki VS Code'dagi Live Server.

## Jonli misol

Bu oynada alohida fayl yo'q, shuning uchun modul matni **import xaritasida** (`importmap`) berilgan. U `"salom"` nomi qayerdan yuklanishini aytadi:

```html run height=0
<script type="importmap">
{ "imports": {
  "salom": "data:text/javascript,console.log('modul bajarildi'); export const til = 'uz'; export function salom(ism) { return 'Salom, ' + ism; }"
} }
</script>

<script type="module">
  import { salom, til } from "salom";
  console.log(salom("Aziza"), til); // Salom, Aziza uz
</script>

<script type="module">
  import { salom } from "salom";
  console.log(salom("Bobur")); // Salom, Bobur
</script>
```

## Oddiy skriptdan farqlari

**Doim qat'iy rejim.** `"use strict"` yozish shart emas.

**O'z ko'rinish sohasi.** Yuqori darajadagi o'zgaruvchi boshqa faylda ko'rinmaydi, nomlar to'qnashmaydi. Kerak bo'lsa, eksport qilinadi.

**Bir marta bajariladi.** Modul necha joyda import qilinmasin, tanasi faqat **birinchi** importda ishlaydi, eksportlari hammaga umumiy. Yuqorida «modul bajarildi» bir marta chiqdi. Demak, sozlamani bir joyda o'rnatib, hamma joyda ishlatish mumkin:

```js
// sozlama.js
export const sozlama = { apiManzil: "" };

// kirish.js — boshida bir marta
import { sozlama } from "./sozlama.js";
sozlama.apiManzil = "https://api.misol.uz";

// boshqa istalgan fayl shu qiymatni ko'radi
```

**`this` — `undefined`.** Oddiy skriptda esa `window`.

**`import.meta`** — modul haqida ma'lumot, masalan `import.meta.url`.

**Yuqori darajada `await`** mumkin. Modulni import qilganlar uni kutadi:

```html run height=0
<script type="module">
  const son = await new Promise(r => setTimeout(() => r(42), 100));
  console.log(son, this); // 42 undefined
</script>
```

## Brauzerdagi farqlari

- Modul skripti **kechiktirilgan** (`defer` kabi): HTML to'liq o'qilgach, tartib bilan ishlaydi.
- `async` atributi ichki modulda ham ishlaydi.
- Boshqa saytdan yuklansa, server CORS sarlavhasini berishi kerak.
- Yo'l to'liq yoki nisbiy bo'lishi shart: `./salom.js`. `"salom"` kabi «yalang'och» nom faqat import xaritasi yoki yig'uvchi bilan ishlaydi.

```html run height=50
<script type="module">
  console.log("modul:", document.querySelector("p")?.textContent); // modul: Matn
</script>
<script>
  console.log("oddiy:", document.querySelector("p")); // oddiy: null
</script>
<p>Matn</p>
```

## Yig'uvchilar

Haqiqiy loyihada modullar odatda Vite, Webpack yoki shunga o'xshash **yig'uvchi** orqali o'tadi. U importlarni kuzatib, fayllarni birlashtiradi, ishlatilmagan eksportlarni olib tashlaydi (tree-shaking), kodni siqadi va `npm` paketlarini nomi bilan topadi. Natijada foydalanuvchi yuzta o'rniga bir necha fayl yuklaydi.

## Xulosa

- Modul — alohida fayl, `type="module"`.
- Tanasi bir marta bajariladi, eksportlar umumiy.
- Qat'iy rejim, o'z ko'rinish sohasi, kechiktirilgan yuklash, yuqori darajada `await`.

--- task
Modul tizimining kichik nusxasini yozing. `modul(nomi, tana)` modulni ro'yxatga olsin, lekin **bajarmasin**. `talab(nomi)` uning eksportlarini qaytarsin: `tana(eksport, talab)` faqat birinchi so'rovda ishlaydi, keyin o'sha `eksport` obyekti qaytadi. Aylana bog'liqlikda (a → b → a) to'xtab qolmay, hali to'lmagan `eksport` berilsin. Yo'q modul uchun `Error("Modul topilmadi: nomi")`.
--- starter
function modul(nomi, tana) {

}

function talab(nomi) {

}

modul("hisob", eksport => {
  console.log("hisob bajarildi");
  eksport.kv = x => x * x;
});
modul("asosiy", (eksport, talab) => {
  const { kv } = talab("hisob");
  eksport.natija = kv(5);
});
console.log(talab("asosiy")?.natija);
--- checks
let n = 0;
modul("t1", e => { n++; e.x = {}; });
teng(n, 0, "Ro'yxatga olishda bajarilishlar soni");
const a = talab("t1"), b = talab("t1");
teng(n, 1, "Ikki talab dan keyin bajarilishlar soni");
tekshir(a === b, "Hamma so'rovga bitta eksport obyekti qaytsin");
modul("p", (e, t) => { e.nomi = "p"; const q = t("q"); e.qdan = q.korgan; });
modul("q", (e, t) => { const p = t("p"); e.korgan = p.nomi; e.keyin = () => p.qdan; });
teng([talab("p").qdan, talab("q").keyin()], ["p", "p"], "Aylana bog'liqlik");
let x; try { talab("yoq"); } catch (e) { x = e.message; }
teng(x, "Modul topilmadi: yoq", "Yo'q modul xatosi");
--- solution
const tanalar = new Map();
const kesh = new Map();

function modul(nomi, tana) {
  tanalar.set(nomi, tana);
}

function talab(nomi) {
  if (kesh.has(nomi)) return kesh.get(nomi);
  if (!tanalar.has(nomi)) throw new Error(`Modul topilmadi: ${nomi}`);

  const eksport = {};
  kesh.set(nomi, eksport);
  tanalar.get(nomi)(eksport, talab);
  return eksport;
}

modul("hisob", eksport => {
  console.log("hisob bajarildi");
  eksport.kv = x => x * x;
});
modul("asosiy", (eksport, talab) => {
  const { kv } = talab("hisob");
  eksport.natija = kv(5);
});
console.log(talab("asosiy")?.natija);
--- expected
hisob bajarildi
25
--- hints
- Ikki Map: tanalar va tayyor eksportlar.
- eksport obyektini keshga tanani bajarishdan OLDIN qo'ying, shunda aylana bog'liqlik to'xtab qolmaydi.
