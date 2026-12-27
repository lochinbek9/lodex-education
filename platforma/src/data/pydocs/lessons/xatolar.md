Dastur ishlayotganda xato chiqishi muqarrar: foydalanuvchi noto'g'ri qiymat kiritadi, tarmoq uziladi, fayl topilmaydi. Python bunday holatni **istisno** (exception) obyekti orqali bildiradi. U ushlanmasa, dastur to'xtaydi va traceback chiqadi.

```python run error
print("boshlandi")
print(a)
print("bu satr bajarilmaydi")
```

## try va except

Xato chiqishi mumkin bo'lgan kod `try` ichiga, unga javob `except` ga yoziladi. Masalan, 5 elementli ketma-ketlikdan 8 ta qiymat kerak, yetishmaganlari 0 bo'lsin:

```python run
qiymatlar = (1, 2, 3, 4, 5)

for i in range(8):
    try:
        print(qiymatlar[i], end=" ")
    except IndexError:
        print(0, end=" ")
```

`try` ichida xato chiqishi bilan blokning qolgani tashlab ketiladi. Shuning uchun `try` ga iloji boricha **kam** kod yozing: aks holda xato qaysi satrdan chiqqani bilinmaydi.

## Bir nechta tur

```python run
def bolish(a, b):
    try:
        return float(a) / float(b)
    except ZeroDivisionError:
        return "nolga bo'lish"
    except (ValueError, TypeError) as xato:
        return f"{type(xato).__name__}: {xato}"

print(bolish("10", 4))
print(bolish(10, 0))
print(bolish("o'n", 2))
print(bolish(None, 2))
```

`except` lar yuqoridan pastga tekshiriladi va **quyi klasslar ham** mos keladi, shuning uchun aniqrog'i oldin yoziladi.

## Istisnolar ierarxiyasi

```
BaseException
 ├── KeyboardInterrupt, SystemExit
 └── Exception
      ├── ArithmeticError ── ZeroDivisionError
      ├── LookupError ────── IndexError, KeyError
      ├── OSError ────────── FileNotFoundError, PermissionError
      ├── ValueError ─────── UnicodeDecodeError
      ├── TypeError, AttributeError, NameError
      └── RuntimeError ───── RecursionError
```

```python run
print(issubclass(KeyError, LookupError))
print([k.__name__ for k in FileNotFoundError.__mro__][:4])
```

> Yalang'och `except:` yozmang: u `Ctrl+C` ni ham, imlo xatongizni ham yutib yuboradi. `except Exception: pass` ham deyarli shunday xavfli: xato yo'qolmaydi, faqat ko'rinmay qoladi. Faqat **nima qilishni biladigan** xatongizni ushlang.

## else va finally

`else` — xato bo'lmaganda, `finally` — har qanday holatda, hatto `return` dan keyin ham bajariladi. Resursni bo'shatish shu yerga yoziladi:

```python run
def oqi(matn):
    try:
        son = int(matn)
    except ValueError:
        print("xato qiymat")
        return None
    else:
        print("aylandi")
        return son
    finally:
        print("tozalash")

print(oqi("7"))
print(oqi("yetti"))
```

`finally` ichida `return` yozmang: u chiqayotgan xatoni jimgina yo'q qiladi.

## raise

Funksiya o'z vazifasini bajara olmasa, `None` yoki `-1` qaytarish o'rniga xato chiqargani ma'qul: chaqiruvchi uni e'tiborsiz qoldira olmaydi.

```python run
def ildiz(x):
    if not isinstance(x, (int, float)):
        raise TypeError(f"son kerak, {type(x).__name__} berildi")
    if x < 0:
        raise ValueError(f"manfiy son: {x}")
    return x ** 0.5

for qiymat in (16, -4, "to'rt"):
    try:
        print(ildiz(qiymat))
    except (TypeError, ValueError) as xato:
        print(type(xato).__name__, "|", xato)
```

`except` ichida argumentsiz `raise` o'sha xatoni **qayta** chiqaradi. Bu xatoni qayd etib, yuqoriga uzatishda kerak.

## Xatolar zanjiri

Quyi darajadagi texnik xatoni o'z sohangiz xatosiga aylantirganda `from` asl sababni saqlaydi:

```python run
class SozlamaXatosi(Exception):
    """Sozlama fayli yaroqsiz."""

def port_ol(sozlama):
    try:
        return int(sozlama["port"])
    except (KeyError, ValueError) as xato:
        raise SozlamaXatosi("port noto'g'ri ko'rsatilgan") from xato

try:
    port_ol({"port": "sakson"})
except SozlamaXatosi as xato:
    print(xato)
    print("sababi:", repr(xato.__cause__))
```

O'z xato turlaringizni bitta umumiy klassdan meros qiling, masalan `class IlovaXatosi(Exception)`. Shunda chaqiruvchi ularning hammasini bitta `except` bilan ushlay oladi.

## Ikki uslub: LBYL va EAFP

"Sakrashdan oldin qara" (LBYL) — avval tekshirish. "Kechirim so'rash osonroq" (EAFP) — bajarib ko'rib, xatoni ushlash. Python'da ikkinchisi ko'proq ishlatiladi: tekshiruv bilan amal orasida holat o'zgarib qolishi mumkin (fayl o'chirilishi, masalan).

```python run
d = {"a": "12"}

if "a" in d and d["a"].isdigit():      # LBYL
    print(int(d["a"]))

try:                                   # EAFP
    print(int(d["b"]))
except (KeyError, ValueError):
    print("qiymat yo'q yoki son emas")
```

## with: resurslarni boshqarish

Kontekst menejeri `try/finally` ni o'zida yashiradi. O'zingiznikini `contextlib` bilan yozish oson:

```python run
from contextlib import contextmanager, suppress

@contextmanager
def ulanish(nom):
    print("ochildi:", nom)
    try:
        yield nom.upper()
    finally:
        print("yopildi:", nom)

try:
    with ulanish("baza") as u:
        print("ishlayapti:", u)
        raise RuntimeError("so'rov bajarilmadi")
except RuntimeError as xato:
    print(xato)

with suppress(FileNotFoundError):      # shu xatoni ataylab e'tiborsiz qoldirish
    open("yoq.txt")
print("davom etdi")
```

## Traceback va logging

Haqiqiy dasturda `print` o'rniga `logging` ishlatiladi. `logging.exception()` xabar bilan birga to'liq traceback'ni ham yozadi:

```python run
import traceback

try:
    {}["kalit"]
except KeyError:
    print(traceback.format_exc().splitlines()[-1])
```

`assert` tashqi ma'lumotni tekshirish uchun **emas**: `python -O` bilan ishga tushirilganda u o'chib qoladi. U dasturchining o'z taxminlarini tekshiradi.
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
--- task
Xatolar ierarxiyasini yozing: `TolovXatosi(Exception)`, undan `MablagYetmaydi` (atributi `yetishmaydi`) va `KartaTopilmadi`.

`tola(kartalar, raqam, summa)`:

- karta bo'lmasa, `KartaTopilmadi`, asl `KeyError` **sabab** sifatida ulansin (`raise ... from`);
- mablag' yetmasa, `MablagYetmaydi`, `yetishmaydi` — qancha kamligi;
- summa musbat bo'lmasa, `ValueError`;
- aks holda qoldiqni kamaytirib, yangi qoldiqni qaytaradi.
--- starter
class TolovXatosi(Exception):
    pass

def tola(kartalar, raqam, summa):
    kartalar[raqam] -= summa
    return kartalar[raqam]

k = {"8600": 500}
print(tola(k, "8600", 200))
--- checks
for _n in ("MablagYetmaydi", "KartaTopilmadi"):
    assert isinstance(globals().get(_n), type) and issubclass(globals()[_n], TolovXatosi), f"{_n} klassi TolovXatosi dan meros olsin."
_k = {"a": 500}
assert tola(_k, "a", 200) == 300 and _k == {"a": 300}, "Muvaffaqiyatli to'lov: qoldiq 300."
def _x(*a):
    try:
        tola(_k, *a)
    except Exception as e:
        return e
_e = _x("yoq", 5)
assert type(_e) is KartaTopilmadi, f"Karta yo'q: KartaTopilmadi kerak, hozir {type(_e).__name__}."
assert isinstance(_e.__cause__, KeyError), "raise KartaTopilmadi(...) from xato — sababni ulang."
_e = _x("a", 350)
assert type(_e) is MablagYetmaydi and _e.yetishmaydi == 50, "MablagYetmaydi, yetishmaydi = 50 bo'lsin."
assert _k == {"a": 300}, "Xatoda qoldiq o'zgarmasin."
assert type(_x("a", 0)) is ValueError and type(_x("a", -5)) is ValueError and _k == {"a": 300}, "Summa musbat bo'lmasa, ValueError."
--- solution
class TolovXatosi(Exception):
    pass

class KartaTopilmadi(TolovXatosi):
    pass

class MablagYetmaydi(TolovXatosi):
    def __init__(self, yetishmaydi):
        super().__init__(f"{yetishmaydi} yetishmaydi")
        self.yetishmaydi = yetishmaydi

def tola(kartalar, raqam, summa):
    if summa <= 0:
        raise ValueError("summa musbat bo'lsin")
    try:
        qoldiq = kartalar[raqam]
    except KeyError as xato:
        raise KartaTopilmadi(raqam) from xato
    if summa > qoldiq:
        raise MablagYetmaydi(summa - qoldiq)
    kartalar[raqam] = qoldiq - summa
    return kartalar[raqam]

k = {"8600": 500}
print(tola(k, "8600", 200))
--- hints
- O'z __init__ ingizda super().__init__(xabar) ni ham chaqiring.
- except KeyError as xato: raise KartaTopilmadi(raqam) from xato
--- expected
300
