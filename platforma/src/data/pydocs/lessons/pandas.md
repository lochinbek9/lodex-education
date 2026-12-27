**Pandas** — jadval ko'rinishidagi ma'lumotlarni yuklash, tozalash va tahlil qilish kutubxonasi. Uni Ues Makkinni yaratgan, ichida NumPy ishlaydi. Asosiy tuzilmasi — **DataFrame**: qatorlar kuzatuvlarni, ustunlar o'zgaruvchilarni bildiradi. Bitta ustun — **Series**.

> Birinchi ishga tushirishda Pandas brauzerga yuklanadi, bir oz kuting. Kompyuterda: `python -m pip install pandas`.

```python run
import pandas as pd

malumot = {
    "davlat": ["Braziliya", "Rossiya", "Hindiston", "Xitoy", "JAR"],
    "poytaxt": ["Brazilia", "Moskva", "Nyu-Dehli", "Pekin", "Pretoriya"],
    "maydon": [8.516, 17.10, 3.286, 9.597, 1.221],
    "aholi": [200.4, 143.5, 1252, 1357, 52.98],
}
brics = pd.DataFrame(malumot)
print(brics)
```

Chapdagi `0…4` — **indeks**, qator belgisi. Uni mazmunli qiymatga almashtirish mumkin:

```python run
import pandas as pd

brics = pd.DataFrame({"poytaxt": ["Brazilia", "Moskva", "Pekin"], "aholi": [200.4, 143.5, 1357]})
brics.index = ["BR", "RU", "CN"]
print(brics)
print(brics.index.tolist(), brics.columns.tolist())
```

## CSV dan yuklash va birinchi ko'rik

Keyingi misollar uchun jadvalni avval faylga yozib olamiz. Yangi ma'lumot bilan ish doim shu to'rt savoldan boshlanadi: hajmi qancha, turlari qanday, bo'sh joylar bormi, sonlar mantiqiymi?

```python run
import pandas as pd

with open("mashina.csv", "w", encoding="utf-8") as f:
    f.write(""",soni,davlat,ong_tomon
US,809,AQSh,True
AUS,731,Avstraliya,False
JAP,588,Yaponiya,False
IN,18,Hindiston,False
RU,200,Rossiya,True
MOR,70,Marokash,True
EG,45,Misr,True
""")

df = pd.read_csv("mashina.csv", index_col=0)
print(df.head(3))
print(df.shape)
print(df.dtypes)
print(df.isna().sum().sum())
print(df["soni"].describe().round(1))
```

`read_csv` ning ko'p kerak bo'ladigan parametrlari: `sep=";"`, `encoding="cp1251"`, `usecols=[...]`, `parse_dates=["sana"]`, `na_values=["-", "yo'q"]`. Excel uchun `read_excel` bor.

## Ustun va qator tanlash

| Yozuv | Natija |
| --- | --- |
| `df["soni"]` | bitta ustun, Series |
| `df[["soni", "davlat"]]` | bir nechta ustun, DataFrame |
| `df[0:4]` | qatorlar kesimi |
| `df.loc["JAP"]`, `df.loc[["AUS", "EG"], "soni"]` | **belgisi** bo'yicha |
| `df.iloc[2]`, `df.iloc[0:2, 1]` | **tartib raqami** bo'yicha |

```python run
import pandas as pd

df = pd.DataFrame({"soni": [809, 731, 588, 45], "davlat": ["AQSh", "Avstraliya", "Yaponiya", "Misr"]},
                  index=["US", "AUS", "JAP", "EG"])
print(type(df["soni"]).__name__, type(df[["soni"]]).__name__)
print(df[1:3])
print(df.loc[["AUS", "EG"], "davlat"])
print(df.iloc[2])
print(df.loc["AUS":"JAP"].shape, df.iloc[1:2].shape)   # loc oxirgisini ham oladi
```

## Filtrlash

NumPy'dagi kabi `&`, `|`, `~` va qavslar ishlatiladi:

```python run
import pandas as pd

df = pd.DataFrame({
    "xodim": ["Ali", "Laylo", "Jasur", "Nodira", "Kamol"],
    "bolim": ["IT", "Savdo", "IT", "Savdo", "HR"],
    "maosh": [5200, 4100, 6100, 4800, 3900],
})
print(df[(df["bolim"] == "IT") & (df["maosh"] > 5500)])
print(df[df["bolim"].isin(["HR", "Savdo"])]["xodim"].tolist())
print(df.query("maosh < 4500")["xodim"].tolist())
```

## Yangi ustun va o'zgartirish

Hisob butun ustunga birdan qo'llanadi. Katakni o'zgartirishda bitta `loc` yozing. `df[shart]["maosh"] = ...` kabi zanjir nusxani o'zgartirib, asl jadvalga tegmasligi mumkin:

```python run
import pandas as pd

df = pd.DataFrame({"xodim": ["Ali", "Laylo", "Jasur"], "maosh": [5200, 4100, 6100]})
df["soliq"] = df["maosh"] * 0.12
df.loc[df["maosh"] < 5000, "maosh"] = 5000
df["ism_uz"] = df["xodim"].str.len()
print(df)
print(df.sort_values("soliq", ascending=False)["xodim"].tolist())
print(df.drop(columns="ism_uz").columns.tolist())
```

## Yetishmayotgan qiymatlar

```python run
import pandas as pd

df = pd.DataFrame({"kun": [1, 2, 3, 4], "savdo": [120, None, 95, None]})
print(df["savdo"].isna().sum(), df["savdo"].mean())   # NaN hisobga olinmaydi
print(df.dropna().shape)
print(df["savdo"].fillna(df["savdo"].median()).tolist())
```

O'chirish yoki to'ldirish — texnik emas, **mazmuniy** qaror: bo'sh katak "savdo bo'lmagan" yoki "yozilmagan" degani bo'lishi mumkin.

## Guruhlash

`groupby` uch bosqichda ishlaydi: bo'lish, har guruhda hisoblash, birlashtirish. SQL'dagi `GROUP BY` bilan bir xil g'oya:

```python run
import pandas as pd

df = pd.DataFrame({
    "bolim": ["IT", "Savdo", "IT", "Savdo", "HR"],
    "jins": ["e", "a", "e", "a", "e"],
    "maosh": [5200, 4100, 6100, 4800, 3900],
})
print(df.groupby("bolim")["maosh"].mean())
print(df.groupby("bolim").agg(soni=("maosh", "size"), jami=("maosh", "sum"), eng_kop=("maosh", "max")))
print(df["bolim"].value_counts().to_dict())
```

## Jadvallarni birlashtirish

`merge` ikki jadvalni umumiy ustun bo'yicha ulaydi. `how` mos kelmagan qatorlar taqdirini belgilaydi: `inner` tashlaydi, `left` chap jadvalni to'liq saqlaydi:

```python run
import pandas as pd

buyurtma = pd.DataFrame({"mijoz_id": [1, 2, 2, 9], "summa": [100, 250, 80, 40]})
mijoz = pd.DataFrame({"mijoz_id": [1, 2, 3], "ism": ["Ali", "Laylo", "Jasur"]})
print(buyurtma.merge(mijoz, on="mijoz_id", how="inner"))
print(buyurtma.merge(mijoz, on="mijoz_id", how="left")["ism"].isna().sum())
```

O'ng jadvalda kalit takrorlansa, satrlar jimgina ko'payadi va yig'indilar shishib ketadi. `validate` bu holatni darhol xato qilib ko'rsatadi:

```python run
import pandas as pd

buyurtma = pd.DataFrame({"mijoz_id": [1, 2], "summa": [100, 250]})
mijoz = pd.DataFrame({"mijoz_id": [1, 1, 2], "ism": ["Ali", "Ali", "Laylo"]})
print(buyurtma["summa"].sum(), buyurtma.merge(mijoz, on="mijoz_id")["summa"].sum())
try:
    buyurtma.merge(mijoz, on="mijoz_id", validate="many_to_one")
except pd.errors.MergeError as e:
    print("Xato:", e)
```

## Sikl yozmang

`iterrows()` bilan qator ustidan yurish juda sekin. Avval vektorli amal, keyin `.str`, `.dt`, `groupby` ni qidiring. `apply` — oxirgi chora.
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
--- task
Haqiqiy hisobot vazifasi. `hisobot(savdo, mahsulot)` DataFrame qaytarsin:

- `savdo` dagi takroriy qatorlar olib tashlanadi, `soni` bo'sh bo'lsa, 1 deb olinadi;
- `mahsulot` bilan `kod` bo'yicha birlashtiriladi, mahsuloti topilmagan savdo **tashlab yuboriladi**;
- `turkum` bo'yicha guruhlab, `soni` yig'indisi va `tushum` (`soni * narx` yig'indisi) hisoblanadi;
- `tushum` kamayish tartibida, indeks 0, 1, 2..., ustunlar: `turkum, soni, tushum` (sonlar butun).
--- starter
import pandas as pd

def hisobot(savdo, mahsulot):
    return savdo

savdo = pd.DataFrame({
    "id": [1, 2, 2, 3, 4, 5],
    "kod": ["A", "B", "B", "A", "C", "X"],
    "soni": [2, 1, 1, None, 5, 9],
})
mahsulot = pd.DataFrame({
    "kod": ["A", "B", "C"], "turkum": ["kitob", "texnika", "kitob"], "narx": [100, 900, 20],
})
print(hisobot(savdo, mahsulot))
--- checks
_s, _m = savdo.copy(), mahsulot.copy()
_r = hisobot(savdo, mahsulot)
assert list(_r.columns) == ["turkum", "soni", "tushum"], f"Ustunlar: {list(_r.columns)}"
assert _r.values.tolist() == [["texnika", 1, 900], ["kitob", 8, 400]], f"Natija: {_r.values.tolist()}"
assert list(_r.index) == [0, 1], "Indeksni reset_index(drop=True) bilan yangilang."
assert all(str(t).startswith("int") for t in (_r["soni"].dtype, _r["tushum"].dtype)), "soni va tushum butun son (int) bo'lsin."
assert savdo.equals(_s) and mahsulot.equals(_m), "Berilgan jadvallar o'zgarmasin."
--- solution
import pandas as pd

def hisobot(savdo, mahsulot):
    toza = savdo.drop_duplicates().assign(soni=lambda d: d["soni"].fillna(1).astype(int))
    return (
        toza.merge(mahsulot, on="kod", how="inner")
        .assign(tushum=lambda d: d["soni"] * d["narx"])
        .groupby("turkum", as_index=False)[["soni", "tushum"]].sum()
        .sort_values("tushum", ascending=False)
        .reset_index(drop=True)
    )

savdo = pd.DataFrame({
    "id": [1, 2, 2, 3, 4, 5],
    "kod": ["A", "B", "B", "A", "C", "X"],
    "soni": [2, 1, 1, None, 5, 9],
})
mahsulot = pd.DataFrame({
    "kod": ["A", "B", "C"], "turkum": ["kitob", "texnika", "kitob"], "narx": [100, 900, 20],
})
print(hisobot(savdo, mahsulot))
--- hints
- Zanjir: drop_duplicates → fillna, astype → merge → assign → groupby → sort_values → reset_index.
- how="inner" mosi topilmaganlarni tashlab yuboradi.
--- expected
    turkum  soni  tushum
0  texnika     1     900
1    kitob     8     400
