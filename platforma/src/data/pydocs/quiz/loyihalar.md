## royxatlar
Bu kod nima chiqaradi?
```python
a = [3, 1, 2]
b = a.sort()
print(b)
```
+ `None`
- `[1, 2, 3]`
- `[3, 1, 2]`
- `[3, 2, 1]`
> `sort()` ro'yxatning o'zini o'zgartiradi va hech narsa qaytarmaydi. Yangi ro'yxat uchun `sorted(a)`.

## xotira-modeli
Bu kod nima chiqaradi?
```python
m = [[0] * 2] * 2
m[0][0] = 7
print(m)
```
+ `[[7, 0], [7, 0]]`
- `[[7, 0], [0, 0]]`
- `[[7, 7], [0, 0]]`
- `[[7, 7], [7, 7]]`
> Tashqi ro'yxatda bitta ichki ro'yxatga ikkita havola turibdi.

## funksiyalar
Bu kod nima chiqaradi?
```python
def f(x, r=[]):
    r.append(x)
    return r
f(1)
print(f(2))
```
+ `[1, 2]`
- `[2]`
- `[1]`
- `[[1], 2]`
> Standart qiymat funksiya yaratilganda bir marta tuziladi va chaqiruvlar orasida saqlanadi.

## matn-amallari
Bu kod nima chiqaradi?
```python
s = "python"
s.upper()
print(s[::-2])
```
+ `nhy`
- `NHY`
- `pto`
- `nohtyp`
> Satr o'zgarmas: `upper()` natijasi hech qayerga yozilmadi. `[::-2]` oxiridan ikkitadan oladi.

## lugatlar
Qaysi yozuv kalit yo'q bo'lsa ham xatosiz sanaydi?
+ `d[k] = d.get(k, 0) + 1`
- `d[k] = d[k] + 1`
- `d.get(k) += 1`
- `d[k] = d.pop(k) + 1`
> `get` ikkinchi argumentni qaytaradi. `d[k]` va `pop(k)` esa `KeyError` beradi.

## generatorlar
Bu kod nima chiqaradi?
```python
g = (x * x for x in range(3))
print(sum(g), sum(g))
```
+ `5 0`
- `5 5`
- `0 5`
- `5 None`
> Generator bir marta aylaniladi. Ikkinchi `sum` ga hech narsa qolmagan.

## closure
Bu kod nima chiqaradi?
```python
f = [lambda: i for i in range(3)]
print([g() for g in f])
```
+ `[2, 2, 2]`
- `[0, 1, 2]`
- `[0, 0, 0]`
- `[3, 3, 3]`
> Yopilma qiymatni emas, o'zgaruvchini eslaydi. Chaqirilganda `i` oxirgi qiymatida.

## dekoratorlar
`@wraps(f)` nima uchun yoziladi?
+ O'ramda asl funksiyaning nomi va hujjati saqlanishi uchun
- Dekorator argumentsiz ham, argumentli ham ishlashi uchun
- Asl funksiya faqat bir marta chaqirilishi va keshlanishi uchun
- Funksiyadagi xatolar o'ram ichida avtomatik ushlanishi uchun
> Aks holda `f.__name__` o'ramning nomini qaytaradi, bu log va testlarni chalkashtiradi.

## xatolar
Faylda har bir satr qayta ishlanadi, yomon satr tashlab ketilishi kerak. `try` qayerda turadi?
+ Sikl ichida, faqat xato berishi mumkin bo'lgan qatorlar atrofida
- Butun sikl tashqarisida, bitta umumiy `except Exception` bilan
- Faylni ochadigan qator atrofida, sikldan oldin
- Kerak emas, `for` xato bergan satrni o'zi o'tkazib yuboradi
> Sikl tashqarisidagi `try` birinchi xatodayoq ishni tugatadi.

## klasslar
Bu kod nima chiqaradi?
```python
class A:
    def kim(self): return "A"
class B(A):
    def kim(self): return "B" + super().kim()
print(B().kim())
```
+ `BA`
- `AB`
- `B`
- `A`
> `super()` ota klassdagi metodni chaqiradi.

## obyekt-modeli
Klassda `__eq__` yozildi, `__hash__` esa yo'q. Obyektni `set` ga qo'shsak nima bo'ladi?
+ `TypeError`: obyekt xeshlanmaydi
- Teng obyektlar avtomatik bitta bo'lib saqlanadi
- Xesh sifatida obyektning xotiradagi manzili olinadi
- `set` tenglikni tekshirish uchun `__eq__` ning o'ziga tayanadi
> `__eq__` e'lon qilinsa, Python `__hash__` ni `None` qilib qo'yadi.

## tiplash
`def f(x: int)` e'lon qilindi, `f("a")` chaqirildi. Python nima qiladi?
+ Oddiy bajaradi, izohni tekshirmaydi
- Chaqirish paytidayoq `TypeError` beradi
- `"a"` ni songa aylantirishga harakat qiladi
- Ogohlantirish chiqarib, `None` qaytaradi
> Tur izohlarini `mypy` kabi vosita yoki Pydantic tekshiradi, interpretator emas.

## kontekst-menejerlari
`with` bloki ichida xato chiqdi. `__exit__` chaqiriladimi?
+ Ha, xato haqidagi ma'lumot bilan birga
- Yo'q, xato darhol yuqoriga uzatiladi
- Faqat xato `except` bilan ushlangan bo'lsa
- Faqat `__exit__` ichida `return True` yozilgan bo'lsa
> Shu sababli fayl va tranzaksiya xatoda ham to'g'ri yopiladi.

## parallellik
Og'ir hisob-kitobni oddiy (GIL'li) CPython'da tezlashtirish uchun nima kerak?
+ Bir necha jarayon: `ProcessPoolExecutor`
- Bir necha oqim: `ThreadPoolExecutor`
- `asyncio.gather` va `async` funksiyalar
- Oqimlar orasida `queue.Queue` navbati
> GIL bir vaqtda bitta oqimga bayt-kod bajartiradi. Oqimlar va asyncio kutish ko'p ishlarda foydali.

## asyncio
`async def f()` funksiyasi `f()` deb chaqirildi, `await` yozilmadi. Nima bo'ladi?
+ Korutina obyekti yaratiladi, kod bajarilmaydi
- Kod orqa fonda bajarila boshlaydi, natijasi yo'qoladi
- Kod oddiy funksiyadek oxirigacha bajariladi
- `SyntaxError` chiqadi va dastur boshlanmaydi
> Python «coroutine was never awaited» deb ogohlantiradi.

## murakkablik
10 000 elementli ro'yxatda takrorlarni ichma-ich sikl bilan qidirish `O(n²)`. `set` bilan-chi?
+ `O(n)`
- `O(log n)`
- `O(n log n)`
- `O(1)`
> Har element bir marta ko'riladi, `set` dagi tekshiruv o'rtacha `O(1)`.

## qidirish-saralash
Ikkilik qidiruv to'g'ri ishlashi uchun qanday shart kerak?
+ Ma'lumot saralangan bo'lishi
- Elementlar soni ikkining darajasi bo'lishi
- Hamma elementlar butun son bo'lishi
- Takrorlangan elementlar bo'lmasligi
> Har qadamda yarmini tashlash faqat tartib ma'lum bo'lganda mumkin.

## graflar
Qirralar og'irligi har xil va musbat. Eng arzon yo'l uchun qaysi algoritm mos?
+ Deykstra
- BFS
- DFS
- Topologik saralash
> BFS faqat hamma qadam bir xil bahoda bo'lganda eng qisqa yo'lni beradi.

## dinamik
Rekursiv `fib(40)` juda sekin, `@lru_cache` bilan esa bir zumda. Sababi nima?
+ Bir xil kichik masalalar qayta hisoblanmaydi
- Rekursiya avtomatik oddiy siklga aylantiriladi
- Hisob bir necha yadroga bo'lib yuboriladi
- Natijalar diskdagi faylga yozib qo'yiladi
> Oddiy variant bir xil qiymatni millionlab marta hisoblaydi.

## regex
Bu kod nima chiqaradi?
```python
import re
print(re.findall(r"(\d+)-uy", "12-uy, 7-uy, 5-bino"))
```
+ `['12', '7']`
- `['12-uy', '7-uy']`
- `['12', '7', '5']`
- `['12-uy']`
> Qavs bo'lsa, `findall` faqat guruhdagi matnni qaytaradi.

## testlash
Qaysi holat uchun mock eng o'rinli?
+ Test tashqi to'lov xizmatiga so'rov yubormasligi uchun
- Hisoblaydigan sof funksiyaning natijasini almashtirish uchun
- Yiqilayotgan testni tuzatmasdan yashil qilib qo'yish uchun
- Klassning har bir ichki metodini alohida tekshirish uchun
> Mock tizim chegarasida kerak. O'z mantiqingizni almashtirsangiz, test hech narsani tekshirmaydi.

## git
Umumiy `main` ga allaqachon yuborilgan xato commit'ni qanday bekor qilish xavfsiz?
+ `git revert`
- `git reset --hard` va `push --force`
- `git commit --amend`
- `git stash drop`
> `revert` tarixni o'zgartirmaydi, yangi teskari commit qo'shadi.

## sql
Buyurtmasi yo'q mijozlar ham ro'yxatda chiqishi kerak. Qaysi birlashtirish mos?
+ `mijoz LEFT JOIN buyurtma`
- `mijoz INNER JOIN buyurtma`
- `mijoz CROSS JOIN buyurtma`
- `buyurtma LEFT JOIN mijoz`
> `LEFT JOIN` chapdagi jadvalning hamma qatorini saqlaydi.

## xavfsizlik
Foydalanuvchi kiritgan ism bilan SQL so'rovini qanday yozish kerak?
+ `execute("... WHERE ism = ?", (ism,))`
- `execute(f"... WHERE ism = '{ism}'")`
- `execute("... WHERE ism = '" + ism + "'")`
- `execute("... WHERE ism = '%s'" % ism)`
> Parametrli so'rovda qiymat kod sifatida o'qilmaydi. Qolgan uchtasi SQL in'ektsiyaga ochiq.

## http-api
Server `503` qaytardi. Mijoz nima qilgani to'g'ri?
+ Oraliqni oshirib borib, bir necha marta qayta urinish
- So'rov tanasini o'zgartirib, darhol qayta yuborish
- Foydalanuvchidan parolni qaytadan so'rash
- Javobni muvaffaqiyatli deb, bo'sh ro'yxat ko'rsatish
> 503 — vaqtinchalik nosozlik. Kutmasdan qayta urinish serverni battar yuklaydi.

## fastapi
FastAPI so'rov tanasidagi noto'g'ri turdagi maydonga qanday javob beradi?
+ `422` va qaysi maydon xato ekanini
- `500` va serverning traceback'ini
- `404`, chunki marshrut mos kelmadi
- `200`, maydonga `None` yozib
> Pydantic modeli tekshiradi, funksiyangiz umuman chaqirilmaydi.

## pip
Loyiha paketlari nega virtual muhitga o'rnatiladi?
+ Loyihalarning versiyalari bir-biriga xalaqit bermasligi uchun
- Paketlar internetdan tezroq va kam joy olib yuklanishi uchun
- Kod boshqa operatsion tizimlarda ham o'zgarishsiz ishlashi uchun
- O'rnatilgan paketlar xavfsizlik tekshiruvidan o'tishi uchun
> Biriga Django 4, boshqasiga Django 5 kerak bo'lishi mumkin.

## deploy
Ma'lumotlar bazasi paroli Docker obraziga qanday beriladi?
+ Ishga tushirishda, muhit o'zgaruvchisi orqali
- Dockerfile ichida `ENV` qatori bilan
- Repozitoriydagi `config.py` fayli orqali
- Obraz yig'ilayotganda `COPY .env` bilan
> Obraz va repozitoriyga yozilgan sir uni olgan har kimga ochiq.

## numpy
Bu kod nima chiqaradi?
```python
import numpy as np
a = np.array([1, 2, 3])
print((a * 2 > 2).sum())
```
+ `2`
- `3`
- `10`
- `12`
> `a * 2` — `[2 4 6]`, shart `[False True True]` beradi, `True` lar yig'indisi 2.

## pandas
Jadvaldan har shahar bo'yicha o'rtacha narxni qaysi yozuv beradi?
+ `df.groupby("shahar")["narx"].mean()`
- `df["narx"].mean().groupby("shahar")`
- `df.loc["shahar", "narx"].mean()`
- `df.sort_values("shahar")["narx"].mean()`
> Avval guruhlanadi, keyin ustun va amal tanlanadi.
