**MutationObserver** DOM'dagi o'zgarishlarni kuzatadi: element qo'shildi, atribut o'zgardi, matn almashdi. O'z kodingizdagi o'zgarishni siz shundoq ham bilasiz, bu vosita **boshqa birov** o'zgartiradigan joy uchun: begona kutubxona, foydalanuvchi tahrirlaydigan maydon, reklama vidjeti.

## Ishlatish

```html run height=60
<ul id="r"></ul>
<script>
  const kuzatuvchi = new MutationObserver(yozuvlar => {
    console.log("yozuvlar:", yozuvlar.length); // yozuvlar: 2
    console.log(yozuvlar[0].type, yozuvlar[0].addedNodes[0].textContent); // childList A
  });
  const r = document.getElementById("r");
  kuzatuvchi.observe(r, { childList: true });
  r.insertAdjacentHTML("beforeend", "<li>A</li>");
  r.insertAdjacentHTML("beforeend", "<li>B</li>");
</script>
```

Funksiya har o'zgarishda alohida emas, joriy kod tugagach **bir marta**, hamma yozuvlar bilan chaqiriladi. U mikrovazifa sifatida ishlaydi, ya'ni ekran chizilishidan oldin.

## Nimani kuzatish

| Sozlama | Nimani |
| --- | --- |
| `childList` | Bevosita bolalar qo'shilishi va o'chishi |
| `subtree` | Hamma avlodlar ham |
| `attributes` | Atributlar |
| `attributeFilter` | Faqat shu atributlar: `["class"]` |
| `characterData` | Matn tuguni mazmuni |
| `attributeOldValue`, `characterDataOldValue` | Eski qiymat ham kelsin |

`childList`, `attributes`, `characterData` dan kamida bittasi kerak.

Yozuvdagi asosiy xossalar: `type`, `target`, `addedNodes`, `removedNodes`, `attributeName`, `oldValue`.

```html run height=60
<div id="d" class="yopiq">Panel</div>
<script>
  const d = document.getElementById("d");
  new MutationObserver(([y]) => {
    console.log(y.attributeName, y.oldValue, "→", d.className); // class yopiq → ochiq
  }).observe(d, { attributeFilter: ["class"], attributeOldValue: true });
  d.className = "ochiq";
</script>
```

## Amaliy misol

Sahifaga keyin qo'shiladigan kod parchalarini avtomatik bezash. Qo'shilgan tugun matn bo'lishi ham, kerakli element uning **ichida** bo'lishi ham mumkin:

```html run height=100
<div id="maqola"></div>
<style>.bezak { background: #1e293b; color: #7dd3fc; padding: 8px; }</style>
<script>
  const beza = pre => { pre.classList.add("bezak"); console.log("bezaldi:", pre.textContent); }; // bezaldi: let a = 1;
  new MutationObserver(yozuvlar => {
    for (const { addedNodes } of yozuvlar) {
      for (const tugun of addedNodes) {
        if (!(tugun instanceof Element)) continue;
        if (tugun.matches("pre")) beza(tugun);
        tugun.querySelectorAll("pre").forEach(beza);
      }
    }
  }).observe(document.getElementById("maqola"), { childList: true, subtree: true });

  document.getElementById("maqola").innerHTML = "Matn <section><pre>let a = 1;</pre></section>";
</script>
```

## Cheksiz aylanish xavfi

Funksiya ichida kuzatilayotgan narsani o'zgartirsangiz, bu yangi yozuv beradi va u yana chaqiriladi. Yuqoridagi misol xavfsiz: `class` kuzatilmayapti. Aks holda o'zgarish haqiqatan kerakligini tekshiring yoki vaqtincha to'xtating.

## To'xtatish

`disconnect()` kuzatuvni tugatadi. Hali yetkazilmagan yozuvlar yo'qoladi, ular kerak bo'lsa oldin `takeRecords()` bilan oling.

Kuzatilayotgan element sahifadan olib tashlanib, unga havola qolmasa, kuzatuvchi ham xotiradan o'chadi.

## Yaqin qarindoshlari

- `ResizeObserver` — element **o'lchami** o'zgardi;
- `IntersectionObserver` — element **ko'rindi** yoki yashirindi.

## Xulosa

- `new MutationObserver(funksiya).observe(element, sozlama)`.
- O'zgarishlar to'planib, bir marta keladi.
- Kuzatilayotgan narsani funksiya ichida o'zgartirishda ehtiyot bo'ling.

--- task
Begona vidjet `#vidjet` ichiga xohlagan paytda element qo'shadi. Uni tartibga soling: qo'shilgan har qanday chuqurlikdagi `.reklama` o'chirilsin, `target` i yo'q `a[href]` ga `target="_blank"` va `rel="noopener"` qo'yilsin. Kuzatuv boshlangunga qadar bor elementlar ham qamralsin. `soni` — o'chirilgan reklamalar soni. `toxtat()` chaqirilgandan keyin hech narsa o'zgartirilmasin, lekin undan **oldin** qo'shilganlari tozalansin.
--- page
height=150
--- starter
<div id="vidjet">
  <p class="reklama">Eski reklama</p>
  <p><a href="https://misol.uz">Havola</a></p>
</div>

<script>
  const vidjet = document.getElementById("vidjet");
  let soni = 0;

  function toxtat() {

  }
</script>
--- checks
const v = document.getElementById("vidjet"), R = () => v.querySelectorAll(".reklama").length;
await kut(20);
teng([R(), soni, v.querySelector("a").target], [0, 1, "_blank"], "Oldindan bor elementlar: [reklamalar, soni, havola target]");
v.insertAdjacentHTML("beforeend", '<section>Matn <div><p class="reklama">1</p><a id="a1" href="/x">x</a></div></section><p class="reklama">2</p><a id="a2" href="/y" target="_self">y</a>');
await kut(20);
teng([R(), soni], [0, 3], "Ichma-ich qo'shilgan reklamalar: [qolgani, soni]");
const q = id => document.getElementById(id);
teng([q("a1").target, q("a1").rel, q("a2").target], ["_blank", "noopener", "_self"], "Havolalar: [yangi target, rel, o'z target i bori]");
v.append("oddiy matn"); await kut(20);
v.insertAdjacentHTML("beforeend", '<div class="reklama">tashqi <b class="reklama">ichki</b></div>');
toxtat();
await kut(20);
teng(R(), 0, "toxtat() dan oldin qo'shilgan reklama");
v.insertAdjacentHTML("beforeend", '<p class="reklama">keyin</p>');
await kut(20);
teng(R(), 1, "toxtat() dan keyin qo'shilgan reklama qolsin");
--- solution
<div id="vidjet">
  <p class="reklama">Eski reklama</p>
  <p><a href="https://misol.uz">Havola</a></p>
</div>

<script>
  const vidjet = document.getElementById("vidjet");
  let soni = 0;

  function tozala() {
    for (const el of vidjet.querySelectorAll(".reklama")) {
      if (!el.isConnected) continue; // otasi bilan birga o'chgan
      el.remove();
      soni++;
    }
    for (const a of vidjet.querySelectorAll("a[href]:not([target])")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }

  const kuzatuvchi = new MutationObserver(tozala);
  kuzatuvchi.observe(vidjet, { childList: true, subtree: true });
  tozala();

  function toxtat() {
    if (kuzatuvchi.takeRecords().length) tozala();
    kuzatuvchi.disconnect();
  }
</script>
--- hints
- Tozalash funksiyasini alohida yozing, uni boshida bir marta o'zingiz chaqiring.
- Kichik vidjetda qo'shilgan tugunlarni saralash shart emas: funksiyada butun #vidjet ni qidirish yetadi. Tozalangan narsa ikkinchi marta topilmaydi, shuning uchun cheksiz aylanmaydi.
- takeRecords() hali yetkazilmagan yozuvlarni beradi: toxtat() da disconnect dan oldin tekshiring.
