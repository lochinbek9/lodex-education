Sarlavhaning pastida 30 piksel, paragrafning ustida 20 piksel oraliq bor. Orasi necha piksel? Mantiqan 50, aslida **30**. Bu xato emas, **margin birikishi** deb ataladi va u bilmagan odamning soatlab vaqtini oladi.

## Qo'shni elementlar

```html run height=190
<style>
  .a { margin: 0 0 30px; background: #bfdbfe; }
  .b { margin: 20px 0 0; background: #bbf7d0; }
</style>
<p class="a">Pastida 30px</p>
<p class="b">Ustida 20px</p>
<script>
  const [a, b] = document.querySelectorAll("p");
  console.log(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom); // 30
</script>
```

Vertikal yonma-yon turgan ikki `margin` **qo'shilmaydi**, kattasi qoladi.

Buning sababi bor. Hamma paragrafga `margin: 16px 0` berilsa, birikish bo'lmaganda orasi 32, eng ustidagi va ostidagi 16 bo'lardi. Birikish tufayli hamma joyda bir xil 16 chiqadi. CSS matnli hujjatlar uchun o'ylab topilgan, u yerda bu — ayni kerakli xulq.

Manfiy `margin` bo'lsa: ikkalasi manfiy bo'lsa eng manfiysi, biri musbat biri manfiy bo'lsa **yig'indisi** olinadi.

## Ota va birinchi bola

Ko'proq hayron qoldiradigan holat: bolaning ustki `margin` i **otadan tashqariga** chiqib ketadi:

```html run height=250
<style>
  .ota { background: #fde68a; margin-bottom: 20px; }
  .ota h3 { margin: 30px 0; }
  .ushla { padding: 1px 0; }
</style>
<div class="ota"><h3>Oraliq qutidan tashqarida</h3></div>
<div class="ota ushla"><h3>Oraliq ichkarida</h3></div>
```

Birinchisida sariq fon sarlavhaga yopishgan, 30 piksel esa undan tashqarida. Sababi: ota va bolaning ustki chegaralari orasida ularni ajratadigan **hech narsa yo'q**, shuning uchun ikkala `margin` tegib turibdi va birikadi. Bir piksel `padding` ularni ajratdi.

Pastki tomonda ham xuddi shunday, agar otaning balandligi aniq berilmagan bo'lsa.

## Bo'sh element

Ichi bo'sh, balandligi, `padding` va `border` i yo'q elementning o'z ustki va ostki `margin` i ham bir-biri bilan birikadi. Bo'sh `<p></p>` lar kutilganidek joy ochmaydi, bu ham ularni ishlatmaslikka yana bir sabab.

## Qachon birikmaydi

- **Gorizontal** `margin` lar hech qachon: chap va o'ng doim qo'shiladi.
- Ota **flex** yoki **grid** bo'lsa, uning bolalari orasida.
- `float`, `position: absolute` va `inline-block` elementlarda.
- Ota va bola orasida `border` yoki `padding` bo'lsa.
- Ota **alohida formatlash muhiti** yaratsa: `display: flow-root` yoki `overflow` `visible` dan boshqa bo'lsa.

## Yechimlar

**1. `display: flow-root`** — aynan shu ish uchun. Hech qanday qo'shimcha ta'siri yo'q:

```html run height=130
<style>
  .quti { display: flow-root; background: #fde68a; }
  .quti p { margin: 24px 0; }
</style>
<div class="quti"><p>Oraliq qutining ichida qoldi</p></div>
```

Eski kodda shu maqsadda `overflow: hidden` uchraydi. U ham ishlaydi, lekin chetga chiqqan soya va ochiladigan menyularni qirqib tashlaydi.

**2. `padding`** — ichki oraliq kerak bo'lsa, uni bolaning `margin` i bilan emas, otaning `padding` i bilan bering. Kartochkada to'g'ri yo'l shu.

**3. Bir yo'nalishli oraliq** — hamma elementga faqat bitta tomondan `margin` bering:

```css
.matn > * { margin-block: 0; }
.matn > * + * { margin-top: 1rem; }
```

Birinchi elementda oraliq yo'q, qolganlarida bir xil. Birikish haqida o'ylash ham kerak emas.

**4. `gap`** — flex yoki grid ota bo'lsa, oraliqni ota boshqaradi:

```html run height=150
<style>
  .ustun { display: grid; gap: 12px; }
  .ustun p { margin: 0; background: #ddd6fe; }
</style>
<div class="ustun"><p>Birinchi</p><p>Ikkinchi</p><p>Uchinchi</p></div>
```

`gap` faqat **orasiga** qo'yiladi, chetlarga emas va hech qachon birikmaydi. Zamonaviy interfeysda oraliqning katta qismi shunday beriladi.

## Kim oraliqqa javobgar?

Yaxshi odat: qayta ishlatiladigan element (tugma, kartochka) **o'ziga tashqi `margin` bermaydi**. Oraliqni uni joylashtirgan ota beradi. Aks holda tugma bir joyda yaxshi, boshqa joyda ortiqcha oraliq bilan turadi va har yerda bekor qilishga to'g'ri keladi.

## Tashxis

DevTools'da elementni tanlang: `margin` to'q sariq bo'yaladi. Agar to'q sariq hudud otaning chegarasidan chiqib tursa — bu birikish. Ota foniga `padding-top: 1px` qo'shib ko'ring: oraliq ichkariga sakrab kirsa, tashxis tasdiqlandi.

## Xulosa

- Vertikal `margin` lar qo'shilmaydi, kattasi qoladi.
- Birinchi bolaning `margin` i otadan chiqib ketishi mumkin.
- `flow-root`, `padding`, `gap` yoki bir yo'nalishli oraliq bilan boshqariladi.
- Flex va grid ichida birikish yo'q.

--- task
Uch joyni tuzating, HTML o'zgarmasin:

1. `.kartochka` ichidagi `h3` ning oralig'i qutidan chiqib ketyapti. Kartochkaga `display: flow-root` bering.
2. `.royxat` dagi bandlar orasi **aynan** `16px`, birinchisining ustida va oxirgisining ostida oraliq bo'lmasin. Yo'li sizga bog'liq: `gap` yoki `* + *`.
3. `.tugma` ning o'z tashqi oralig'i bo'lmasin, tepasidagi `20px` ni uning otasi `.pastki` `padding-top` bilan bersin.
--- page
height=360
--- starter
<style>
  .kartochka { background: #fde68a; }
  .kartochka h3 { margin: 24px 0; }

  .royxat { background: #e2e8f0; }
  .royxat p { margin: 10px 0; background: white; }

  .tugma { margin: 20px; }
</style>

<div class="kartochka"><h3>Patir</h3></div>
<div class="royxat"><p>Kunjutli</p><p>Sedanali</p><p>Oddiy</p></div>
<div class="pastki"><button class="tugma">Tanlash</button></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; };
const r = e => e.getBoundingClientRect(), k = q(".kartochka"), h = q(".kartochka h3");
teng(getComputedStyle(k).display, "flow-root", ".kartochka display");
teng([Math.round(r(h).top - r(k).top), Math.round(r(k).bottom - r(h).bottom)], [24, 24], "h3 ning kartochka ichidagi oralig'i (ust, ost)");
const l = q(".royxat"), p = [...l.querySelectorAll("p")];
teng(p.length, 3, "Bandlar soni");
teng([Math.round(r(p[1]).top - r(p[0]).bottom), Math.round(r(p[2]).top - r(p[1]).bottom)], [16, 16], "Bandlar orasi");
teng([Math.round(r(p[0]).top - r(l).top), Math.round(r(l).bottom - r(p[2]).bottom)], [0, 0], "Ro'yxat ichida ustki va ostki oraliq");
teng([getComputedStyle(p[0]).marginTop, getComputedStyle(p[2]).marginBottom], ["0px", "0px"], "Birinchi bandning ustki, oxirgisining ostki margin qiymati");
const t = getComputedStyle(q(".tugma"));
teng([t.marginTop, t.marginRight, t.marginBottom, t.marginLeft], ["0px", "0px", "0px", "0px"], ".tugma margin");
teng(getComputedStyle(q(".pastki")).paddingTop, "20px", ".pastki padding-top");
--- solution
<style>
  .kartochka { background: #fde68a; display: flow-root; }
  .kartochka h3 { margin: 24px 0; }

  .royxat { background: #e2e8f0; }
  .royxat p { margin: 0; background: white; }
  .royxat p + p { margin-top: 16px; }

  .tugma { margin: 0; }
  .pastki { padding-top: 20px; }
</style>

<div class="kartochka"><h3>Patir</h3></div>
<div class="royxat"><p>Kunjutli</p><p>Sedanali</p><p>Oddiy</p></div>
<div class="pastki"><button class="tugma">Tanlash</button></div>
--- hints
- Avval .royxat p ga margin: 0 bering, keyin p + p ga ustki oraliq.
- gap ishlatsangiz, .royxat ga display: grid ham kerak.
- Tugmada margin: 0 aniq yozilsin.
