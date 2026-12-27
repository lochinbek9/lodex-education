**Lug'at** (`dict`) qiymatlarni raqam bilan emas, **kalit** bilan saqlaydi. Telefon daftariga o'xshaydi: ism bo'yicha raqam topiladi.

```python run
telefon = {}
telefon["Ali"] = 938477566
telefon["Laylo"] = 938377264
telefon["Jasur"] = 947662781
print(telefon)
print(telefon["Laylo"])
```

Tayyor lug'atni birdan yozish ham mumkin:

```python run
robot = {"nom": "Rover", "tezlik": 50, "sensorlar": ["rang", "masofa"]}
print(robot["nom"], len(robot))
print(robot["sensorlar"][0])
```

Kalit sifatida o'zgarmas qiymat (matn, son, tuple) ishlatiladi. Qiymat esa istalgan narsa bo'lishi mumkin.

## Yo'q kalit

`[ ]` bilan yo'q kalit so'ralsa, `KeyError` chiqadi. `get()` esa xato bermaydi:

```python run
robot = {"nom": "Rover"}
print("rang" in robot)
print(robot.get("rang"))
print(robot.get("rang", "noma'lum"))
```

## Aylanib chiqish

```python run
telefon = {"Ali": 938477566, "Laylo": 938377264}
for ism, raqam in telefon.items():
    print(f"{ism} raqami: {raqam}")

print(list(telefon.keys()))
print(list(telefon.values()))
```

Lug'at elementlarni qo'shilgan tartibda saqlaydi.

## O'zgartirish va o'chirish

```python run
ombor = {"olma": 5, "nok": 2, "uzum": 9}
ombor["olma"] += 10            # qiymatni yangilash
ombor.update({"anor": 4})      # boshqa lug'atni qo'shish
del ombor["nok"]               # o'chirish
soni = ombor.pop("uzum")       # o'chirib, qiymatini olish
print(ombor, soni)
```

## Sanash

Lug'atning eng mashhur vazifalaridan biri — nimadir necha marta uchraganini sanash:

```python run
matn = "robotika"
hisob = {}
for harf in matn:
    hisob[harf] = hisob.get(harf, 0) + 1
print(hisob)
```
--- task
Telefon daftariga `"Jamila"` ismini `938273443` raqami bilan qo'shing va `"Jasur"` ni o'chirib tashlang.
--- starter
telefon = {
    "Ali": 938477566,
    "Laylo": 938377264,
    "Jasur": 947662781,
}

# Kodni shu yerga yozing

# Tekshirish uchun: bu qismga tegmang
if "Jamila" in telefon:
    print("Jamila daftarda bor.")
if "Jasur" not in telefon:
    print("Jasur daftarda yo'q.")
--- checks
assert telefon.get("Jamila") == 938273443, "Jamila 938273443 raqami bilan qo'shilishi kerak."
assert "Jasur" not in telefon, "Jasur o'chirilishi kerak: del telefon[...]"
assert telefon.get("Ali") == 938477566 and telefon.get("Laylo") == 938377264, "Boshqa yozuvlar o'zgarmasligi kerak."
--- solution
telefon = {
    "Ali": 938477566,
    "Laylo": 938377264,
    "Jasur": 947662781,
}

telefon["Jamila"] = 938273443
del telefon["Jasur"]

if "Jamila" in telefon:
    print("Jamila daftarda bor.")
if "Jasur" not in telefon:
    print("Jasur daftarda yo'q.")
--- hints
- Qo'shish: telefon["ism"] = raqam
- O'chirish: del telefon["ism"]
--- expected
Jamila daftarda bor.
Jasur daftarda yo'q.
