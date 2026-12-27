## generatorlar
Bu kod nima chiqaradi?
```python
g = (n * n for n in range(4))
print(sum(g), sum(g))
```
+ `14 0`
- `14 14`
- `0 14`
- `30 0`
> Generator bir martalik: birinchi `sum()` uni oxirigacha sarfladi, ikkinchisiga hech narsa qolmadi.

## generatorlar
10 GB log faylni qayta ishlashda generatorning asosiy afzalligi nima?
+ Xotirada bir vaqtda bitta satr turadi
- Fayl diskdan bir necha marta tezroq o'qiladi
- Istalgan satrga indeks bilan murojaat qilinadi
- Hisob bir necha yadroda parallel bajariladi
> Generator qiymatni so'ralganda hisoblaydi, natijani yig'ib turmaydi. Indeks va uzunlik esa unda yo'q.

## list-comprehension
Bu kod nima chiqaradi?
```python
print([x if x > 0 else 0 for x in [-1, 2, -3]])
```
+ `[0, 2, 0]`
- `[2]`
- `[0, 0]`
- `[-1, 2, -3]`
> `for` dan oldingi `if ... else` qiymatni almashtiradi, elementlar soni o'zgarmaydi. Saralash uchun `if` `for` dan keyin yoziladi.

## lambda
Bu kod nima chiqaradi?
```python
f = [lambda: i for i in range(3)]
print([g() for g in f])
```
+ `[2, 2, 2]`
- `[0, 1, 2]`
- `[3, 3, 3]`
- `[0, 0, 0]`
> `lambda` qiymatni emas, `i` o'zgaruvchisini eslab qoladi, chaqirilganda esa u 2 ga teng. Yechim: `lambda i=i: i`.

## argumentlar
Bu kod nima chiqaradi?
```python
def f(a, *args, b=0, **kw):
    print(a, args, b, kw)

f(1, 2, 3, c=4)
```
+ `1 (2, 3) 0 {'c': 4}`
- `1 [2, 3] 0 {'c': 4}`
- `1 (2,) 3 {'c': 4}`
- `1 (2, 3) 4 {}`
> Ortiqcha o'rinli argumentlar tuple bo'lib yig'iladi. `*args` dan keyingi `b` faqat nomi bilan beriladi.

## argumentlar
`def ulan(host, *, timeout)` ta'rifidagi yolg'iz `*` nimani bildiradi?
+ `timeout` faqat nomi bilan berilishi shart
- Istalgancha o'rinli argument berish mumkin
- `timeout` ixtiyoriy, uni bermasa ham bo'ladi
- `host` faqat o'rni bo'yicha berilishi shart
> Shunda chaqiruv `ulan("db", timeout=5)` ko'rinishida o'qiladi. `timeout` ning standart qiymati yo'q, demak u majburiy.

## regex
Bu kod nima chiqaradi?
```python
import re
print(re.findall(r"<.+?>", "<b>salom</b>"))
```
+ `['<b>', '</b>']`
- `['<b>salom</b>']`
- `['b', '/b']`
- `['<b>']`
> `+?` kamtar moslik: eng yaqin `>` da to'xtaydi. Oddiy `.+` esa butun satrni qamrab olardi.

## regex
Bu kod nima chiqaradi?
```python
import re
print(re.match(r"\d+", "narx 500"))
```
+ `None`
- `500`
- `['500']`
- `narx`
> `re.match` faqat satr boshidan tekshiradi. Istalgan joydan qidirish uchun `re.search` kerak.

## xatolar
Bu kod nima chiqaradi?
```python
def f():
    try:
        return "try"
    finally:
        print("finally", end=" ")

print(f())
```
+ `finally try`
- `try finally`
- `try`
- `finally`
> `finally` funksiyadan chiqishdan oldin, `return` bo'lsa ham bajariladi. Shuning uchun u resursni yopishga qulay.

## xatolar
`except:` (tur ko'rsatmasdan) yozish nega yomon odat?
+ `KeyboardInterrupt` va kutilmagan xatolarni ham yashiradi
- U faqat `ValueError` ni ushlaydi
- Python 3 da sintaktik xato hisoblanadi
- `finally` bloki bilan birga ishlamaydi
> Yalang'och `except` hamma narsani, hatto Ctrl+C ni ham ushlaydi. Aynan kutilgan turni ko'rsating.

## toplamlar
Bu kod nima chiqaradi?
```python
a = {1, 2, 3}
b = {2, 3, 4}
print(sorted(a ^ b))
```
+ `[1, 4]`
- `[2, 3]`
- `[1]`
- `[1, 2, 3, 4]`
> `^` simmetrik farq: faqat bittasida bor elementlar. `&` kesishma, `|` birlashma, `-` farq.

## toplamlar
`x in s` tekshiruvi million elementda eng tez ishlaydigan tuzilma qaysi?
+ `set`
- `list`
- `tuple`
- `collections.deque`
> To'plamda qidiruv xesh orqali, o'rtacha O(1). Qolgan uchtasi elementlarni birma-bir ko'radi, O(n).

## serializatsiya
Bu kod nima chiqaradi?
```python
import json
print(json.loads(json.dumps({1: (2, 3)})))
```
+ `{'1': [2, 3]}`
- `{1: (2, 3)}`
- `{1: [2, 3]}`
- `{'1': (2, 3)}`
> JSON'da kalit faqat matn, tuple esa massivga aylanadi. Saqlab qayta o'qilganda turlar o'zgarishi mumkin.

## serializatsiya
Nega begona manbadan kelgan `pickle` faylini ochish mumkin emas?
+ `pickle.load` paytida istalgan kod bajarilishi mumkin
- `pickle` fayli hajmi har doim juda katta bo'ladi
- U faqat Python 2 da yaratilgan faylni o'qiydi
- Fayl ochilgach asl nusxasi o'chib ketadi
> `pickle` obyektni tiklash uchun funksiya chaqira oladi, bundan hujumchi foydalanadi. Almashinuv uchun JSON tanlanadi.

## partial
Bu kod nima chiqaradi?
```python
from functools import partial
ikkilik = partial(int, base=2)
print(ikkilik("101"))
```
+ `5`
- `101`
- `202`
- `'101'`
> `partial` `base=2` ni oldindan bog'lab qo'ydi, chaqiruv `int("101", base=2)` bilan teng.

## introspeksiya
`type(x) == Hayvon` o'rniga odatda nega `isinstance(x, Hayvon)` tavsiya etiladi?
+ `isinstance` voris klass obyektlarini ham tan oladi
- `isinstance` obyektning o'zini emas, nusxasini tekshiradi
- `type()` faqat ichki turlar bilan ishlaydi
- `type()` tekshiruvi obyektni o'zgartirib yuboradi
> `Mushuk(Hayvon)` obyekti ham hayvon, lekin uning `type()` qiymati `Mushuk`.

## closure
Bu kod nima chiqaradi?
```python
def hisoblagich():
    n = 0
    def oshir():
        nonlocal n
        n += 1
        return n
    return oshir

a, b = hisoblagich(), hisoblagich()
a(); a()
print(a(), b())
```
+ `3 1`
- `3 4`
- `1 1`
- `3 3`
> Har `hisoblagich()` chaqiruvi o'zining `n` o'zgaruvchisini yaratadi, `a` va `b` bir-biriga ta'sir qilmaydi.

## dekoratorlar
Bu kod nima chiqaradi?
```python
def belgi(s):
    def orash(f):
        return lambda: s + f() + s
    return orash

@belgi("*")
@belgi("-")
def salom():
    return "salom"

print(salom())
```
+ `*-salom-*`
- `-*salom*-`
- `*-salom`
- `-salom-*`
> Dekoratorlar pastdan yuqoriga qo'llanadi: avval `-`, keyin tashqarisidan `*`.

## dekoratorlar
Dekorator ichida `functools.wraps(f)` nima uchun kerak?
+ Asl funksiyaning nomi va hujjatini saqlash uchun
- Funksiya natijasini keshlash uchun
- Dekoratorga parametr berish uchun
- Funksiyani bir marta chaqirish uchun
> Usiz `f.__name__` o'rovchi funksiya nomini ko'rsatadi, bu log va xato qidirishni qiyinlashtiradi.

## map-filter-reduce
Bu kod nima chiqaradi?
```python
from functools import reduce
print(reduce(lambda a, b: a * b, [1, 2, 3, 4], 10))
```
+ `240`
- `24`
- `20`
- `34`
> Uchinchi argument boshlang'ich qiymat: 10 * 1 * 2 * 3 * 4 = 240. U bo'sh ro'yxatda ham xatosiz natija beradi.

## csv
CSV satrini `satr.split(",")` bilan bo'lish qaysi holatda noto'g'ri natija beradi?
+ Qo'shtirnoq ichidagi qiymatda vergul bo'lsa
- Satrda faqat sonlar bo'lsa
- Satr juda uzun bo'lsa
- Birinchi satrda ustunlar sarlavhasi yozilgan bo'lsa
> `"Karimov, Ali",25` ikki ustun, `split` esa uchta bo'lak beradi. `csv` moduli qo'shtirnoq qoidasini biladi.
