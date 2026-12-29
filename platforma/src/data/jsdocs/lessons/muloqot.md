Brauzer foydalanuvchi bilan eng oddiy muloqot uchun uchta tayyor funksiya beradi: `alert`, `prompt` va `confirm`. Ular o'quv misollari va tezkor sinovlar uchun qulay.

Bu mavzudagi oynalar haqiqiy brauzer dialogini ochadi. Ayrim brauzerlar ularni ichki oynada bloklaydi. Unday holda misolni konsolda (`F12`) sinab ko'ring.

## alert

Xabar ko'rsatadi va foydalanuvchi «OK» ni bosguncha kutadi:

```js page
alert("Salom!");
console.log("Dialog yopilgandan keyin shu satr bajarildi");
```

Xabar chiqqan kichik oyna **modal oyna** deyiladi. «Modal» so'zi u yopilmaguncha sahifaning boshqa joyini bosib bo'lmasligini bildiradi. Kod ham shu paytda to'xtab turadi.

## prompt

Matn kiritish maydoni bor oyna ochadi:

```text
natija = prompt(sarlavha, [boshlang'ich qiymat]);
```

Kvadrat qavs ikkinchi parametr majburiy emasligini bildiradi. Uch xil natija bo'lishi mumkin:

| Foydalanuvchi | Natija |
| --- | --- |
| Matn yozib, OK bosdi | Yozilgan matn (`string`) |
| Hech narsa yozmay, OK bosdi | Bo'sh satr `""` |
| Bekor qildi yoki `Esc` bosdi | `null` |

```js page
const shahar = prompt("Qaysi shaharda yashaysiz?", "Toshkent");
console.log(shahar === null ? "Bekor qilindi" : `Javob: ${shahar}`);
```

**`prompt` har doim satr qaytaradi**, foydalanuvchi son yozsa ham. Bu eng ko'p uchraydigan xatolardan:

```js run stdin=2|3
const a = prompt("Birinchi son?");
const b = prompt("Ikkinchi son?");
console.log(a + b);                 // 23
console.log(Number(a) + Number(b)); // 5
```

> Yuqoridagi oyna dialog ochmaydi: javoblar oldindan berilgan, ular muharrir ostida «Kirish ma'lumotlari»da ko'rinadi. Mashqlar ham shunday tekshiriladi.

## confirm

Savol va ikki tugma ko'rsatadi: «OK» bosilsa `true`, aks holda `false`:

```js page
const rozimi = confirm("Buyurtma o'chirilsinmi?");
console.log(rozimi ? "O'chirildi" : "Qoldirildi");
```

## Javobni tekshirish

Foydalanuvchi kutilgan narsani yozmasligi mumkin. Bekor qilish, bo'sh javob va noto'g'ri son — uchta alohida holat:

```js run stdin=yigirma
const javob = prompt("Yoshingiz?");

if (javob === null) {
  console.log("Bekor qilindi");
} else if (javob.trim() === "") {
  console.log("Javob bo'sh");
} else if (Number.isNaN(Number(javob))) {
  console.log("Bu son emas"); // Bu son emas
} else {
  console.log(`Siz ${javob} yoshdasiz`);
}
```

`javob.trim()` chetdagi bo'sh joylarni olib tashlaydi, shuning uchun faqat probel yozilgan javob ham bo'sh hisoblanadi.

## Cheklovlari

1. Oynaning joyi va ko'rinishini brauzer belgilaydi, uni o'zgartirib bo'lmaydi.
2. Kodni to'liq to'xtatadi: ochiq turganda taymer ham, animatsiya ham ishlamaydi.
3. Boshqa sayt ichiga joylangan oynada ayrim brauzerlar ularni ko'rsatmaydi.

Shuning uchun haqiqiy saytlarda forma, `<dialog>` elementi yoki tayyor komponentlar ishlatiladi. Ular bilan brauzer bo'limida tanishasiz:

```html run height=170
<button id="ochish">Bitimni ko'rsatish</button>
<dialog id="oyna">
  <p>Shartlarga rozimisiz?</p>
  <form method="dialog"><button value="ha">Ha</button> <button value="yoq">Yo'q</button></form>
</dialog>
<script>
  const oyna = document.getElementById("oyna");
  document.getElementById("ochish").onclick = () => oyna.showModal();
  oyna.onclose = () => console.log("Javob:", oyna.returnValue);
</script>
```

Node.js'da `alert` va `confirm` yo'q, chunki ular til emas, brauzer imkoniyati.

## Xulosa

- `alert(matn)` — ko'rsatadi; `prompt(savol, qiymat)` — satr yoki `null`; `confirm(savol)` — `true` yoki `false`.
- `prompt` natijasi bilan hisob qilishdan oldin uni songa aylantiring.
- Uchalasi ham modal: yopilmaguncha dastur kutadi.

--- task
Dastur foydalanuvchidan to'g'ri to'rtburchakning **eni** va **bo'yi**ni so'rasin (shu tartibda, ikkita `prompt`) va `console.log` bilan `Yuzi: 48` ko'rinishida yuzini chiqarsin. Agar javoblardan biri son bo'lmasa, `Xato son` deb chiqarsin.
--- stdin
6
8
--- starter
const eni = prompt("Eni?");
const boyi = prompt("Bo'yi?");

--- checks
tekshir(chiqish.includes("Yuzi: 48"), "6 va 8 uchun «Yuzi: 48» chiqishi kerak");
const sinov = async (...javoblar) => {
  const eskiPrompt = globalThis.prompt;
  globalThis.prompt = () => javoblar.shift() ?? null;
  try { return (await ushla(() => new Function(kod)())).join("\n"); } finally { globalThis.prompt = eskiPrompt; }
};
teng(await sinov("10", "2.5"), "Yuzi: 25", "10 va 2.5 kiritilganda chiqqan matn");
teng(await sinov("olti", "8"), "Xato son", "«olti» va 8 kiritilganda chiqqan matn");
--- solution
const eni = prompt("Eni?");
const boyi = prompt("Bo'yi?");

const yuzi = Number(eni) * Number(boyi);
if (Number.isNaN(yuzi)) {
  console.log("Xato son");
} else {
  console.log(`Yuzi: ${yuzi}`);
}
--- expected
[prompt] Eni? 6
[prompt] Bo'yi? 8
Yuzi: 48
--- hints
- prompt satr qaytaradi, avval Number(...) bilan aylantiring.
- Bitta qiymat NaN bo'lsa, ko'paytma ham NaN bo'ladi. Uni Number.isNaN(...) bilan tekshiring.
