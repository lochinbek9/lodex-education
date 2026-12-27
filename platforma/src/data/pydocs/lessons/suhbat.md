Bu darsda Python bo'yicha texnik suhbatda eng ko'p uchraydigan savollar va qisqa javoblar yig'ilgan. Yodlab olmang: har birini **o'z so'zingiz bilan** tushuntirib, misol keltira olishingiz kerak. Javobni ovoz chiqarib ayting, bu alohida ko'nikma.

## Suhbat qanday o'tadi

| Bosqich | Nima tekshiriladi |
| --- | --- |
| HR bilan suhbat | tajriba, kutilgan maosh, muloqot |
| Texnik savollar | til, bazalar, tarmoq asoslari |
| Jonli kod (live coding) | masala yechish va fikrlash |
| Uy vazifasi | haqiqiy kod sifati, testlar, README |
| Tizim dizayni | odatda o'rta darajadan boshlab |

## Til bo'yicha savollar

**`list` va `tuple` farqi?** `list` o'zgaruvchan, `tuple` o'zgarmas. Tuple (ichidagilar ham xeshlansa) lug'at kaliti bo'la oladi va kamroq xotira oladi. Ma'no jihatidan: list — bir turdagi ko'p element, tuple — qat'iy tuzilishli yozuv.

**`is` va `==`?** `==` qiymatni, `is` obyektning o'zini solishtiradi. `is` ni `None` uchun ishlating.

**O'zgaruvchan standart argument muammosi?**

```python run
def qosh(x, a=[]):
    a.append(x)
    return a

print(qosh(1), qosh(2))          # ikkalasi ham bitta ro'yxat

def togri(x, a=None):
    a = [] if a is None else a
    a.append(x)
    return a

print(togri(1), togri(2))
```

Standart qiymat funksiya **ta'riflanganda bir marta** yaratiladi. Birinchi `print` da ikkala natija ham bir xil: argumentlar chop etilishidan oldin ro'yxat ikki marta o'zgargan.

**Siklda yaratilgan lambda nega bir xil natija beradi?**

```python run
f = [lambda: i for i in range(3)]
print([x() for x in f])
f = [lambda i=i: i for i in range(3)]
print([x() for x in f])
```

Yopilma qiymatni emas, **nomni** eslab qoladi, u chaqirilganda qidiriladi.

**Yuzaki va chuqur nusxa?** `copy.copy` faqat tashqi obyektni nusxalaydi, ichkaridagilar umumiy qoladi. `copy.deepcopy` hammasini nusxalaydi.

**Generator nima uchun kerak?** Qiymatlarni so'ralganda hisoblaydi: xotira tejaladi, cheksiz ketma-ketlik ham mumkin. Kamchiligi: bir martalik, `len` va indeks yo'q.

**Dekorator nima?** Funksiyani qabul qilib, uni o'ragan yangi funksiyani qaytaradigan obyekt. Jurnal, kesh, ruxsat tekshirish uchun.

**`@staticmethod` va `@classmethod`?** Birinchisi hech narsa olmaydi, klass ichidagi oddiy funksiya. Ikkinchisi klassni (`cls`) oladi, odatda muqobil konstruktor uchun: `dict.fromkeys`.

**GIL nima?** Bir paytda faqat bitta oqimga Python baytkodini bajarishga ruxsat beradigan qulf. I/O da oqimlar foydali, CPU hisobida jarayonlar kerak.

**`__new__` va `__init__`?** Birinchisi obyektni yaratadi, ikkinchisi sozlaydi.

**`*args` va `**kwargs`?** Ixtiyoriy sondagi o'rinli argumentlar tuple'ga, nomlilari lug'atga yig'iladi.

**`except:` nega yomon?** `KeyboardInterrupt` va `SystemExit` ni ham ushlaydi, haqiqiy xatoni yashiradi. Aniq turni yozing.

## Natijani ayting

Kod parchasi beriladi va nima chiqishi so'raladi. Avval o'zingiz javob bering, keyin ishga tushiring:

```python run
a = [[0] * 2] * 2
a[0][0] = 1
print(a)

b = [1, 2, 3, 4]
for x in b:
    if x % 2 == 0:
        b.remove(x)
print(b)

print(0.1 + 0.2 == 0.3, round(2.5), -7 // 2, True + True)

def f():
    try:
        return "try"
    finally:
        print("finally", end=" ")
print(f())

print([] and "a" or "b", "" or None, 1 < 2 < 3)
```

Izohlar: tashqi `* 2` bitta qatorga ikki havola yaratadi. `remove` 2 ni o'chirgach, elementlar surilib, 3 tekshirilmay qoladi (natija tasodifan to'g'ri ko'rinadi, `[2, 2, 3]` da esa buziladi). `round` juft tomonga yaxlitlaydi. `//` pastga yaxlitlaydi.

## Umumiy savollar

**HTTP so'rov yuborilganda nima bo'ladi?** DNS orqali manzil topiladi, TCP va TLS ulanishi o'rnatiladi, so'rov ketadi, server javob qaytaradi, brauzer chizadi.

**`GET` va `POST`?** `GET` ma'lumot oladi, holatni o'zgartirmaydi, keshlanadi. `POST` yangi narsa yaratadi yoki amal bajaradi, takrori xavfsiz emas.

**Indeks nima?** Bazada qidiruvni tezlashtiradigan tuzilma, odatda B-daraxt. Narxi: joy va yozish sekinlashadi.

**Tranzaksiya va ACID?** Yaxlit bajariladigan amallar: atomarlik, izchillik, izolyatsiya, saqlanish.

**Git `merge` va `rebase`?** Birinchisi tarixni saqlab, birlashtiruvchi commit qo'shadi. Ikkinchisi commitlarni yangi asosga qayta yozadi, umumiy branch'da ishlatilmaydi.

## Jonli kodda qanday ishlash

1. **Savol bering.** Kirish bo'sh bo'lishi mumkinmi? Takror bormi? Hajmi qancha?
2. **Misol keltiring** va kutilgan natijani kelishib oling.
3. **Sodda yechimni** ayting va murakkabligini baholang.
4. **Yaxshilang**: lug'at, saralash, ikki ko'rsatkich yordam beradimi?
5. **Yozing**, o'ylayotganingizni ovoz chiqarib aytib boring.
6. **Tekshiring**: oddiy misol, bo'sh kirish, bitta element, takrorlar.

Jim o'tirish — eng ko'p uchraydigan xato. Suhbatdosh to'g'ri javobdan ham ko'proq fikrlashingizni va maslahatga munosabatingizni baholaydi. Bilmasangiz, ayting: "Buni ishlatmaganman, lekin bunday qidirgan bo'lardim."

## Xulq-atvor savollari

"Qiyin xatoni topganingizni aytib bering" kabi savollarga **vaziyat → vazifa → harakat → natija** tartibida javob bering. O'z loyihalaringizdan 3–4 ta voqeani oldindan tayyorlang.

## Mashq

Har kuni bitta masala yeching: [LeetCode](https://leetcode.com), [Codewars](https://www.codewars.com), [Exercism](https://exercism.org/tracks/python). Mavzu bo'yicha boring: massiv va lug'at, ikki ko'rsatkich, stek, daraxt, graf, DP. 75–100 ta masalani **tushunib** yechish 500 tasini ko'chirishdan foydali.
--- task
Klassik suhbat masalasi. `anagrammalar(sozlar)` bir xil harflardan tuzilgan so'zlarni guruhlasin. Guruhlar va ular ichidagi so'zlar **birinchi uchrash** tartibida. Katta-kichik harf farq qilmaydi, lekin so'zlar asl ko'rinishida qaytsin.
--- starter
def anagrammalar(sozlar):
    return []

print(anagrammalar(["Olma", "nok", "mola", "kon", "uzum"]))
--- checks
assert anagrammalar(["Olma", "nok", "mola", "kon", "uzum"]) == [["Olma", "mola"], ["nok", "kon"], ["uzum"]], f"Natija: {anagrammalar(['Olma', 'nok', 'mola', 'kon', 'uzum'])}"
assert anagrammalar([]) == [], "Bo'sh ro'yxatda bo'sh natija."
assert anagrammalar(["ab", "abb", "ba", "aab"]) == [["ab", "ba"], ["abb"], ["aab"]], "Harflar soni ham hisobga olinsin: 'abb' va 'aab' anagramma emas."
import time as _t
_s = [f"{i:05d}" for i in range(20000)]
_b = _t.perf_counter(); anagrammalar(_s)
assert _t.perf_counter() - _b < 2, "Juda sekin: har so'zni hamma guruh bilan solishtirmang, lug'at ishlating."
--- solution
def anagrammalar(sozlar):
    guruh = {}
    for s in sozlar:
        kalit = "".join(sorted(s.lower()))
        guruh.setdefault(kalit, []).append(s)
    return list(guruh.values())

print(anagrammalar(["Olma", "nok", "mola", "kon", "uzum"]))
--- hints
- Anagrammalarning harflari saralanganda bir xil bo'ladi: lug'at kaliti tayyor.
- Lug'at qo'shilish tartibini saqlaydi.
--- expected
[['Olma', 'mola'], ['nok', 'kon'], ['uzum']]
--- task
`yoyish(x)` generatorini yozing: ichma-ich `list` va `tuple` larni istalgan chuqurlikda yoyib beradi. Matnlar **bo'linmasin**. Chuqurlik 5000 bo'lsa ham `RecursionError` chiqmasin, ya'ni rekursiyasiz, stek bilan yeching.
--- starter
def yoyish(x):
    for e in x:
        yield e

print(list(yoyish([1, [2, (3, "matn")], [[[4]]], []])))
--- checks
import types as _ty
assert isinstance(yoyish([1]), _ty.GeneratorType), "yoyish generator bo'lishi kerak (yield)."
assert list(yoyish([1, [2, (3, "matn")], [[[4]]], []])) == [1, 2, 3, "matn", 4], f"Natija: {list(yoyish([1, [2, (3, 'matn')], [[[4]]], []]))}"
assert list(yoyish([])) == [] and list(yoyish([[], [[]]])) == [], "Bo'sh ro'yxatlar hech narsa bermasin."
_x = [0]
for _i in range(5000): _x = [_x, _i + 1]
try:
    _r = list(yoyish(_x))
except RecursionError:
    raise AssertionError("Chuqur tuzilmada RecursionError: iteratorlar stekidan foydalaning.")
assert _r == list(range(5001)), "Chuqur tuzilmada tartib noto'g'ri."
--- solution
def yoyish(x):
    stek = [iter(x)]
    while stek:
        for e in stek[-1]:
            if isinstance(e, (list, tuple)):
                stek.append(iter(e))
                break
            yield e
        else:
            stek.pop()

print(list(yoyish([1, [2, (3, "matn")], [[[4]]], []])))
--- hints
- Stekda iteratorlarni saqlang: ichki ro'yxat uchrasa, uning iteratorini ustiga qo'ying.
- Iterator tugasa, uni stekdan oling va tashqarisidagini davom ettiring.
--- expected
[1, 2, 3, 'matn', 4]
