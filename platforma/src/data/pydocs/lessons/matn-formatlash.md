Dasturlar ko'pincha tayyor matn ichiga qiymat qo'yadi: "Salom, Laylo! Sizda 3 ta xabar bor". Buning uch usuli bor.

## f-satr: tavsiya etiladigan usul

Matn oldiga `f` qo'yiladi, qiymatlar esa `{ }` ichida yoziladi. Qavs ichida har qanday ifoda bo'lishi mumkin:

```python run
ism = "Laylo"
xabar = 3
print(f"Salom, {ism}! Sizda {xabar} ta xabar bor.")
print(f"Ikki baravari: {xabar * 2}, katta harfda: {ism.upper()}")
```

Ikki nuqtadan keyin **ko'rinish** beriladi:

```python run
pi = 3.14159265
print(f"{pi:.2f}")          # verguldan keyin 2 xona
print(f"{1234567:,}")       # minglik ajratgich
print(f"{0.256:.1%}")       # foiz
print(f"[{'chap':<8}]")     # 8 belgilik joy, chapga
print(f"[{'ong':>8}]")      # o'ngga
print(f"{7:03d}")           # boshini nol bilan to'ldirish
```

`{nom=}` yozuvi nom va qiymatni birga chiqaradi. Bu xato qidirishda juda qulay:

```python run
tezlik = 75
print(f"{tezlik=}")
```

## format() metodi

Andoza oldindan tayyor bo'lsa va qiymatlar keyin kelsa, `format()` ishlatiladi:

```python run
andoza = "{} shahrida harorat {:.1f} daraja"
print(andoza.format("Toshkent", 31.456))
print("{a} + {b} = {c}".format(a=2, b=3, c=5))
```

## % operatori: eski usul

Eski kodlarda va C tilida shu usul uchraydi. Uni tanib olish kerak, lekin yangi kodda f-satr yozing:

```python run
ism = "Jasur"
yosh = 15
print("%s %d yoshda" % (ism, yosh))
print("Narxi: %.2f" % 12.5)
```

| Belgi | Ma'nosi |
| --- | --- |
| `%s` | matn (har qanday obyekt) |
| `%d` | butun son |
| `%f` | kasr son |
| `%.2f` | verguldan keyin 2 xona |
| `%x` | o'n oltilik son |
--- task
`malumot` ichida ism, familiya va qoldiq summa bor. `xabar` o'zgaruvchisiga formatlash yordamida quyidagi matnni yozing (summa verguldan keyin 2 xona bilan):

`Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.`
--- starter
malumot = ("Ali", "Valiyev", 53.44)
ism, familiya, summa = malumot

xabar = "Salom!"
print(xabar)
--- checks
assert xabar == "Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.", f"Hozirgi matn: {xabar}"
assert "{" in _src or "%" in _src, "Qiymatlarni qo'lda yozmang, formatlashdan foydalaning."
--- solution
malumot = ("Ali", "Valiyev", 53.44)
ism, familiya, summa = malumot

xabar = f"Salom, {ism} {familiya}! Hisobingizda {summa:.2f} dollar bor."
print(xabar)
--- hints
- Matn oldiga f qo'ying: f"Salom, {ism}..."
- 2 xona uchun: {summa:.2f}
--- expected
Salom, Ali Valiyev! Hisobingizda 53.44 dollar bor.
