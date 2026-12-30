Yozayotganingizda natija chiqarib boradigan qidiruvni deyarli har saytda ko'rgansiz. Internet tez bo'lsa, uni o'n satrda yozish mumkin. Sekin yoki uziladigan internetda esa o'sha o'n satr eski natijani yangisining ustiga chiqaradi, xatoni jim yutadi va har harfga so'rov yuboradi. Bu loyihada qidiruvni shu holatlarga ham chidaydigan qilib yozamiz.

## Holatlarni oldin yozib chiqing

Tarmoqqa bog'liq har bir oyna kamida besh holatda bo'ladi. Kod yozishdan oldin ularning har birida ekranda nima turishini belgilang:

| Holat | Ekranda | Unutilsa |
| --- | --- | --- |
| Boshlanmagan | Bo'sh maydon | — |
| Kutilmoqda | «Qidirilmoqda…» | Foydalanuvchi qotib qoldi deb o'ylaydi |
| Natija bor | Ro'yxat va soni | — |
| Natija yo'q | «Hech narsa topilmadi» | Bo'sh joy xatoga o'xshaydi |
| Xato | Sababi va «Qayta urinish» | Sahifani yangilashdan boshqa yo'l qolmaydi |

Bir vaqtda **faqat bittasi** bo'lishi mumkin. `yuklanmoqda`, `xatoBor`, `boshmi` degan uchta alohida bayroq ishlatsangiz, «ham yuklanmoqda, ham xato» degan ma'nosiz holat paydo bo'ladi. Bitta `holat` qiymati bunga yo'l qo'ymaydi.

## Har harfga so'rov yubormaslik

«Toshkent» so'zi — sakkiz harf, ya'ni sakkizta so'rov. Foydalanuvchi to'xtaganini kutamiz: har harfda taymer qaytadan boshlanadi ([dekoratorlar](/javascript/dekoratorlar) mavzusidagi debounce).

```js run
let taymer, sorovlar = 0;

function yozildi(matn) {
  clearTimeout(taymer);
  taymer = setTimeout(() => {
    sorovlar++;
    console.log(`So'rov: ${matn}`); // So'rov: Tosh
  }, 100);
}

for (const m of ["T", "To", "Tos", "Tosh"]) yozildi(m);
setTimeout(() => console.log(sorovlar), 200); // 1
```

200–300 ms odatda yetarli: bundan kami ko'p so'rov beradi, ortig'i sekin tuyuladi.

## Javoblar poygasi

So'rovlar yuborilgan tartibda qaytishi **shart emas**. Birinchi so'rov sekin serverga tushsa, u ikkinchisidan keyin keladi:

```js run
const kut = ms => new Promise(r => setTimeout(r, ms));
let ekran = "";

async function qidir(matn, ms) {
  await kut(ms);
  ekran = matn;
}

qidir("Bux", 80);
qidir("Buxoro", 20);
setTimeout(() => console.log(ekran), 120); // Bux — maydonda esa «Buxoro» turibdi
```

Xato kamdan-kam va faqat sekin tarmoqda chiqadi, shuning uchun uni o'z kompyuteringizda ko'rmasligingiz mumkin. Chora ikkita va ikkalasi birga ishlatiladi:

1. Yangi so'rovdan oldin eskisini `AbortController` bilan [bekor qilish](/javascript/fetch-bekor): tarmoq bo'shaydi.
2. Javob kelganda «bu hali ham **joriy** so'rovmi?» deb tekshirish: javob allaqachon yetib kelib, o'qilayotgan paytda bekor qilingan bo'lishi mumkin.

## Uch xil muvaffaqiyatsizlik

```js run
async function sina(manzil) {
  try {
    const r = await fetch(manzil);
    console.log(manzil, r.ok, r.status);
  } catch (e) {
    console.log(manzil, e.name);
  }
}

(async () => {
  await sina("/api/foydalanuvchilar"); // birinchisi muvaffaqiyatli
  await sina("/api/xato");
  await sina("/api/uzilgan");
})();
```

`fetch` 500 javobda xato **tashlamaydi**: `ok` ni o'zingiz tekshirasiz. Tarmoq uzilsa — `TypeError`. O'zimiz bekor qilganimiz esa `AbortError` bo'lib keladi va u **xato emas**: foydalanuvchiga ko'rsatilmaydi.

## Manzilni yig'ish

Qidiruv matnida `&`, `#` yoki bo'shliq bo'lishi mumkin. Satrlarni qo'shib emas, `URLSearchParams` bilan yig'ing:

```js run
console.log(`/api?shahar=${"A & B"}`); // /api?shahar=A & B — server faqat «A » ni ko'radi
console.log(`/api?${new URLSearchParams({ shahar: "A & B" })}`); // /api?shahar=A+%26+B
```

## Kesh

Foydalanuvchi «Buxoro» yozib, o'chirib, yana yozadi. Javobni `Map` da saqlasangiz, ikkinchi safar darhol chiqadi. Keshga faqat **muvaffaqiyatli** javobni qo'ying: xato saqlanib qolsa, «Qayta urinish» hech qachon yordam bermaydi. Uzoq ochiq turadigan sahifada hajmini ham cheklang.

## Ekran o'quvchi uchun

Natija soni yozilgan element `role="status"` bo'lsa, ekran o'quvchi o'zgarishni o'zi o'qib beradi, fokus esa maydonda qoladi.

## Kengaytirish

- natijalarni strelka tugmalari bilan tanlash: [klaviatura](/javascript/klaviatura);
- so'rovni manzil satriga yozish (`history.replaceState`), shunda natijani havola qilib yuborsa bo'ladi;
- topilgan harflarni ajratib ko'rsatish (`innerHTML` siz);
- pastga surilganda keyingi sahifani yuklash: [oyna o'lchami va aylantirish](/javascript/oyna-olchami).

--- task
Shahar bo'yicha qidiruvni yozing. Manzil: `/api/foydalanuvchilar?shahar=<matn>`, javob — `{ id, ism, shahar }` lar massivi. Mashq serverida Toshkent, Samarqand va Buxoro bor.

1. So'rov oxirgi harfdan **250 ms** keyin, chetlaridagi bo'shliqsiz yuborilsin.
2. `#holat` matni: `Qidirilmoqda…`, `2 ta topildi`, `Hech narsa topilmadi` yoki `Xato yuz berdi`. Kutish paytida, topilmaganda va xatoda `#natija` bo'sh bo'lsin.
3. `#natija` da har odam uchun `li`: `Aziza, Toshkent`. Matn xavfsiz chiqsin.
4. Yangi harf yozilishi bilan avvalgi so'rov `signal` orqali bekor qilinsin. Eskirgan javob yoki xato ekranga **hech qachon** chiqmasin.
5. `ok` bo'lmagan javob ham, tarmoq uzilishi ham xato. `#qayta` tugmasi faqat xatoda ko'rinsin (`hidden` xossasi) va o'sha so'rovni darhol takrorlasin.
6. Muvaffaqiyatli javob keshda qolsin: o'sha matn qayta yozilsa, so'rov yuborilmasin.
7. Maydon bo'shatilsa, holat ham, natija ham darhol tozalansin va so'rov ketmasin.
--- page
height=220
--- starter
<label>Shahar: <input id="q" type="search" autocomplete="off"></label>
<p><span id="holat" role="status"></span> <button id="qayta" hidden>Qayta urinish</button></p>
<ul id="natija"></ul>

<script>
  const q = document.getElementById("q");
  const holat = document.getElementById("holat");
  const natija = document.getElementById("natija");
  const qayta = document.getElementById("qayta");

  q.addEventListener("input", async () => {
    const r = await fetch("/api/foydalanuvchilar?shahar=" + q.value);
    const odamlar = await r.json();
    natija.innerHTML = odamlar.map(o => `<li>${o.ism}, ${o.shahar}</li>`).join("");
  });
</script>
--- checks
const el = s => document.getElementById(s), haqiqiy = globalThis.fetch;
const ekran = () => [el("holat").textContent.trim(), [...el("natija").children].map(x => x.textContent.trim()), el("qayta").hidden];
const yoz = m => { el("q").value = m; hodisa(el("q"), "input"); };
const odam = (ism, shahar) => ({ id: 1, ism, shahar });
let s = [];
globalThis.fetch = (url, o = {}) => new Promise((ok, no) => s.push({
  shahar: new URL(String(url?.url ?? url), "https://mashq.uz").searchParams.get("shahar"), signal: o.signal, no,
  ber: (x, status = 200) => ok(new Response(JSON.stringify(x), { status })),
}));
try {
  yoz("T"); yoz("To"); yoz(" Tosh & Co ");
  await kut(120); teng(s.length, 0, "250 ms o'tmasdan yuborilgan so'rovlar");
  await kut(220); teng(s.map(x => x.shahar), ["Tosh & Co"], "Yozish to'xtagandan keyin yuborilgan so'rovlar");
  teng(ekran(), ["Qidirilmoqda…", [], true], "Kutish paytida [#holat, #natija, qayta.hidden]");
  s[0].ber([odam("Aziza", "Toshkent"), odam("<b>Bobur</b>", "Toshkent")]); await kut(40);
  teng(ekran(), ["2 ta topildi", ["Aziza, Toshkent", "<b>Bobur</b>, Toshkent"], true], "Natija kelganda [#holat, #natija, qayta.hidden]");

  s = []; yoz("Bux"); await kut(320); tekshir(s[0]?.signal, "fetch ga signal bering");
  teng(ekran()[1], [], "Yangi qidiruvda eski natijalar");
  yoz("Buxoro"); teng(s[0].signal.aborted, true, "Yangi harf yozilganda avvalgi so'rov bekor qilinishi");
  await kut(320); s[1].ber([odam("Dilnoza", "Buxoro")]); await kut(40); s[0].ber([odam("Eski", "Eski")]); await kut(40);
  teng(ekran(), ["1 ta topildi", ["Dilnoza, Buxoro"], true], "Eskirgan javob kechikib kelgandan keyin");

  s = []; yoz("Xi"); await kut(320); yoz("Xiva"); await kut(320); s[0].no(new Error("eski xato")); await kut(40);
  teng(ekran()[0], "Qidirilmoqda…", "Eskirgan so'rov xato bergandan keyin #holat");
  s[1].ber([]); await kut(40); teng(ekran(), ["Hech narsa topilmadi", [], true], "Bo'sh javobda");

  s = []; yoz("Nukus"); await kut(320); s[0].ber({ xato: "nosoz" }, 500); await kut(40);
  teng(ekran(), ["Xato yuz berdi", [], false], "500 javobda [#holat, #natija, qayta.hidden]");
  el("qayta").click(); await kut(30); teng([s.length, s[1]?.shahar, ekran()], [2, "Nukus", ["Qidirilmoqda…", [], true]], "«Qayta urinish» bosilgach [so'rovlar, matn, ekran]");
  s[1].no(new TypeError("Failed to fetch")); await kut(40); teng(ekran(), ["Xato yuz berdi", [], false], "Tarmoq uzilganda");

  s = []; yoz("Buxoro"); await kut(320); teng([s.length, ekran()], [0, ["1 ta topildi", ["Dilnoza, Buxoro"], true]], "Keshdagi matn [so'rovlar, ekran]");
  yoz("Nukus"); await kut(320); teng(s.length, 1, "Avval xato bergan matn keshda qolmasin: so'rovlar soni");
  yoz("  "); teng(ekran(), ["", [], true], "Maydon bo'shatilganda"); teng(s[0].signal.aborted, true, "Maydon bo'shatilganda so'rov bekor qilinishi");
  s[0].ber([odam("Kech", "Nukus")]); await kut(320); teng([s.length, ekran()], [1, ["", [], true]], "Bo'sh maydonda kechikkan javobdan keyin [so'rovlar, ekran]");
  yoz("Navoiy"); await kut(50); yoz(""); await kut(320); teng(s.length, 1, "Yuborilmasidan o'chirilgan matn so'rovi");
} finally { globalThis.fetch = haqiqiy; }
--- solution
<label>Shahar: <input id="q" type="search" autocomplete="off"></label>
<p><span id="holat" role="status"></span> <button id="qayta" hidden>Qayta urinish</button></p>
<ul id="natija"></ul>

<script>
  const q = document.getElementById("q");
  const holat = document.getElementById("holat");
  const natija = document.getElementById("natija");
  const qayta = document.getElementById("qayta");
  const kesh = new Map();
  let taymer, joriy = null;

  function chiz(matn, odamlar = [], xato = false) {
    holat.textContent = matn;
    qayta.hidden = !xato;
    natija.replaceChildren(...odamlar.map(o => {
      const li = document.createElement("li");
      li.textContent = `${o.ism}, ${o.shahar}`;
      return li;
    }));
  }

  function korsat(odamlar) {
    chiz(odamlar.length ? `${odamlar.length} ta topildi` : "Hech narsa topilmadi", odamlar);
  }

  async function izla(shahar) {
    joriy?.abort();
    if (kesh.has(shahar)) {
      korsat(kesh.get(shahar));
      return;
    }
    const c = new AbortController();
    joriy = c;
    chiz("Qidirilmoqda…");
    try {
      const url = `/api/foydalanuvchilar?${new URLSearchParams({ shahar })}`;
      const r = await fetch(url, { signal: c.signal });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const odamlar = await r.json();
      if (c.signal.aborted) return;
      kesh.set(shahar, odamlar);
      korsat(odamlar);
    } catch {
      if (!c.signal.aborted) chiz("Xato yuz berdi", [], true);
    }
  }

  q.addEventListener("input", () => {
    clearTimeout(taymer);
    joriy?.abort();
    const shahar = q.value.trim();
    if (shahar) taymer = setTimeout(izla, 250, shahar);
    else chiz("");
  });

  qayta.addEventListener("click", () => izla(q.value.trim()));
</script>
--- hints
- Ekranga yozadigan bitta funksiya qiling: chiz(matn, odamlar, xato). Har holat uni o'z qiymatlari bilan chaqiradi.
- input ishlovchisida uchta ish: clearTimeout, avvalgi so'rovni abort qilish, keyin yangi taymer yoki tozalash.
- Har so'rov o'z controllerini mahalliy o'zgaruvchida saqlasin. Javob kelganda ham, xatoda ham avval c.signal.aborted ni tekshiring.
- r.ok yolg'on bo'lsa, o'zingiz throw qiling: shunda server xatosi va tarmoq uzilishi bitta catch ga tushadi. Keshga undan keyin yozing.
