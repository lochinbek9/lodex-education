Matn — belgilar ketma-ketligi. U ro'yxatga o'xshaydi: har bir belgining raqami bor, kesib olish mumkin. Farqi — matnni **o'zgartirib bo'lmaydi**, har bir amal yangi matn qaytaradi.

```python run
matn = "Salom, dunyo!"
print(len(matn))          # uzunligi
print(matn[0], matn[-1])  # birinchi va oxirgi belgi
print(matn[7:12])         # 7 dan 11 gacha
print(matn[::-1])         # teskarisi
```

## Qidirish va sanash

```python run
matn = "olma, anor, olcha"
print(matn.index("anor"))    # boshlanish joyi, topilmasa xato
print(matn.find("uzum"))     # topilmasa -1
print(matn.count("ol"))      # necha marta uchraydi
print("anor" in matn)
print(matn.startswith("olma"), matn.endswith("a"))
```

## O'zgartirish

```python run
s = "  Python Darsi  "
print(s.strip())                 # chetdagi bo'sh joylarni oladi
print(s.strip().upper())
print(s.strip().lower())
print(s.strip().replace("Darsi", "Kitobi"))
print("salom dunyo".title())
```

Asl matn o'zgarmaydi, natijani o'zgaruvchiga saqlash kerak:

```python run
ism = "ali"
ism.upper()
print(ism)            # ali: o'zgarmadi
ism = ism.upper()
print(ism)            # ALI
```

## Bo'lish va birlashtirish

`split()` matnni ro'yxatga bo'ladi, `join()` ro'yxatni matnga birlashtiradi:

```python run
satr = "Ali;14;Toshkent"
qismlar = satr.split(";")
print(qismlar)
print(" | ".join(qismlar))
print("bir ikki   uch".split())   # bo'sh joylar bo'yicha
```

## Maxsus belgilar

| Yozuv | Ma'nosi |
| --- | --- |
| `\n` | yangi satr |
| `\t` | tabulyatsiya |
| `\\` | bitta teskari chiziq |
| `\"` | qo'shtirnoq |
--- task
`s` matni ustida amallar bajaring:

- `uzunlik` — matn uzunligi;
- `a_soni` — `"a"` harfi necha marta uchrashi;
- `bosh` — birinchi 5 ta belgi;
- `katta` — hamma harfi katta matn;
- `sozlar` — so'zlar ro'yxati.
--- starter
s = "Robotlar katta kelajak yaratadi"

uzunlik = 0
a_soni = 0
bosh = ""
katta = ""
sozlar = []

print(uzunlik, a_soni)
print(bosh)
print(katta)
print(sozlar)
--- checks
assert uzunlik == len(s), "uzunlik uchun len(s) dan foydalaning."
assert a_soni == s.count("a"), f"a_soni {s.count('a')} bo'lishi kerak."
assert bosh == s[:5], "bosh — birinchi 5 ta belgi: s[:5]"
assert katta == s.upper(), "katta — s.upper() natijasi."
assert sozlar == s.split(), "sozlar — s.split() natijasi."
--- solution
s = "Robotlar katta kelajak yaratadi"

uzunlik = len(s)
a_soni = s.count("a")
bosh = s[:5]
katta = s.upper()
sozlar = s.split()

print(uzunlik, a_soni)
print(bosh)
print(katta)
print(sozlar)
--- hints
- len(), count(), [:5], upper(), split() kerak bo'ladi.
- Birinchi 5 ta belgi: s[:5]
--- expected
31 8
Robot
ROBOTLAR KATTA KELAJAK YARATADI
['Robotlar', 'katta', 'kelajak', 'yaratadi']
