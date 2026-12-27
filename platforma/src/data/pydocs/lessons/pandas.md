**Pandas** jadvallar bilan ishlaydi: Excel fayli, CSV yoki ma'lumotlar bazasidan olingan qatorlar. Asosiy turi — **DataFrame**, ya'ni nomlangan ustunli jadval.

> Birinchi ishga tushirishda Pandas brauzerga yuklanadi, bir oz kuting. Kompyuterda: `pip install pandas`.

```python run
import pandas as pd

malumot = {
    "shahar": ["Toshkent", "Samarqand", "Buxoro"],
    "harorat": [31, 29, 34],
    "yomgir": [2, 5, 0],
}
df = pd.DataFrame(malumot)
print(df)
```

Lug'at kaliti ustun nomiga, ro'yxat esa ustun qiymatlariga aylandi. Chapdagi `0, 1, 2` — qator belgisi (**indeks**). Uni o'zingiz berishingiz mumkin:

```python run
import pandas as pd

df = pd.DataFrame({"harorat": [31, 29, 34]})
df.index = ["TAS", "SAM", "BUX"]
print(df)
```

## CSV fayldan o'qish

```python run
import pandas as pd

with open("ballar.csv", "w", encoding="utf-8") as f:
    f.write("ism,sinf,ball\nAli,6,78\nLaylo,7,95\nJasur,6,88\nNodira,7,91\n")

df = pd.read_csv("ballar.csv")
print(df.head(2))       # birinchi 2 qator
print(df.shape)         # qatorlar va ustunlar soni
print(df["ball"].mean())
```

## Ustun va qator tanlash

| Yozuv | Natija |
| --- | --- |
| `df["ball"]` | bitta ustun (Series) |
| `df[["ism", "ball"]]` | bir nechta ustun (DataFrame) |
| `df.loc["SAM"]` | belgisi bo'yicha qator |
| `df.iloc[0]` | tartib raqami bo'yicha qator |

```python run
import pandas as pd

df = pd.DataFrame(
    {"harorat": [31, 29, 34], "yomgir": [2, 5, 0]},
    index=["TAS", "SAM", "BUX"],
)
print(df["harorat"])
print(df.loc["SAM", "yomgir"])
print(df.iloc[0:2])
```

## Saralash, filtrlash, guruhlash

```python run
import pandas as pd

df = pd.DataFrame({
    "ism": ["Ali", "Laylo", "Jasur", "Nodira"],
    "sinf": [6, 7, 6, 7],
    "ball": [78, 95, 88, 91],
})
print(df[df["ball"] > 85])                        # shart bo'yicha
print(df.sort_values("ball", ascending=False))    # kamayish tartibida
print(df.groupby("sinf")["ball"].mean())          # har bir sinf o'rtachasi

df["otdi"] = df["ball"] >= 80                     # yangi ustun
print(df)
```
--- task
`df` jadvalidan foydalanib:

1. `narx` va `soni` ustunlarini ko'paytirib, yangi `jami` ustunini qo'shing;
2. `jami` qiymati 1000 dan katta qatorlarni `qimmat` jadvaliga ajrating;
3. `umumiy` o'zgaruvchisiga `jami` ustuni yig'indisini yozing.
--- starter
import pandas as pd

df = pd.DataFrame({
    "mahsulot": ["motor", "sensor", "batareya", "g'ildirak"],
    "narx": [120, 80, 45, 10],
    "soni": [10, 5, 30, 40],
})

qimmat = None
umumiy = 0

print(df)
print("Umumiy:", umumiy)
--- checks
assert "jami" in df.columns, "df jadvaliga «jami» ustunini qo'shing."
assert df["jami"].tolist() == [1200, 400, 1350, 400], "jami = narx * soni bo'lishi kerak."
assert isinstance(qimmat, pd.DataFrame) and qimmat["mahsulot"].tolist() == ["motor", "batareya"], "qimmat — jami 1000 dan katta qatorlar."
assert umumiy == 3350, "umumiy — jami ustuni yig'indisi."
--- solution
import pandas as pd

df = pd.DataFrame({
    "mahsulot": ["motor", "sensor", "batareya", "g'ildirak"],
    "narx": [120, 80, 45, 10],
    "soni": [10, 5, 30, 40],
})

df["jami"] = df["narx"] * df["soni"]
qimmat = df[df["jami"] > 1000]
umumiy = df["jami"].sum()

print(df)
print("Umumiy:", umumiy)
--- hints
- Yangi ustun: df["jami"] = df["narx"] * df["soni"]
- Filtr: df[df["jami"] > 1000]
--- expected
    mahsulot  narx  soni  jami
0      motor   120    10  1200
1     sensor    80     5   400
2   batareya    45    30  1350
3  g'ildirak    10    40   400
Umumiy: 3350
