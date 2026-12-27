**Python** — umumiy maqsadli, yuqori darajali dasturlash tili. Uni 1991-yilda Gvido van Rossum e'lon qilgan. Bugun u veb-xizmatlar, ma'lumotlar tahlili, sun'iy intellekt, ilmiy hisob va tizim boshqaruvida ishlatiladi. Tilning asosiy tamoyili — kod yozilganidan ko'ra ko'proq o'qiladi, shuning uchun u birinchi navbatda **o'qilishi oson** bo'lishi kerak.

Eng qisqa dastur bitta satrdan iborat:

```python run
print("Salom, dunyo!")
```

**Ishga tushirish** tugmasini bosing: natija oyna ostida chiqadi. Shu sahifadagi barcha kod oynalarini o'zgartirib, qayta ishga tushirish mumkin.

## Python qanday ishlaydi

Python **interpretatsiya qilinadigan** til deyiladi, lekin bu to'liq tavsif emas. Dastur ikki bosqichda bajariladi:

1. Manba matni **baytkodga** aylantiriladi. Sintaksis xatolari shu bosqichda topiladi, shuning uchun bitta qavs yetishmasa, dasturning birorta satri ham bajarilmaydi.
2. Baytkodni **virtual mashina** ketma-ket bajaradi. Nolga bo'lish yoki noma'lum nom kabi xatolar faqat shu bosqichda, o'sha satrga yetib kelinganda chiqadi.

Tilning eng ko'p tarqalgan amalga oshirilishi — C tilida yozilgan **CPython**. Bu sahifadagi oynalar ham CPython'ning brauzer uchun yig'ilgan nusxasida ishlaydi. Versiyani dasturning o'zidan bilish mumkin:

```python run
import sys

print(sys.version_info.major, sys.version_info.minor)
print(sys.implementation.name)
```

> Eski kitoblarda **Python 2** kodi uchraydi: `print "salom"`. Uning qo'llab-quvvatlanishi 2020-yilda to'xtagan. Bu darslik to'liq Python 3 uchun yozilgan.

## Kompyuterda ishga tushirish

Dastur `.py` kengaytmali matn faylida saqlanadi va terminaldan ishga tushiriladi:

```
python salom.py
```

Argumentsiz `python` buyrug'i **interaktiv rejimni** (REPL) ochadi: har bir ifoda darhol hisoblanadi. Kichik g'oyani sinash uchun bu eng tez yo'l:

```
>>> 2 ** 10
1024
```

REPL ifoda qiymatini o'zi ko'rsatadi, fayldagi dasturda esa natijani ko'rish uchun `print()` kerak.

## print() funksiyasi

`print()` istalgancha argument oladi, ularni matnga aylantirib, orasiga `sep`, oxiriga `end` qo'yadi. Standart qiymatlar — bo'sh joy va yangi satr:

```python run
print("Python", 3, True)
print(2026, 9, 1, sep="-")
print("Hisoblanmoqda", end="... ")
print("tayyor")
```

`print()` qiymat **qaytarmaydi**, u faqat ekranga chiqaradi. Bu farq funksiyalar mavzusida muhim bo'ladi:

```python run
natija = print("matn")
print(natija)
```

## Izohlar

`#` belgisidan satr oxirigacha bo'lgan yozuvni interpretator e'tiborsiz qoldiradi. Yaxshi izoh kod **nima** qilayotganini emas, **nega** shunday qilinganini tushuntiradi:

```python run
narx = 100_000

# Yomon izoh: narxni 112 ga ko'paytirib, 100 ga bo'lamiz
# Yaxshi izoh: hisob-fakturada narx QQS bilan ko'rsatilishi shart
print(narx * 112 // 100)
```

Python'da ko'p satrli izoh uchun alohida belgi yo'q: har bir satr boshiga `#` qo'yiladi.

## Bloklar va otstup

Ko'p tillar kod blokini `{ }` bilan ajratadi. Python'da blokni **satr boshidagi bo'sh joy** (otstup) belgilaydi, ya'ni u bezak emas, sintaksisning bir qismi:

```python run
x = 1
if x == 1:
    print("x birga teng")
    print("bu satr ham if ichida")
print("bu satr if'dan tashqarida")
```

Bir blokdagi hamma satr bir xil otstupga ega bo'lishi kerak. Rasmiy uslub qo'llanmasi **PEP 8** har bir daraja uchun **4 ta bo'sh joy** tavsiya qiladi. Tab va bo'sh joyni aralashtirib bo'lmaydi.

```python run error
x = 1
if x == 1:
print("Otstup unutildi")
```

## Uzun satrlar

Satr oxiri — ko'rsatma oxiri. Uzun ifodani bir necha satrga bo'lish uchun uni qavs ichiga olish kifoya:

```python run
jami = (
    120_000
    + 85_000
    + 40_000
)
print(jami)
```

## Xato xabarini o'qish

Dastur to'xtaganda Python **traceback** chiqaradi. Uni **oxiridan** o'qing: oxirgi satrda xato turi va sababi, undan yuqorida fayl nomi va satr raqami turadi:

```
Traceback (most recent call last):
  File "hisob.py", line 3, in <module>
    print(nrax)
NameError: name 'nrax' is not defined. Did you mean: 'narx'?
```

Bu xabar 3-satrda `nrax` degan noma'lum nom ishlatilganini aytadi va ehtimoliy to'g'ri variantni taklif qiladi.

## Xulosa

- Sintaksis xatosi dasturni boshlanishidan oldin to'xtatadi, bajarilish xatosi — o'sha satrga yetganda.
- Otstup blokni belgilaydi: har bir darajaga 4 ta bo'sh joy.
- `print()` faqat chiqaradi, qiymat qaytarmaydi.
- Traceback oxiridan boshlab o'qiladi.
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
--- task
Bitta `print()` chaqiruvi bilan quyidagi **uch** satrni aynan shu ko'rinishda chiqaring. `sep` parametridan foydalaning, matn ichida `\n` yozmang.

```
2026
09
01
```

So'ng ikkinchi `print()` lar bilan bitta satrda `yuklanmoqda...tayyor` chiqaring: `yuklanmoqda` va `tayyor` **alohida** chaqiruvlarda bo'lsin (`end` parametri).
--- starter
print("2026", "09", "01")
print("yuklanmoqda")
print("tayyor")
--- checks
assert _out.strip().splitlines() == ["2026", "09", "01", "yuklanmoqda...tayyor"], f"Chiqishi kerak bo'lgan 4 satr: 2026, 09, 01, yuklanmoqda...tayyor. Hozir: {_out.strip().splitlines()}"
assert "sep" in _src and "end" in _src, "sep va end parametrlaridan foydalaning."
assert _src.count("print(") == 3, "Jami uchta print() bo'lsin."
--- solution
print("2026", "09", "01", sep="\n")
print("yuklanmoqda", end="...")
print("tayyor")
--- hints
- sep argumentlar orasiga, end oxiriga qo'yiladi.
- "\n" ni faqat sep qiymati sifatida ishlating.
--- expected
2026
09
01
yuklanmoqda...tayyor
