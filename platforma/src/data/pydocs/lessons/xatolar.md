Dastur ishlayotganda chiqadigan xato **istisno** (exception) deyiladi. U ushlanmasa, dastur to'xtaydi. `try` va `except` xatoga javob berishga imkon beradi.

```python run error
print("boshlandi")
print(10 / 0)
print("bu satr bajarilmaydi")
```

```python run
try:
    print(10 / 0)
except ZeroDivisionError:
    print("Nolga bo'lib bo'lmaydi")
print("dastur davom etadi")
```

## Har xil xatolar

```python run
def bolish(a, b):
    try:
        return int(a) / int(b)
    except ZeroDivisionError:
        return "nolga bo'lish"
    except ValueError as xato:
        return f"son emas: {xato}"

print(bolish("10", "4"))
print(bolish("10", "0"))
print(bolish("o'n", "2"))
```

Ko'p uchraydigan turlar: `ValueError` (qiymat noto'g'ri), `TypeError` (tur mos emas), `KeyError` va `IndexError` (element yo'q), `FileNotFoundError` (fayl yo'q).

> Yalang'och `except:` yozmang: u hamma xatoni, hatto imlo xatoingizni ham yashirib yuboradi. Faqat **kutayotgan** xatoingizni ushlang.

## else va finally

`else` — xato bo'lmasa, `finally` — har qanday holatda bajariladi:

```python run
def oqi(matn):
    try:
        son = int(matn)
    except ValueError:
        print("xato")
    else:
        print("son:", son)
    finally:
        print("tugadi")

oqi("7")
oqi("yetti")
```

## O'zingiz xato chiqarish

Funksiyaga noto'g'ri qiymat kelsa, `raise` bilan darhol xabar bering:

```python run
def tezlik_ber(foiz):
    if not 0 <= foiz <= 100:
        raise ValueError(f"tezlik 0-100 oralig'ida bo'lsin, keldi: {foiz}")
    return foiz

try:
    tezlik_ber(150)
except ValueError as xato:
    print("Xato:", xato)
```

## O'z xato turingiz

```python run
class BatareyaXatosi(Exception):
    """Batareya quvvati yetmaganda chiqadi."""

def yur(quvvat):
    if quvvat < 10:
        raise BatareyaXatosi(f"quvvat {quvvat}%")
    print("yurdi")

try:
    yur(5)
except BatareyaXatosi as xato:
    print("Zaryadlang:", xato)
```
--- task
`aktyor` lug'atida familiya yo'q bo'lishi mumkin. `familiya_ol()` funksiyasini shunday o'zgartiringki, familiya bo'lsa uni, `KeyError` chiqsa `"noma'lum"` matnini qaytarsin. `try/except` ishlating.
--- starter
aktyor = {"ism": "Jasur", "kasb": "aktyor"}

def familiya_ol(odam):
    return odam["ism"]

print(familiya_ol(aktyor))
print(familiya_ol({"ism": "Ali", "familiya": "Valiyev"}))
--- checks
import ast as _a
assert familiya_ol({"familiya": "Karimova"}) == "Karimova", "Familiya bor bo'lsa, o'shani qaytaring."
assert familiya_ol({}) == "noma'lum", "Familiya yo'q bo'lsa, «noma'lum» qaytishi kerak."
assert any(isinstance(n, _a.Try) for n in _a.walk(_a.parse(_src))), "try/except ishlating."
_h = [h for n in _a.walk(_a.parse(_src)) if isinstance(n, _a.Try) for h in n.handlers]
assert all(h.type is not None for h in _h), "Yalang'och except: o'rniga except KeyError: yozing."
--- solution
aktyor = {"ism": "Jasur", "kasb": "aktyor"}

def familiya_ol(odam):
    try:
        return odam["familiya"]
    except KeyError:
        return "noma'lum"

print(familiya_ol(aktyor))
print(familiya_ol({"ism": "Ali", "familiya": "Valiyev"}))
--- hints
- try ichida return odam["familiya"] yozing.
- except KeyError: return "noma'lum"
--- expected
noma'lum
Valiyev
