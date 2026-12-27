Zamonaviy dastur kamdan-kam yolg'iz ishlaydi: to'lov tizimi, xarita, SMS, valyuta kursi — hammasi **HTTP API** orqali ulanadi. Bu darsda so'rov va javob tuzilishi hamda ishonchli mijoz yozish.

## So'rov va javob

```
POST /buyurtmalar?sinov=1 HTTP/1.1        HTTP/1.1 201 Created
Host: api.example.com                      Content-Type: application/json
Authorization: Bearer <token>              Location: /buyurtmalar/17
Content-Type: application/json
                                           {"id": 17, "holat": "yangi"}
{"mahsulot": "daftar", "soni": 3}
```

| Metod | Vazifasi | Takrori xavfsizmi (idempotent) |
| --- | --- | --- |
| `GET` | olish | ha |
| `POST` | yaratish, amal | **yo'q** |
| `PUT` | to'liq almashtirish | ha |
| `PATCH` | qisman o'zgartirish | kafolat yo'q |
| `DELETE` | o'chirish | ha |

| Kod | Ma'nosi |
| --- | --- |
| 200, 201, 204 | bajarildi, yaratildi, mazmunsiz |
| 301, 304 | ko'chgan, o'zgarmagan |
| 400, 422 | so'rov noto'g'ri |
| 401, 403 | kim ekaningiz noma'lum, ruxsat yo'q |
| 404, 409 | topilmadi, ziddiyat |
| 429 | juda ko'p so'rov |
| 500, 502, 503 | server xatosi, vaqtincha ishlamayapti |

**4xx** — xato sizda, takrorlash foydasiz (429 dan tashqari). **5xx** — serverda, keyinroq urinish mumkin.

## requests va httpx

```python
import requests

javob = requests.get(
    "https://api.example.com/buyurtmalar",
    params={"holat": "yangi", "sahifa": 1},     # ?holat=yangi&sahifa=1
    headers={"Authorization": f"Bearer {token}"},
    timeout=10,
)
javob.raise_for_status()                        # 4xx va 5xx da xato
buyurtmalar = javob.json()

requests.post(url, json={"mahsulot": "daftar"}, timeout=10)
```

Uch qoida:

1. **`timeout` doim ko'rsatilsin.** `requests` da standart chegara yo'q: server jim qolsa, dastur abadiy kutadi.
2. **`raise_for_status()`**: aks holda xato sahifasini ma'lumot deb o'qiysiz.
3. Ko'p so'rovda `requests.Session()`: ulanish qayta ishlatiladi, tezroq.

`httpx` interfeysi o'xshash, asinxron rejimi ham bor.

## Manzil yig'ish

Parametrlarni matnga qo'lda ulamang: bo'sh joy, `&` va o'zbekcha belgilar kodlanishi kerak.

```python run
from urllib.parse import urlencode, urlsplit, parse_qs, quote

print("/qidir?" + urlencode({"q": "olma & nok", "sahifa": 2}))
u = urlsplit("https://api.example.com/v1/x?id=5&teg=a&teg=b#oxiri")
print(u.netloc, u.path, parse_qs(u.query))
print(quote("O'zbekiston/Toshkent", safe=""))
```

## Qayta urinish

Tarmoq uziladi, server qayta ishga tushadi. Vaqtinchalik xatoda kutib, qayta urinamiz. Kutish har safar ikki baravar oshadi (**exponential backoff**) va tasodifiy qo'shimcha beriladi (**jitter**), aks holda minglab mijoz bir lahzada qaytib keladi:

```python run
import random

def kutishlar(urinish, asos=1, eng_kop=30):
    return [min(eng_kop, asos * 2 ** i) for i in range(urinish)]

print(kutishlar(7))
random.seed(1)
print(all(0 <= random.uniform(0, k) <= k for k in kutishlar(7)))      # "to'liq jitter"
```

- faqat vaqtinchalik xatolarda: tarmoq uzilishi, 429, 502, 503, 504;
- server `Retry-After` yuborsa, o'shanga amal qiling;
- `POST` ni takrorlash **ikki marta to'lov** degani bo'lishi mumkin. To'lov API'lari buning uchun `Idempotency-Key` sarlavhasini beradi.

## Sahifalash

Katta ro'yxat bo'laklab beriladi. Generator buni yashiradi, chaqiruvchi oddiy sikl yozadi:

```python run
def soxta_api(kursor=None):                  # haqiqiy so'rov o'rniga
    malumot = {None: ([1, 2], "b"), "b": ([3, 4], "c"), "c": ([5], None)}
    natija, keyingi = malumot[kursor]
    return {"natija": natija, "keyingi": keyingi}

def hammasi(ol):
    kursor = None
    while True:
        j = ol(kursor)
        yield from j["natija"]
        kursor = j["keyingi"]
        if kursor is None:
            return

print(list(hammasi(soxta_api)))
```

## Javobga ishonmang

Tashqi API o'zgarishi mumkin. Kerakli maydonlarni chegarada tekshirib, o'z klassingizga aylantiring, ichkarida faqat o'sha bilan ishlang. `javob["data"][0]["x"]["y"]` butun kodga tarqalmasin.

## Veb-sahifadan ma'lumot olish

API bo'lmasa, HTML `BeautifulSoup` bilan o'qiladi. Avval: rasmiy API bormi, `robots.txt` va foydalanish shartlari ruxsat beradimi? So'rovlar orasida pauza qiling. Shaxsiy ma'lumot yig'ish qonun bilan cheklangan.

## Kalitlar

API kaliti kodda emas, muhit o'zgaruvchisida turadi. Brauzerga yuboriladigan kodda sir bo'lishi mumkin emas: uni istalgan odam ko'radi.
--- task
`ishonchli(sorov, urinish=4, kut=time.sleep)` funksiyasini yozing. `sorov()` `(status, tana)` qaytaradi yoki `ConnectionError` beradi.

- 2xx — `tana` qaytariladi;
- `ConnectionError`, 429, 502, 503, 504 — qayta urinish, oraliqda `kut(1)`, `kut(2)`, `kut(4)`...;
- boshqa status — **darhol** `RuntimeError("HTTP 404")`;
- urinishlar tugasa, `RuntimeError("urinishlar tugadi")`. Oxirgi urinishdan keyin kutilmasin.
--- starter
import time

def ishonchli(sorov, urinish=4, kut=time.sleep):
    status, tana = sorov()
    return tana

javoblar = iter([(503, None), (429, None), (200, "tayyor")])
print(ishonchli(lambda: next(javoblar), kut=lambda s: print("kutish:", s)))
--- checks
class _S:
    def __init__(self, *j): self.j, self.n = list(j), 0
    def __call__(self):
        self.n += 1
        x = self.j.pop(0) if len(self.j) > 1 else self.j[0]
        if isinstance(x, Exception): raise x
        return x
def _r(s, **k):
    kutish = []
    try:
        return ishonchli(s, kut=kutish.append, **k), kutish
    except RuntimeError as e:
        return str(e), kutish
assert _r(_S((200, "a"))) == ("a", []), "Birinchi urinishda javob kelsa, kutish kerak emas."
assert _r(_S((503, None), ConnectionError(), (201, "b"))) == ("b", [1, 2]), "503 va ConnectionError da 1, 2 soniya kutib, qayta urinsin."
_s = _S((404, None))
assert _r(_s) == ("HTTP 404", []) and _s.n == 1, "404 da darhol RuntimeError('HTTP 404'), takrorlamasdan."
_s = _S((500, None))
assert _r(_s) == ("HTTP 500", []) and _s.n == 1, "500 ro'yxatda yo'q: darhol xato."
_s = _S((429, None))
assert _r(_s) == ("urinishlar tugadi", [1, 2, 4]) and _s.n == 4, f"4 urinish, oxirgisidan keyin kutmasdan: {_s.n} marta so'raldi."
assert _r(_S(ConnectionError()), urinish=1) == ("urinishlar tugadi", []), "urinish=1 da kutish bo'lmaydi."
--- solution
import time

VAQTINCHA = {429, 502, 503, 504}

def ishonchli(sorov, urinish=4, kut=time.sleep):
    for i in range(urinish):
        if i:
            kut(2 ** (i - 1))
        try:
            status, tana = sorov()
        except ConnectionError:
            continue
        if 200 <= status < 300:
            return tana
        if status not in VAQTINCHA:
            raise RuntimeError(f"HTTP {status}")
    raise RuntimeError("urinishlar tugadi")

javoblar = iter([(503, None), (429, None), (200, "tayyor")])
print(ishonchli(lambda: next(javoblar), kut=lambda s: print("kutish:", s)))
--- hints
- Kutishni siklning boshiga qo'ying: birinchi urinishda kutilmaydi, oxirgisidan keyin ham.
- Kutish vaqti: 2 ** (i - 1).
--- expected
kutish: 1
kutish: 2
tayyor
