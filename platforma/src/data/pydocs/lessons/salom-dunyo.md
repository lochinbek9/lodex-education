Python — sodda va o'qilishi oson til. Uni veb-saytlar, sun'iy intellekt, ma'lumotlar tahlili va robotlarda ishlatishadi. Eng qisqa Python dasturi bitta satrdan iborat:

```python run
print("Salom, dunyo!")
```

**Ishga tushirish** tugmasini bosing: natija oyna ostida chiqadi. Qo'shtirnoq ichidagi matnni o'zgartirib, yana ishga tushirib ko'ring. Shu sahifadagi barcha kod oynalari shunday ishlaydi.

`print()` — **funksiya**. U qavs ichida berilgan qiymatni ekranga chiqaradi va yangi satrga o'tadi. Bir nechta qiymat berilsa, ular orasiga bo'sh joy qo'yadi:

```python run
print("Python", 3, "zo'r")
print("a", "b", "c", sep="-")
print("Bir satrda", end=" ")
print("davom etadi")
```

## Izohlar

`#` belgisidan satr oxirigacha bo'lgan yozuv — izoh. Python uni o'tkazib yuboradi, u kodni o'qiydigan odam uchun:

```python run
# Bu satr bajarilmaydi
print("Bu satr bajariladi")  # izoh kod yonida ham turishi mumkin
```

## Satr boshidagi bo'sh joy

Ko'p tillarda kod bloklari `{ }` bilan ajratiladi. Python'da esa blok **satr boshidagi bo'sh joy** bilan belgilanadi. Odatda 4 ta bo'sh joy qo'yiladi:

```python run
x = 1
if x == 1:
    # 4 ta bo'sh joy: bu satrlar if ichida
    print("x birga teng")
print("Bu satr if'dan tashqarida")
```

Bo'sh joy noto'g'ri qo'yilsa, dastur umuman boshlanmaydi:

```python run error
x = 1
if x == 1:
print("Bo'sh joy unutildi")
```

> Bo'sh joy va Tab belgisini aralashtirmang. Bu muharrirda Tab tugmasi o'zi 4 ta bo'sh joy qo'yadi.
--- task
`print()` yordamida ekranga aynan `Salom, Python!` matnini chiqaring.
--- starter
# Kodni shu yerga yozing
print("Xayr!")
--- checks
assert _out.strip() == "Salom, Python!", "Ekranda faqat «Salom, Python!» chiqishi kerak. Vergul va undov belgisini tekshiring."
--- solution
print("Salom, Python!")
--- hints
- Matn qo'shtirnoq ichida yoziladi.
- "Xayr!" o'rniga kerakli matnni yozing.
--- expected
Salom, Python!
