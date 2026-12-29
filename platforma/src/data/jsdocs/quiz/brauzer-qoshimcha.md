## mutatsiya-kuzatuvchi
`childList: true` bilan kuzatilyapti, lekin ichki `div` ga qo'shilgan element ko'rinmayapti. Nima yetishmaydi?
- `attributes: true`
+ `subtree: true`
- `characterData: true`
- `once: true`
> `subtree` bo'lmasa, faqat bevosita bolalar kuzatiladi.

## mutatsiya-kuzatuvchi
Kod ketma-ket 5 ta element qo'shdi. Kuzatuvchi funksiyasi necha marta chaqiriladi?
- 5 marta
- 0 marta
+ 1 marta
- Har chizishda bir marta
> Yozuvlar to'planib, joriy kod tugagach hammasi birga keladi.

## belgilash
`textarea` dagi belgilangan matn qanday olinadi?
- `document.getSelection().getRangeAt(0)`
- `maydon.innerHTML`
- `maydon.childNodes[0].data`
+ `value.slice(selectionStart, selectionEnd)`
> Maydon ichidagi matn DOM tuguni emas, uning o'z xossalari bor.

## belgilash
Selection'da `isCollapsed` `true` bo'lsa, bu nimani bildiradi?
+ Hech narsa belgilanmagan
- Matn yashiringan
- Bir necha oraliq belgilangan
- Belgilash orqaga qarab qilingan
> Boshi va oxiri bir nuqtada, ya'ni faqat kursor turibdi.

## hodisalar-sikli
Nima chiqadi?
```js
const iz = [];
setTimeout(() => { iz.push("T"); console.log(iz.join("")); });
Promise.resolve().then(() => iz.push("V"));
iz.push("K");
```
- `KTV`
+ `KVT`
- `TVK`
- `VKT`
> Avval joriy kod, keyin mikrovazifa (`then`), oxirida taymer.

## hodisalar-sikli
Uzun hisob paytida ekran yangilanib turishi uchun orada nimani kutish kerak?
- `Promise.resolve()`
- `queueMicrotask`
+ `setTimeout` li va'dani
- `Promise.all([])`
> Qolganlari mikrovazifa, ular chizishdan oldin bajariladi va brauzerga navbat tegmaydi.

## hodisalar-sikli
`for` siklida `el.textContent = i` 1 dan 1000 gacha yozildi. Foydalanuvchi nimani ko'radi?
+ Faqat 1000 ni
- Hamma sonlarni tez almashib
- Faqat 1 ni
- Har o'ninchi sonni
> Kod ishlayotganda ekran chizilmaydi.
