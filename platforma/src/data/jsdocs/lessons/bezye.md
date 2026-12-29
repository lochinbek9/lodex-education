**Bezye egri chizig'i** bir nechta nazorat nuqtasi bilan silliq chiziq chizadi. Shriftlar, vektor grafika va CSS animatsiyalarining «qanday tezlikda» harakatlanishi shu bilan beriladi.

## Nuqtalar

- 2 nuqta — to'g'ri chiziq;
- 3 nuqta — parabola shaklidagi egri;
- 4 nuqta — S shaklini ham bera oladigan egri. Eng ko'p ishlatiladigani.

Chiziq **birinchi va oxirgi** nuqtadan o'tadi, oradagilar uni o'ziga «tortadi», lekin odatda ustidan o'tmaydi. Butun chiziq nuqtalarning qavariq qobig'i ichida qoladi.

## De Kastelyo usuli

Egri qanday hosil bo'lishini tushunishning eng oson yo'li. `t` 0 dan 1 gacha o'zgaradi, har `t` uchun:

1. Qo'shni nuqtalarni kesmalar bilan tutashtiramiz.
2. Har kesmada `t` ulushga to'g'ri keladigan nuqtani belgilaymiz.
3. Yangi nuqtalar bittaga kam. Ular bilan yana 1-qadam.
4. Bitta nuqta qolganda — bu egrining `t` dagi nuqtasi.

```js run
const oraliq = (a, b, t) => a + (b - a) * t;

function nuqta(nuqtalar, t) {
  if (nuqtalar.length === 1) return nuqtalar[0];
  const keyingi = nuqtalar.slice(1).map(([x, y], i) => [
    oraliq(nuqtalar[i][0], x, t),
    oraliq(nuqtalar[i][1], y, t),
  ]);
  return nuqta(keyingi, t);
}

console.log(nuqta([[0, 0], [50, 100], [100, 0]], 0.5)); // [ 50, 50 ]
```

Slayderni surib ko'ring, oradagi kesmalar qanday harakatlanishini ko'rasiz:

```html run height=230
<canvas id="c" width="300" height="170" style="background:#f8fafc"></canvas>
<br><input type="range" id="s" min="0" max="1" step="0.01" value="0.4" style="width:300px">
<script>
  const P = [[20, 150], [60, 20], [230, 20], [280, 150]];
  const k = c.getContext("2d");
  const chiz = (n, rang, eni) => {
    k.beginPath();
    n.forEach(([x, y]) => k.lineTo(x, y));
    k.strokeStyle = rang;
    k.lineWidth = eni;
    k.stroke();
  };
  const qadam = (n, t) => n.slice(1).map(([x, y], i) => [n[i][0] + (x - n[i][0]) * t, n[i][1] + (y - n[i][1]) * t]);
  const oxirgi = (n, t) => (n.length === 1 ? n[0] : oxirgi(qadam(n, t), t));

  s.oninput = () => {
    const t = Number(s.value);
    k.clearRect(0, 0, 300, 170);
    for (let n = P; n.length > 1; n = qadam(n, t)) chiz(n, "#94a3b8", 1);
    const yol = [];
    for (let i = 0; i <= t + 1e-9; i += 0.01) yol.push(oxirgi(P, i));
    chiz(yol, "#dc2626", 3);
  };
  s.oninput();
  console.log(oxirgi(P, 1).map(Math.round)); // [ 280, 150 ]
</script>
```

## Formula

Yuqoridagi qadamlarni qisqartirsak:

- 2 nuqta: `P = (1−t)P₁ + tP₂`
- 3 nuqta: `P = (1−t)²P₁ + 2(1−t)tP₂ + t²P₃`
- 4 nuqta: `P = (1−t)³P₁ + 3(1−t)²tP₂ + 3(1−t)t²P₃ + t³P₄`

`x` va `y` alohida hisoblanadi.

## Animatsiyada

CSS'dagi `cubic-bezier(x₂, y₂, x₃, y₃)` — aynan shu: birinchi nuqta doim `(0, 0)`, oxirgisi `(1, 1)`. Gorizontal o'q — **vaqt**, vertikal — animatsiyaning qancha qismi bajarilgani. Tik joyda harakat tez, yotiq joyda sekin. Vaqt orqaga ketmasligi uchun `x` lar 0–1 oralig'ida bo'lishi shart, `y` esa chegaradan chiqishi mumkin: element maqsaddan sal o'tib, qaytadi.

SVG'da ham bor: `<path d="M20 150 C60 20 230 20 280 150">`, canvas'da — `bezierCurveTo`.

## Xulosa

- Chekka nuqtalar — chiziq boshi va oxiri, o'rtadagilar shaklni beradi.
- De Kastelyo — takroriy «ulushdagi nuqta».
- `cubic-bezier` da x — vaqt, y — bajarilgan qism.

--- task
`egri(nuqtalar, t)` istalgan sondagi `[x, y]` nuqtalar uchun egrining `t` dagi nuqtasini qaytarsin. `kubik(x1, y1, x2, y2)` esa CSS'dagi `cubic-bezier` funksiyasini qaytarsin: vaqt ulushi `x` (0–1) → bajarilgan qism `y`. Buning uchun avval egrining `x` i berilgan songa teng bo'ladigan `t` ni toping (`x(t)` faqat o'sadi, oraliqni teng ikkiga bo'lib qidiring), aniqlik `0.0001` dan yaxshi bo'lsin. `0` va `1` da natija aniq `0` va `1`.
--- starter
function egri(nuqtalar, t) {

}

function kubik(x1, y1, x2, y2) {

}

console.log(egri([[0, 0], [50, 100], [100, 0]], 0.5));
console.log(kubik(0.25, 0.1, 0.25, 1)?.(0.5).toFixed(3));
--- checks
const yaqin = (a, b, nima, e = 1e-4) => tekshir(typeof a === "number" && Math.abs(a - b) < e, `${nima}: ${b} atrofida kutilgan edi, ${a} chiqdi`);
const P = [[0, 0], [50, 100], [100, 0]];
teng([egri(P, 0), egri(P, 0.5), egri(P, 1)], [[0, 0], [50, 50], [100, 0]], "Uch nuqtali egri, t = 0, 0.5, 1");
teng(egri([[0, 0], [10, 20]], 0.25), [2.5, 5], "Ikki nuqta");
const [x, y] = egri([[0, 0], [0, 1], [1, 1], [1, 0]], 0.25); yaqin(x, 0.15625, "To'rt nuqta, x"); yaqin(y, 0.5625, "To'rt nuqta, y");
const ease = kubik(0.25, 0.1, 0.25, 1);
yaqin(ease(0.5), 0.8024, "ease(0.5)"); yaqin(ease(0.2), 0.2952, "ease(0.2)");
teng([ease(0), ease(1)], [0, 1], "Chekka qiymatlar");
const chiziqli = kubik(0, 0, 1, 1); yaqin(chiziqli(0.3), 0.3, "To'g'ri chiziq (0, 0, 1, 1), 0.3");
yaqin(kubik(0.42, 0, 0.58, 1)(0.5), 0.5, "ease-in-out(0.5)");
tekshir(kubik(0.3, 1.8, 0.6, 1)(0.5) > 1, "y chegaradan oshadigan egrida natija 1 dan katta bo'lishi kerak");
--- solution
function egri(nuqtalar, t) {
  if (nuqtalar.length === 1) return nuqtalar[0];
  const keyingi = nuqtalar.slice(1).map(([x, y], i) => {
    const [x0, y0] = nuqtalar[i];
    return [x0 + (x - x0) * t, y0 + (y - y0) * t];
  });
  return egri(keyingi, t);
}

function kubik(x1, y1, x2, y2) {
  const nuqtalar = [[0, 0], [x1, y1], [x2, y2], [1, 1]];
  return x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let past = 0, yuqori = 1;
    for (let i = 0; i < 30; i++) {
      const orta = (past + yuqori) / 2;
      if (egri(nuqtalar, orta)[0] < x) past = orta;
      else yuqori = orta;
    }
    return egri(nuqtalar, (past + yuqori) / 2)[1];
  };
}

console.log(egri([[0, 0], [50, 100], [100, 0]], 0.5));
console.log(kubik(0.25, 0.1, 0.25, 1)?.(0.5).toFixed(3));
--- expected
[ 50, 50 ]
0.802
--- hints
- egri rekursiv: qo'shni juftlar orasidagi t ulushli nuqtalardan yangi massiv yasab, o'zini chaqiring.
- kubik ichida nuqtalar: [0, 0], [x1, y1], [x2, y2], [1, 1].
- Ikkiga bo'lish: o'rtadagi t da x kichik bo'lsa pastki chegarani, aks holda yuqorisini suring. 30 qadam yetadi.
