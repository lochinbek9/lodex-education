Menyu ochildi, lekin rasm uning ustida. `z-index: 10` yozdingiz, bo'lmadi. `9999` yozdingiz, baribir bo'lmadi. Muammo sonda emas: ikki element **turli guruhlarda** turibdi. Shu guruhni tushunsangiz, bunday xato bir daqiqada topiladi.

## Sukut bo'yicha tartib

Elementlar ustma-ust tushsa, qaysi biri yuqorida? `z-index` bo'lmasa:

1. oddiy oqimdagi elementlar — pastda;
2. `position` li elementlar (`static` dan boshqa) — ular **ustida**;
3. bir xil darajadagilardan HTML'da **keyin** yozilgani ustida.

```html run height=150
<style>
  div { width: 130px; height: 60px; padding: 6px; }
  .a { background: #93c5fd; position: relative; }
  .b { background: #fca5a5; margin: -40px 0 0 60px; }
</style>
<div class="a">position: relative</div>
<div class="b">keyin yozilgan, lekin ostida</div>
```

Qizil quti keyin yozilgan, ammo ko'k quti `position` li bo'lgani uchun ustida.

## z-index

Son qancha katta bo'lsa, shuncha yuqori. Manfiy ham bo'ladi.

```html run height=190
<style>
  .q { position: absolute; width: 120px; height: 80px; padding: 6px; }
  .bir { left: 20px; top: 20px; background: #93c5fd; z-index: 3; }
  .ikki { left: 80px; top: 50px; background: #fca5a5; z-index: 2; }
  .uch { left: 140px; top: 80px; background: #86efac; z-index: 1; }
</style>
<div class="q bir">z-index: 3</div>
<div class="q ikki">z-index: 2</div>
<div class="q uch">z-index: 1</div>
```

`z-index` **oddiy** (`static`) elementga ta'sir qilmaydi. Avval `position: relative` bering. Istisno — flex va grid bolalari: ularda `position` siz ham ishlaydi.

## Qatlam konteksti

Eng muhim qism. Ba'zi elementlar **alohida guruh** — *stacking context* yaratadi. Guruh ichidagi `z-index` lar faqat **o'zaro** solishtiriladi, tashqariga esa butun guruh **bitta varaq** bo'lib chiqadi.

```html run height=190
<style>
  .guruh { position: relative; width: 220px; height: 70px; padding: 6px; }
  .past { z-index: 1; background: #dbeafe; }
  .yuqori { z-index: 2; background: #fecaca; margin-top: -20px; }
  .menyu { position: absolute; left: 100px; top: 30px; z-index: 9999; background: #2563eb; color: white; padding: 12px; }
</style>
<div class="guruh past">z-index: 1
  <div class="menyu">z-index: 9999</div>
</div>
<div class="guruh yuqori">z-index: 2</div>
```

9999 yutqazdi. Uni **papka ichidagi varaq** deb tasavvur qiling: birinchi papka ikkinchisining ostida turibdi, ichidagi varaq qanchalik tepada bo'lmasin, papkasi bilan birga pastda.

Yechim sonni oshirish emas: **papkalarning** tartibini o'zgartirish (`.past` ga 3) yoki menyuni papkadan chiqarish.

## Kontekstni nima yaratadi

| Xossa | Qachon |
| --- | --- |
| `position` va `z-index` | `z-index` `auto` dan boshqa bo'lsa |
| `position: fixed`, `sticky` | Doim |
| `opacity` | 1 dan kichik bo'lsa |
| `transform`, `filter`, `backdrop-filter` | `none` dan boshqa bo'lsa |
| `will-change: transform` | Doim |
| `isolation: isolate` | Doim, aynan shu maqsadda |

Shuning uchun kutilmagan holat chiqadi: kartochkaga `:hover` da `opacity: 0.95` qo'shildi va ichidagi ochiladigan menyu qo'shni kartochka ostiga tushib qoldi. `z-index` ga hech kim tegmagan edi.

## isolation: isolate

Qayta ishlatiladigan element o'z ichidagi `z-index` larni tashqariga chiqarmasligi uchun:

```html run height=150
<style>
  .kartochka { isolation: isolate; position: relative; width: 240px; padding: 20px; }
  .kartochka::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #bfdbfe, #ddd6fe); border-radius: 12px; }
</style>
<div class="kartochka">Bezak matn ostida, lekin kartochka ichida qoldi</div>
```

`z-index: -1` li bezak `isolate` bo'lmasa, sahifa fonining ostiga tushib, ko'rinmay qolishi mumkin edi. `isolate` ning boshqa hech qanday ta'siri yo'q.

## Sonlarni tartibga solish

`9999`, `99999` poygasi o'rniga butun loyihaga bitta ro'yxat:

```css
:root {
  --qatlam-menyu: 10;
  --qatlam-ochiluvchi: 20;
  --qatlam-oyna: 30;
  --qatlam-xabar: 40;
}
.menyu { z-index: var(--qatlam-menyu); }
```

Oralig'i bilan yozilgani keyin yangi qatlam qo'shishga joy qoldiradi. Kartochka ichida esa 1, 2, 3 va `isolation: isolate` yetadi.

## Brauzerning eng yuqori qatlami

`dialog.showModal()` bilan ochilgan oyna va `popover` **top layer** ga chiqadi: u hamma `z-index` lardan yuqori, hech qanday kontekst unga to'sqinlik qilmaydi. Ota `overflow: hidden` ham uni qirqmaydi. Modal va ochiluvchi menyu yasayotganda avval shularni sinab ko'ring: qatlam muammosi umuman bo'lmaydi.

```html run height=170
<button popovertarget="m">Menyuni ochish</button>
<div id="m" popover>
  <p>Hech qanday z-index yozilmagan.</p>
</div>
```

## Tashxis tartibi

Element ostida qolib ketdi. Ketma-ket tekshiring:

1. Unda `position` bormi?
2. Uning va ustidagi elementning **otalari** bo'ylab yuqoriga yuring: qaysi biri kontekst yaratgan?
3. Umumiy otaga yetgach, ikki **shoxni** solishtiring. Muammo doim shu yerda: `z-index` ni shu shox boshiga bering.
4. Yo'qolib qolgan bo'lsa-chi? Balki qatlam emas, otaning `overflow: hidden` i qirqqandir. Bu [boshqa mavzu](/html-css/toshib-chiqish).

## Xulosa

- `z-index` faqat `position` li (yoki flex, grid ichidagi) elementda.
- Kontekst — papka: ichidagi son tashqariga chiqmaydi.
- `opacity`, `transform`, `filter` ham kontekst yaratadi.
- `isolation: isolate` ichki qatlamlarni qamaydi, `<dialog>` va `popover` hammasidan yuqori.

--- task
Ochilgan `.menyu` pastdagi `.banner` ostida qolib ketdi. `9999` yordam bermayapti.

1. Menyu banner **ustida** ko'rinsin. `.menyu` ning `z-index` ini `10` ga tushiring va to'g'ri joydagi qiymatni o'zgartiring.
2. `.banner` ning `position` va `z-index: 2` qiymatlari o'zgarmasin.
3. `.kartochka` ichidagi `z-index: -1` li bezak sahifa ostiga tushib ketgan. Kartochkani `isolation` bilan ajrating, bezak ko'rinsin.
--- page
height=300
--- starter
<style>
  .bosh { position: relative; z-index: 1; background: #e2e8f0; padding: 10px; }
  .menyu { position: absolute; left: 10px; top: 36px; z-index: 9999; background: white; border: 1px solid #64748b; padding: 10px 30px; }
  .banner { position: relative; z-index: 2; background: #1d4ed8; color: white; height: 90px; }

  .ota { background: white; padding: 10px 0; }
  .kartochka { position: relative; padding: 16px; }
  .kartochka::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #fde68a; }
</style>

<div class="bosh">Kurslar
  <div class="menyu">HTML<br>CSS<br>JavaScript</div>
</div>
<div class="banner"></div>
<div class="ota"><div class="kartochka">Bezakli kartochka</div></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s));
teng([g(".banner").position, g(".banner").zIndex], ["relative", "2"], ".banner position va z-index");
teng(g(".menyu").position, "absolute", ".menyu position");
const m = q(".menyu").getBoundingClientRect(), b = q(".banner").getBoundingClientRect();
tekshir(m.bottom > b.top + 10, "Menyu va banner ustma-ust tushib tursin: joylarini o'zgartirmang");
const e = document.elementFromPoint(m.left + 15, m.bottom - 8);
tekshir(e && e.closest(".menyu"), "Menyu hali banner ostida: qaysi ota qatlam konteksti yaratgan?");
teng(g(".menyu").zIndex, "10", ".menyu z-index");
teng(g(".kartochka").isolation, "isolate", ".kartochka isolation");
teng(getComputedStyle(q(".kartochka"), "::before").zIndex, "-1", "Bezak z-index");
--- solution
<style>
  .bosh { position: relative; z-index: 3; background: #e2e8f0; padding: 10px; }
  .menyu { position: absolute; left: 10px; top: 36px; z-index: 10; background: white; border: 1px solid #64748b; padding: 10px 30px; }
  .banner { position: relative; z-index: 2; background: #1d4ed8; color: white; height: 90px; }

  .ota { background: white; padding: 10px 0; }
  .kartochka { position: relative; isolation: isolate; padding: 16px; }
  .kartochka::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #fde68a; }
</style>

<div class="bosh">Kurslar
  <div class="menyu">HTML<br>CSS<br>JavaScript</div>
</div>
<div class="banner"></div>
<div class="ota"><div class="kartochka">Bezakli kartochka</div></div>
--- hints
- .menyu .bosh ichida, .bosh ning z-index i esa 1. Banner 2.
- Ikki papkani solishtiring: .bosh va .banner. Birinchisi kattaroq bo'lsin.
- .kartochka ga isolation: isolate qo'shing.
