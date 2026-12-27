Sana va vaqt oddiy ko'rinadi, lekin ishlab chiqarishdagi eng ko'p chalkash xatolar shu yerda: serverda bir soat farq, hisobotda yo'qolgan kun, 29-fevralda to'xtagan dastur.

## Asosiy turlar

| Tur | Ma'nosi |
| --- | --- |
| `date` | sana |
| `time` | kun ichidagi vaqt |
| `datetime` | sana va vaqt |
| `timedelta` | davomiylik |
| `timezone`, `ZoneInfo` | vaqt mintaqasi |

```python run
from datetime import date, datetime, timedelta

d = date(2026, 9, 1)
print(d.weekday(), d.isoweekday(), d.strftime("%d.%m.%Y"))
print(d + timedelta(days=30), (date(2026, 12, 31) - d).days)
print(datetime(2026, 9, 1, 8, 30) - timedelta(hours=10))
```

## Matndan va matnga

`strptime` — matnni **o'qish** (parse), `strftime` — **formatlash**. Almashinuv uchun ISO 8601 ishlating: u bir ma'noli va matn sifatida ham to'g'ri saralanadi.

```python run
from datetime import datetime

x = datetime.strptime("01.09.2026 14:05", "%d.%m.%Y %H:%M")
print(x.isoformat(), datetime.fromisoformat("2026-09-01T14:05:00+05:00"))
print(sorted(["2026-10-01", "2026-09-30"]), sorted(["01.10.2026", "30.09.2026"]))
```

| Belgi | Ma'nosi | Belgi | Ma'nosi |
| --- | --- | --- | --- |
| `%Y` `%m` `%d` | yil, oy, kun | `%H` `%M` `%S` | soat, daqiqa, soniya |
| `%A` `%B` | hafta kuni, oy nomi | `%z` | mintaqa farqi |

## Sodda va mintaqali vaqt

Mintaqasi ko'rsatilmagan `datetime` **naive** deyiladi: "14:05" — qayerdagi? Mintaqasi borini **aware** deyishadi. Ularni solishtirib bo'lmaydi:

```python run error
from datetime import datetime, timezone, timedelta

toshkent = timezone(timedelta(hours=5))
a = datetime(2026, 9, 1, 14, 0, tzinfo=toshkent)
b = datetime(2026, 9, 1, 9, 0, tzinfo=timezone.utc)
print(a == b)                                  # bir lahza
print(a.astimezone(timezone.utc))
print(a > datetime(2026, 9, 1, 12, 0))         # naive bilan
```

**Oltin qoida:** ichkarida doim UTC da saqlang va hisoblang, mahalliy vaqtga faqat foydalanuvchiga ko'rsatishda aylantiring. Hozirgi vaqt: `datetime.now(timezone.utc)`. `datetime.utcnow()` naive qiymat qaytaradi va Python 3.12 dan eskirgan deb belgilangan.

## Yozgi vaqt

Ko'p mamlakatlarda farq yil davomida o'zgaradi, shuning uchun qat'iy `+01:00` emas, mintaqa nomi kerak:

```python local
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

berlin = ZoneInfo("Europe/Berlin")
qish = datetime(2026, 1, 15, 12, tzinfo=berlin)
yoz = datetime(2026, 7, 15, 12, tzinfo=berlin)
print(qish.utcoffset(), yoz.utcoffset())             # 1:00:00 2:00:00
print(yoz.astimezone(ZoneInfo("Asia/Tashkent")))     # 2026-07-15 15:00:00+05:00

# Soat oldinga surilgan kecha: "bir kun keyin" 23 soat bo'ladi
a = datetime(2026, 3, 28, 12, tzinfo=berlin)
b = a + timedelta(days=1)
print((b.timestamp() - a.timestamp()) / 3600)        # 23.0
```

O'zbekistonda yozgi vaqt yo'q, lekin xorijiy mijoz bilan ishlaganda bu muhim. Windows'da `zoneinfo` uchun `tzdata` paketi kerak bo'ladi.

## Oylar bilan hisob

`timedelta` da oy yo'q, chunki oylar uzunligi har xil. "31-yanvardan bir oy keyin" degan savolga biznes javob berishi kerak. Odatdagi qoida — oy oxiriga tushirish:

```python run
import calendar
from datetime import date

def oy_qosh(d, n):
    yil, oy = divmod(d.year * 12 + d.month - 1 + n, 12)
    oy += 1
    return d.replace(year=yil, month=oy, day=min(d.day, calendar.monthrange(yil, oy)[1]))

print(oy_qosh(date(2026, 1, 31), 1), oy_qosh(date(2027, 12, 31), 2))
```

## Vaqtni o'lchash

| Funksiya | Qachon |
| --- | --- |
| `time.time()` | hozirgi lahza, 1970-yildan soniyalar |
| `time.perf_counter()` | kod tezligini o'lchash |
| `time.monotonic()` | kutish muddati va chegarasi |

`time.time()` bilan davomiylik o'lchamang: tizim soati sinxronlanganda orqaga ketishi mumkin.

```python run
from datetime import datetime, timezone
print(datetime.fromtimestamp(0, tz=timezone.utc))
print(int(datetime(2026, 1, 1, tzinfo=timezone.utc).timestamp()))
```

## Testlash

Ichida `datetime.now()` bor funksiyani sinash qiyin. Vaqtni **parametr** qilib bering: `def muddati_otganmi(muddat, hozir): ...`
--- task
`ish_kunlari(boshi, oxiri, bayramlar=())` funksiyasini yozing: `boshi` dan `oxiri` gacha (**ikkalasi ham kiradi**) nechta ish kuni borligini qaytarsin. Shanba, yakshanba va `bayramlar` dagi sanalar hisoblanmaydi. `boshi > oxiri` bo'lsa, `ValueError`.
--- starter
from datetime import date, timedelta

def ish_kunlari(boshi, oxiri, bayramlar=()):
    return (oxiri - boshi).days

print(ish_kunlari(date(2026, 8, 31), date(2026, 9, 6), [date(2026, 9, 1)]))
--- checks
_d = date
assert ish_kunlari(_d(2026, 9, 7), _d(2026, 9, 11)) == 5, "Dushanbadan jumagacha 5 kun: ikkala chegara ham kiradi."
assert ish_kunlari(_d(2026, 9, 5), _d(2026, 9, 6)) == 0, "Shanba va yakshanba ish kuni emas."
assert ish_kunlari(_d(2026, 8, 31), _d(2026, 9, 6), [_d(2026, 9, 1), _d(2026, 9, 5)]) == 4, "Bayram dam olish kuniga tushsa, ikki marta ayrilmasin."
assert ish_kunlari(_d(2028, 2, 28), _d(2028, 3, 1)) == 3, "Kabisa yilini ham hisobga oling."
try:
    ish_kunlari(_d(2026, 9, 2), _d(2026, 9, 1)); raise AssertionError("boshi > oxiri bo'lsa, ValueError chiqaring.")
except ValueError: pass
--- solution
from datetime import date, timedelta

def ish_kunlari(boshi, oxiri, bayramlar=()):
    if boshi > oxiri:
        raise ValueError("boshi oxiridan keyin")
    dam = set(bayramlar)
    kunlar = (boshi + timedelta(days=i) for i in range((oxiri - boshi).days + 1))
    return sum(k.weekday() < 5 and k not in dam for k in kunlar)

print(ish_kunlari(date(2026, 8, 31), date(2026, 9, 6), [date(2026, 9, 1)]))
--- hints
- weekday(): dushanba 0, shanba 5, yakshanba 6.
- Kunlar soni: (oxiri - boshi).days + 1
--- expected
4
