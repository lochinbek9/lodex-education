**Asinxron dasturlash** bitta oqimda minglab kutishni bir vaqtda boshqaradi. Veb-server, bot, ma'lumot yig'uvchi — vaqtining ko'pini kutishga sarflaydigan dasturlar uchun. FastAPI, aiohttp va Telegram bot kutubxonalari shunga qurilgan.

> `asyncio` brauzerdagi Python'da odatdagidek ishga tushmaydi. "Ishga tushirish" tugmasi yo'q misollarni kompyuteringizda sinang: `python misol.py`.

## Asosiy g'oya

Oshpaz osh damlanguncha qarab turmaydi, salat to'g'raydi. `await` — "bu yerda kutish bor, boshqa ish qilib turish mumkin" degan belgi.

```python local
import asyncio, time

async def yukla(nom, soniya):
    await asyncio.sleep(soniya)          # tarmoq so'rovi o'rniga
    return f"{nom} tayyor"

async def asosiy():
    t = time.perf_counter()
    a = await yukla("A", 0.2)            # ketma-ket: 0.4 s
    b = await yukla("B", 0.2)
    print(a, b, round(time.perf_counter() - t, 1))

    t = time.perf_counter()
    natija = await asyncio.gather(yukla("A", 0.2), yukla("B", 0.2))   # birga: 0.2 s
    print(natija, round(time.perf_counter() - t, 1))

asyncio.run(asosiy())
```

Eng ko'p uchraydigan xato: `async` yozib, hamma narsani ketma-ket `await` qilish. Bunda hech qanday tezlanish bo'lmaydi.

## Korutina ichidan

`async def` funksiyani chaqirish uni bajarmaydi, **korutina** obyektini yaratadi. U generatorga juda o'xshaydi: hodisalar sikli uni `send()` bilan davom ettiradi. Buni qo'lda ko'rsatamiz:

```python run
class Kut:
    def __init__(self, nima):
        self.nima = nima
    def __await__(self):
        return (yield self.nima)          # siklga: "shuni kutyapman"

async def ish():
    javob = await Kut("baza")
    return f"olindi: {javob}"

k = ish()
print(type(k).__name__)
print("kutilmoqda:", k.send(None))        # birinchi await gacha
try:
    k.send("3 ta yozuv")                  # javob keldi, davom et
except StopIteration as tugadi:
    print(tugadi.value)
```

`await` siz chaqirilgan korutina umuman bajarilmaydi va `RuntimeWarning: coroutine ... was never awaited` ogohlantirishi chiqadi.

## Hodisalar sikli

Sikl tayyor vazifalarni navbat bilan bajaradi. Vazifa `await` ga yetganda boshqaruvni qaytaradi. Demak, almashinuv **faqat `await` nuqtalarida** bo'ladi. Shuning uchun:

- `await` lar orasidagi kod uzilmaydi, oqimlardagidan poyga kamroq;
- lekin bitta uzoq hisob yoki `time.sleep()` **butun dasturni** to'xtatadi.

```python local
import asyncio, time

def og_ir():
    time.sleep(0.2)                  # bloklaydigan eski kutubxona
    return "bajarildi"

async def yurak():
    for _ in range(3):
        await asyncio.sleep(0.05)
        print("tirik")

async def asosiy():
    natija, _ = await asyncio.gather(asyncio.to_thread(og_ir), yurak())
    print(natija)

asyncio.run(asosiy())
```

Bloklaydigan kodni `asyncio.to_thread` alohida oqimga chiqaradi.

## TaskGroup

Python 3.11 dan tavsiya etiladigan usul. Vazifalardan biri xato bersa, qolganlari bekor qilinadi, hech biri nazoratsiz qolmaydi:

```python local
import asyncio

async def ol(i):
    await asyncio.sleep(0.01 * i)
    if i == 2:
        raise ValueError("2 buzuq")
    return i

async def asosiy():
    async with asyncio.TaskGroup() as g:
        a = g.create_task(ol(0))
        b = g.create_task(ol(1))
    print(a.result(), b.result())

    try:
        async with asyncio.TaskGroup() as g:
            for i in range(4):
                g.create_task(ol(i))
    except* ValueError as guruh:
        print([str(x) for x in guruh.exceptions])

asyncio.run(asosiy())
```

`asyncio.create_task()` ni alohida ishlatsangiz, natijasini o'zgaruvchida saqlang: sikl vazifaga faqat zaif havola qiladi va u yarim yo'lda o'chib ketishi mumkin.

## Vaqt chegarasi va cheklov

Tashqi xizmatga so'rov **doim** vaqt chegarasi bilan yuboriladi. `Semaphore` esa bir vaqtdagi so'rovlar sonini cheklaydi, aks holda server sizni bloklaydi:

```python local
import asyncio

faol = eng_kop = 0

async def sorov(i, cheklov):
    global faol, eng_kop
    async with cheklov:
        faol += 1
        eng_kop = max(eng_kop, faol)
        await asyncio.sleep(0.02)
        faol -= 1
        return i

async def asosiy():
    cheklov = asyncio.Semaphore(3)
    natija = await asyncio.gather(*(sorov(i, cheklov) for i in range(10)))
    print(natija, "bir vaqtda eng ko'pi:", eng_kop)
    try:
        async with asyncio.timeout(0.05):
            await asyncio.sleep(10)
    except TimeoutError:
        print("vaqt tugadi")

asyncio.run(asosiy())
```

## async for va async with

```python local
import asyncio
from contextlib import asynccontextmanager

@asynccontextmanager
async def ulanish():
    print("ulandi")
    try:
        yield "db"
    finally:
        print("uzildi")

async def sahifalar():
    for i in (1, 2):
        await asyncio.sleep(0)
        yield f"{i}-sahifa"

async def asosiy():
    async with ulanish():
        async for s in sahifalar():
            print(s)

asyncio.run(asosiy())
```

## Haqiqiy so'rovlar

Oddiy `requests` bloklaydi. Asinxron kodda `httpx.AsyncClient` yoki `aiohttp` ishlatiladi:

```python
async with httpx.AsyncClient(timeout=10) as mijoz:
    javoblar = await asyncio.gather(*(mijoz.get(u) for u in manzillar))
```

## Qachon kerak emas

Asinxronlik "yuqumli": bitta funksiya `async` bo'lsa, uni chaqirganlar ham `async` bo'ladi. O'nta so'rov uchun `ThreadPoolExecutor` soddaroq. Yuzlab ulanish, veb-soket yoki asinxron freymvork bo'lsa, `asyncio` o'zini oqlaydi.
--- task
O'z **hodisalar siklingizni** yozing. Korutinalar `await uxla(n)` bilan `n` birlik virtual vaqt kutadi. `bajar(*korutinalar)`:

- ularni bir vaqtda yuritadi: haqiqiy kutishsiz, virtual soatni eng yaqin uyg'onish vaqtiga suradi;
- vaqti teng bo'lsa, oldinroq navbatga qo'yilgani birinchi ishlaydi;
- `(natijalar ro'yxati, umumiy virtual vaqt)` qaytaradi, natijalar berilgan tartibda.
--- starter
import heapq

class uxla:
    def __init__(self, n):
        self.n = n
    def __await__(self):
        yield self.n

def bajar(*korutinalar):
    natijalar, soat = [], 0
    for k in korutinalar:           # hozircha ketma-ket
        try:
            while True:
                soat += k.send(None)
        except StopIteration as t:
            natijalar.append(t.value)
    return natijalar, soat

async def ish(nom, *kutish):
    for n in kutish:
        await uxla(n)
        print(nom, n)
    return nom.upper()

print(bajar(ish("a", 3, 3), ish("b", 2, 2)))
--- checks
_l = []
async def _w(n, *k):
    for x in k:
        await uxla(x)
        _l.append((n, x))
    return n
_r = bajar(_w("a", 3, 3), _w("b", 2, 2), _w("c"))
assert _r[0] == ["a", "b", "c"], f"Natijalar berilgan tartibda bo'lsin: {_r[0]}"
assert _r[1] == 6, f"Bir vaqtda ishlaganda umumiy vaqt 6 bo'ladi, hozir {_r[1]}."
assert _l == [("b", 2), ("a", 3), ("b", 2), ("a", 3)], f"Uyg'onish tartibi noto'g'ri: {_l}"
_l.clear(); bajar(_w("x", 1), _w("y", 1))
assert _l == [("x", 1), ("y", 1)], "Vaqt teng bo'lsa, navbat tartibi saqlansin."
--- solution
import heapq

class uxla:
    def __init__(self, n):
        self.n = n
    def __await__(self):
        yield self.n

def bajar(*korutinalar):
    natijalar = [None] * len(korutinalar)
    soat = tartib = 0
    navbat = []
    for i, k in enumerate(korutinalar):
        heapq.heappush(navbat, (0, tartib, i, k))
        tartib += 1
    while navbat:
        soat, _, i, k = heapq.heappop(navbat)
        try:
            kutish = k.send(None)
        except StopIteration as t:
            natijalar[i] = t.value
            continue
        heapq.heappush(navbat, (soat + kutish, tartib, i, k))
        tartib += 1
    return natijalar, soat

async def ish(nom, *kutish):
    for n in kutish:
        await uxla(n)
        print(nom, n)
    return nom.upper()

print(bajar(ish("a", 3, 3), ish("b", 2, 2)))
--- hints
- heapq da (uyg'onish vaqti, tartib raqami, indeks, korutina) saqlang.
- k.send(None) keyingi uxla gacha bajaradi va kutish vaqtini qaytaradi.
- StopIteration.value — korutinaning return qiymati.
--- expected
b 2
a 3
b 2
a 3
(['A', 'B'], 6)
