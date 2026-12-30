## brauzer-konsoli
Tugma bosilganda hech narsa bo'lmayapti, sahifada xabar ham yo'q. Birinchi navbatda nima qilasiz?
+ Konsolni ochib, xatoni o'qiyman
- Tugmaning CSS uslubini tekshiraman
- Brauzer keshini tozalab, qayta ochaman
- Ishlovchini `setTimeout` ichiga olaman
> Xato nomi va satri ko'pincha sababni darhol aytadi. Qolgan amallar taxminga asoslangan.

## nullish
Nima chiqadi?
```js
const sozlama = { ovoz: 0, nom: "" };
console.log(sozlama.ovoz ?? 50, sozlama.nom || "mehmon", sozlama.til ?? "uz");
```
+ `0 mehmon uz`
- `50 mehmon uz`
- `0  uz`
- `0 mehmon undefined`
> `??` faqat `null` va `undefined` da o'ng tomonni oladi, `||` esa bo'sh satr va nolda ham.

## testlash
Savat testi yolg'iz ishga tushsa o'tadi, boshqa testlar bilan birga esa yiqiladi. Eng ehtimolli sabab?
+ Testlar umumiy holatni o'zgartiradi
- Testlar soni belgilangan chegaradan oshgan
- Savat funksiyasi `async` qilib yozilmagan
- Test nomi boshqa test bilan bir xil
> Har test o'z ma'lumotini yangidan tayyorlashi kerak, shunda tartib ahamiyatsiz bo'ladi.

## metodlar-this
Nima chiqadi?
```js
const navbat = {
  bosh: 10,
  oddiy() { return [1, 2].map(function (x) { return this === undefined || this === globalThis ? 0 : this.bosh + x; }); },
  strelka() { return [1, 2].map(x => this.bosh + x); },
};
console.log(navbat.oddiy().join("-"), navbat.strelka().join("-"));
```
+ `0-0 11-12`
- `11-12 11-12`
- `0-0 0-0`
- `11-12 0-0`
> `map` oddiy funksiyani obyektsiz chaqiradi. Strelka esa `this` ni `strelka()` metodidan oladi.

## massiv-metodlari
Nima chiqadi?
```js
const a = [10, 9, 1];
const b = a.sort();
console.log(a.join(), b === a);
```
+ `1,10,9 true`
- `1,9,10 true`
- `10,9,1 false`
- `1,10,9 false`
> `sort` asl massivni o'zgartiradi va o'shani qaytaradi. Funksiya berilmasa, sonlar ham satr sifatida solishtiriladi.

## json
Nima chiqadi?
```js
const o = { a: undefined, b: () => 1, c: NaN, d: [undefined] };
console.log(JSON.stringify(o));
```
+ `{"c":null,"d":[null]}`
- `{"a":null,"b":null,"c":null,"d":[null]}`
- `{"c":NaN,"d":[]}`
- `{"a":undefined,"c":null,"d":[null]}`
> Obyektda `undefined` va funksiya tushib qoladi, massivda esa o'rnini saqlash uchun `null` yoziladi.

## yopilma
Nima chiqadi?
```js
function yasa() {
  let n = 0;
  return { osh: () => ++n, nol: () => (n = 0) };
}
const a = yasa(), b = yasa();
a.osh(); a.osh(); b.osh(); a.nol();
console.log(a.osh(), b.osh());
```
+ `1 2`
- `1 1`
- `2 2`
- `3 2`
> Har chaqiruv o'z `n` ini yaratadi. Bitta obyektning ikki metodi esa umumiy `n` bilan ishlaydi.

## bind
`tugma.addEventListener("click", hisob.osh)` bosilganda metod ichida `this` nima bo'ladi?
+ Tugmaning o'zi
- `hisob` obyekti
- Hodisa obyekti `event`
- `window` obyekti
> Brauzer ishlovchini hodisa qo'yilgan element bilan chaqiradi. Obyekt kerak bo'lsa: `() => hisob.osh()`.

## getter-setter
Nima chiqadi?
```js
const savat = { narxlar: [5, 7], get jami() { return this.narxlar.reduce((a, b) => a + b, 0); } };
const nusxa = { ...savat };
savat.narxlar.push(8);
console.log(savat.jami, nusxa.jami);
```
+ `20 12`
- `20 20`
- `12 12`
- `20 undefined`
> Yoyish getterni ko'chirmaydi, uning o'sha paytdagi natijasini oddiy qiymat qilib yozadi.

## prototip-merosi
Nima chiqadi?
```js
const ota = { rang: "ko'k" };
const bola = Object.create(ota);
bola.yosh = 5;
let n = 0;
for (const k in bola) n++;
console.log(n, Object.keys(bola).length);
```
+ `2 1`
- `1 1`
- `2 2`
- `1 2`
> `for..in` meros xossalarni ham aylanadi, `Object.keys` faqat o'zinikini beradi.

## klass-merosi
Nima chiqadi?
```js
class A { constructor() { this.nom = this.nomi(); } nomi() { return "A"; } }
class B extends A { qoshimcha = "!"; nomi() { return "B" + this.qoshimcha; } }
console.log(new B().nom);
```
+ `Bundefined`
- `B!`
- `A`
- `ReferenceError`
> Ota konstruktori vorisning metodini chaqiradi, vorisning maydonlari esa `super()` tugagandan keyin yoziladi.

## try-catch
Nima chiqadi?
```js
function f() {
  try { throw new Error("a"); } catch { return "ushlandi"; } finally { console.log("yopildi"); }
}
console.log(f());
```
+ `yopildi ushlandi`
- `ushlandi yopildi`
- `ushlandi`
- `yopildi undefined`
> `finally` `return` natijasi tashqariga berilishidan oldin bajariladi.

## promise-zanjiri
Nima chiqadi?
```js
Promise.reject(new Error("tarmoq"))
  .catch(() => "zaxira")
  .then(x => { throw new Error(x + "2"); })
  .then(() => console.log("ha"), e => console.log(e.message));
```
+ `zaxira2`
- `tarmoq`
- `ha`
- `zaxira`
> `catch` dan keyin zanjir muvaffaqiyatli davom etadi. Undan keyin chiqqan xatoni `then` ning ikkinchi ishlovchisi oladi.

## async-await
`for (const id of idlar) natija.push(await yukla(id))` sekin ishlayapti, so'rovlar bir-biriga bog'liq emas. Nima qilasiz?
+ `await Promise.all(idlar.map(yukla))`
- `idlar.forEach(async id => natija.push(await yukla(id)))`
- `await idlar.map(id => yukla(id))`
- `for await (const id of idlar) natija.push(yukla(id))`
> `forEach` hech kimni kutmaydi, `await` esa massivdagi promise'larni ochmaydi. Ular juda ko'p bo'lsa, sonini cheklash kerak.

## generator
Nima chiqadi?
```js
function* sonlar() { let i = 1; while (true) yield i++; }
const [a, , c] = sonlar();
console.log(a + c);
```
+ `4`
- `3`
- `RangeError`
- `NaN`
> Cheksiz sikl qotirmaydi: destrukturizatsiya faqat uchta qiymat so'raydi va generatorni yopadi.

## dinamik-import
Diagramma kutubxonasi 400 KB, uni foydalanuvchilarning ozchiligi ochadi. Qaysi yechim to'g'ri?
+ Bo'lim ochilganda `await import("./diagramma.js")`
- Fayl boshida `import * as d from "./diagramma.js"`
- Sahifa boshida `<script async src="diagramma.js">`
- `if` ichida `import d from "./diagramma.js"`
> Oddiy `import` har doim yuklanadi va faqat faylning yuqori darajasida yoziladi. Funksiya ko'rinishi esa kerak paytda.

## proxy
Nima chiqadi?
```js
const lugat = new Proxy({ bir: "one" }, { get: (o, k) => (k in o ? o[k] : `[${String(k)}]`) });
console.log(lugat.bir, lugat.ikki, "ikki" in lugat);
```
+ `one [ikki] false`
- `one [ikki] true`
- `one undefined false`
- `[bir] [ikki] false`
> `get` tutqichi faqat o'qishni o'zgartiradi. `in` uchun alohida `has` tutqichi kerak.

## tugun-xossalari
Izohlar sahifasida `div.innerHTML = izoh.matn` yozilgan. Kimdir izohga `<img src=x onerror=...>` yozdi. Nima bo'ladi?
+ Kod sahifani ochgan har kimda ishlaydi
- Kod faqat izoh yozgan odamda ishlaydi
- Brauzer uni oddiy matn qilib ko'rsatadi
- `onerror` faqat `<script>` ichida ishlaydi
> Bu XSS: begona kod foydalanuvchining sahifasi nomidan ishlaydi. `textContent` yozilsa, matn matn bo'lib qoladi.

## kotarilish
Oyna tashqarisini bosganda u yopiladi: `document` da `click`, oyna ichida esa `stopPropagation()`. Bu nega yomon yechim?
+ `document` dagi boshqa ishlovchilar bosishni ko'rmaydi
- `stopPropagation()` oynadagi havolalarni ishlatmay qo'yadi
- `document` ga faqat bitta ishlovchi qo'yib bo'ladi
- `click` hodisasi `document` gacha hech qachon bormaydi
> Statistika va boshqa menyular ham shunday tinglaydi. `document` da `oyna.contains(e.target)` ni tekshirish xavfsizroq.

## klaviatura
`<div>` dan yasalgan tugma sichqoncha bilan ishlaydi. Klaviatura uchun eng oson to'g'ri yechim?
+ `<div>` o'rniga `<button>` yozish
- `<div>` ga `cursor: pointer` berish
- `document` da `keypress` ni tinglash
- `<div>` ga `accesskey` atributini qo'yish
> `<button>` fokus oladi, Enter va bo'shliqda bosiladi, ekran o'quvchi ham uni tugma deb o'qiydi.

## forma-yuborish
Forma brauzerda to'liq tekshiriladi. Serverda yana tekshirish kerakmi?
+ Ha, so'rovni sahifasiz ham yuborsa bo'ladi
- Yo'q, `required` ni chetlab o'tib bo'lmaydi
- Yo'q, HTTPS ma'lumotni o'zgartirmaydi
- Faqat forma `GET` bilan yuborilsa kerak
> Brauzerdagi tekshiruv qulaylik uchun. Himoya faqat serverda bo'ladi.

## async-defer
`<script type="module" src="a.js"></script>` `<head>` ichida turibdi. U qachon bajariladi?
+ HTML o'qib bo'lingandan keyin
- Yuklanishi bilan, HTML'ni to'xtatib
- Hamma rasmlar yuklangandan keyin
- Faqat `defer` ham yozilgan bo'lsa
> Modul sukutda `defer` kabi: sahifani to'smaydi va yozilgan tartibda bajariladi.

## hodisalar-sikli
Nima chiqadi?
```js
const iz = [];
setTimeout(() => { iz.push(1); Promise.resolve().then(() => iz.push(2)); });
setTimeout(() => { iz.push(3); setTimeout(() => console.log(iz.join(""))); });
Promise.resolve().then(() => iz.push(4));
```
+ `4123`
- `1234`
- `4132`
- `1324`
> Har makrovazifadan keyin navbatdagi mikrovazifalar oxirigacha bajariladi, keyin navbatdagi taymer keladi.

## oynalararo-aloqa
Ichki oynaga token yuboriladi: `frame.contentWindow.postMessage(token, "*")`. Xavf nimada?
+ Oynada begona sahifa ochilgan bo'lsa, token unga ketadi
- `"*"` yozilsa, xabar umuman yetib bormaydi
- Xabarni boshqa ochiq varaqlar ham o'qiydi
- `postMessage` satrlarni uzatishdan oldin kesib qo'yadi
> Ikkinchi argumentga aniq manbani yozing, masalan `"https://tolov.uz"`. Qabul qiluvchi ham `event.origin` ni tekshiradi.

## text-decoder
Nima chiqadi?
```js
const matn = "Ўзбек";
console.log(matn.length, new TextEncoder().encode(matn).length);
```
+ `5 10`
- `5 5`
- `10 10`
- `5 20`
> UTF-8 da kirill harfi ikki bayt, lotin harfi bir bayt egallaydi. Hajm chegarasini `length` bilan tekshirmang.

## fetch
Quyidagi kod server 500 qaytarganda nima qiladi?
```js nocheck
try {
  const r = await fetch("/api/buyurtma", { method: "POST", body });
  xabar("Buyurtma qabul qilindi");
} catch {
  xabar("Xato");
}
```
+ «Buyurtma qabul qilindi» deydi
- «Xato» deydi
- Ikkala xabarni ham chiqaradi
- Hech qanday xabar chiqarmaydi
> `fetch` faqat tarmoq uzilganda rad etiladi. Server javobini `r.ok` bilan tekshirish shart.

## localstorage
Kirish tokenini `localStorage` da saqlashning asosiy xavfi nima?
+ Sahifada ishlagan begona skript uni o'qiy oladi
- Brauzer yopilganda token o'chib ketadi
- Har so'rovda u avtomatik begona saytga yuboriladi
- Boshqa saytlar uni kalit nomi orqali o'qiydi
> Shuning uchun sessiya odatda `HttpOnly` cookie'da turadi: uni JavaScript ko'rmaydi.

## js-animatsiya
Foydalanuvchi tizimida harakatni kamaytirishni yoqqan. Sahifadagi katta siljish animatsiyasi nima bo'lishi kerak?
+ `prefers-reduced-motion` ga qarab o'chirilishi
- Tezligi ikki baravar oshirilishi
- `requestAnimationFrame` ga o'tkazilishi
- O'zgarmasligi, buni brauzer o'zi hal qiladi
> Katta harakat ba'zi odamlarda bosh aylanishini keltiradi. CSS'da `@media`, JavaScript'da `matchMedia` bilan tekshiriladi.

## maxsus-elementlar
`<foydalanuvchi-karta ism="Aziza">` atributi keyin o'zgartirildi, lekin ekran yangilanmadi. Klassda nima yetishmaydi?
+ `static observedAttributes` ro'yxati
- `attachShadow({ mode: "open" })` chaqiruvi
- `customElements.whenDefined` ni kutish
- `disconnectedCallback` metodi
> `attributeChangedCallback` faqat shu ro'yxatda nomi yozilgan atributlar uchun chaqiriladi.

## guruhlar
Nima chiqadi?
```js
const m = "Narx: 12 500 so'm".match(/(?<son>\d[\d ]*\d)/);
console.log(m.groups.son.replaceAll(" ", ""));
```
+ `12500`
- `12`
- `12 500`
- `TypeError`
> Nomli guruh `groups` da turadi. `[\d ]*` oradagi bo'shliqni ham oladi, `\d` esa oxirgi bo'shliqni tashlab ketadi.
