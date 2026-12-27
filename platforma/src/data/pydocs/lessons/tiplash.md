Tur izohlari (type hints) dasturni tezlashtirmaydi va bajarilishda tekshirilmaydi. Ularning foydasi boshqa: katta jamoada xatolarni ishga tushirmasdan topadi, muharrirga aniq yordam beradi va hujjat o'rnini bosadi. Bugun ko'p ish e'lonlarida "type hints, mypy" talab sifatida yoziladi.

## Asosiy yozuv

```python run
def ortacha(sonlar: list[float], aniqlik: int = 2) -> float:
    return round(sum(sonlar) / len(sonlar), aniqlik)

shaharlar: dict[str, int] = {"Toshkent": 3_000_000}
nuqta: tuple[float, float] = (41.3, 69.2)
idlar: tuple[int, ...] = (1, 2, 3)          # istalgan uzunlik

print(ortacha([1, 2, 4]))
print(ortacha.__annotations__)
```

Noto'g'ri tur berilsa, dastur baribir ishlayveradi:

```python run
def ikkilantir(x: int) -> int:
    return x * 2

print(ikkilantir("ab"))      # mypy xato deydi, Python esa bajaradi
```

Tekshirish uchun alohida vosita kerak: `python -m mypy dastur.py`. U yuqoridagi satrga shunday javob beradi:

```
error: Argument 1 to "ikkilantir" has incompatible type "str"; expected "int"
```

## None bo'lishi mumkin

Eng ko'p foyda shu yerda: `None` ni tekshirishni unutish — eng keng tarqalgan xatolardan biri.

```python run
def top(ism: str) -> int | None:
    return {"ali": 1}.get(ism)

natija = top("vali")
# natija + 1  -> mypy: Unsupported operand types ("None" and "int")
if natija is not None:
    print(natija + 1)            # shart ichida tur int ga toraydi
else:
    print("topilmadi")
```

`int | None` yozuvi Python 3.10 dan. Eski kodda `Optional[int]` uchraydi, ma'nosi bir xil.

## Umumiy turlarni qabul qilish

Qoida: **argumentda keng, natijada aniq** tur yozing. Funksiya faqat aylanib chiqsa, `list` emas, `Iterable` talab qiling:

```python run
from collections.abc import Iterable, Mapping, Callable

def yigindi(sonlar: Iterable[float]) -> float:
    return sum(sonlar)

def qolla(f: Callable[[int], str], x: int) -> str:
    return f(x)

print(yigindi({1, 2}), yigindi(x for x in (3, 4)), qolla(hex, 255))
```

## Aniq qiymatlar va yozuvlar

```python run
from typing import Literal, TypedDict, NamedTuple, Final

Rejim = Literal["oqish", "yozish"]
MAKS: Final = 100

class Foydalanuvchi(TypedDict):
    ism: str
    yosh: int

class Nuqta(NamedTuple):
    x: float
    y: float = 0.0

def och(yol: str, rejim: Rejim) -> str:
    return f"{yol}:{rejim}"

f: Foydalanuvchi = {"ism": "Laylo", "yosh": 28}
print(och("a.txt", "oqish"), f["ism"], Nuqta(3))
```

`TypedDict` JSON javoblarini, `Literal` cheklangan variantlarni tavsiflaydi.

## Generiklar

Turlar orasidagi **bog'lanishni** bildiradi: ro'yxatda nima bo'lsa, o'sha qaytadi. Python 3.12 da yozuvi soddalashgan:

```python run
from collections.abc import Sequence

def birinchi[T](a: Sequence[T]) -> T | None:
    return a[0] if a else None

class Stek[T]:
    def __init__(self) -> None:
        self._a: list[T] = []
    def qosh(self, x: T) -> None:
        self._a.append(x)
    def ol(self) -> T:
        return self._a.pop()

s = Stek[int]()
s.qosh(5)
print(birinchi("abc"), s.ol())
```

Eski versiyalarda `T = TypeVar("T")` va `class Stek(Generic[T])` yoziladi.

## Protocol

**Duck typing** ning tiplangan ko'rinishi: klass hech narsadan meros olmaydi, kerakli metodi bo'lsa yetarli.

```python run
from typing import Protocol, runtime_checkable

@runtime_checkable
class Yuboruvchi(Protocol):
    def yubor(self, kimga: str, matn: str) -> bool: ...

class Email:
    def yubor(self, kimga: str, matn: str) -> bool:
        print(f"email -> {kimga}: {matn}")
        return True

def xabar_ber(y: Yuboruvchi, kimga: str) -> bool:
    return y.yubor(kimga, "Buyurtma tayyor")

print(xabar_ber(Email(), "a@example.com"), isinstance(Email(), Yuboruvchi))
```

`Protocol` testda soxta obyekt berishni ham osonlashtiradi.

## Any va object

`Any` tekshiruvni **o'chiradi**: u bilan istalgan amal mumkin. `object` esa "istalgan narsa, lekin avval turini tekshir" degani. Noma'lum tur uchun `object` xavfsizroq. `# type: ignore` ni sabab ko'rsatib yozing: `# type: ignore[import-untyped]`.

## Bajarilish paytida tekshirish

Tashqaridan kelgan ma'lumotni izoh himoya qilmaydi. Buning uchun **Pydantic** ishlatiladi, FastAPI ham unga tayanadi:

```python local
from pydantic import BaseModel, Field, ValidationError

class Buyurtma(BaseModel):
    raqam: int
    mijoz: str = Field(min_length=2)
    summa: float = Field(gt=0)

b = Buyurtma.model_validate({"raqam": "17", "mijoz": "Laylo", "summa": 99.5})
print(b.raqam + 1)                   # 18: matn songa aylandi

try:
    Buyurtma.model_validate({"raqam": 1, "mijoz": "L", "summa": -5})
except ValidationError as xato:
    print(xato.error_count())        # 2
```

## Amaliyotga kiritish

- Yangi loyihada `mypy --strict` dan boshlang, eskisida modulma-modul kiriting.
- Avval **ochiq** funksiyalarni tiplang: chegaralarda foyda eng katta.
- CI da mypy ishlamasa, izohlar tez eskiradi va yolg'on hujjatga aylanadi.
--- task
`tekshir(f)` dekoratorini yozing: u tur izohlarini **bajarilish paytida** tekshirsin.

- argument izohdagi turga mos kelmasa, `TypeError`: `yosh: int kutilgan, str berildi`;
- izohsiz parametrlar tekshirilmaydi;
- o'rinli va nomli argumentlar bir xil ishlasin. Faqat oddiy klass turlari (`int`, `str`...) uchrasa yetarli.
--- starter
import functools, inspect

def tekshir(f):
    return f

@tekshir
def xodim(ism: str, yosh: int = 18, izoh=None):
    return f"{ism} ({yosh})"

print(xodim("Ali", yosh=30))
try:
    print(xodim("Ali", "o'ttiz"))
except TypeError as xato:
    print(xato)
--- checks
@tekshir
def _f(a: int, b: str = "x", c=None):
    """hujjat"""
    return (a, b, c)
def _e(*a, **k):
    try:
        _f(*a, **k)
    except TypeError as x:
        return str(x)
    return None
assert _f(1) == (1, "x", None) and _f(1, b="y", c=[]) == (1, "y", []), "To'g'ri chaqiruv odatdagidek ishlasin."
assert _e("1") == "a: int kutilgan, str berildi", f"Xabar: {_e('1')}"
assert _e(1, b=5) == "b: str kutilgan, int berildi", f"Nomli argument ham tekshirilsin: {_e(1, b=5)}"
assert _e(1, "y", object()) is None, "Izohsiz parametr tekshirilmasin."
assert _f.__name__ == "_f" and _f.__doc__ == "hujjat", "functools.wraps ishlating."
--- solution
import functools, inspect

def tekshir(f):
    imzo = inspect.signature(f)

    @functools.wraps(f)
    def oram(*args, **kwargs):
        for nom, qiymat in imzo.bind(*args, **kwargs).arguments.items():
            tur = imzo.parameters[nom].annotation
            if tur is not inspect.Parameter.empty and not isinstance(qiymat, tur):
                raise TypeError(f"{nom}: {tur.__name__} kutilgan, {type(qiymat).__name__} berildi")
        return f(*args, **kwargs)
    return oram

@tekshir
def xodim(ism: str, yosh: int = 18, izoh=None):
    return f"{ism} ({yosh})"

print(xodim("Ali", yosh=30))
try:
    print(xodim("Ali", "o'ttiz"))
except TypeError as xato:
    print(xato)
--- hints
- inspect.signature(f).bind(*args, **kwargs).arguments nom -> qiymat lug'atini beradi.
- Izoh yo'q bo'lsa, annotation qiymati inspect.Parameter.empty bo'ladi.
--- expected
Ali (30)
yosh: int kutilgan, str berildi
