## fetch
Server 404 qaytardi. `await fetch(url)` nima qiladi?
+ Odatdagidek javob qaytaradi, `ok` — `false`
- `TypeError` bilan rad etiladi, `catch` ga tushadi
- `null` qaytaradi, chunki javob tanasi topilmagan
- So'rovni yana bir marta takrorlab, keyin xato beradi
> `fetch` faqat tarmoq xatosida rad etiladi, statusni o'zimiz tekshiramiz.

## fetch
JSON yuborishda qaysi biri to'g'ri?
+ `body: JSON.stringify(x)` va `Content-Type` sarlavhasi
- `body: x`, brauzer obyektni JSON'ga o'zi aylantiradi
- `json: x`, `fetch` sarlavhani ham o'zi qo'shib yuboradi
- `body: JSON.parse(x)` va `Accept: application/json` sarlavhasi
> Obyektning o'zi berilsa `[object Object]` ketadi, sarlavhasiz esa turi `text/plain` bo'ladi.

## formdata
FormData yuborayotganda `Content-Type` ni nima qilish kerak?
+ Yozmaslik, brauzer o'zi qo'yadi
- `multipart/form-data` deb qo'lda yozish
- `application/json` deb ko'rsatib, faylni base64 qilish
- Bo'sh satr berish, aks holda server faylni qabul qilmaydi
> Qo'lda yozilsa `boundary` qismi tushib qoladi va server tanani ajrata olmaydi.

## formdata
Nima chiqadi?
```js
const fd = new FormData();
fd.append("a", 1);
fd.append("a", 2);
fd.set("b", 3);
console.log(fd.getAll("a").length, typeof fd.get("b"));
```
+ `2 string`
- `1 number`
- `2 number`
- `1 string`
> `append` qo'shadi, almashtirmaydi. Qiymatlar satrga aylanadi.

## fetch-jarayon
Yuklanish foizini ko'rsatish uchun nima o'qiladi?
+ `javob.body.getReader()` qismlari
- `javob.progress` hodisasi
- `javob.json()` ning oraliq natijalari
- `javob.headers` dagi `Content-Range` qiymati
> Har `read()` navbatdagi baytlarni beradi, ularni sanab boramiz.

## fetch-jarayon
`Content-Length` sarlavhasi kelmadi. Foizni nima qilish kerak?
+ Foiz o'rniga kelgan hajmni ko'rsatish
- Hajmni 100 KB deb olib, foizni taxminan hisoblash
- So'rovni bekor qilib, sarlavha kelguncha takrorlash
- `Number(null)` nol bergani uchun 0 % ni ko'rsatib turish
> Bu sarlavha bo'lmasligi oddiy hol, jami hajm noma'lum bo'lsa foizni hisoblab bo'lmaydi.

## fetch-bekor
`c.abort()` dan keyin `fetch` promise'i qanday yakunlanadi?
+ `AbortError` bilan rad etiladi
- `undefined` bilan muvaffaqiyatli bajariladi
- Abadiy kutish holatida qolib, xotirani band qiladi
- `ok: false` va `status: 0` bo'lgan javob qaytaradi
> Bu nosozlik emas, shuning uchun `catch` da alohida ajratiladi.

## fetch-bekor
So'rovga 5 soniya muddat qo'yishning to'g'ri yo'li qaysi?
+ `signal: AbortSignal.timeout(5000)`
- `timeout: 5000`
- `keepalive: 5000`
- `signal: setTimeout(abort, 5000)`
> `fetch` da `timeout` sozlamasi yo'q, u jim e'tiborsiz qoldiriladi.

## cors
CORS xatosini kim tuzatishi mumkin?
+ So'rov yuborilayotgan server egasi
- Foydalanuvchi, brauzer keshini tozalab
- Sahifa muallifi, `mode: "no-cors"` ni yozib
- Sahifa muallifi, `Origin` sarlavhasini almashtirib
> Ruxsat `Access-Control-Allow-Origin` javob sarlavhasida keladi. `no-cors` da javobni o'qib bo'lmaydi.

## cors
Qaysi so'rov oldindan `OPTIONS` yuborilishiga sabab bo'ladi?
+ JSON tanali `POST`
- Qo'shimcha sarlavhasiz `GET`
- FormData tanali oddiy `POST`
- `URLSearchParams` tanali `POST`
> `application/json` oddiy turlar qatoriga kirmaydi, qolganlarini HTML forma ham yubora oladi.

## fetch-sozlamalari
`cache: "no-cache"` nimani bildiradi?
+ Keshdagini serverdan tekshirib ishlatish
- Keshga umuman qaramaslik va yozmaslik
- Keshdagini eskirgan bo'lsa ham ishlataverish
- Shu sayt uchun keshni butunlay tozalab tashlash
> Keshsiz ishlash — `no-store`. Nomlari chalg'itadi.

## fetch-sozlamalari
Sahifa yopilayotganda statistika yetib borishi uchun qaysi sozlama kerak?
+ `keepalive: true`
- `priority: "high"`
- `cache: "force-cache"`
- `redirect: "manual"`
> Oddiy so'rov sahifa bilan birga uziladi, `keepalive` uni oxiriga yetkazadi.

## url-obyekti
Nima chiqadi?
```js
console.log(new URL("b", "https://a.uz/x/y").pathname);
```
+ `/x/b`
- `/x/y/b`
- `/b`
- `/x/yb`
> Asosdagi oxirgi `/` dan keyingi qism almashtiriladi.

## url-obyekti
Nima chiqadi?
```js
const u = new URL("https://a.uz/");
u.searchParams.set("q", "a&b");
console.log(u.search);
```
+ `?q=a%26b`
- `?q=a&b`
- `q=a%26b`
- `?q=a+b`
> `searchParams` maxsus belgilarni o'zi kodlaydi.

## xmlhttprequest
`fetch` bo'la turib `XMLHttpRequest` qachon kerak bo'ladi?
+ Yuborish foizini ko'rsatishda
- Serverdan faqat XML olishda
- JSON javobni avtomatik ochishda
- Boshqa manbaga ruxsatsiz so'rov yuborishda
> `xhr.upload.onprogress` ning `fetch` da o'xshashi yo'q.

## xmlhttprequest
Server 500 qaytarganda qaysi hodisa chiqadi?
+ `load`
- `error`
- `abort`
- `timeout`
> `error` faqat so'rov umuman o'tmaganda. Statusni `load` ichida tekshiring.

## davomli-yuklash
Uzilgan yuklashni qayerdan davom ettirishni qanday bilamiz?
+ Serverdan yetib kelgan baytlar sonini so'raymiz
- `xhr.upload` dagi oxirgi `loaded` qiymatini olamiz
- `localStorage` ga yozib borilgan foizdan hisoblaymiz
- Fayl hajmini ikkiga bo'lib, o'rtasidan boshlaymiz
> Brauzer nechta bayt ketganini biladi, nechta yetib borganini esa faqat server.

## davomli-yuklash
`file.slice(boshi)` 2 GB fayl bilan nega tez ishlaydi?
+ Mazmunni xotiraga o'qimaydi
- Faylni oldindan siqib, kichraytirib oladi
- Faqat birinchi megabaytni qaytarib, qolganini tashlaydi
- Ishni alohida oqimda bajarib, natijani keyin beradi
> U faqat faylning qaysi qismi kerakligini bildiradigan yangi Blob yaratadi.

## uzoq-sorov
Uzoq so'rovda server yangilik bo'lmasa nima qiladi?
+ Javobni ushlab turadi
- Darhol bo'sh massiv qaytaradi
- Ulanishni uzib, mijozga o'zi qo'ng'iroq qiladi
- `404` qaytarib, keyinroq so'rashni taklif qiladi
> Yangilik paydo bo'lganda javob beradi, mijoz esa darhol yangi so'rov yuboradi.

## uzoq-sorov
Xatodan keyin nega darhol qayta so'ramaslik kerak?
+ Ishlamayotgan serverga so'rovlar yog'ilib ketadi
- Brauzer ketma-ket ikkinchi so'rovni taqiqlaydi
- Birinchi so'rov javobi keyinroq kelib qolishi mumkin
- Xabarlar tartibi buzilib, takror ko'rsatilishi mumkin
> Kutish oralig'i bo'lmasa, sikl soniyasiga yuzlab so'rov yuboradi.

## websocket
WebSocket ulanishi uzildi. Brauzer nima qiladi?
+ `close` hodisasini chiqaradi, xolos
- Bir necha soniyadan keyin o'zi qayta ulanadi
- Yuborilmagan xabarlarni saqlab, keyin jo'natadi
- `EventSource` ga o'tib, aloqani davom ettiradi
> Qayta ulanish va navbat — bizning ishimiz. O'zi ulanadigani `EventSource`.

## websocket
`new WebSocket(url)` dan keyingi qatorda `ws.send("a")` yozildi. Nima bo'ladi?
+ Xato chiqadi, ulanish hali ochilmagan
- Xabar navbatda turib, ochilganda o'zi ketadi
- Xabar jim yo'qoladi, hech qanday belgi bo'lmaydi
- Kod ulanish ochilguncha shu qatorda to'xtab turadi
> `open` hodisasini kutish kerak. Jim yo'qolish yopilgandan keyingi `send` da.

## server-hodisalari
`EventSource` qaysi holatga eng mos?
+ Serverdan keladigan bir tomonlama yangiliklar
- Ikki o'yinchi orasidagi tez harakatlar almashinuvi
- Katta faylni serverga bo'laklab yuborish jarayoni
- `Authorization` sarlavhasi talab qilinadigan `POST` so'rovlar
> U faqat o'qiydi, o'zi qayta ulanadi, lekin sarlavha va `POST` ni bilmaydi.

## server-hodisalari
Server `event: narx` bilan xabar yubordi. Uni qanday ushlaymiz?
+ `oqim.addEventListener("narx", f)`
- `oqim.onmessage = f`
- `oqim.onnarx = f`
- `oqim.on("narx", f)`
> Nomli hodisalar `message` ga tushmaydi.
