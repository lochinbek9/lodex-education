## xotira-modeli
Bu kod nima chiqaradi?
```python
def f(s):
    s.append(4)
    s = [0]

r = [1, 2, 3]
f(r)
print(r)
```
+ `[1, 2, 3, 4]`
- `[0]`
- `[1, 2, 3]`
- `[0, 4]`
> Funksiyaga obyektga havola uzatiladi. `append` umumiy ro'yxatni o'zgartirdi, `s = [0]` esa faqat mahalliy nomni boshqa obyektga bog'ladi.

## xotira-modeli
CPython'da axlat yig'uvchi (`gc`) asosan nima uchun kerak?
+ Bir-biriga havola qilgan obyektlarni tozalash uchun
- Havolalar soni nolga tushgan obyektni o'chirish uchun
- Xotirani operatsion tizimdan ajratib olish uchun
- Ishlatilmagan modullarni o'chirish uchun
> Havolalar soni nolga tushsa, obyekt darhol o'chadi. Siklik havolada son nolga tushmaydi, uni alohida `gc` topadi.

## xotira-modeli
Klassga `__slots__` qo'shish nima beradi?
+ Obyektlar kamroq xotira oladi, yangi atribut qo'shib bo'lmaydi
- Metodlar bir necha oqimda parallel ishlaydi, lekin klassdan meros olib bo'lmaydi
- Atributlar o'zgarmas bo'ladi, obyekt xeshlanadigan bo'ladi
- Atribut turlari ishga tushganda avtomatik tekshiriladi
> `__slots__` har obyektdagi `__dict__` lug'atini olib tashlaydi. Bu millionlab bir xil obyekt bo'lganda seziladi.

## obyekt-modeli
Bu kod nima chiqaradi?
```python
class A:
    def ish(self): return "A"
class B(A):
    def ish(self): return "B" + super().ish()
class C(A):
    def ish(self): return "C" + super().ish()
class D(B, C):
    pass

print(D().ish())
```
+ `BCA`
- `BA`
- `BACA`
- `CBA`
> `super()` ota klassni emas, MRO dagi keyingisini chaqiradi. Tartib: D, B, C, A.

## obyekt-modeli
Klassda `__eq__` yozildi, `__hash__` yozilmadi. Nima bo'ladi?
+ Obyektni to'plamga yoki kalitga qo'yib bo'lmaydi
- Xesh avvalgidek `id` asosida ishlayveradi
- Python `__eq__` solishtiradigan maydonlardan xeshni o'zi hisoblaydi
- Klass ta'riflanganda xato chiqadi
> Python `__hash__` ni `None` qilib qo'yadi. Teng obyektlarning xeshi ham teng bo'lishi kerak, buni dasturchi ta'minlaydi.

## standart-tuzilmalar
Bu kod nima chiqaradi?
```python
from collections import Counter
print(Counter("banan").most_common(1))
```
+ `[('a', 2)]`
- `[('n', 2)]`
- `[('b', 1)]`
- `{'a': 2}`
> `a` va `n` ikkitadan. Teng bo'lsa, birinchi uchragani oldin turadi. Natija ro'yxat ichidagi juftliklar.

## standart-tuzilmalar
Katta oqimdan eng katta 10 ta sonni xotirani tejab topish uchun nima mos?
+ `heapq.nlargest(10, oqim)`
- `sorted(oqim)[-10:]`
- `max(oqim)` ni 10 marta chaqirish
- `bisect.insort(oqim, 10)`
> `heapq` faqat 10 elementli uyumni saqlaydi: O(n log 10). `sorted` butun oqimni xotiraga yig'adi, `max` esa oqimni birinchi chaqiruvdayoq tugatadi.

## kontekst-menejerlari
Bu kod nima chiqaradi?
```python
from contextlib import contextmanager

@contextmanager
def blok():
    print("kirdi", end=" ")
    try:
        yield
    finally:
        print("chiqdi", end=" ")

try:
    with blok():
        raise ValueError
except ValueError:
    print("xato")
```
+ `kirdi chiqdi xato`
- `kirdi xato chiqdi`
- `kirdi xato`
- `kirdi chiqdi`
> Xato avval `yield` joyida ko'tariladi, `finally` tozalashni bajaradi, keyin xato tashqariga chiqadi.

## kontekst-menejerlari
`__exit__` metodi `True` qaytarsa nima bo'ladi?
+ Blok ichidagi istisno yutiladi, dastur davom etadi
- Blok yana bir marta bajariladi
- Istisno blokdan tashqariga yana bir marta ko'tariladi
- Resurs yopilmay, ochiq qoladi
> Shuning uchun `True` faqat ataylab, aniq xato turi uchun qaytariladi. Aks holda xatolar sezilmay qoladi.

## tiplash
`def f(x: int) -> str` funksiyasiga `f("5")` deb matn berildi. Python nima qiladi?
+ Hech narsa: izohni ishga tushganda tekshirmaydi
- Darhol `TypeError` beradi
- Matnni o'zi `int` ga aylantiradi
- Faylni ishga tushirishdan bosh tortadi
> Tur izohlarini mypy yoki muharrir tekshiradi. Bajarilish paytida tekshirish uchun Pydantic kabi vosita kerak.

## tiplash
`Protocol` oddiy bazaviy klassdan nimasi bilan farq qiladi?
+ Klass meros olmasdan, metodlari mos kelsa yetarli
- Undan faqat bitta klass meros olishi mumkin
- Undagi metodlar avtomatik asinxron bo'lib, `await` talab qiladi
- U faqat ma'lumot saqlaydi, metodi bo'lmaydi
> Bu tuzilma bo'yicha tiplash: "o'rdak kabi" yondashuvning mypy tekshira oladigan ko'rinishi.

## parallellik
Odatdagi CPython'da (GIL bilan) og'ir matematik hisobni 4 yadroda tezlatish uchun nima mos?
+ `ProcessPoolExecutor`
- `ThreadPoolExecutor`
- `asyncio.gather`
- `threading.Lock`
> GIL tufayli bir vaqtda faqat bitta oqim Python kodini bajaradi. Jarayonlarning har birida o'z interpretatori bor.

## parallellik
Ikki oqim bir vaqtda `hisob += 1` bajarsa, nega natija kam chiqishi mumkin?
+ O'qish, qo'shish va yozish alohida qadamlar, orasiga boshqa oqim kiradi
- Har oqim o'zgaruvchining o'z nusxasi bilan ishlaydi va oxirida bittasi saqlanadi
- Python ikkinchi oqimdagi amalni xato deb o'tkazib yuboradi
- `+=` operatori oqimlarda taqiqlangan
> Bu poyga holati. Yechim: amalni `Lock` ichiga olish yoki umumiy holatdan voz kechish.

## asyncio
`async def` funksiyasi ichida `time.sleep(5)` yozildi. Nima yuz beradi?
+ Butun hodisalar sikli 5 soniya to'xtaydi
- Faqat shu korutina 5 soniya kutadi
- `RuntimeError` chiqadi
- Kutish e'tiborsiz qoldiriladi
> `time.sleep` boshqaruvni siklga qaytarmaydi. Korutinada `await asyncio.sleep(5)` yoziladi.

## vaqt
Serverda hodisa vaqtini saqlashning ishonchli usuli qaysi?
+ `datetime.now(timezone.utc)`
- `datetime.now()`
- `date.today()`
- `time.perf_counter()`
> UTC mintaqali vaqt bir ma'noli, foydalanuvchiga ko'rsatishda mahalliy vaqtga o'giriladi. Mintaqasiz vaqt server sozlamasiga bog'liq bo'lib qoladi.

## samaradorlik
Dastur sekin ishlayapti. Birinchi qadam qaysi?
+ Profillab, vaqt qayerda ketayotganini aniqlash
- Eng uzun funksiyani qayta yozish
- Hamma sikllarni ro'yxat ifodasi yoki generatorga almashtirish
- Kodni bir necha jarayonga bo'lish
> Sekin joy ko'pincha kutilmagan yerda bo'ladi. O'lchovsiz optimallashtirish kodni murakkablashtiradi, foydasi esa noma'lum.
