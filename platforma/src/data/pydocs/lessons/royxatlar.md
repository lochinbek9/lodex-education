**Ro'yxat** (`list`) bir nechta qiymatni tartib bilan saqlaydi. Uning ichida har xil turdagi qiymatlar bo'lishi mumkin, uzunligi esa dastur davomida o'zgaradi.

```python run
sonlar = []
sonlar.append(10)
sonlar.append(20)
sonlar.append(30)

print(sonlar[0])    # birinchi element
print(sonlar[1])
print(sonlar[2])

for n in sonlar:
    print("element:", n)
```

Sanash **0 dan** boshlanadi: birinchi element `sonlar[0]`. Manfiy raqam oxiridan sanaydi: `sonlar[-1]` — oxirgi element.

Yo'q elementga murojaat qilinsa, xato chiqadi:

```python run error
sonlar = [1, 2, 3]
print(sonlar[10])
```

## Kesib olish

`[boshi:oxiri]` ro'yxatning bir qismini beradi. Oxirgi raqam natijaga **kirmaydi**:

```python run
harflar = ["a", "b", "c", "d", "e"]
print(harflar[1:4])
print(harflar[:2])     # boshidan
print(harflar[3:])     # oxirigacha
print(harflar[::-1])   # teskari tartibda
```

## Eng kerakli amallar

```python run
mevalar = ["olma", "nok"]
mevalar.append("uzum")          # oxiriga qo'shadi
mevalar.insert(0, "anor")       # ko'rsatilgan joyga qo'yadi
mevalar.extend(["shaftoli", "gilos"])   # boshqa ro'yxatni qo'shadi
print(mevalar)

mevalar.remove("nok")           # qiymati bo'yicha o'chiradi
oxirgi = mevalar.pop()          # oxirgisini olib tashlab, qaytaradi
print(mevalar, "| olindi:", oxirgi)

print(len(mevalar), "uzum" in mevalar, mevalar.index("uzum"))

baholar = [4, 5, 3]
baholar.sort()
print(baholar, sum(baholar), max(baholar))
```

> `b = a` ro'yxatdan nusxa olmaydi: ikkala nom **bitta** ro'yxatni ko'rsatadi. Nusxa kerak bo'lsa, `b = a.copy()` deb yozing.

## Tuple — o'zgarmas ro'yxat

Yumaloq qavsdagi ketma-ketlik `tuple` deyiladi. Uni yaratgandan keyin o'zgartirib bo'lmaydi, shuning uchun u koordinata kabi doimiy juftliklar uchun qulay:

```python run
nuqta = (3, 7)
x, y = nuqta
print(x, y)
```
--- task
`append` yordamida:

- `sonlar` ro'yxatiga `1`, `2`, `3` sonlarini qo'shing;
- `matnlar` ro'yxatiga `"salom"` va `"dunyo"` so'zlarini qo'shing.

Keyin `ikkinchi_ism` o'zgaruvchisiga `ismlar` ro'yxatining ikkinchi elementini bering.
--- starter
sonlar = []
matnlar = []
ismlar = ["Ali", "Laylo", "Jasur"]

# Kodni shu yerga yozing
ikkinchi_ism = None

# Tekshirish uchun: bu qismga tegmang
print(sonlar)
print(matnlar)
print("Ikkinchi ism:", ikkinchi_ism)
--- checks
assert sonlar == [1, 2, 3], f"sonlar [1, 2, 3] bo'lishi kerak, hozir {sonlar}."
assert matnlar == ["salom", "dunyo"], f"matnlar ['salom', 'dunyo'] bo'lishi kerak, hozir {matnlar}."
assert ikkinchi_ism == "Laylo", "Ikkinchi element raqami 1, chunki sanash 0 dan boshlanadi."
assert "append" in _src, "append() dan foydalaning."
--- solution
sonlar = []
matnlar = []
ismlar = ["Ali", "Laylo", "Jasur"]

sonlar.append(1)
sonlar.append(2)
sonlar.append(3)
matnlar.append("salom")
matnlar.append("dunyo")
ikkinchi_ism = ismlar[1]

print(sonlar)
print(matnlar)
print("Ikkinchi ism:", ikkinchi_ism)
--- hints
- append() har safar bitta element qo'shadi: sonlar.append(1)
- Ikkinchi element: ismlar[1]
--- expected
[1, 2, 3]
['salom', 'dunyo']
Ikkinchi ism: Laylo
