Dastur sekin. Ikkinchi oqim qo'shsak, tezlashadimi? Javob kutishning **sababiga** bog'liq:

- **I/O bilan band** (I/O-bound): tarmoq, disk, bazani kutadi. Protsessor bo'sh.
- **Hisob bilan band** (CPU-bound): protsessor to'liq yuklangan.

| Vosita | Kutish (I/O) | Hisob (CPU) |
| --- | --- | --- |
| `threading` | yaxshi | odatdagi CPython'da foyda bermaydi |
| `asyncio` | juda ko'p ulanish uchun eng yaxshi | yo'q |
| `multiprocessing` | ishlaydi, lekin og'ir | yaxshi |

> Brauzerdagi Python oqim va jarayon ocha olmaydi. "Ishga tushirish" tugmasi yo'q misollarni kompyuteringizda sinang.

## GIL

**Global Interpreter Lock** — CPython'dagi qulf: bir paytda faqat **bitta** oqim Python baytkodini bajaradi. Shuning uchun ikki oqim hisobni tezlashtirmaydi. Lekin kutish paytida (tarmoq, disk, `sleep`) qulf bo'shatiladi, NumPy kabi kutubxonalar ham og'ir hisobda uni bo'shatadi.

Python 3.13 dan GIL'siz alohida yig'ma (free-threaded) chiqarila boshladi. Odatdagi o'rnatishda GIL hanuz bor.

## Oqimlar

Zamonaviy yo'l — `ThreadPoolExecutor`. Beshta 0.2 soniyalik so'rov ketma-ket 1 soniya, oqimlarda taxminan 0.2 soniya oladi:

```python local
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

def yukla(raqam):
    time.sleep(0.2)              # tarmoq so'rovi o'rniga
    if raqam == 3:
        raise ConnectionError("server javob bermadi")
    return raqam * 10

t = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pul:
    ishlar = {pul.submit(yukla, i): i for i in range(5)}
    for ish in as_completed(ishlar):
        try:
            print(ishlar[ish], ish.result())
        except ConnectionError as xato:
            print(ishlar[ish], "xato:", xato)
print(time.perf_counter() - t < 0.8)      # True
```

Oqimdagi xato `result()` chaqirilgandagina chiqadi. Natijani so'ramasangiz, xato **jimgina yo'qoladi**.

## Poyga holati

`n += 1` uch qadam: o'qish, qo'shish, yozish. Oqimlar o'rtasida almashinsa, yangilanish yo'qoladi. Buni oqimsiz ham ko'rsatish mumkin:

```python run
n = 0
a = n          # 1-oqim o'qidi
b = n          # 2-oqim ham o'qidi
n = a + 1      # 1-oqim yozdi
n = b + 1      # 2-oqim ustidan yozdi
print("ikki marta oshirildi, natija:", n)
```

Umumiy holatni **qulf** himoya qiladi:

```python local
import threading

class Hisob:
    def __init__(self):
        self.n = 0
        self._qulf = threading.Lock()
    def oshir(self):
        with self._qulf:
            self.n += 1

h = Hisob()
oqimlar = [threading.Thread(target=lambda: [h.oshir() for _ in range(10_000)]) for _ in range(4)]
for o in oqimlar: o.start()
for o in oqimlar: o.join()
print(h.n)                    # doim 40000
```

"GIL bor, demak qulf kerak emas" — noto'g'ri. GIL interpretatorning ichki holatini himoya qiladi, sizning mantiqingizni emas.

## Tupik (deadlock)

Birinchi oqim A qulfni olib, B ni kutadi. Ikkinchisi B ni olib, A ni kutadi. Ikkalasi abadiy to'xtaydi. Oldini olish:

- qulflarni doim **bir xil tartibda** oling;
- qulf ichida uzoq ish (tarmoq so'rovi) qilmang;
- umumiy holat o'rniga **navbat** ishlating.

## Navbat: ishlab chiqaruvchi va iste'molchi

`queue.Queue` o'zi xavfsiz, qulf kerak emas:

```python local
import queue, threading

navbat = queue.Queue(maxsize=10)      # to'lsa, qo'shuvchi kutadi
natija = queue.Queue()
TAMOM = object()

def ishchi():
    while (ish := navbat.get()) is not TAMOM:
        natija.put(ish * ish)

oqimlar = [threading.Thread(target=ishchi) for _ in range(3)]
for o in oqimlar: o.start()
for i in range(6): navbat.put(i)
for _ in oqimlar: navbat.put(TAMOM)
for o in oqimlar: o.join()
print(sorted(natija.queue))           # [0, 1, 4, 9, 16, 25]
```

## Jarayonlar

Har bir jarayonda o'z interpretatori va xotirasi bor, shuning uchun hisob yadrolar soniga yaqin tezlashadi. Narxi: ma'lumot `pickle` orqali uzatiladi, jarayon ochish ham vaqt oladi:

```python local
from concurrent.futures import ProcessPoolExecutor

def tub_soni(oraliq):
    a, b = oraliq
    return sum(all(n % d for d in range(2, int(n ** 0.5) + 1)) for n in range(max(a, 2), b))

if __name__ == "__main__":            # Windows va macOS'da shart
    bolaklar = [(0, 5000), (5000, 10000), (10000, 15000)]
    with ProcessPoolExecutor() as pul:
        print(sum(pul.map(tub_soni, bolaklar)))      # 1754
```

`if __name__ == "__main__"` bo'lmasa, har bir yangi jarayon faylni qayta bajarib, yana jarayon ochishga urinadi. Lambda va ichki funksiyalar `pickle` qilinmaydi, ularni berib bo'lmaydi.

## Amdal qonuni

Dasturning `p` qismi parallellashsa, `n` yadroda eng ko'p tezlanish `1 / ((1 - p) + p / n)`:

```python run
def tezlanish(p, n):
    return 1 / ((1 - p) + p / n)

for n in (2, 8, 1000):
    print(n, round(tezlanish(0.9, n), 2))
```

90% parallel bo'lsa ham, 10 martadan ortiq tezlashmaydi. Shuning uchun avval [o'lchang](/python/samaradorlik), algoritmni yaxshilang, parallellik — keyingi qadam.
--- task
Oqimlar bir-biriga aralashishini **generator** bilan modellashtiring. Har bir "oqim" — generator, har `yield` da boshqaruvni beradi.

`almashlab(*oqimlar)` ularni navbat bilan (round-robin) bajarsin: har biridan bittadan qadam, tugagani navbatdan chiqadi. Barcha berilgan qiymatlarni tartibi bilan ro'yxat qilib qaytarsin.
--- starter
from collections import deque

def almashlab(*oqimlar):
    natija = []
    for o in oqimlar:
        natija.extend(o)
    return natija

def ish(nom, qadam):
    for i in range(1, qadam + 1):
        yield f"{nom}{i}"

print(almashlab(ish("a", 3), ish("b", 1), ish("c", 2)))
--- checks
def _g(n, k):
    for i in range(k):
        yield (n, i)
assert almashlab(_g("a", 3), _g("b", 1), _g("c", 2)) == [("a", 0), ("b", 0), ("c", 0), ("a", 1), ("c", 1), ("a", 2)], "Har bir oqimdan navbat bilan bitta qadam olinsin."
assert almashlab() == [] and almashlab(_g("x", 0)) == [], "Bo'sh oqimlar bilan ham ishlasin."
_h = {"n": 0}
def _o():
    for _ in range(3):
        v = _h["n"]
        yield "o'qidi"
        _h["n"] = v + 1
        yield "yozdi"
almashlab(_o(), _o())
assert _h["n"] == 3, "Oqimlar chindan almashib bajarilsa, poyga holati tufayli natija 3 chiqadi."
--- solution
from collections import deque

def almashlab(*oqimlar):
    navbat = deque(oqimlar)
    natija = []
    while navbat:
        o = navbat.popleft()
        try:
            natija.append(next(o))
        except StopIteration:
            continue
        navbat.append(o)
    return natija

def ish(nom, qadam):
    for i in range(1, qadam + 1):
        yield f"{nom}{i}"

print(almashlab(ish("a", 3), ish("b", 1), ish("c", 2)))
--- hints
- deque dan birinchisini oling, next() bilan bitta qadam bajaring.
- StopIteration chiqsa, oqim qaytarib qo'shilmaydi.
--- expected
['a1', 'b1', 'c1', 'a2', 'c2', 'a3']
