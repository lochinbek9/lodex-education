Shart dasturning qaysi yo'ldan borishini belgilaydi. Shartdagi ifoda `bool` qiymatga keltiriladi: `True` yoki `False`.

```python run
x = 2
print(x == 2, x == 3, x != 3)
print(x < 3, x >= 2)
```

`=` qiymat beradi, `==` tenglikni tekshiradi. Python `if x = 2:` yozuvini sintaksis xatosi deb rad etadi.

## if, elif, else

```python run
ball = 78

if ball >= 86:
    baho = "a'lo"
elif ball >= 71:
    baho = "yaxshi"
elif ball >= 56:
    baho = "qoniqarli"
else:
    baho = "qoniqarsiz"
print(baho)
```

Shartlar yuqoridan pastga tekshiriladi va **birinchi** rost shoxga kirilgach, qolganlari qaralmaydi. Shuning uchun `elif ball >= 71` ichida `ball < 86` ekani allaqachon ma'lum. Shartlar tartibini almashtirsangiz, natija o'zgaradi.

Hali yozilmagan shoxga `pass` qo'yiladi: Python'da blok bo'sh bo'lishi mumkin emas.

## Taqqoslashlar zanjiri

```python run
harorat = 21
print(18 <= harorat <= 25)
print(1 < 3 > 2)         # (1 < 3) and (3 > 2)
```

Zanjirda o'rtadagi ifoda faqat bir marta hisoblanadi.

## and, or, not

```python run
yosh, tajriba = 29, 4

if yosh >= 21 and tajriba >= 3:
    print("Talabga mos")
if not (yosh < 18 or yosh > 65):
    print("Mehnat yoshida")
```

`and` va `or` **qisqa tutashuv** bilan ishlaydi: natija ma'lum bo'lishi bilan o'ng tomon hisoblanmaydi. Bu xatodan himoyalanish uchun ishlatiladi:

```python run
def tekshir(nom, qiymat):
    print("  hisoblandi:", nom)
    return qiymat

print(tekshir("chap", False) and tekshir("o'ng", True))

sonlar = []
print(len(sonlar) > 0 and sonlar[0] > 10)     # bo'sh ro'yxatda xato chiqmaydi
```

Ular `bool` emas, **operandlardan birini** qaytaradi. Shu bilan standart qiymat beriladi:

```python run
nom = ""
print(nom or "Noma'lum")
print(0 or [] or "oxirgisi")
print("a" and "b")

chegirma = 0
print(chegirma or 10)      # ehtiyot bo'ling: 0 ham "yolg'on" edi
print(chegirma if chegirma is not None else 10)
```

> `if x == 1 or 2:` doim rost, chunki u `(x == 1) or 2` deb o'qiladi. To'g'risi: `if x in (1, 2):`.

## Rostlik qiymati

Har qanday obyektni shart sifatida ishlatish mumkin. Quyidagilar **yolg'on** hisoblanadi, qolgan deyarli hamma narsa rost:

- `False`, `None`;
- nol: `0`, `0.0`;
- bo'sh to'plamlar: `""`, `[]`, `()`, `{}`, `set()`.

```python run
for qiymat in [0, 0.0, "", " ", "0", [], [0], None]:
    print(f"{qiymat!r:5} -> {bool(qiymat)}")
```

Shuning uchun `if len(savat) > 0:` o'rniga `if savat:` yoziladi. Lekin `0` yoki bo'sh matn **to'g'ri qiymat** bo'lishi mumkin bo'lsa, `is not None` deb aniq tekshiring.

## in operatori

Element to'plamda bor-yo'qligini tekshiradi. Ro'yxatda u elementlarni birma-bir ko'radi, `set` va `dict` da esa deyarli darhol topadi:

```python run
print("Karimov" in ["Aliyeva", "Karimov"])
print("kent" in "Toshkent")
print("narx" not in {"nom": "Monitor"})
```

## == va is

`==` **qiymatlarni**, `is` esa **bitta obyekt** ekanini tekshiradi:

```python run
x = [1, 2, 3]
y = [1, 2, 3]
print(x == y, x is y)
z = x
print(x is z)
```

CPython kichik sonlar va ba'zi matnlarni qayta ishlatadi, shu sabab ular uchun `is` tasodifan `True` berishi mumkin. Bunga tayanib bo'lmaydi: `is` ni faqat `None` kabi yagona obyektlar bilan ishlating.

## Shartli ifoda

```python run
qoldiq = -15000
holat = "qarzdor" if qoldiq < 0 else "faol"
print(holat)
```

U qiymat tanlash uchun. Ichma-ich yozilsa, o'qib bo'lmaydi, unda oddiy `if` ishlating.

## Chuqur ichma-ich shartdan qochish

Noto'g'ri holatlarni **boshida** qaytarib yuborsangiz, asosiy mantiq bitta darajada qoladi:

```python run
def chegirma(mijoz):
    if mijoz is None:
        return 0
    if not mijoz["faol"]:
        return 0
    return 15 if mijoz["xarid"] > 1_000_000 else 5

print(chegirma(None), chegirma({"faol": True, "xarid": 2_500_000}))
```

## match

Python 3.10 dan **tuzilish bo'yicha moslash** bor. U shunchaki `switch` emas: ma'lumot shaklini tekshiradi va bir yo'la qismlarga ajratadi. `_` — qolgan hamma holat:

```python run
def bajar(buyruq):
    match buyruq.split():
        case ["chiq"] | ["exit"]:
            return "dastur tugadi"
        case ["och", fayl]:
            return f"{fayl} ochildi"
        case ["nusxa", manba, *joylar] if joylar:
            return f"{manba} -> {len(joylar)} ta joyga"
        case _:
            return "noma'lum buyruq"

for b in ["och hisobot.txt", "nusxa a.txt b/ c/", "nusxa a.txt", "exit"]:
    print(bajar(b))
```
--- task
O'zgaruvchilar qiymatini shunday o'zgartiringki, **har bir** `if` sharti rost bo'lsin va beshala satr ham chiqsin. `if` qismiga tegmang.
--- starter
# Shu qiymatlarni o'zgartiring
son = 10
ikkinchi_son = 10
birinchi_royxat = []
ikkinchi_royxat = [1, 2, 3]

if son > 15:
    print("1")
if birinchi_royxat:
    print("2")
if len(ikkinchi_royxat) == 2:
    print("3")
if len(birinchi_royxat) + len(ikkinchi_royxat) == 5:
    print("4")
if birinchi_royxat and birinchi_royxat[0] == 1 and not ikkinchi_son:
    print("5")
--- checks
assert "if son > 15" in _src and "not ikkinchi_son" in _src, "if shartlarini o'zgartirmang, faqat qiymatlarni almashtiring."
_l = _out.split()
for _n, _m in [("1", "son 15 dan katta bo'lishi kerak."), ("2", "birinchi_royxat bo'sh bo'lmasin."), ("3", "ikkinchi_royxatda 2 ta element bo'lishi kerak."), ("4", "Ikkala ro'yxatda jami 5 ta element bo'lishi kerak."), ("5", "birinchi_royxat 1 dan boshlansin, ikkinchi_son esa 0 bo'lsin.")]:
    assert _n in _l, _m
--- solution
son = 16
ikkinchi_son = 0
birinchi_royxat = [1, 2, 3]
ikkinchi_royxat = [1, 2]

if son > 15:
    print("1")
if birinchi_royxat:
    print("2")
if len(ikkinchi_royxat) == 2:
    print("3")
if len(birinchi_royxat) + len(ikkinchi_royxat) == 5:
    print("4")
if birinchi_royxat and birinchi_royxat[0] == 1 and not ikkinchi_son:
    print("5")
--- hints
- Bo'sh ro'yxat va 0 soni shartda «yolg'on» hisoblanadi.
- Ikkinchi ro'yxatda 2 ta element bo'lsa, birinchisida nechta bo'lishi kerak?
--- expected
1
2
3
4
5
--- task
`kabisa(yil)` va `kunlar(yil, oy)` funksiyalarini **`calendar` modulisiz** yozing.

- Kabisa yili: 4 ga bo'linadi, lekin 100 ga bo'linmaydi; 400 ga bo'linsa, baribir kabisa;
- `kunlar` oydagi kunlar sonini qaytaradi. Oy 1–12 oralig'ida bo'lmasa, `None`. `match` ishlatib ko'ring.
--- starter
def kabisa(yil):
    return yil % 4 == 0

def kunlar(yil, oy):
    return 30

print(kabisa(1900), kabisa(2000), kunlar(2028, 2))
--- checks
assert "calendar" not in _src and "datetime" not in _src, "Tayyor modulsiz yozing."
import calendar as _c
for _y in (1900, 2000, 2024, 2026, 2100, 2400):
    assert kabisa(_y) is _c.isleap(_y), f"kabisa({_y}) = {_c.isleap(_y)} bo'lishi kerak."
for _y in (1900, 2000, 2026, 2028):
    for _o in range(1, 13):
        assert kunlar(_y, _o) == _c.monthrange(_y, _o)[1], f"kunlar({_y}, {_o}) = {_c.monthrange(_y, _o)[1]} bo'lishi kerak, hozir {kunlar(_y, _o)}."
assert kunlar(2026, 0) is None and kunlar(2026, 13) is None, "Noto'g'ri oyda None."
--- solution
def kabisa(yil):
    return yil % 4 == 0 and (yil % 100 != 0 or yil % 400 == 0)

def kunlar(yil, oy):
    match oy:
        case 2:
            return 29 if kabisa(yil) else 28
        case 4 | 6 | 9 | 11:
            return 30
        case _ if 1 <= oy <= 12:
            return 31
    return None

print(kabisa(1900), kabisa(2000), kunlar(2028, 2))
--- hints
- yil % 4 == 0 and (yil % 100 != 0 or yil % 400 == 0)
- match da bir nechta qiymat: case 4 | 6 | 9 | 11:
--- expected
False True 29
