Elementning eni, bo'yi va ichidagi aylantirilgan masofani o'qiydigan bir guruh xossalar bor. Ular o'xshash, shuning uchun har biri nimani o'lchashini rasm qilib eslab qolish kerak.

## Namuna

```html run height=230
<style>
  #q { width: 200px; height: 100px; padding: 15px; border: 10px solid #93c5fd; overflow: auto; }
</style>
<div id="q">Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn. Uzun matn.</div>
<script>
  const q = document.getElementById("q");
  console.log(q.offsetWidth, q.offsetHeight); // 250 150
  console.log(q.clientHeight, q.clientTop); // 130 10
  console.log(q.scrollHeight > q.clientHeight, q.scrollTop); // true 0
</script>
```

| Xossa | Nimani o'lchaydi | Namunada |
| --- | --- | --- |
| `offsetWidth`, `offsetHeight` | Hoshiya bilan **to'liq** o'lcham | 200 + 2·15 + 2·10 = 250 |
| `clientWidth`, `clientHeight` | Hoshiyasiz, `padding` bilan, aylantirish chizig'isiz | 100 + 2·15 = 130 |
| `clientLeft`, `clientTop` | Hoshiya qalinligi | 10 |
| `scrollWidth`, `scrollHeight` | Ko'rinmay turgan qismi bilan **butun mazmun** | |
| `scrollLeft`, `scrollTop` | Qancha aylantirilgan | 0 |

Hammasi son (pikselda, yaxlitlangan), `scrollTop` va `scrollLeft` dan boshqasi faqat o'qiladi.

## offsetParent

`offsetLeft` va `offsetTop` — elementning **offsetParent** ga nisbatan o'rni. Bu eng yaqin joylashtirilgan (`position` i `static` emas) ota, bo'lmasa `td`, `table` yoki `body`.

```html run height=80
<div style="position: relative" id="ota">
  <b id="b" style="position: absolute; left: 40px; top: 25px">nuqta</b>
</div>
<script>
  const b = document.getElementById("b");
  console.log(b.offsetParent.id, b.offsetLeft, b.offsetTop); // ota 40 25
</script>
```

## Yashirinligini bilish

`display: none` elementda (yoki u sahifada bo'lmasa) hamma o'lcham **0**, `offsetParent` esa `null`. Bo'sh `<div>` ham 0 balandlikda, shuning uchun aniqroq tekshiruv — `el.checkVisibility()`.

## Aylantirish

`scrollTop` ni o'zgartirsangiz, mazmun suriladi:

```html run height=170
<div id="chat" style="height: 90px; overflow: auto; border: 1px solid #ccc"></div>
<button id="tugma">Xabar qo'shish</button>
<script>
  const chat = document.getElementById("chat");
  let n = 0;
  const qosh = () => { chat.insertAdjacentHTML("beforeend", `<div>${++n}-xabar</div>`); chat.scrollTop = chat.scrollHeight; };
  for (let i = 0; i < 6; i++) qosh();
  document.getElementById("tugma").onclick = qosh;
  const pastgacha = chat.scrollHeight - chat.scrollTop - chat.clientHeight;
  console.log(pastgacha < 1); // true
</script>
```

Pastgacha qolgan masofa: `scrollHeight - scrollTop - clientHeight`. Uni `=== 0` bilan emas, `< 1` bilan solishtiring: `scrollTop` kasr bo'lishi mumkin.

## Nega CSS'dan o'qimaymiz?

`getComputedStyle(el).width` ham o'lcham beradi, lekin:

- natijasi `box-sizing` ga bog'liq va satr (`"200px"`);
- `inline` elementda `auto` qaytaradi;
- aylantirish chizig'ini turli brauzer turlicha hisobga oladi.

Hisob-kitob uchun shu mavzudagi xossalarni ishlating.

## Tezlik haqida

Bu xossalarni o'qish brauzerni joylashuvni **darhol hisoblashga** majbur qiladi. Siklda «yoz — o'qi — yoz — o'qi» qilinsa, sahifa sekinlashadi. Avval hammasini o'qing, keyin hammasini yozing.

## Xulosa

- `offset*` — hoshiya bilan, `client*` — ichki qismi, `scroll*` — butun mazmun.
- `scrollTop` ni yozish mumkin.
- Pastga yetganini `scrollHeight - scrollTop - clientHeight < 1` bilan biling.

--- task
«Davomini o'qish» tugmasini yozing. `sozla(blok)` har `.blok` uchun: ichidagi `.matn` ga **sig'magan** bo'lsa (balandligi 60px bilan cheklangan), `.tugma` ko'rinsin, sig'gan bo'lsa yashirin tursin. Tugma bosilganda matn **butun balandligigacha** ochilsin (`style.height` aniq pikselda) va yozuvi `Yig'ish` bo'lsin; yana bosilganda 60px ga qaytib, yozuvi `Davomini o'qish` bo'lsin.
--- page
height=300
--- starter
<style>
  .blok { width: 260px; margin-bottom: 14px; }
  .matn { height: 60px; overflow: hidden; transition: height .1s; }
</style>
<div class="blok"><div class="matn">Qisqa matn.</div><button class="tugma" hidden>Davomini o'qish</button></div>
<div class="blok"><div class="matn">Uzun matn: brauzer elementning ko'rinmay turgan qismini ham biladi. Shu tufayli tugma faqat kerak bo'lgan joyda ko'rsatiladi. Matn uzunligini sanash shart emas, chunki eni va shrifti har qurilmada boshqacha.</div><button class="tugma" hidden>Davomini o'qish</button></div>

<script>
  function sozla(blok) {

  }

  document.querySelectorAll(".blok").forEach(sozla);
</script>
--- checks
const [a, b] = document.querySelectorAll(".blok");
const T = x => x.querySelector(".tugma"), M = x => x.querySelector(".matn");
teng([T(a).hidden, T(b).hidden], [true, false], "Tugma yashirinmi: [qisqa matn, uzun matn]");
const butun = M(b).scrollHeight;
T(b).click();
teng(M(b).style.height, `${butun}px`, "Ochilgandagi style.height");
teng(T(b).textContent.trim(), "Yig'ish", "Ochilgandagi tugma yozuvi");
await kut(200);
teng(M(b).clientHeight, butun, "Ochilgandagi haqiqiy balandlik");
T(b).click();
await kut(200);
teng([M(b).clientHeight, T(b).textContent.trim()], [60, "Davomini o'qish"], "Yig'ilgandan keyin");
T(b).click();
teng(M(b).style.height, `${butun}px`, "Uchinchi bosishda yana ochilishi");
--- solution
<style>
  .blok { width: 260px; margin-bottom: 14px; }
  .matn { height: 60px; overflow: hidden; transition: height .1s; }
</style>
<div class="blok"><div class="matn">Qisqa matn.</div><button class="tugma" hidden>Davomini o'qish</button></div>
<div class="blok"><div class="matn">Uzun matn: brauzer elementning ko'rinmay turgan qismini ham biladi. Shu tufayli tugma faqat kerak bo'lgan joyda ko'rsatiladi. Matn uzunligini sanash shart emas, chunki eni va shrifti har qurilmada boshqacha.</div><button class="tugma" hidden>Davomini o'qish</button></div>

<script>
  function sozla(blok) {
    const matn = blok.querySelector(".matn");
    const tugma = blok.querySelector(".tugma");
    let ochiq = false;

    tugma.hidden = matn.scrollHeight <= matn.clientHeight;

    tugma.onclick = () => {
      ochiq = !ochiq;
      matn.style.height = ochiq ? `${matn.scrollHeight}px` : "60px";
      tugma.textContent = ochiq ? "Yig'ish" : "Davomini o'qish";
    };
  }

  document.querySelectorAll(".blok").forEach(sozla);
</script>
--- hints
- Sig'magan matnda scrollHeight clientHeight dan katta bo'ladi.
- Ochilganda balandlik: matn.scrollHeight + "px". Birlikni unutmang.
- Holatni alohida o'zgaruvchida saqlang: ochiq = !ochiq.
