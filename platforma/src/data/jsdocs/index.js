import { textLoader } from '../../text.js';

// "JavaScript darslik": mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Mavzular qamrovi va tartibi javascript.info dan olingan, matn, misol va mashqlar o'zimizniki.
// Har mavzu: [slug, nomi, qisqacha mazmuni, javascript.info dagi manzili]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Til qayerda ishlaydi va ish uchun nima kerak.",
    topics: [
      ['javascript-nima', 'JavaScript nima?', "Dvigatel, brauzer va Node.js, tilning imkoniyat va cheklovlari", 'intro'],
      ['manbalar', "Qo'llanma va spetsifikatsiya", "MDN, ECMA-262, moslik jadvallari, xatoni qidirish", 'manuals-specifications'],
      ['muharrirlar', 'Kod muharrirlari', "VS Code, WebStorm, kerakli kengaytmalar", 'code-editors'],
      ['brauzer-konsoli', 'Brauzer konsoli', "Xatolarni ko'rish, buyruqni joyida sinash", 'devtools'],
    ],
  },
  {
    id: 'asoslar', title: 'Til asoslari', about: "Dasturlashni umuman bilmasangiz ham, shu bo'limdan keyin mustaqil kod yoza olasiz.",
    topics: [
      ['salom-dunyo', 'Salom, dunyo!', "script tegi, tashqi fayl, src, defer", 'hello-world'],
      ['kod-tuzilishi', 'Kod tuzilishi', "Ko'rsatmalar, nuqtali vergul, izohlar", 'structure'],
      ['use-strict', 'Zamonaviy rejim: "use strict"', "Qat'iy rejim nimani o'zgartiradi va qachon kerak", 'strict-mode'],
      ['ozgaruvchilar', "O'zgaruvchilar", "let, const, var, nomlash qoidalari", 'variables'],
      ['malumot-turlari', "Ma'lumot turlari", "Sakkiz tur, null va undefined, typeof", 'types'],
      ['muloqot', 'alert, prompt, confirm', "Foydalanuvchidan qiymat olish va tasdiqlash", 'alert-prompt-confirm'],
      ['tur-ozgartirish', "Turlarni o'zgartirish", "String, Number, Boolean va yashirin aylantirish", 'type-conversions'],
      ['operatorlar', 'Asosiy operatorlar', "Arifmetika, ustuvorlik, o'zlashtirish, ++ va bit amallari", 'operators'],
      ['taqqoslash', 'Taqqoslash', "== va === farqi, satrlar, null va undefined", 'comparison'],
      ['shartlar', 'Shartlar: if va ?', "if, else if, shartli operator", 'ifelse'],
      ['mantiqiy-operatorlar', 'Mantiqiy operatorlar', "||, &&, ! va qisqa tutashuv", 'logical-operators'],
      ['nullish', 'Birlashtirish operatori ??', "|| dan farqi, ??= va ustuvorlik", 'nullish-coalescing-operator'],
      ['sikllar', 'Sikllar: while va for', "break, continue, belgilar (label)", 'while-for'],
      ['switch', 'switch', "Ko'p tarmoqli tanlash, break, guruhlash", 'switch'],
      ['funksiyalar', 'Funksiyalar', "Parametr, qaytarish, ko'rinish sohasi, nomlash", 'function-basics'],
      ['funksiya-ifodalari', 'Funksiya ifodalari', "Funksiya — qiymat, callback, e'lon bilan farqi", 'function-expressions'],
      ['strelkali-funksiyalar', 'Strelkali funksiyalar', "Qisqa yozuv, bir va ko'p satrli shakl", 'arrow-functions-basics'],
      ['takrorlash', "Bo'lim xulosasi", "Asoslarning hammasi bitta sahifada", 'javascript-specials'],
    ],
  },
  {
    id: 'sifat', title: 'Kod sifati', about: "Ishlaydigan koddan boshqalar o'qiy oladigan va tekshirilgan kodga.",
    topics: [
      ['debugging', 'Brauzerda xato qidirish', "To'xtash nuqtasi, qadamlar, chaqiruvlar steki", 'debugging-chrome'],
      ['uslub', 'Kod uslubi', "Joylashtirish, ichma-ichlik, linter va formatter", 'coding-style'],
      ['izohlar', 'Izohlar', "Qachon yoziladi, qachon kod o'zi gapirishi kerak, JSDoc", 'comments'],
      ['yomon-kod', 'Yomon kod san\'ati', "Loyihani buzadigan odatlar va ularning davosi", 'ninja-code'],
      ['testlash', 'Avtomatik testlash', "describe, it, assert va testdan boshlab yozish", 'testing-mocha'],
      ['polifillar', 'Polifil va transpilyator', "Yangi imkoniyatni eski brauzerda ishlatish", 'polyfills'],
    ],
  },
  {
    id: 'obyektlar', title: 'Obyektlar asoslari', about: "JavaScriptning markaziy tushunchasi: xossalar, havolalar, this va konstruktorlar.",
    topics: [
      ['obyektlar', 'Obyektlar', "Xossalar, hisoblanadigan nomlar, in, for..in", 'object'],
      ['obyekt-nusxasi', 'Havola va nusxa olish', "Obyekt havola bo'yicha uzatiladi, yuza va chuqur nusxa", 'object-copy'],
      ['axlat-yiguvchi', "Axlat yig'uvchi", "Yetib boriladigan qiymatlar, xotira sizishi", 'garbage-collection'],
      ['metodlar-this', 'Metodlar va this', "this chaqiruv paytida aniqlanadi, uni yo'qotish", 'object-methods'],
      ['konstruktor-new', 'Konstruktor va new', "new nima qiladi, new.target, return", 'constructor-new'],
      ['ixtiyoriy-zanjir', "Ixtiyoriy zanjir '?.'", "Yo'q bo'lishi mumkin bo'lgan xossani xatosiz o'qish", 'optional-chaining'],
      ['symbol', 'Symbol turi', "Takrorlanmas kalitlar, global reyestr, tizim belgilari", 'symbol'],
      ['obyekt-primitiv', 'Obyektni primitivga aylantirish', "Symbol.toPrimitive, toString, valueOf", 'object-toprimitive'],
    ],
  },
  {
    id: 'turlar', title: "Ma'lumot turlari", about: "Son, satr, massiv, Map, sana va JSON bilan ishlashning to'liq vositalari.",
    topics: [
      ['primitiv-metodlari', 'Primitivlarning metodlari', "Satr obyekt emas, lekin metodi bor: vaqtinchalik o'ram", 'primitives-methods'],
      ['sonlar', 'Sonlar', "Yaxlitlash, sanoq sistemalari, aniqlik yo'qolishi, parseInt", 'number'],
      ['satrlar', 'Satrlar', "Qidirish, kesish, taqqoslash, Unicode", 'string'],
      ['massivlar', 'Massivlar', "push, pop, at, length va massivning ichki tuzilishi", 'array'],
      ['massiv-metodlari', 'Massiv metodlari', "map, filter, reduce, sort, splice va find", 'array-methods'],
      ['iteratorlar', "Aylanib chiqiladigan obyektlar", "Symbol.iterator, for..of ichida nima bo'ladi, Array.from", 'iterable'],
      ['map-set', 'Map va Set', "Istalgan turdagi kalit va takrorlanmas qiymatlar", 'map-set'],
      ['weakmap-weakset', 'WeakMap va WeakSet', "Obyekt bilan birga yo'qoladigan qo'shimcha ma'lumot", 'weakmap-weakset'],
      ['keys-values-entries', 'Object.keys, values, entries', "Obyektni massiv metodlari bilan qayta ishlash", 'keys-values-entries'],
      ['destrukturizatsiya', 'Destrukturizatsiya', "Massiv va obyektni o'zgaruvchilarga yoyish", 'destructuring-assignment'],
      ['sana-vaqt', 'Sana va vaqt', "Date, oylarning noldan sanalishi, sana hisoblari", 'date'],
      ['json', 'JSON', "stringify, parse, toJSON va nima yo'qoladi", 'json'],
    ],
  },
  {
    id: 'funksiya-chuqur', title: 'Funksiyalar: chuqur', about: "Rekursiya, yopilma, dekorator va bog'langan funksiyalar.",
    topics: [
      ['rekursiya', 'Rekursiya va stek', "O'zini chaqiradigan funksiya, bajarish konteksti, bog'langan ro'yxat", 'recursion'],
      ['rest-spread', "Qolgan parametrlar va yoyish", "Uch nuqtaning ikki vazifasi, arguments", 'rest-parameters-spread'],
      ['yopilma', "Ko'rinish sohasi va yopilma", "Leksik muhit va funksiyaning eslab qolishi", 'closure'],
      ['eski-var', 'Eski "var"', "Blok chegarasini bilmaydi, yuqoriga ko'tariladi", 'var'],
      ['global-obyekt', 'Global obyekt', "globalThis, window va polifil", 'global-object'],
      ['funksiya-obyekti', 'Funksiya — obyekt', "name, length, o'z xossalari va nomli ifoda", 'function-object'],
      ['new-function', '"new Function"', "Satrdan funksiya yaratish va uning xavfi", 'new-function'],
      ['taymerlar', 'setTimeout va setInterval', "Rejalashtirish, bekor qilish, nol kechikish", 'settimeout-setinterval'],
      ['dekoratorlar', 'Dekoratorlar, call va apply', "Funksiyani o'rab, unga imkoniyat qo'shish: kesh, debounce, throttle", 'call-apply-decorators'],
      ['bind', "Funksiyani bog'lash: bind", "this ni mahkamlash va qisman qo'llash", 'bind'],
      ['strelka-chuqur', 'Strelkali funksiyalar: chuqur', "this, arguments va super yo'qligi nima beradi", 'arrow-functions'],
    ],
  },
  {
    id: 'xossalar', title: 'Xossa sozlamalari', about: "Xossaning yashirin bayroqlari va hisoblanadigan xossalar.",
    topics: [
      ['xossa-bayroqlari', 'Xossa bayroqlari', "writable, enumerable, configurable va obyektni muzlatish", 'property-descriptors'],
      ['getter-setter', 'Getter va setter', "O'qilganda hisoblanadigan, yozilganda tekshiriladigan xossa", 'property-accessors'],
    ],
  },
  {
    id: 'prototiplar', title: 'Prototiplar', about: "JavaScriptda meros qanday ishlaydi.",
    topics: [
      ['prototip-merosi', 'Prototip orqali meros', "[[Prototype]], topilmagan xossa qayerdan olinadi", 'prototype-inheritance'],
      ['f-prototype', 'F.prototype', "Konstruktor yaratgan obyektlarning prototipi", 'function-prototype'],
      ['ichki-prototiplar', "Tayyor prototiplar", "Array.prototype va metod qo'shish xavfi", 'native-prototypes'],
      ['prototip-metodlari', "Prototip metodlari va __proto__siz obyekt", "Object.create, getPrototypeOf, sof lug'at", 'prototype-methods'],
    ],
  },
  {
    id: 'klasslar', title: 'Klasslar', about: "Obyektga yo'naltirilgan dasturlash: meros, maxfiy maydonlar, miksinlar.",
    topics: [
      ['klass', 'Klass asoslari', "constructor, metodlar, maydonlar va klass aslida nima", 'class'],
      ['klass-merosi', 'Klass merosi', "extends, super va metodni qayta yozish", 'class-inheritance'],
      ['statik', 'Statik xossa va metodlar', "Obyektga emas, klassning o'ziga tegishli", 'static-properties-methods'],
      ['maxfiy-maydonlar', 'Himoyalangan va maxfiy maydonlar', "Inkapsulyatsiya: _maydon va #maydon", 'private-protected-properties-methods'],
      ['ichki-klasslar', "Tayyor klasslarni kengaytirish", "Array va Map asosida o'z klassingiz", 'extend-natives'],
      ['instanceof', 'Klassni tekshirish: instanceof', "Qanday ishlaydi va qachon aldaydi", 'instanceof'],
      ['miksinlar', 'Miksinlar', "Bir nechta manbadan imkoniyat qo'shish", 'mixins'],
    ],
  },
  {
    id: 'xatolar', title: 'Xatolar bilan ishlash', about: "Dastur kutilmagan holatda ham to'g'ri davom etishi uchun.",
    topics: [
      ['try-catch', 'try..catch', "Xatoni ushlash, qayta tashlash va finally", 'try-catch'],
      ['xato-klasslari', "O'z xato klasslaringiz", "Error ni kengaytirish va xatoni o'rash", 'custom-errors'],
    ],
  },
  {
    id: 'asinxron', title: 'Promise va async/await', about: "Javobi darhol kelmaydigan ishlar: tarmoq, taymer, fayl.",
    topics: [
      ['callback', 'Kirish: callback', "Asinxron ish, xatoni uzatish va ichma-ich callback muammosi", 'callbacks'],
      ['promise', 'Promise', "Holatlar, resolve va reject, then, catch, finally", 'promise-basics'],
      ['promise-zanjiri', 'Promise zanjiri', "then dan qaytgan qiymat keyingisiga qanday o'tadi", 'promise-chaining'],
      ['promise-xatolari', 'Promise xatolari', "catch zanjirning qayerida turishi, ushlanmagan xato", 'promise-error-handling'],
      ['promise-api', 'Promise API', "all, allSettled, race, any va qaysi biri qachon", 'promise-api'],
      ['promisifikatsiya', 'Promisifikatsiya', "Callbackli funksiyani promise qaytaradigan qilish", 'promisify'],
      ['mikrovazifalar', 'Mikrovazifalar', "Nega then darhol ishlamaydi va taymerdan oldin turadi", 'microtask-queue'],
      ['async-await', 'async/await', "Asinxron kodni oddiy koddek yozish", 'async-await'],
    ],
  },
  {
    id: 'generatorlar', title: 'Generatorlar', about: "Qiymatlarni bittalab, kerak bo'lganda beradigan funksiyalar.",
    topics: [
      ['generator', 'Generatorlar', "function*, yield, tashqaridan qiymat yuborish", 'generators'],
      ['asinxron-iterator', 'Asinxron iterator va generatorlar', "for await..of, sahifalab keladigan ma'lumot", 'async-iterators-generators'],
    ],
  },
  {
    id: 'modullar', title: 'Modullar', about: "Kodni fayllarga bo'lish va ular orasida almashish.",
    topics: [
      ['modul', 'Modullarga kirish', "import, export, o'z ko'rinish sohasi, bir marta bajarilish", 'modules-intro'],
      ['export-import', 'Export va import', "Nomli va default eksport, qayta eksport", 'import-export'],
      ['dinamik-import', 'Dinamik import', "Modulni faqat kerak bo'lganda yuklash", 'modules-dynamic-imports'],
    ],
  },
  {
    id: 'qoshimcha', title: "Qo'shimcha mavzular", about: "Kam uchraydigan, lekin kutubxonalar ichini tushunishga yordam beradigan imkoniyatlar.",
    topics: [
      ['proxy', 'Proxy va Reflect', "Obyekt ustidagi amallarni tutib, o'zgartirish", 'proxy'],
      ['eval', 'eval', "Satrni kod sifatida bajarish va undan nega qochiladi", 'eval'],
      ['karrying', 'Karrying', "f(a, b, c) ni f(a)(b)(c) ga aylantirish", 'currying-partials'],
      ['havola-turi', 'Havola turi', "this qachon yo'qolishining ichki sababi", 'reference-type'],
      ['bigint', 'BigInt', "Istalgan uzunlikdagi butun sonlar", 'bigint'],
      ['unicode', 'Unicode va satrlar ichi', "Surrogat juftlik, normallashtirish, grafemalar", 'unicode'],
      ['weakref', 'WeakRef va FinalizationRegistry', "Kuchsiz havola va tozalangandan keyingi xabar", 'weakref-finalizationregistry'],
    ],
  },
  {
    id: 'hujjat', title: 'Brauzer: hujjat', about: "Sahifa elementlarini topish, o'qish va o'zgartirish.",
    topics: [
      ['brauzer-muhiti', 'Brauzer muhiti', "window, DOM, BOM va ularning standartlari", 'browser-environment'],
      ['dom-daraxti', 'DOM daraxti', "HTML qanday qilib obyektlar daraxtiga aylanadi", 'dom-nodes'],
      ['dom-boylab', "DOM bo'ylab yurish", "Ota, bola va qo'shni elementlar, jadvallar", 'dom-navigation'],
      ['element-qidirish', 'Elementlarni topish', "querySelector, closest, matches va jonli to'plamlar", 'searching-elements-dom'],
      ['tugun-xossalari', 'Tugun xossalari', "Klasslar iyerarxiyasi, innerHTML, textContent, hidden", 'basic-dom-node-properties'],
      ['atribut-va-xossa', 'Atributlar va xossalar', "HTML'dagi yozuv va DOM obyekti farqi, data-*", 'dom-attributes-and-properties'],
      ['hujjatni-ozgartirish', "Hujjatni o'zgartirish", "Element yaratish, qo'yish, ko'chirish, nusxalash", 'modifying-document'],
      ['uslub-va-klass', 'Uslublar va klasslar', "classList, style, getComputedStyle", 'styles-and-classes'],
      ['element-olchami', "Element o'lchami va aylantirish", "offset, client, scroll o'lchamlari", 'size-and-scroll'],
      ['oyna-olchami', "Oyna o'lchami va aylantirish", "Ko'rinadigan maydon, sahifani surish, to'xtatib turish", 'size-and-scroll-window'],
      ['koordinatalar', 'Koordinatalar', "getBoundingClientRect, oyna va hujjat koordinatalari", 'coordinates'],
    ],
  },
  {
    id: 'hodisalar', title: 'Hodisalarga kirish', about: "Foydalanuvchi amaliga javob beradigan sahifa.",
    topics: [
      ['hodisa-kirish', 'Brauzer hodisalari', "Ishlovchi qo'yishning uch yo'li, event obyekti", 'introduction-browser-events'],
      ['kotarilish', "Ko'tarilish va cho'kish", "Hodisa bolalardan otalarga qanday o'tadi", 'bubbling-and-capturing'],
      ['delegatsiya', 'Hodisalarni topshirish', "Yuzlab elementga bitta ishlovchi", 'event-delegation'],
      ['standart-amal', 'Brauzerning standart amali', "preventDefault, passive, defaultPrevented", 'default-browser-action'],
      ['ozimizning-hodisalar', "O'z hodisalarimiz", "CustomEvent, detail, dispatchEvent", 'dispatch-events'],
    ],
  },
  {
    id: 'interfeys-hodisalari', title: 'Interfeys hodisalari', about: "Sichqoncha, barmoq, klaviatura va aylantirish.",
    topics: [
      ['sichqoncha', 'Sichqoncha hodisalari', "Tugmalar, modifikatorlar, koordinatalar", 'mouse-events-basics'],
      ['sichqoncha-harakati', 'Sichqoncha harakati', "mouseover va mouseenter, relatedTarget", 'mousemove-mouseover-mouseout-mouseenter-mouseleave'],
      ['sudrash', 'Sudrab olib borish', "Elementni ushlash, surish va nishonga qo'yish", 'mouse-drag-and-drop'],
      ['pointer', 'Pointer hodisalari', "Sichqoncha, barmoq va qalam uchun yagona hodisalar", 'pointer-events'],
      ['klaviatura', 'Klaviatura', "keydown, keyup, key va code", 'keyboard-events'],
      ['aylantirish', 'Aylantirish hodisasi', "scroll, cheksiz ro'yxat, kechiktirib yuklash", 'onscroll'],
    ],
  },
  {
    id: 'formalar', title: 'Formalar', about: "Ma'lumot kiritish, tekshirish va yuborish.",
    topics: [
      ['forma-elementlari', 'Forma elementlari', "form.elements, value, checked, select va option", 'form-elements'],
      ['fokus', 'Fokus', "focus, blur, focusin, tabindex", 'focus-blur'],
      ['ozgarish-hodisalari', "O'zgarish hodisalari", "change, input, cut, copy, paste", 'events-change-input'],
      ['forma-yuborish', 'Formani yuborish', "submit hodisasi, submit() va requestSubmit()", 'forms-submit'],
    ],
  },
  {
    id: 'yuklanish', title: 'Hujjat va resurslar yuklanishi', about: "Sahifa qachon tayyor bo'ladi va skript uni qanday kutadi.",
    topics: [
      ['sahifa-hodisalari', 'Sahifa hayoti', "DOMContentLoaded, load, beforeunload, readyState", 'onload-ondomcontentloaded'],
      ['async-defer', 'Skriptlar: async va defer', "Skript sahifani to'xtatib qo'ymasligi uchun", 'script-async-defer'],
      ['resurs-yuklash', 'Resurs yuklanishi', "Rasm va skript uchun onload, onerror", 'onload-onerror'],
    ],
  },
  {
    id: 'brauzer-qoshimcha', title: "Brauzer: qo'shimcha", about: "O'zgarishlarni kuzatish, matnni belgilash va hodisalar sikli.",
    topics: [
      ['mutatsiya-kuzatuvchi', 'MutationObserver', "DOM o'zgarganda xabar olish", 'mutation-observer'],
      ['belgilash', 'Selection va Range', "Belgilangan matn bilan ishlash", 'selection-range'],
      ['hodisalar-sikli', 'Hodisalar sikli', "Makro va mikrovazifalar, og'ir ishni bo'laklash", 'event-loop'],
    ],
  },
  {
    id: 'freymlar', title: 'Freymlar va oynalar', about: "Bir necha oyna va iframe bilan ishlash, ular orasidagi himoya.",
    topics: [
      ['popup-oyna', 'Yangi oyna ochish', "window.open, opener va brauzer cheklovlari", 'popup-windows'],
      ['oynalararo-aloqa', 'Oynalararo aloqa', "Bir xil manba qoidasi, iframe va postMessage", 'cross-window-communication'],
      ['clickjacking', 'Clickjacking hujumi', "Ko'rinmas freym va undan himoya", 'clickjacking'],
    ],
  },
  {
    id: 'binar', title: "Binar ma'lumot va fayllar", about: "Baytlar, matn kodlash, Blob va fayl o'qish.",
    topics: [
      ['arraybuffer', 'ArrayBuffer va binar massivlar', "Uint8Array, DataView, baytlar bilan ishlash", 'arraybuffer-binary-arrays'],
      ['text-decoder', 'TextDecoder va TextEncoder', "Baytdan matnga va orqaga", 'text-decoder'],
      ['blob', 'Blob', "Xotiradagi fayl, yuklab olish havolasi, base64", 'blob'],
      ['fayl-oqish', "File va fayl o'qish", "input type=file, File, FileReader", 'file'],
    ],
  },
  {
    id: 'tarmoq', title: "Tarmoq so'rovlari", about: "Server bilan gaplashish: fetch, xatolar, jonli aloqa.",
    topics: [
      ['fetch', 'fetch', "So'rov, javob, JSON yuborish va xatoni ushlash", 'fetch'],
      ['formdata', 'FormData', "Forma va fayllarni yuborish", 'formdata'],
      ['fetch-jarayon', 'Yuklanish jarayoni', "Javobni qism-qism o'qish", 'fetch-progress'],
      ['fetch-bekor', "So'rovni bekor qilish", "AbortController va muddat", 'fetch-abort'],
      ['cors', 'Boshqa saytga so\'rov (CORS)', "Manba, ruxsat sarlavhalari, oldindan so'rov", 'fetch-crossorigin'],
      ['fetch-sozlamalari', 'fetch sozlamalari', "cache, credentials, redirect, keepalive", 'fetch-api'],
      ['url-obyekti', 'URL obyekti', "Manzilni qismlarga ajratish, searchParams", 'url'],
      ['xmlhttprequest', 'XMLHttpRequest', "Eski kodda uchraydigan usul va yuborish jarayoni", 'xmlhttprequest'],
      ['davomli-yuklash', 'Uzilgan yuklashni davom ettirish', "Katta faylni bo'laklab yuborish", 'resume-upload'],
      ['uzoq-sorov', "Uzoq so'rov (long polling)", "Yangilikni kechikmasdan olishning sodda yo'li", 'long-polling'],
      ['websocket', 'WebSocket', "Ikki tomonlama doimiy aloqa", 'websocket'],
      ['server-hodisalari', 'Server yuboradigan hodisalar', "EventSource va bir tomonlama oqim", 'server-sent-events'],
    ],
  },
  {
    id: 'saqlash', title: "Brauzerda ma'lumot saqlash", about: "Cookie, localStorage va IndexedDB: qaysi biri qachon.",
    topics: [
      ['cookie', 'Cookie', "document.cookie, muddat, xavfsizlik sozlamalari", 'cookie'],
      ['localstorage', 'localStorage va sessionStorage', "Kalit va qiymat saqlash, storage hodisasi", 'localstorage'],
      ['indexeddb', 'IndexedDB', "Brauzer ichidagi haqiqiy baza", 'indexeddb'],
    ],
  },
  {
    id: 'animatsiya', title: 'Animatsiya', about: "CSS va JavaScript bilan silliq harakat.",
    topics: [
      ['bezye', 'Bezye egri chizig\'i', "Nazorat nuqtalari va harakat shakli", 'bezier-curve'],
      ['css-animatsiya', 'CSS animatsiyalar', "transition, keyframes, transitionend", 'css-animations'],
      ['js-animatsiya', 'JavaScript animatsiyalar', "requestAnimationFrame va vaqt funksiyalari", 'js-animation'],
    ],
  },
  {
    id: 'veb-komponentlar', title: 'Veb-komponentlar', about: "O'z HTML tegingizni yaratish.",
    topics: [
      ['komponent-kirish', 'Komponentlarga kirish', "Murakkab interfeysni bo'laklarga ajratish", 'webcomponents-intro'],
      ['maxsus-elementlar', "O'z elementlarimiz", "customElements, hayot davri metodlari", 'custom-elements'],
      ['shadow-dom', 'Shadow DOM', "Ichki tuzilmani ajratib qo'yish", 'shadow-dom'],
      ['template-elementi', 'template elementi', "Tayyor HTML qolipi", 'template-element'],
      ['slotlar', 'Slotlar', "Tashqaridan mazmun qabul qilish", 'slots-composition'],
      ['shadow-uslub', 'Shadow DOM uslublari', ":host, ::slotted, CSS o'zgaruvchilari, ::part", 'shadow-dom-style'],
      ['shadow-hodisa', 'Shadow DOM va hodisalar', "retargeting, composed, composedPath", 'shadow-dom-events'],
    ],
  },
  {
    id: 'regex', title: 'Regulyar ifodalar', about: "Matndan namuna bo'yicha qidirish, tekshirish va almashtirish.",
    topics: [
      ['regex-kirish', 'Namuna va bayroqlar', "RegExp yaratish, match, replace, test", 'regexp-introduction'],
      ['belgi-sinflari', 'Belgi sinflari', "\\d, \\s, \\w, nuqta va ularning aksi", 'regexp-character-classes'],
      ['regex-unicode', 'Unicode: u bayrog\'i', "\\p{...} bilan istalgan alifbo harflari", 'regexp-unicode'],
      ['langarlar', 'Langarlar: ^ va $', "Satrning boshi va oxiri", 'regexp-anchors'],
      ['kop-qator', "Ko'p qatorli rejim", "m bayrog'i bilan ^ va $", 'regexp-multiline-mode'],
      ['soz-chegarasi', "So'z chegarasi: \\b", "Butun so'zni topish va o'zbekcha tutuq belgisi", 'regexp-boundary'],
      ['ekranlash', 'Maxsus belgilarni ekranlash', "Teskari chiziq va new RegExp tuzog'i", 'regexp-escaping'],
      ['toplamlar', "To'plamlar va oraliqlar", "[...], [^...] va a-z", 'regexp-character-sets-and-ranges'],
      ['miqdor', 'Miqdor belgilari', "+, *, ? va {n,m}", 'regexp-quantifiers'],
      ['ochkoz-dangasa', 'Ochko\'z va dangasa qidiruv', "Nega namuna keragidan ko'p oladi", 'regexp-greedy-and-lazy'],
      ['guruhlar', 'Guruhlar', "Qavslar, nomli guruhlar, matchAll", 'regexp-groups'],
      ['orqaga-havola', 'Orqaga havola', "\\1 va \\k<nom> bilan takrorni topish", 'regexp-backreferences'],
      ['yoki', 'Tanlov: yoki', "| belgisi va uning chegarasi", 'regexp-alternation'],
      ['oldinga-orqaga', 'Oldinga va orqaga qarash', "(?=...), (?!...), (?<=...), (?<!...)", 'regexp-lookahead-lookbehind'],
      ['halokatli-qaytish', 'Halokatli qaytish', "Nega oddiy namuna brauzerni qotiradi", 'regexp-catastrophic-backtracking'],
      ['yopishqoq', "Aniq joydan qidirish: y", "lastIndex va matnni bo'laklarga ajratish", 'regexp-sticky'],
      ['regex-metodlari', 'RegExp va satr metodlari', "exec, test, split, replace funksiya bilan", 'regexp-methods'],
    ],
  },
  {
    // exam: bu bo'limning testi butun kurs bo'yicha yakuniy imtihon
    id: 'js-loyihalar', title: 'Yakuniy loyihalar', about: "O'tilganlarni birlashtiradigan to'rtta ish va butun kurs bo'yicha imtihon.", exam: true,
    topics: [
      ['loyiha-vazifalar', 'Loyiha 1: vazifalar daftari', "Holat va chizishni ajratish, filtr, fokus, xotirada saqlash", 'event-delegation'],
      ['loyiha-qidiruv', 'Loyiha 2: jonli qidiruv', "Kutish, eskirgan javob, xato, qayta urinish va kesh", 'fetch-abort'],
      ['loyiha-savat', "Loyiha 3: do'kon savati", "Pul hisobi, maxfiy maydonlar, orqaga qaytarish, kuzatuvchilar", 'private-protected-properties-methods'],
      ['loyiha-suhbat', 'Loyiha 4: JavaScript suhbati', "Ko'p so'raladigan savollar, parallel ishlar, chuqur tenglik", 'event-loop'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://javascript.info/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
