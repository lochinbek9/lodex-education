Regex bilan ishlaydigan metodlar ikki tomonda: satrda va `RegExp` ning o'zida. Bu mavzu hammasini bir joyga yig'adi va ilgari ko'rmagan imkoniyatlarni qo'shadi.

## Qaysi birini tanlash

| Kerak | Metod |
| --- | --- |
| Bormi? | `re.test(s)` |
| Birinchisi, guruhlari bilan | `s.match(re)` (`g` siz) |
| Hammasi, faqat matni | `s.match(re)` (`g` bilan) |
| Hammasi, guruhlari bilan | `s.matchAll(re)` |
| Qayerda? | `s.search(re)` |
| Bo'lish | `s.split(re)` |
| Almashtirish | `s.replace(re, ...)`, `s.replaceAll(re, ...)` |

`search` birinchi moslik o'rnini yoki `-1` ni beradi. `replaceAll` ga regex berilsa, unda `g` bo'lishi shart.

## split

```js run
console.log("12, 34;56 78".split(/[,;\s]+/));  // [ '12', '34', '56', '78' ]
console.log("a1b2c".split(/\d/));              // [ 'a', 'b', 'c' ]
console.log("10+20-5".split(/([+-])/));        // [ '10', '+', '20', '-', '5' ]
```

Oxirgisi foydali sir: qavsga olingan ajratgich **natijada qoladi**.

## replace funksiya bilan

Ikkinchi argument funksiya bo'lsa, u har moslikda chaqiriladi va yangi matnni qaytaradi:

```js run
const hisob = "kitob: 45000, daftar: 3000";
console.log(hisob.replace(/\d+/g, n => (n * 1.1).toFixed(0))); // kitob: 49500, daftar: 3300

const ism = "aziza karimova".replace(/(\p{L})(\p{L}*)/gu, (hammasi, bosh, qolgan) => bosh.toUpperCase() + qolgan);
console.log(ism); // Aziza Karimova
```

Argumentlar tartibi: butun moslik, guruhlar, o'rni, butun satr, nomli guruhlar obyekti (bor bo'lsa, eng oxirida). Shablon to'ldirish:

```js run
const shablon = "Salom, {ism}! Sizda {soni} ta xabar bor. {yoq}";
const malumot = { ism: "Bobur", soni: 3 };
console.log(shablon.replace(/\{(\w+)\}/g, (asl, kalit) => malumot[kalit] ?? asl)); // Salom, Bobur! Sizda 3 ta xabar bor. {yoq}
```

Satr emas, funksiya berishning yana bir sababi: `$` belgisi. Yangi matn foydalanuvchidan kelsa, undagi `$&` maxsus ma'no olib qoladi. `() => matn` da bunday bo'lmaydi.

## exec

`g` bilan `exec` har chaqiruvda keyingi moslikni beradi:

```js run
const re = /\d+/g;
let m;
while ((m = re.exec("a1 b22"))) console.log(m[0], m.index); // 22 4
```

Bu — `matchAll` dan oldingi usul. Yangi kodda `matchAll` qulayroq. `while` ichida namunani `/.../g` deb **to'g'ridan-to'g'ri** yozmang: har aylanishda yangi obyekt yaratilib, sikl cheksiz bo'ladi.

## d bayrog'i

`d` guruhlarning ham o'rnini beradi, matn muharririda ajratib ko'rsatish uchun qulay:

```js run
const m = "narx: 500".match(/narx: (\d+)/d);
console.log(m.indices[1]); // [ 6, 9 ]
```

## Xulosa

- `match` / `matchAll` / `search` / `split` / `replace` — satrda, `test` / `exec` — namunada.
- `split` da qavs ajratgichni saqlaydi.
- `replace` ga funksiya berish eng kuchli usul.

--- task
Kichik Markdown o'giruvchi yozing: `html(matn)`. Avval `&`, `<`, `>` belgilarini `&amp;`, `&lt;`, `&gt;` ga aylantirsin. Keyin: `` `kod` `` → `<code>kod</code>` (ichidagi boshqa belgilarga tegilmaydi), `**x**` → `<b>x</b>`, `*x*` → `<i>x</i>`, `[matn](manzil)` → `<a href="manzil">matn</a>`. Manzil faqat `http://`, `https://` yoki `/` bilan boshlansa havola bo'lsin, aks holda yozuv o'zgarishsiz qolsin.
--- starter
function html(matn) {

}

console.log(html("**Muhim**: `a **b**` va *og'ma* <b>"));
console.log(html("[Sayt](https://lodex.uz) [xavf](javascript:alert)"));
--- checks
teng(html("**Muhim**: `a **b**` va *og'ma* <b>"), "<b>Muhim</b>: <code>a **b**</code> va <i>og'ma</i> &lt;b&gt;", "Birinchi misol");
teng(html("[Sayt](https://lodex.uz) [xavf](javascript:alert)"), '<a href="https://lodex.uz">Sayt</a> [xavf](javascript:alert)', "Havolalar");
teng(html("[Kurs](/kurs) a & b"), '<a href="/kurs">Kurs</a> a &amp; b', "Ichki havola va &");
teng(html("2 * 3 * 4"), "2 * 3 * 4", "Bo'shliqli yulduzcha og'ma emas");
teng(html("`<i>` va `x*y*z`"), "<code>&lt;i&gt;</code> va <code>x*y*z</code>", "Kod ichidagi belgilar");
teng(html("oddiy"), "oddiy", "Oddiy matn");
--- solution
function html(matn) {
  const BELGI = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };
  return matn
    .replace(/[&<>]/g, x => BELGI[x])
    .split(/(`[^`]+`)/)
    .map(qism => {
      if (/^`[^`]+`$/.test(qism)) return `<code>${qism.slice(1, -1)}</code>`;
      return qism
        .replace(/\*\*(\S(?:[^*]*\S)?)\*\*/g, "<b>$1</b>")
        .replace(/\*(\S(?:[^*]*\S)?)\*/g, "<i>$1</i>")
        .replace(/\[([^\]]+)\]\(((?:https?:\/)?\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
    })
    .join("");
}

console.log(html("**Muhim**: `a **b**` va *og'ma* <b>"));
console.log(html("[Sayt](https://lodex.uz) [xavf](javascript:alert)"));
--- expected
<b>Muhim</b>: <code>a **b**</code> va <i>og'ma</i> &lt;b&gt;
<a href="https://lodex.uz">Sayt</a> [xavf](javascript:alert)
--- hints
- split(/(`[^`]+`)/) kod bo'laklarini alohida ajratadi va natijada qoldiradi. Qolgan bo'laklarnigina o'giring.
- ** ni * dan oldin almashtiring. Yulduzcha ichida bo'shliq bo'lmasin: \*(\S...)\*.
- Manzil namunasi: (?:https?:\/)?\/[^)\s]* — yo http(s):/ bilan, yo darhol / bilan boshlanadi.
