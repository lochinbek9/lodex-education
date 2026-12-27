Bitta xavfsizlik xatosi kompaniyaga butun loyihadan qimmatga tushishi mumkin. Dasturchidan xavfsizlik mutaxassisi bo'lish talab qilinmaydi, lekin asosiy xatolarni **qilmaslik** talab qilinadi. Asosiy fikr: tashqaridan kelgan har qanday ma'lumot — ishonchsiz.

## In'ektsiya

Ma'lumot buyruq bilan aralashganda yuz beradi. SQL uchun parametrlar ([SQL darsi](/python/sql)), terminal uchun ro'yxat:

```python
subprocess.run(f"convert {fayl} a.png", shell=True)     # XAVFLI: fayl = "x; rm -rf ~"
subprocess.run(["convert", fayl, "a.png"], check=True)  # xavfsiz
```

HTML'ga chiqarishda belgilar ekranlanadi, aks holda **XSS**: boshqa foydalanuvchi brauzerida begona skript ishlaydi. Shablonizatorlar (Jinja2 veb-freymvorklarda) buni o'zi qiladi:

```python run
import html
izoh = "<script>ogirla()</script>"
print(html.escape(izoh))
```

## Fayl yo'llari

`../` orqali ruxsat etilgan papkadan chiqib ketish mumkin:

```python run
from pathlib import Path

ASOS = Path("/srv/yuklangan")

def xavfsiz_yol(nom):
    yol = (ASOS / nom).resolve()
    if not yol.is_relative_to(ASOS.resolve()):
        raise PermissionError("ruxsat etilmagan yo'l")
    return yol

for nom in ("rasm.png", "../../etc/passwd", "/etc/passwd"):
    try:
        xavfsiz_yol(nom)
        print("ruxsat:", nom)
    except PermissionError as xato:
        print("rad:   ", nom)
```

## Xavfli funksiyalar

| Funksiya | Xavfi | O'rniga |
| --- | --- | --- |
| `eval`, `exec` | istalgan kod bajariladi | `ast.literal_eval`, lug'at |
| `pickle.loads` | begona faylda kod bajariladi | `json` |
| `yaml.load` | obyekt yaratadi | `yaml.safe_load` |

```python run
import ast
print(ast.literal_eval("{'a': [1, 2]}"))
try:
    ast.literal_eval("__import__('os').getcwd()")
except ValueError:
    print("kod rad etildi")
```

## Parollar

Parol **hech qachon** ochiq yoki oddiy SHA-256 bilan saqlanmaydi: u juda tez, videokarta soniyasiga milliardlab variantni sinaydi. Ataylab sekin algoritm va har parolga alohida **tuz** (salt) kerak:

```python local
import hashlib, hmac, os

def xeshla(parol: str) -> bytes:
    tuz = os.urandom(16)
    return tuz + hashlib.scrypt(parol.encode(), salt=tuz, n=2**14, r=8, p=5)

def tekshir(parol: str, saqlangan: bytes) -> bool:
    tuz, asl = saqlangan[:16], saqlangan[16:]
    yangi = hashlib.scrypt(parol.encode(), salt=tuz, n=2**14, r=8, p=5)
    return hmac.compare_digest(asl, yangi)

a, b = xeshla("uzun-parol"), xeshla("uzun-parol")
print(a != b, tekshir("uzun-parol", a), tekshir("boshqa", a))     # True True False
```

Amalda tayyor kutubxona ishlating: `argon2-cffi` yoki `bcrypt`. **O'z kriptografiyangizni yozmang.**

## Tasodifiy qiymatlar

`random` bashorat qilinadi. Token, tasdiqlash kodi va parol tiklash havolasi uchun `secrets`:

```python run
import random, secrets
random.seed(42); a = random.random()
random.seed(42); b = random.random()
print("random takrorlanadi:", a == b)
print(len(secrets.token_urlsafe(32)), len(f"{secrets.randbelow(10**6):06d}"))
```

Sirlarni `==` emas, `hmac.compare_digest` bilan solishtiring: `==` birinchi farqda to'xtaydi va javob vaqti ma'lumot berib qo'yadi.

## Autentifikatsiya va avtorizatsiya

- **Autentifikatsiya**: bu kim? (401)
- **Avtorizatsiya**: unga mumkinmi? (403)

Eng ko'p uchraydigan teshik — ikkinchisini unutish. `/buyurtmalar/18` ni ochgan odam 18-buyurtmaning **egasi**mi? Tekshiruv har doim serverda, tugmani yashirish himoya emas.

```python run
buyurtmalar = {17: {"egasi": "laylo"}, 18: {"egasi": "bobur"}}

def ol(kim, bid):
    b = buyurtmalar.get(bid)
    if b is None or b["egasi"] != kim:
        return 404                 # borligini ham bildirmaymiz
    return b

print(ol("laylo", 17), ol("laylo", 18))
```

**JWT** — imzolangan, lekin **shifrlanmagan** token: ichini hamma o'qiy oladi, o'zgartira olmaydi. Unga sir yozmang, amal qilish muddatini qisqa qiling.

## Sirlar

- kodda va Git'da emas, muhit o'zgaruvchisi yoki sir saqlagichda;
- jurnalga yozilmaydi;
- tushib qolsa, darhol **almashtiriladi**.

## Bog'liqliklar

Loyihangizdagi kodning ko'pi begonaniki. `pip-audit` ma'lum zaifliklarni topadi, GitHub Dependabot yangilash taklif qiladi. Paket nomini harfma-harf tekshiring: `reqeusts` kabi soxta nomlar uchraydi.

## Tekshiruv ro'yxati

- [ ] kirish ma'lumotlari serverda tekshiriladi;
- [ ] so'rovlar parametrli;
- [ ] har amalda egalik tekshiriladi;
- [ ] parollar argon2, bcrypt yoki scrypt bilan;
- [ ] HTTPS, sirlar koddan tashqarida;
- [ ] kirishga urinishlar soni cheklangan;
- [ ] foydalanuvchiga ichki xato tafsiloti ko'rsatilmaydi.

To'liqroq: [OWASP Top 10](https://owasp.org/www-project-top-ten/).
--- task
Imzolangan token yozing (JWT'ning soddalashgan ko'rinishi):

- `yasa(malumot, kalit, muddat)` — `malumot` lug'atiga `"exp": muddat` qo'shib, `base64url(json) + "." + imzo` qaytaradi. Imzo — birinchi qismning `HMAC-SHA256` i, `hexdigest`;
- `oqi(token, kalit, hozir)` — lug'atni (`exp` bilan) qaytaradi. Imzo buzuq yoki format noto'g'ri bo'lsa, `ValueError("imzo noto'g'ri")`, `hozir >= exp` bo'lsa, `ValueError("muddati o'tgan")`.

Imzoni tekshirmasdan mazmunni o'qimang va `hmac.compare_digest` ishlating.
--- starter
import base64, hashlib, hmac, json

def yasa(malumot, kalit, muddat):
    return base64.urlsafe_b64encode(json.dumps(malumot).encode()).decode()

def oqi(token, kalit, hozir):
    return json.loads(base64.urlsafe_b64decode(token))

t = yasa({"kim": "laylo"}, b"sir", 1000)
print(oqi(t, b"sir", 999))
for token, vaqt in [(t, 1000), (t[:-1] + "x", 1)]:
    try:
        print(oqi(token, b"sir", vaqt))
    except ValueError as xato:
        print(xato)
--- checks
def _e(*a):
    try:
        oqi(*a)
    except ValueError as x:
        return str(x)
    return None
_m = {"kim": "laylo"}
_t = yasa(_m, b"k", 1000)
assert _m == {"kim": "laylo"}, "Berilgan lug'atni o'zgartirmang."
assert _t.count(".") == 1, "Token: tana + '.' + imzo."
assert oqi(_t, b"k", 1) == {"kim": "laylo", "exp": 1000}, f"Natija: {oqi(_t, b'k', 1)}"
assert _e(_t, b"boshqa", 1) == "imzo noto'g'ri", "Boshqa kalit bilan o'qilmasin."
_b = base64.urlsafe_b64encode(json.dumps({"kim": "admin", "exp": 9999}).encode()).decode()
assert _e(_b + "." + _t.split(".")[1], b"k", 1) == "imzo noto'g'ri", "Tanasi almashtirilgan token o'tib ketdi!"
assert _e(_t, b"k", 1000) == "muddati o'tgan" and _e(_t, b"k", 5000) == "muddati o'tgan", "hozir >= exp bo'lsa, muddati o'tgan."
assert _e("axlat", b"k", 1) == "imzo noto'g'ri", "Nuqtasiz matn: imzo noto'g'ri."
assert "compare_digest" in _src, "Solishtirish uchun hmac.compare_digest ishlating."
--- solution
import base64, hashlib, hmac, json

def imzo(tana, kalit):
    return hmac.new(kalit, tana.encode(), hashlib.sha256).hexdigest()

def yasa(malumot, kalit, muddat):
    xom = json.dumps({**malumot, "exp": muddat}).encode()
    tana = base64.urlsafe_b64encode(xom).decode()
    return f"{tana}.{imzo(tana, kalit)}"

def oqi(token, kalit, hozir):
    tana, _, berilgan = token.partition(".")
    if not hmac.compare_digest(imzo(tana, kalit).encode(), berilgan.encode()):
        raise ValueError("imzo noto'g'ri")
    malumot = json.loads(base64.urlsafe_b64decode(tana))
    if hozir >= malumot["exp"]:
        raise ValueError("muddati o'tgan")
    return malumot

t = yasa({"kim": "laylo"}, b"sir", 1000)
print(oqi(t, b"sir", 999))
for token, vaqt in [(t, 1000), (t[:-1] + "x", 1)]:
    try:
        print(oqi(token, b"sir", vaqt))
    except ValueError as xato:
        print(xato)
--- hints
- hmac.new(kalit, tana.encode(), hashlib.sha256).hexdigest()
- Tartib muhim: avval imzo, keyin json.loads, oxirida muddat.
--- expected
{'kim': 'laylo', 'exp': 1000}
muddati o'tgan
imzo noto'g'ri
