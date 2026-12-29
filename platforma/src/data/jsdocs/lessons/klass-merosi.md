Bir klass boshqasini **kengaytirishi** mumkin: hamma imkoniyatini oladi va o'zinikini qo'shadi.

## extends

```js run
class Hayvon {
  constructor(nomi) { this.nomi = nomi; this.tezlik = 0; }
  yugur(t) { this.tezlik = t; return `${this.nomi} ${t} km/soat yuguryapti`; }
  toxta() { this.tezlik = 0; return `${this.nomi} to'xtadi`; }
}
class Quyon extends Hayvon {
  yashirin() { return `${this.nomi} yashirindi`; }
}
const q = new Quyon("Oqvoy");
console.log(q.yugur(5)); // Oqvoy 5 km/soat yuguryapti
console.log(q.yashirin()); // Oqvoy yashirindi
```

Ichkarida: `Quyon.prototype` ning prototipi — `Hayvon.prototype`. Metod avval `q` da, keyin `Quyon.prototype` da, so'ng `Hayvon.prototype` da qidiriladi.

`extends` dan keyin istalgan ifoda bo'lishi mumkin, masalan klass qaytaradigan funksiya.

## Metodni qayta yozish va super

Ko'pincha ota metodni butunlay almashtirish emas, **to'ldirish** kerak. `super.metod()` otanikini chaqiradi:

```js run
class Hayvon {
  constructor(nomi) { this.nomi = nomi; }
  toxta() { return `${this.nomi} to'xtadi`; }
}
class Quyon extends Hayvon {
  yashirin() { return "yashirindi"; }
  toxta() { return `${super.toxta()} va ${this.yashirin()}`; }
}
console.log(new Quyon("Oqvoy").toxta()); // Oqvoy to'xtadi va yashirindi
```

Strelkada `super` tashqi metoddan olinadi: `setTimeout(() => super.toxta(), 1000)` ishlaydi, `function` bilan esa sintaksis xatosi.

## Konstruktorni qayta yozish

Vorisda konstruktor yozilmasa, u argumentlarni otaga uzatadigan qilib avtomatik yaratiladi. O'zingiz yozsangiz, `super(...)` ni **`this` dan oldin** chaqirish shart:

```js run error
class Hayvon { constructor(nomi) { this.nomi = nomi; } }
class Quyon extends Hayvon {
  constructor(nomi, quloq) {
    this.quloq = quloq;
  }
}
new Quyon("Oqvoy", 10);
```

Sababi: voris klassda `this` obyektini **ota konstruktor** yaratadi. `super` chaqirilmaguncha obyekt hali yo'q.

```js run
class Hayvon { constructor(nomi) { this.nomi = nomi; } }
class Quyon extends Hayvon {
  constructor(nomi, quloq) {
    super(nomi);
    this.quloq = quloq;
  }
}
console.log(new Quyon("Oqvoy", 10)); // Quyon { nomi: 'Oqvoy', quloq: 10 }
```

## Maydonlar tartibi

Nozik joy: ota konstruktor ishlayotganda vorisning maydonlari hali yozilmagan:

```js run
class Ota {
  nomi = "ota";
  constructor() { console.log(this.nomi, this.kim()); } // ota voris metodi
  kim() { return "ota metodi"; }
}
class Voris extends Ota {
  nomi = "voris";
  kim() { return "voris metodi"; }
}
console.log(new Voris().nomi); // voris
```

Metod allaqachon vorisniki, maydon esa hali otaniki. Tartib: ota maydonlari → ota konstruktori → voris maydonlari → voris konstruktorining qolgani. Shuning uchun ota konstruktorida voris qayta yozishi mumkin bo'lgan narsaga tayanmang.

## Merosmi yoki tarkibmi?

Meros «**bu** — o'sha» munosabati uchun: quyon — hayvon. «**Bunda** o'sha bor» bo'lsa (mashinada motor bor), obyektni maydon qilib saqlang:

```js run
class Motor { yoq() { return "vrum"; } }
class Mashina {
  motor = new Motor();
  yur() { return this.motor.yoq(); }
}
console.log(new Mashina().yur()); // vrum
```

Chuqur meros zanjirlari kodni qotirib qo'yadi: ota klassdagi o'zgarish hamma vorisga ta'sir qiladi. Bir-ikki daraja odatda yetadi.

## Xulosa

- `class B extends A`, otaga murojaat — `super.metod()`, `super(...)`.
- Voris konstruktorida avval `super(...)`, keyin `this`.
- «Bu — o'sha» bo'lmasa, meros emas, tarkib.

--- task
`Shakl` klassi berilgan. Undan `Turt` (to'rtburchak: `eni`, `boyi`), `Turt` dan esa `Kvadrat` (`tomon`) klassini chiqaring. Nomlari — `to'rtburchak` va `kvadrat`. `yuza()` ni `Turt` yozsin, `Kvadrat` qayta yozmasin. `tavsif()` `Kvadrat` da otanikiga `", tomoni 4"` ni qo'shsin.
--- starter
class Shakl {
  constructor(nomi) {
    this.nomi = nomi;
  }
  yuza() {
    return 0;
  }
  tavsif() {
    return `${this.nomi}: yuzasi ${this.yuza()}`;
  }
}

class Turt extends Shakl {}

class Kvadrat extends Turt {}

console.log(new Turt(2, 3).tavsif());
console.log(new Kvadrat(4).tavsif());
--- checks
teng(new Turt(2, 3).tavsif(), "to'rtburchak: yuzasi 6", "new Turt(2, 3).tavsif()");
teng(new Kvadrat(4).tavsif(), "kvadrat: yuzasi 16, tomoni 4", "new Kvadrat(4).tavsif()");
tekshir(new Kvadrat(1) instanceof Turt && new Kvadrat(1) instanceof Shakl, "Kvadrat Turt va Shakl vorisi bo'lishi kerak");
tekshir(!Object.hasOwn(Kvadrat.prototype, "yuza"), "yuza() ni Kvadrat da qayta yozmang");
tekshir(/super\.tavsif\(/.test(kod), "tavsif da super.tavsif() ishlating");
--- solution
class Shakl {
  constructor(nomi) {
    this.nomi = nomi;
  }
  yuza() {
    return 0;
  }
  tavsif() {
    return `${this.nomi}: yuzasi ${this.yuza()}`;
  }
}

class Turt extends Shakl {
  constructor(eni, boyi, nomi = "to'rtburchak") {
    super(nomi);
    this.eni = eni;
    this.boyi = boyi;
  }
  yuza() {
    return this.eni * this.boyi;
  }
}

class Kvadrat extends Turt {
  constructor(tomon) {
    super(tomon, tomon, "kvadrat");
  }
  tavsif() {
    return `${super.tavsif()}, tomoni ${this.eni}`;
  }
}

console.log(new Turt(2, 3).tavsif());
console.log(new Kvadrat(4).tavsif());
--- expected
to'rtburchak: yuzasi 6
kvadrat: yuzasi 16, tomoni 4
--- hints
- Turt konstruktoriga uchinchi, standart qiymatli parametr qo'shing: nomi = "to'rtburchak". Kvadrat unga "kvadrat" beradi.
- Kvadrat: super(tomon, tomon, "kvadrat").
- tavsif: `${super.tavsif()}, tomoni ${this.eni}`.
