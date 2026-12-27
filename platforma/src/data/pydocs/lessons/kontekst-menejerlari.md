Fayl, tarmoq ulanishi, qulf, tranzaksiya — hammasida bir xil qoida bor: olingan resurs **har qanday holatda** qaytarilishi kerak. `with` shuni kafolatlaydi.

## with nima qiladi

```python run
class Resurs:
    def __enter__(self):
        print("ochildi")
        return self                 # as dan keyingi nomga shu tushadi
    def __exit__(self, tur, qiymat, tb):
        print("yopildi, xato:", tur.__name__ if tur else None)
        return False                # xato yuqoriga uzatiladi

with Resurs() as r:
    print("ishlayapti")

try:
    with Resurs():
        raise ValueError("nosozlik")
except ValueError as xato:
    print("tashqarida ushlandi:", xato)
```

`__exit__` xato turi, qiymati va traceback'ni oladi. U **rost** qiymat qaytarsa, xato bosiladi. Buni faqat ataylab qiling.

`__enter__` ning o'zi xato bersa, `__exit__` chaqirilmaydi: yarim ochilgan resursni `__enter__` o'zi tozalashi kerak.

## contextmanager

Klass yozish o'rniga generator: `yield` gacha — ochish, keyin — yopish. `try/finally` **shart**, aks holda blokda xato chiqsa, yopish bajarilmaydi:

```python run
from contextlib import contextmanager
import time

@contextmanager
def vaqt(nom):
    t = time.perf_counter()
    try:
        yield
    finally:
        print(f"{nom}: {'tez' if time.perf_counter() - t < 5 else 'sekin'}")

with vaqt("hisob"):
    sum(range(100_000))
```

Vaqtincha o'zgartirib, keyin qaytarish — testlarda ko'p uchraydigan naqsh:

```python run
from contextlib import contextmanager

@contextmanager
def vaqtincha(lugat, **yangi):
    eski = dict(lugat)
    lugat.update(yangi)
    try:
        yield lugat
    finally:
        lugat.clear()
        lugat.update(eski)

sozlama = {"debug": False}
with vaqtincha(sozlama, debug=True, port=1):
    print(sozlama)
print(sozlama)
```

## Tranzaksiya

Hammasi bajarilsin yoki hech biri. Ma'lumotlar bazasi kutubxonalari `with` ni shunday ishlatadi:

```python run
import copy
from contextlib import contextmanager

@contextmanager
def tranzaksiya(holat):
    nusxa = copy.deepcopy(holat)
    try:
        yield holat
    except Exception:
        holat.clear()
        holat.update(nusxa)       # orqaga qaytarish (rollback)
        raise

hisob = {"ali": 100, "vali": 50}
try:
    with tranzaksiya(hisob):
        hisob["ali"] -= 80
        raise ConnectionError("aloqa uzildi")
except ConnectionError as xato:
    print(xato, hisob)
```

## Bir nechta resurs

Chapdan o'ngga ochiladi, **teskari** tartibda yopiladi. Qavs uzun ro'yxatni bo'lishga imkon beradi (3.10):

```python run
from contextlib import contextmanager

@contextmanager
def r(nom):
    print("+", nom)
    yield nom
    print("-", nom)

with (
    r("ulanish") as a,
    r("kursor") as b,
):
    print(a, b)
```

## contextlib dagi tayyorlari

| Vosita | Vazifasi |
| --- | --- |
| `suppress(Xato)` | ko'rsatilgan xatoni e'tiborsiz qoldirish |
| `closing(x)` | `close()` metodi bor obyektni yopish |
| `redirect_stdout(f)` | `print` natijasini ushlash |
| `nullcontext(x)` | "hech narsa qilmaydigan" menejer |
| `ExitStack` | soni oldindan noma'lum resurslar |

```python run
from contextlib import redirect_stdout, ExitStack
import io

b = io.StringIO()
with redirect_stdout(b):
    print("yashirin")
print("ushlandi:", b.getvalue().strip())

with ExitStack() as stek:
    for nom in ("a", "b"):
        stek.callback(print, "tozalandi:", nom)
    print("ish")
```

Asinxron kodda `async with` ishlatiladi, u `__aenter__` va `__aexit__` metodlarini chaqiradi.
--- task
`atomik_yoz(yol)` kontekst menejerini yozing. Fayl yarim yozilgan holda qolmasligi kerak:

- blok ichida vaqtinchalik `yol + ".tmp"` fayliga yoziladi;
- blok **xatosiz** tugasa, vaqtinchalik fayl asl fayl o'rniga ko'chiriladi (`os.replace`);
- xato chiqsa, vaqtinchalik fayl o'chiriladi, asl fayl **o'zgarmaydi**, xato yuqoriga uzatiladi.
--- starter
import os
from contextlib import contextmanager

@contextmanager
def atomik_yoz(yol):
    with open(yol, "w", encoding="utf-8") as f:
        yield f

with open("sozlama.txt", "w", encoding="utf-8") as f:
    f.write("eski")
try:
    with atomik_yoz("sozlama.txt") as f:
        f.write("yarim")
        raise RuntimeError("uzildi")
except RuntimeError as xato:
    print("xato:", xato)
print(open("sozlama.txt", encoding="utf-8").read())
print(os.path.exists("sozlama.txt.tmp"))
--- checks
open("_t.txt", "w").write("asl")
with atomik_yoz("_t.txt") as _f:
    _f.write("yangi")
    _f.flush()
    assert open("_t.txt").read() == "asl", "Blok tugamaguncha asl fayl o'zgarmasin."
assert open("_t.txt").read() == "yangi", "Blok tugagach, yangi mazmun asl faylda bo'lsin."
_ok = False
try:
    with atomik_yoz("_t.txt") as _f:
        _f.write("yarim")
        raise KeyError("x")
except KeyError:
    _ok = True
assert _ok, "Xato yuqoriga uzatilsin."
assert open("_t.txt").read() == "yangi", "Xato chiqsa, asl fayl o'zgarmasin."
assert not os.path.exists("_t.txt.tmp"), "Vaqtinchalik fayl o'chirilsin."
--- solution
import os
from contextlib import contextmanager

@contextmanager
def atomik_yoz(yol):
    vaqtinchalik = yol + ".tmp"
    try:
        with open(vaqtinchalik, "w", encoding="utf-8") as f:
            yield f
        os.replace(vaqtinchalik, yol)
    except BaseException:
        if os.path.exists(vaqtinchalik):
            os.remove(vaqtinchalik)
        raise

with open("sozlama.txt", "w", encoding="utf-8") as f:
    f.write("eski")
try:
    with atomik_yoz("sozlama.txt") as f:
        f.write("yarim")
        raise RuntimeError("uzildi")
except RuntimeError as xato:
    print("xato:", xato)
print(open("sozlama.txt", encoding="utf-8").read())
print(os.path.exists("sozlama.txt.tmp"))
--- hints
- Generator ichida yield atrofini try/except bilan o'rang.
- os.replace faylni yopgandan keyin, ya'ni ichki with dan tashqarida chaqiriladi.
--- expected
xato: uzildi
eski
False
