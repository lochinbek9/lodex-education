## try-catch
Nima chiqadi?
```js
function f() {
  try { return "a"; } finally { console.log("b"); }
}
console.log(f());
```
+ `b a`
- `a b`
- `a`
- `b`
> `finally` `return` dan keyin, lekin natija tashqariga chiqishidan oldin bajariladi.

## try-catch
`try { setTimeout(() => { xato(); }, 0); } catch {}` xatoni ushlaydimi?
+ Yo'q, callback `try` tugagach ishlaydi
- Ha, `try` ichidagi hamma narsa ushlanadi
- Ha, faqat kechikish nol bo'lgani uchun
- Yo'q, `catch` ga parametr yozilmagan
> `try..catch` ni callback ichiga yozish kerak.

## try-catch
`catch` da notanish xato uchrasa, eng to'g'ri yo'l qaysi?
+ `throw e` bilan qayta tashlash
- `return null` bilan yakunlash
- E'tiborsiz qoldirish
- `finally` ga o'tkazish
> Yutilgan xato izsiz yo'qoladi va dasturlash xatosini yashiradi.

## try-catch
Nima chiqadi?
```js
try {
  JSON.parse("{a}");
} catch (e) {
  console.log(e.name);
}
```
+ `SyntaxError`
- `TypeError`
- `Error`
- `ReferenceError`
> Bu — matndagi sintaksis xatosi, skriptniki emas, shuning uchun `try` uni ushlaydi.

## xato-klasslari
Nima chiqadi?
```js
class X extends Error {}
const e = new X("a");
console.log(e.name, e instanceof X);
```
+ `Error true`
- `X true`
- `Error false`
- `X false`
> `name` prototipdan keladi. Uni konstruktorda o'zimiz yozishimiz kerak.

## xato-klasslari
`new Error("Saqlanmadi", { cause: e })` dagi `cause` nima uchun?
+ Asl xatoni yo'qotmaslik uchun
- Xatoni foydalanuvchidan yashirish uchun
- Xatoni avtomatik qayta tashlash uchun
- `catch` blokini o'tkazib yuborish uchun
> Tashqi kod umumiy xatoni ko'radi, tafsiloti esa `e.cause` da qoladi.

## xato-klasslari
Xato turini `e.name` o'rniga `instanceof` bilan tekshirishning afzalligi nima?
+ Voris xato klasslari ham taniladi
- U `try` siz ham ishlaydi
- U xato matnini tarjima qiladi
- U xatoni avtomatik ushlaydi
> Keyin aniqroq xato klassi qo'shilsa, `catch` ni o'zgartirish shart emas.
