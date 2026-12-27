Dastur ma'lumotni foydalanuvchidan yoki fayldan oladi, natijani esa ekranga yoki faylga chiqaradi.

## input()

`input()` foydalanuvchi yozgan satrni qaytaradi. Bu sahifada javoblar oldindan tayyorlangan, ular oyna ostida ko'rinib turadi:

```python run stdin=Laylo|14
ism = input("Ismingiz: ")
yosh = int(input("Yoshingiz: "))
print(f"Salom, {ism}! Kelasi yil {yosh + 1} yoshga to'lasiz.")
```

> `input()` **doim matn** qaytaradi. Son kerak bo'lsa, `int()` yoki `float()` bilan aylantiring.

Bir satrda bir nechta son kelsa, `split()` va `map()` yordam beradi:

```python run stdin=12,7,30
sonlar = [int(x) for x in input("Sonlar: ").split(",")]
print(sum(sonlar), max(sonlar))
```

## print() imkoniyatlari

```python run
print("bir", "ikki", "uch", sep=", ")
print("Yuklanmoqda", end="...")
print("tayyor")
```

## Fayllar

Fayl `open()` bilan ochiladi. `with` ishlatilsa, fayl ish tugagach **o'zi yopiladi**, hatto xato chiqsa ham:

```python run
with open("kundalik.txt", "w", encoding="utf-8") as f:
    f.write("Birinchi satr\n")
    f.write("Ikkinchi satr\n")

with open("kundalik.txt", "a", encoding="utf-8") as f:
    f.write("Oxiriga qo'shildi\n")

with open("kundalik.txt", encoding="utf-8") as f:
    for satr in f:
        print(satr.rstrip())
```

| Rejim | Ma'nosi |
| --- | --- |
| `"r"` | o'qish (standart) |
| `"w"` | yozish, eski matn **o'chib ketadi** |
| `"a"` | oxiriga qo'shish |
| `"x"` | yangi fayl yaratish, fayl bor bo'lsa xato |

`encoding="utf-8"` ni doim yozing, aks holda boshqa kompyuterda harflar buzilib chiqishi mumkin.

O'qish usullari: `f.read()` — hammasini bitta matn qilib, `f.readlines()` — satrlar ro'yxati, `for satr in f` — birma-bir. Katta fayllar uchun oxirgisi eng yaxshisi.
--- task
Birinchi satrda ism, ikkinchi satrda bo'sh joy bilan ajratilgan ballar keladi. Ism va o'rtacha ballni verguldan keyin 1 xona bilan shu ko'rinishda chiqaring:

`Jasur: o'rtacha 85.3`
--- stdin
Jasur
90 78 88
--- starter
ism = input()
satr = input()

# Kodni shu yerga yozing
print(ism, satr)
--- checks
_l = _out.strip().splitlines()[-1]
assert _l == "Jasur: o'rtacha 85.3", f"Oxirgi satr «Jasur: o'rtacha 85.3» bo'lishi kerak, hozir: «{_l}»"
assert "input(" in _src and "85" not in _src, "Javobni qo'lda yozmang, ballardan hisoblang."
--- solution
ism = input()
satr = input()

ballar = [int(x) for x in satr.split()]
ortacha = sum(ballar) / len(ballar)
print(f"{ism}: o'rtacha {ortacha:.1f}")
--- hints
- satr.split() matnni bo'laklarga ajratadi, har birini int() ga aylantiring.
- O'rtacha = sum(ballar) / len(ballar), ko'rinishi: {ortacha:.1f}
--- expected
Jasur
90 78 88
Jasur: o'rtacha 85.3
