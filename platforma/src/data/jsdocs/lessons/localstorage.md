`localStorage` va `sessionStorage` brauzerda kalit–qiymat juftlarini saqlaydi. Cookie'dan farqi: serverga **yuborilmaydi**, hajmi kattaroq (taxminan 5 MB) va ishlatish oson.

Darslik oynasi ajratilgani uchun bu yerda ular vaqtinchalik xotirada ishlaydi: qayta ishga tushirsangiz, bo'sh holatdan boshlanadi. O'z faylingizda ma'lumot sahifa yangilangandan keyin ham qoladi.

## Farqi

| | `localStorage` | `sessionStorage` |
| --- | --- | --- |
| Muddat | O'chirilguncha | Varaq yopilguncha |
| Varaqlar | Hamma varaq uchun umumiy | Har varaqda alohida |
| Sahifa yangilansa | Qoladi | Qoladi |

Ikkalasi ham **manbaga** bog'langan: `http` va `https` saqlagichlari alohida.

## Metodlar

```html run height=0
<script>
  localStorage.setItem("til", "uz");
  localStorage.setItem("ball", 5);
  console.log(localStorage.getItem("til"), localStorage.length); // uz 2
  console.log(localStorage.getItem("yoq")); // null
  console.log(typeof localStorage.getItem("ball")); // string
  localStorage.removeItem("ball");
  console.log(Object.keys(localStorage)); // [ 'til' ]
  localStorage.clear();
</script>
```

`localStorage.til = "uz"` ham ishlaydi, lekin `length` yoki `getItem` nomli kalitda buziladi. `setItem` ishonchliroq.

## Faqat satr

Obyekt yozilsa, `[object Object]` bo'lib qoladi. JSON kerak:

```html run height=0
<script>
  localStorage.setItem("a", { ism: "Aziza" });
  console.log(localStorage.getItem("a")); // [object Object]

  localStorage.setItem("b", JSON.stringify({ ism: "Aziza" }));
  console.log(JSON.parse(localStorage.getItem("b")).ism); // Aziza
</script>
```

`false` ham `"false"` bo'ladi, u esa `if` da **rost**. JSON buni ham hal qiladi.

## O'qishga ishonmang

Saqlangan qiymat eski versiyadan qolgan, foydalanuvchi o'zgartirgan yoki buzilgan bo'lishi mumkin. `JSON.parse` ni `try` ichiga oling, natija shaklini tekshiring. Yozish ham xato berishi mumkin: joy tugasa `QuotaExceededError`, ba'zi maxfiy rejimlarda esa `localStorage` ga murojaatning o'zi xato.

## storage hodisasi

Boshqa **varaq** ma'lumotni o'zgartirsa, shu saytning qolgan varaqlarida `storage` hodisasi chiqadi. O'zgartirgan varaqning o'zida **chiqmaydi**:

```js
addEventListener("storage", e => {
  if (e.key === "til") tilniQoy(e.newValue);
  // e.oldValue, e.url, e.storageArea ham bor; clear() da key — null
});
```

Shu yo'l bilan bir varaqda chiqilganda hammasida chiqish yoki savatni yangilash mumkin. Varaqlar orasida xabar almashish uchun alohida `BroadcastChannel` ham bor.

## Nimani saqlamaslik kerak

- **Parol, token, shaxsiy ma'lumot**: sahifadagi har qanday skript, jumladan begona kutubxona ham o'qiy oladi.
- **Katta hajm**: amallar sinxron, katta JSON sahifani to'xtatib turadi. Buning uchun IndexedDB.
- **Yagona nusxa**: foydalanuvchi brauzerni tozalasa, hammasi yo'qoladi. Safari esa 7 kun kirilmagan sayt ma'lumotini o'zi o'chirishi mumkin.

Mos keladiganlari: til, mavzu, ochiq panel, yozib tugatilmagan matn.

## Xulosa

- `setItem`, `getItem`, `removeItem`, `clear`, qiymat doim satr.
- Obyekt uchun JSON, o'qishda `try/catch`.
- `storage` hodisasi faqat boshqa varaqlarda.

--- task
Muddatli saqlagich yozing: `saqlagich(old)` → `{ yoz(kalit, qiymat, ms), oqi(kalit, zaxira), ochir(kalit), tozala() }`. Kalitlar `localStorage` da `old + ":" + kalit` bo'lsin. `yoz` istalgan JSON qiymatni saqlab `true` qaytarsin, joy tugasa yoki boshqa xato bo'lsa `false`; `ms` berilsa, qiymat shuncha vaqtdan keyin eskiradi. `oqi` topilmagan, eskirgan (uni o'chirib ham tashlasin) yoki **buzuq** qiymat uchun `zaxira` (sukutda `null`) bersin; saqlangan `null`, `0`, `false` o'zicha qaytsin. `tozala` faqat **o'z** kalitlarini o'chirsin.
--- page
height=60
--- starter
<p id="holat"></p>
<script>
  function saqlagich(old) {

  }

  const s = saqlagich("lodex");
  s?.yoz("til", { kod: "uz" });
  holat.textContent = JSON.stringify(s?.oqi("til"));
</script>
--- checks
localStorage.clear();
const a = saqlagich("a"), b = saqlagich("ab");
tekshir(a?.yoz && a?.oqi && a?.ochir && a?.tozala, "saqlagich to'rtta metodli obyekt qaytarmadi");
teng([a.yoz("x", { n: [1] }), a.oqi("x"), Object.keys(localStorage)], [true, { n: [1] }, ["a:x"]], "[yoz, oqi, kalitlar]");
for (const q of [0, false, null, "", "matn"]) { a.yoz("q", q); teng(a.oqi("q", "zaxira"), q, `Saqlangan ${JSON.stringify(q)}`); }
teng([a.oqi("yoq"), a.oqi("yoq", 5)], [null, 5], "Topilmagan kalit [zaxirasiz, zaxira bilan]");
a.yoz("t", 1, 40); teng(a.oqi("t"), 1, "Muddati tugamagan qiymat");
await kut(70); teng([a.oqi("t", "eski"), localStorage.getItem("a:t")], ["eski", null], "Eskirgan qiymat [oqi, xotirada]");
localStorage.setItem("a:b", "{buzuq"); teng(a.oqi("b", 7), 7, "Buzuq JSON");
localStorage.setItem("a:c", "null"); teng(a.oqi("c", 7), 7, "Begona shakldagi yozuv");
b.yoz("y", 2); localStorage.setItem("begona", "1");
a.ochir("x"); teng(a.oqi("x"), null, "ochir dan keyin");
a.yoz("z1", 1); a.yoz("z2", 2); a.yoz("z3", 3); a.tozala();
teng(Object.keys(localStorage).sort(), ["ab:y", "begona"], "tozala dan keyin qolgan kalitlar");
teng(a.yoz("katta", "x".repeat(6e6)), false, "Joy yetmaganda yoz natijasi");
--- solution
<p id="holat"></p>
<script>
  function saqlagich(old) {
    const nom = kalit => `${old}:${kalit}`;
    return {
      yoz(kalit, qiymat, ms) {
        try {
          const tugash = ms === undefined ? null : Date.now() + ms;
          localStorage.setItem(nom(kalit), JSON.stringify({ qiymat, tugash }));
          return true;
        } catch {
          return false;
        }
      },
      oqi(kalit, zaxira = null) {
        try {
          const yozuv = JSON.parse(localStorage.getItem(nom(kalit)));
          if (yozuv === null || !Object.hasOwn(yozuv, "qiymat")) return zaxira;
          if (yozuv.tugash !== null && yozuv.tugash <= Date.now()) {
            this.ochir(kalit);
            return zaxira;
          }
          return yozuv.qiymat;
        } catch {
          return zaxira;
        }
      },
      ochir(kalit) {
        localStorage.removeItem(nom(kalit));
      },
      tozala() {
        for (const k of Object.keys(localStorage)) {
          if (k.startsWith(nom(""))) localStorage.removeItem(k);
        }
      },
    };
  }

  const s = saqlagich("lodex");
  s?.yoz("til", { kod: "uz" });
  holat.textContent = JSON.stringify(s?.oqi("til"));
</script>
--- hints
- Qiymatni { qiymat, tugash } obyektiga o'rab saqlang: shunda null va 0 ni «yo'q»dan ajratasiz.
- oqi ni butunlay try/catch ga oling, catch da zaxira qaytaring.
- tozala: Object.keys(localStorage) nusxa beradi, u bo'ylab yurib startsWith(old + ":") larini o'chiring.
