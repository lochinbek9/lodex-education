## salom-dunyo
Dastur traceback bilan to'xtadi. Xato turini va sababini birinchi navbatda qayerdan o'qiysiz?
+ Eng oxirgi satrdan
- Eng birinchi satrdan
- O'rtadagi fayl nomidan
- Kodning birinchi satridan
> Oxirgi satrda istisno turi va xabari turadi. Undan yuqoridagi satrlar xatoga qaysi chaqiruvlar orqali kelinganini ko'rsatadi.

## ozgaruvchilar
Bu kod nima chiqaradi?
```python
a = [1, 2]
b = a
b.append(3)
print(a)
```
+ `[1, 2, 3]`
- `[1, 2]`
- `[3]`
- `[1, 2, [3]]`
> `b = a` nusxa yaratmaydi: ikkala nom ham bitta ro'yxat obyektiga ishora qiladi.

## ozgaruvchilar
Bu taqqoslash natijasi qanday?
```python
print(0.1 + 0.2 == 0.3)
```
+ `False`
- `True`
- `0.3`
- `None`
> `float` ikkilik kasr ko'rinishida saqlanadi, 0.1 va 0.2 aniq ifodalanmaydi. Taqqoslash uchun `math.isclose()`, pul hisobi uchun `Decimal` ishlatiladi.

## royxatlar
Bu kod nima chiqaradi?
```python
s = [10, 20, 30, 40, 50]
print(s[1:-1:2])
```
+ `[20, 40]`
- `[20, 30, 40]`
- `[10, 30, 50]`
- `[20, 40, 50]`
> Kesim 1-indeksdan boshlanadi, oxirgi elementgacha boradi (uni olmaydi) va qadami 2: 20 va 40.

## royxatlar
`s.insert(0, x)` million elementli ro'yxatda nega `s.append(x)` dan sekin?
+ Qolgan hamma element bittadan suriladi
- Ro'yxat har safar qayta saralanadi
- `insert` elementning nusxasini oladi
- Avval `x` ro'yxatda bor-yo'qligi tekshiriladi
> Boshiga qo'shish O(n), oxiriga qo'shish esa o'rtacha O(1). Ikki uchidan ishlash kerak bo'lsa, `collections.deque` tanlanadi.

## operatorlar
Bu kod nima chiqaradi?
```python
print(-7 // 2, -7 % 2)
```
+ `-4 1`
- `-3 -1`
- `-3 1`
- `-4 -1`
> `//` pastga yaxlitlaydi, `%` esa bo'luvchi ishorasini oladi. Shunda `a == (a // b) * b + a % b` doim bajariladi: -4 * 2 + 1 = -7.

## operatorlar
Bu kod nima chiqaradi?
```python
print(2 ** 3 ** 2, -2 ** 2)
```
+ `512 -4`
- `64 4`
- `512 4`
- `64 -4`
> `**` o'ngdan chapga bajariladi: 2 ** 9 = 512. U unar minusdan ham kuchli, shuning uchun `-2 ** 2` bu `-(2 ** 2)`.

## matn-formatlash
Bu kod nima chiqaradi?
```python
print(f"{1234567.891:,.2f}")
```
+ `1,234,567.89`
- `1234567.89`
- `1,234,567.891`
- `1.234.567,89`
> `,` minglik ajratgichni qo'shadi, `.2f` esa verguldan keyin ikki xona qoldiradi.

## matn-amallari
Bu kod nima chiqaradi?
```python
s = "python"
s.upper()
print(s)
```
+ `python`
- `PYTHON`
- `Python`
- `None`
> Matn o'zgarmas obyekt. Metod yangi matn qaytaradi, uni saqlash uchun `s = s.upper()` yozish kerak.

## shartlar
Bu kod nima chiqaradi?
```python
nom = ""
print(nom or "mehmon", nom and "bor")
```
+ `mehmon`
- `True False`
- `mehmon bor`
- `mehmon None`
> `or` va `and` `True/False` emas, operandlardan birini qaytaradi. `nom and "bor"` bo'sh satrning o'zini berdi, shuning uchun u ko'rinmaydi.

## shartlar
Qiymat `None` ekanini tekshirishning to'g'ri usuli qaysi?
+ `if x is None:`
- `if x == None:`
- `if not x:`
- `if x == "None":`
> `None` yagona obyekt, `is` aynan shu obyektni tekshiradi. `==` ni klass qayta ta'riflashi mumkin, `not x` esa 0, bo'sh satr va bo'sh ro'yxatni ham ushlaydi.

## sikllar
Bu kod nima chiqaradi?
```python
for n in [3, 5, 7]:
    if n % 2 == 0:
        print("juft")
        break
else:
    print("topilmadi")
```
+ `topilmadi`
- `juft`
- Hech narsa chiqmaydi
- `topilmadi` uch marta
> Sikldagi `else` sikl `break` siz tugaganda bajariladi. Bu yerda juft son uchramadi.

## sikllar
Bu kod nima chiqaradi?
```python
print(list(zip([1, 2, 3], "ab")))
```
+ `[(1, 'a'), (2, 'b')]`
- `[(1, 'a'), (2, 'b'), (3, None)]`
- `[(1, 2, 3), ('a', 'b')]`
- `[1, 'a', 2, 'b', 3]`
> `zip()` eng qisqa ketma-ketlik tugaganda to'xtaydi. Uzunliklar teng bo'lishi shart bo'lsa, `zip(..., strict=True)` yoziladi.

## funksiyalar
Bu kod nima chiqaradi?
```python
def qosh(x, savat=[]):
    savat.append(x)
    return savat

qosh(1)
print(qosh(2))
```
+ `[1, 2]`
- `[2]`
- `[1]`
- `[[1], 2]`
> Standart qiymat funksiya ta'riflanganda bir marta yaratiladi va chaqiruvlar orasida saqlanadi. To'g'ri usul: `savat=None` va ichida yangi ro'yxat yaratish.

## funksiyalar
Bu kod ishga tushganda nima bo'ladi?
```python
son = 10

def oshir():
    son += 1

oshir()
```
+ `UnboundLocalError` chiqadi
- `son` 11 ga teng bo'ladi
- `son` 10 bo'lib qoladi, xato chiqmaydi
- `SyntaxError` chiqadi
> Funksiya ichida qiymat berilgani uchun `son` mahalliy hisoblanadi, lekin o'qilayotganda unda hali qiymat yo'q.

## klasslar
Bu kod nima chiqaradi?
```python
class Guruh:
    azolar = []

a, b = Guruh(), Guruh()
a.azolar.append("Ali")
print(b.azolar)
```
+ `['Ali']`
- `[]`
- `None`
- `Ali`
> `azolar` klass atributi, uni hamma obyekt bo'lishadi. Har obyektning o'z ro'yxati bo'lishi uchun u `__init__` ichida yaratiladi.

## klasslar
`@property` nima uchun ishlatiladi?
+ Metodni atribut kabi o'qish va qiymat berishni nazorat qilish uchun
- Atributni butun dastur bo'ylab o'zgarmas qilish uchun
- Metodni obyekt yaratmasdan, klass orqali chaqirish uchun
- Atributni boshqa modullardan butunlay yashirish uchun
> `property` tashqi ko'rinishni saqlab, ichkariga hisob yoki tekshiruv qo'shadi. Butunlay yashirin atribut esa Python'da yo'q, `_nom` faqat kelishuv.

## lugatlar
Bu kod nima chiqaradi?
```python
d = {"a": 1}
print(d.get("b"), d.get("b", 0), "b" in d)
```
+ `None 0 False`
- `None 0 True`
- `0 0 False`
- `KeyError`
> `get()` xato bermaydi va kalitni qo'shmaydi. Yo'q kalitda `KeyError` ni `d["b"]` beradi.

## lugatlar
Quyidagilardan qaysi biri lug'at kaliti bo'la oladi?
+ `(1, "a")`
- `[1, "a"]`
- `{1, 2}`
- `{"x": 1}`
> Kalit xeshlanadigan bo'lishi kerak. Faqat o'zgarmas elementlardan tuzilgan tuple mos keladi, ro'yxat, to'plam va lug'at esa yo'q.

## modullar
`if __name__ == "__main__":` ostidagi kod qachon bajariladi?
+ Fayl to'g'ridan-to'g'ri ishga tushirilganda
- Fayl boshqa moduldan import qilinganda
- Har ikki holatda ham
- Faqat faylda `main()` funksiyasi bo'lganda
> To'g'ridan-to'g'ri ishga tushgan faylda `__name__` qiymati `"__main__"`, import qilinganda esa modul nomi bo'ladi.

## kiritish-chiqarish
Foydalanuvchi `5` kiritdi. `input() * 2` natijasi nima?
+ `'55'`
- `10`
- `'10'`
- `TypeError`
> `input()` doim matn qaytaradi, matnni songa ko'paytirish uni takrorlaydi. Son kerak bo'lsa: `int(input()) * 2`.
