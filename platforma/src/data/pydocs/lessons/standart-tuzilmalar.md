Tajribali dasturchini yangi boshlovchidan ajratadigan belgilardan biri — standart kutubxonani bilish. Bu darsdagi modullar o'nlab satr kodni bitta chaqiruvga almashtiradi va odatda tezroq ishlaydi.

## collections

| Tur | Qachon |
| --- | --- |
| `Counter` | sanash, eng ko'p uchraganlar |
| `defaultdict` | guruhlash |
| `deque` | ikki uchli navbat, oxirgi N ta element |
| `namedtuple` | nomli maydonli yengil yozuv |
| `ChainMap` | ustma-ust sozlamalar |

```python run
from collections import Counter

a = Counter("mississippi")
print(a.most_common(2), a["z"])          # yo'q kalit xato emas, 0
b = Counter(olma=3, nok=1)
print(b + Counter(olma=1), b - Counter(olma=2, nok=5))
print(Counter("listen") == Counter("silent"))      # anagramma
```

```python run
from collections import deque, ChainMap, namedtuple

oxirgi = deque(maxlen=3)
for x in range(6):
    oxirgi.append(x)
print(list(oxirgi))

buyruq, muhit, standart = {"port": 9000}, {"host": "db"}, {"host": "localhost", "port": 80, "debug": False}
s = ChainMap(buyruq, muhit, standart)
print(s["port"], s["host"], s["debug"])

Nuqta = namedtuple("Nuqta", "x y")
n = Nuqta(3, 4)
print(n, n.x, n._replace(y=0))
```

Yangi kodda `namedtuple` o'rniga ko'pincha `typing.NamedTuple` yoki `dataclass(frozen=True)` yoziladi: ularda turlar ham ko'rsatiladi.

## itertools

Iteratorlar bilan ishlaydigan qurilish bloklari. Hammasi dangasa, ya'ni xotirani to'ldirmaydi.

| Funksiya | Natija |
| --- | --- |
| `chain(a, b)` | ketma-ket ulash |
| `islice(a, n)` | birinchi `n` ta |
| `groupby(a, key)` | **yonma-yon** turgan bir xillarni guruhlash |
| `accumulate(a)` | yig'ilib boruvchi natija |
| `pairwise(a)` | qo'shni juftliklar |
| `batched(a, n)` | `n` tadan bo'lib berish (3.12) |
| `product`, `permutations`, `combinations` | kombinatorika |
| `zip_longest(a, b)` | eng uzuni bo'yicha juftlash |

```python run
from itertools import groupby, pairwise, batched, accumulate, zip_longest

savdo = [("yan", 5), ("yan", 7), ("fev", 3), ("yan", 1)]
print([(k, sum(v for _, v in g)) for k, g in groupby(savdo, key=lambda x: x[0])])
savdo.sort()                                   # groupby dan oldin saralash shart
print([(k, sum(v for _, v in g)) for k, g in groupby(savdo, key=lambda x: x[0])])

narx = [100, 104, 99, 110]
print([b - a for a, b in pairwise(narx)], list(accumulate(narx, max)))
print(list(batched("abcdefg", 3)), list(zip_longest([1, 2], "a", fillvalue="-")))
```

> `groupby` guruhlari **bir martalik**: keyingi guruhga o'tganda oldingisi bo'shaydi. Saqlash kerak bo'lsa, `list(g)`.

## heapq

Uyum (heap) — eng kichik elementi doim `[0]` da turadigan ro'yxat. Qo'shish va olish O(log n). Vazifalar navbati va "eng katta N ta" masalasi uchun:

```python run
import heapq

navbat = []
for ustuvorlik, ish in [(3, "hisobot"), (1, "xato tuzatish"), (2, "ko'rib chiqish")]:
    heapq.heappush(navbat, (ustuvorlik, ish))
while navbat:
    print(heapq.heappop(navbat))

print(heapq.nlargest(2, [5, 9, 1, 7]), list(heapq.merge([1, 4], [2, 3])))
```

Million element ichidan eng katta 10 tasi uchun `nlargest` hammasini saralashdan tejamkorroq: xotirada faqat 10 ta element turadi.

## bisect

Saralangan ro'yxatda ikkilik qidiruv, O(log n):

```python run
import bisect

chegara = [56, 71, 86]
baho = ["qoniqarsiz", "qoniqarli", "yaxshi", "a'lo"]
print([baho[bisect.bisect(chegara, b)] for b in (40, 56, 85, 99)])

a = [10, 20, 30]
bisect.insort(a, 25)
print(a, bisect.bisect_left(a, 20), bisect.bisect_right(a, 20))
```

## functools

```python run
from functools import lru_cache, singledispatch, cached_property, total_ordering

@singledispatch
def matnga(x):
    return str(x)

@matnga.register
def _(x: float):
    return f"{x:.2f}"

@matnga.register
def _(x: list):
    return "[" + "; ".join(matnga(e) for e in x) + "]"

print(matnga([1, 2.5, [3.14159]]))

class Hisobot:
    @cached_property
    def jami(self):
        print("  hisoblanmoqda")
        return 42

h = Hisobot()
print(h.jami, h.jami)

@total_ordering                      # __eq__ va __lt__ dan qolganlarini yasaydi
class Versiya:
    def __init__(self, s): self.t = tuple(map(int, s.split(".")))
    def __eq__(self, b): return self.t == b.t
    def __lt__(self, b): return self.t < b.t

print(Versiya("2.10") >= Versiya("2.9"))
```

## enum

"Sehrli" matn va sonlar o'rniga nomlangan qiymatlar. Imlo xatosi darhol bilinadi:

```python run error
from enum import Enum, auto

class Holat(Enum):
    YANGI = auto()
    TOLANGAN = auto()
    BEKOR = auto()

h = Holat.TOLANGAN
print(h.name, h.value, h is Holat["TOLANGAN"])
print([x.name for x in Holat])
Holat.TOLANAGN
```

## Qaysi tuzilmani tanlash

| Kerak | Tanlov |
| --- | --- |
| tartib va indeks | `list` |
| kalit bo'yicha topish | `dict` |
| bor-yo'qligini tekshirish | `set` |
| ikki uchdan qo'shish, olish | `deque` |
| doim eng kichigini olish | `heapq` |
| saralangan ro'yxatdan qidirish | `bisect` |
| qat'iy maydonli yozuv | `dataclass` |
--- task
`eng_faol(jurnal, n)` funksiyasini yozing. `jurnal` — `"foydalanuvchi amal"` satrlari ketma-ketligi (generator ham bo'lishi mumkin). Eng ko'p amal bajargan `n` ta foydalanuvchini `[(ism, soni), ...]` ko'rinishida qaytaring. Soni teng bo'lsa, ismlar **alifbo** tartibida.
--- starter
from collections import Counter

def eng_faol(jurnal, n):
    return []

jurnal = ["vali kirish", "ali kirish", "ali xarid", "vali chiqish", "guli kirish"]
print(eng_faol(jurnal, 2))
--- checks
assert eng_faol(["b x", "a x", "b y", "a y", "c z"], 2) == [("a", 2), ("b", 2)], f"Natija: {eng_faol(['b x', 'a x', 'b y', 'a y', 'c z'], 2)}. Teng bo'lsa alifbo tartibi."
assert eng_faol((s for s in ["x 1", "y 1", "x 2"]), 5) == [("x", 2), ("y", 1)], "Generator bilan ham ishlasin."
assert eng_faol([], 3) == [], "Bo'sh jurnalda bo'sh ro'yxat."
--- solution
from collections import Counter

def eng_faol(jurnal, n):
    hisob = Counter(satr.split()[0] for satr in jurnal)
    return sorted(hisob.items(), key=lambda x: (-x[1], x[0]))[:n]

jurnal = ["vali kirish", "ali kirish", "ali xarid", "vali chiqish", "guli kirish"]
print(eng_faol(jurnal, 2))
--- hints
- most_common teng qiymatlarda uchragan tartibini saqlaydi, alifboni emas.
- key=lambda x: (-x[1], x[0])
--- expected
[('ali', 2), ('vali', 2)]
--- task
`LRUKesh(hajm)` klassini yozing, bu eng mashhur suhbat masalalaridan biri:

- `ol(kalit)` — qiymatni qaytaradi va kalitni "eng yangi ishlatilgan" qiladi, yo'q bo'lsa `None`;
- `qoy(kalit, qiymat)` — qo'shadi yoki yangilaydi. Hajm oshsa, **eng uzoq vaqt ishlatilmagan** kalit o'chadi.

Ikkala amal ham O(1) bo'lsin.
--- starter
from collections import OrderedDict

class LRUKesh:
    def __init__(self, hajm):
        self.hajm = hajm

    def ol(self, kalit):
        return None

    def qoy(self, kalit, qiymat):
        pass

k = LRUKesh(2)
k.qoy("a", 1)
k.qoy("b", 2)
k.ol("a")
k.qoy("c", 3)
print(k.ol("a"), k.ol("b"), k.ol("c"))
--- checks
_k = LRUKesh(2)
_k.qoy(1, "x"); _k.qoy(2, "y")
assert _k.ol(1) == "x", "Qo'yilgan qiymat qaytishi kerak."
_k.qoy(3, "z")
assert _k.ol(2) is None and _k.ol(1) == "x" and _k.ol(3) == "z", "2 eng uzoq ishlatilmagan edi, o'sha o'chishi kerak."
_k = LRUKesh(2)
_k.qoy(1, "a"); _k.qoy(2, "b"); _k.qoy(1, "c"); _k.qoy(3, "d")
assert _k.ol(1) == "c" and _k.ol(2) is None, "Yangilash ham ishlatish hisoblanadi."
_k = LRUKesh(20000)
import time as _t
_s = _t.perf_counter()
for _i in range(40000): _k.qoy(_i, _i); _k.ol(_i)
assert _t.perf_counter() - _s < 2, "Juda sekin: amallar O(1) bo'lsin."
assert _k.ol(19999) is None and _k.ol(20000) == 20000, "Hajm chegarasi saqlansin."
--- solution
from collections import OrderedDict

class LRUKesh:
    def __init__(self, hajm):
        self.hajm = hajm
        self.d = OrderedDict()

    def ol(self, kalit):
        if kalit not in self.d:
            return None
        self.d.move_to_end(kalit)
        return self.d[kalit]

    def qoy(self, kalit, qiymat):
        self.d[kalit] = qiymat
        self.d.move_to_end(kalit)
        if len(self.d) > self.hajm:
            self.d.popitem(last=False)

k = LRUKesh(2)
k.qoy("a", 1)
k.qoy("b", 2)
k.ol("a")
k.qoy("c", 3)
print(k.ol("a"), k.ol("b"), k.ol("c"))
--- hints
- OrderedDict.move_to_end(kalit) kalitni oxiriga suradi.
- popitem(last=False) eng eskisini o'chiradi.
--- expected
1 None 3
