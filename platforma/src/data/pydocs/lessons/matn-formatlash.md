Hisobot, xabar yoki jurnal yozuvi — hammasida tayyor matn ichiga qiymat joylash kerak. Python'da buning uch usuli bor. Yangi kodda **f-satr** yoziladi, qolgan ikkitasini esa o'qib tushunish uchun bilish kerak.

## f-satr

Matn oldiga `f` qo'yiladi, `{ }` ichidagi ifoda hisoblanib, o'rniga natija yoziladi (Python 3.6 dan):

```python run
mijoz = "Karimova D."
summa = 1250000
print(f"Mijoz: {mijoz}, to'lov: {summa} so'm")
print(f"QQS bilan: {summa * 1.12:.0f}, bosh harflar: {mijoz.upper()}")
print(f"Qavsning o'zi: {{ }}")
```

## Format tavsifi

Ikki nuqtadan keyin **ko'rinish** beriladi. Umumiy tuzilishi:

`{qiymat:[to'ldiruvchi][tekislash][ishora][kenglik][ajratgich][.aniqlik][tur]}`

| Yozuv | Ma'nosi | Natija |
| --- | --- | --- |
| `{3.14159:.2f}` | verguldan keyin 2 xona | `3.14` |
| `{1234567:,}` | minglik ajratgich | `1,234,567` |
| `{0.256:.1%}` | foiz | `25.6%` |
| `{42:05d}` | nol bilan to'ldirish | `00042` |
| `{255:x}` `{5:b}` | o'n oltilik, ikkilik | `ff` `101` |
| `{12345.678:.3e}` | ilmiy ko'rinish | `1.235e+04` |
| `{7:+d}` | ishorani doim ko'rsatish | `+7` |
| `{'a':<5}` `{'a':>5}` `{'a':^5}` | chapga, o'ngga, o'rtaga | |

```python run
print(f"{1234567:,}".replace(",", " "))     # 1 234 567
print(f"[{'chap':<10}] [{'ong':>10}] [{'orta':*^10}]")
print(f"{12345.678:.3e} {255:#x} {-7:+d}")

kenglik, aniqlik = 12, 3
print(f"[{2.718281828:{kenglik}.{aniqlik}f}]")   # tavsif ichida ham o'zgaruvchi
```

## Jadval chiqarish

Kenglik va tekislash birga matnli jadval beradi:

```python run
savdo = [("Noutbuk", 3, 8_900_000), ("Monitor", 12, 2_150_000), ("Sichqoncha", 40, 95_000)]

print(f"{'Mahsulot':<12}{'Soni':>6}{'Summa':>16}")
print("-" * 34)
for nom, soni, narx in savdo:
    print(f"{nom:<12}{soni:>6}{soni * narx:>16,}")
```

## Sana va vaqt

Sana obyektlari o'z format tavsifini tushunadi:

```python run
from datetime import datetime

vaqt = datetime(2026, 9, 1, 8, 30)
print(f"{vaqt:%d.%m.%Y %H:%M}")
print(f"{vaqt:%Y-%m-%d}")
```

## Xato qidirishda: = va !r

`{nom=}` nomni ham, qiymatni ham chiqaradi. `!r` esa obyektning `repr()` ko'rinishini beradi, unda ko'zga ko'rinmas belgilar ham bilinadi:

```python run
kiritilgan = "5 \n"
print(f"{kiritilgan!r}")
print(f"{len(kiritilgan)=}")
```

`str()` odam uchun, `repr()` dasturchi uchun mo'ljallangan ko'rinish.

## format() metodi

Andoza oldindan tayyor, qiymatlar esa keyin keladigan joyda qulay. Format tavsifi f-satrdagi bilan bir xil:

```python run
andoza = "{shahar}: {harorat:.1f} °C"
for m in [{"shahar": "Toshkent", "harorat": 31.456}, {"shahar": "Nukus", "harorat": 28}]:
    print(andoza.format(**m))
print("{0} {1} {0}".format("a", "b"))
```

> Foydalanuvchidan kelgan matnni **andoza** sifatida `format()` ga bermang: u orqali obyektning ichki atributlarini o'qish mumkin. Bunday holat uchun `string.Template` bor.

## % operatori

C tilidan kelgan eng eski usul. Eski kodda va `logging` modulida uchraydi:

```python run
ism, yosh = "Jasur", 35
print("%s %d yoshda" % (ism, yosh))
print("Narxi: %.2f, kodi: %x" % (12.5, 255))
print("Ro'yxat: %s" % [1, 2, 3])
```

| Belgi | Ma'nosi |
| --- | --- |
| `%s` | matn, istalgan obyekt |
| `%d` | butun son |
| `%f` `%.2f` | kasr son, 2 xona bilan |
| `%x` `%X` | o'n oltilik son |

Bu usulning kamchiligi: qiymat yagona tuple bo'lsa, u argumentlar ro'yxati deb qabul qilinadi va `"%s" % (1, 2)` xato beradi.

## Qaysi birini tanlash kerak

- Yangi kod — f-satr: qisqa, tez va o'qilishi oson.
- Andoza alohida saqlansa — `format()`.
- SQL so'rov yoki buyruq qatori yig'ish uchun **hech biri** yaramaydi: u SQL in'ektsiyasiga yo'l ochadi. Ma'lumotlar bazasi kutubxonasining parametrlaridan foydalaning.
--- task
`malumot` ichida ism, familiya va qoldiq summa bor. `xabar` o'zgaruvchisiga formatlash yordamida quyidagi matnni yozing (summa verguldan keyin 2 xona bilan):

`Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.`
--- starter
malumot = ("Ali", "Valiyev", 53.44)
ism, familiya, summa = malumot

xabar = "Salom!"
print(xabar)
--- checks
assert xabar == "Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.", f"Hozirgi matn: {xabar}"
assert "{" in _src or "%" in _src, "Qiymatlarni qo'lda yozmang, formatlashdan foydalaning."
--- solution
malumot = ("Ali", "Valiyev", 53.44)
ism, familiya, summa = malumot

xabar = f"Salom, {ism} {familiya}! Hisobingizda {summa:.2f} dollar bor."
print(xabar)
--- hints
- Matn oldiga f qo'ying: f"Salom, {ism}..."
- 2 xona uchun: {summa:.2f}
--- expected
Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.
--- task
`chek(mahsulotlar)` funksiyasi `(nom, soni, narx)` ro'yxatidan jadval matnini qaytarsin:

- nom — 12 belgi, chapga; soni — 4 belgi, o'ngga; summa (`soni * narx`) — 12 belgi, o'ngga, minglar **vergul** bilan;
- 12 belgidan uzun nom 11 belgigacha qisqarib, oxiriga `…` qo'yiladi;
- keyin 28 ta `-` va oxirida `Jami` satri: `Jami` 16 belgi chapga, summa 12 belgi o'ngga.
--- starter
def chek(mahsulotlar):
    return "\n".join(f"{nom} {soni} {soni * narx}" for nom, soni, narx in mahsulotlar)

print(chek([("Daftar", 10, 4500), ("Elektr choynak", 1, 349000)]))
--- checks
_j = ["Daftar        10      45,000", "Elektr choy…   1     349,000", "-" * 28, "Jami                 394,000"]
_k = chek([("Daftar", 10, 4500), ("Elektr choynak", 1, 349000)]).splitlines()
for _x, _y in zip(_k, _j):
    assert _x == _y, f"Satr «{_y}» bo'lishi kerak, hozir «{_x}»."
assert len(_k) == 4, f"4 satr bo'lishi kerak, hozir {len(_k)}."
assert chek([("a" * 12, 1, 1)]).splitlines()[0].startswith("a" * 12), "Aynan 12 belgili nom qisqarmasin."
assert chek([]).splitlines() == ["-" * 28, "Jami" + " " * 23 + "0"], "Bo'sh chekda ham chiziq va Jami 0 chiqsin."
--- solution
def chek(mahsulotlar):
    satrlar, jami = [], 0
    for nom, soni, narx in mahsulotlar:
        if len(nom) > 12:
            nom = nom[:11] + "…"
        summa = soni * narx
        jami += summa
        satrlar.append(f"{nom:<12}{soni:>4}{summa:>12,}")
    satrlar += ["-" * 28, f"{'Jami':<16}{jami:>12,}"]
    return "\n".join(satrlar)

print(chek([("Daftar", 10, 4500), ("Elektr choynak", 1, 349000)]))
--- hints
- {summa:>12,} — 12 belgi, o'ngga, minglar vergul bilan.
- Qisqartirishni formatlashdan oldin alohida bajaring.
--- expected
Daftar        10      45,000
Elektr choy…   1     349,000
----------------------------
Jami                 394,000
