Deyarli har bir Python ish o'rnida ma'lumotlar bazasi bor. SQL suhbatda ham alohida so'raladi. Bu darsda **SQLite** ishlatiladi: u Python ichida tayyor va server talab qilmaydi. Bu yerdagi so'rovlar PostgreSQL'da ham deyarli o'zgarishsiz ishlaydi.

## Jadvallar va bog'lanish

Har bir narsa o'z jadvalida, bog'lanish **tashqi kalit** orqali. Bitta ma'lumot bir joyda saqlanadi (normallashtirish):

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE mijoz (
    id    INTEGER PRIMARY KEY,
    ism   TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
);
CREATE TABLE buyurtma (
    id       INTEGER PRIMARY KEY,
    mijoz_id INTEGER NOT NULL REFERENCES mijoz(id),
    summa    INTEGER NOT NULL CHECK (summa > 0)
);
""")
db.execute("INSERT INTO mijoz (ism, email) VALUES (?, ?)", ("Laylo", "l@example.com"))
for buzuq in [(99, 500), (1, -5)]:
    try:
        db.execute("INSERT INTO buyurtma (mijoz_id, summa) VALUES (?, ?)", buzuq)
    except sqlite3.IntegrityError as xato:
        print(xato)
```

Cheklovlar (`NOT NULL`, `UNIQUE`, `CHECK`, tashqi kalit) — oxirgi himoya chizig'i: kodda xato bo'lsa ham, bazaga buzuq ma'lumot tushmaydi.

## So'rovlar

Keyingi misollarda umumiy ma'lumot:

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE mijoz (id INTEGER PRIMARY KEY, ism TEXT, shahar TEXT);
CREATE TABLE buyurtma (id INTEGER PRIMARY KEY, mijoz_id INTEGER, summa INTEGER, oy TEXT);
INSERT INTO mijoz VALUES (1,'Laylo','Toshkent'), (2,'Bobur','Buxoro'), (3,'Guli','Toshkent');
INSERT INTO buyurtma VALUES (1,1,500,'2026-01'), (2,1,300,'2026-02'), (3,2,900,'2026-02');
""")

def sorov(sql, *a):
    for q in db.execute(sql, a):
        print(" ", q)

print("saralash:"); sorov("SELECT ism FROM mijoz WHERE shahar = ? ORDER BY ism LIMIT 10", "Toshkent")
print("INNER JOIN:"); sorov("""
    SELECT m.ism, b.summa FROM mijoz m JOIN buyurtma b ON b.mijoz_id = m.id ORDER BY b.id""")
print("LEFT JOIN + GROUP BY:"); sorov("""
    SELECT m.ism, COUNT(b.id), COALESCE(SUM(b.summa), 0) AS jami
    FROM mijoz m LEFT JOIN buyurtma b ON b.mijoz_id = m.id
    GROUP BY m.id ORDER BY jami DESC""")
print("HAVING:"); sorov("""
    SELECT oy, SUM(summa) FROM buyurtma GROUP BY oy HAVING SUM(summa) > 1000""")
```

- `JOIN` faqat mosi borlarni, `LEFT JOIN` chapdagi hammasini qaytaradi. Guli buyurtmasiz ham ko'rindi.
- `WHERE` guruhlashdan **oldin**, `HAVING` **keyin** filtrlaydi.
- `COUNT(*)` satrlarni, `COUNT(b.id)` `NULL` bo'lmaganlarni sanaydi. `LEFT JOIN` da bu farq muhim.

Bajarilish tartibi: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`.

## NULL

`NULL` — "noma'lum". `NULL = NULL` rost **emas**. Tekshirish: `IS NULL`. `NOT IN (...)` ro'yxatida bitta `NULL` bo'lsa, natija bo'sh chiqadi: `NOT EXISTS` xavfsizroq.

## Oyna funksiyalari

Guruhlab yig'adi, lekin satrlarni **saqlab qoladi**. Suhbatda sevimli mavzu:

```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE s (xodim TEXT, bolim TEXT, summa INTEGER);
INSERT INTO s VALUES ('Ali','A',5),('Vali','A',9),('Guli','B',7),('Nodir','B',2);
""")
for q in db.execute("""
    SELECT bolim, xodim, summa,
           RANK() OVER (PARTITION BY bolim ORDER BY summa DESC) AS orin,
           SUM(summa) OVER (PARTITION BY bolim) AS bolim_jami
    FROM s ORDER BY bolim, orin"""):
    print(q)
```

## SQL in'ektsiyasi

So'rovni **hech qachon** f-satr bilan yig'mang. Qiymatlar `?` (PostgreSQL drayverlarida `%s`) orqali beriladi:

```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE f (ism TEXT, parol TEXT); INSERT INTO f VALUES ('admin','x');")

kiritilgan = "' OR '1'='1"
print("xavfli:  ", db.execute(f"SELECT ism FROM f WHERE parol = '{kiritilgan}'").fetchall())
print("xavfsiz: ", db.execute("SELECT ism FROM f WHERE parol = ?", (kiritilgan,)).fetchall())
```

## Tranzaksiya

Yaxlit bajariladi yoki umuman bajarilmaydi. `with db:` muvaffaqiyatda `COMMIT`, xatoda `ROLLBACK` qiladi (ulanishni yopmaydi):

```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE h (ism TEXT, q INTEGER CHECK (q >= 0)); INSERT INTO h VALUES ('ali',100),('vali',0);")

def otkaz(a, b, summa):
    with db:
        db.execute("UPDATE h SET q = q + ? WHERE ism = ?", (summa, b))
        db.execute("UPDATE h SET q = q - ? WHERE ism = ?", (summa, a))

otkaz("ali", "vali", 60)
try:
    otkaz("ali", "vali", 60)
except sqlite3.IntegrityError:
    print("pul yetmadi, hammasi qaytarildi")
print(db.execute("SELECT * FROM h").fetchall())
```

## Indeks

Indekssiz baza butun jadvalni o'qiydi. `EXPLAIN QUERY PLAN` buni ko'rsatadi:

```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE b (id INTEGER PRIMARY KEY, mijoz_id INTEGER)")
reja = lambda: db.execute("EXPLAIN QUERY PLAN SELECT * FROM b WHERE mijoz_id = 5").fetchone()[3]
print(reja())
db.execute("CREATE INDEX b_mijoz ON b (mijoz_id)")
print(reja())
```

`WHERE`, `JOIN` va `ORDER BY` da ko'p ishlatiladigan ustunlarga qo'ying. Har indeks yozishni sekinlashtiradi, shuning uchun hammasiga emas. Ustunga funksiya qo'llansa (`WHERE lower(ism) = ...`), oddiy indeks ishlamaydi.

## N+1 muammosi

100 ta buyurtmani olib, siklda har birining mijozini so'rasangiz, 101 ta so'rov ketadi. Bitta `JOIN` yetadi. ORM bilan ishlaganda bu eng ko'p uchraydigan sekinlik sababi.

## ORM

**SQLAlchemy** va Django ORM jadvallarni klasslarga bog'laydi:

```python local
from sqlalchemy import create_engine, select, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session, selectinload

class Asos(DeclarativeBase):
    pass

class Mijoz(Asos):
    __tablename__ = "mijoz"
    id: Mapped[int] = mapped_column(primary_key=True)
    ism: Mapped[str]
    buyurtmalar: Mapped[list["Buyurtma"]] = relationship(back_populates="mijoz")

class Buyurtma(Asos):
    __tablename__ = "buyurtma"
    id: Mapped[int] = mapped_column(primary_key=True)
    summa: Mapped[int]
    mijoz_id: Mapped[int] = mapped_column(ForeignKey("mijoz.id"))
    mijoz: Mapped[Mijoz] = relationship(back_populates="buyurtmalar")

dvigatel = create_engine("sqlite://")
Asos.metadata.create_all(dvigatel)
with Session(dvigatel) as s:
    s.add(Mijoz(ism="Laylo", buyurtmalar=[Buyurtma(summa=500), Buyurtma(summa=300)]))
    s.commit()
    # selectinload: N+1 ning oldini oladi
    for m in s.scalars(select(Mijoz).options(selectinload(Mijoz.buyurtmalar))):
        print(m.ism, sum(b.summa for b in m.buyurtmalar))        # Laylo 800
```

ORM SQL bilishning o'rnini bosmaydi: qanday so'rov yuborayotganini ko'ra olishingiz kerak (`echo=True`). Jadval tuzilishidagi o'zgarishlar **migratsiya** (Alembic) orqali yuritiladi.
--- task
`mijozlar_hisoboti(db)` **bitta SQL so'rov** bilan har bir mijoz uchun `(ism, buyurtmalar soni, jami summa)` qaytarsin:

- buyurtmasi yo'q mijoz ham chiqsin: `(ism, 0, 0)`;
- `holat = 'bekor'` buyurtmalar hisobga olinmasin;
- jami bo'yicha kamayish, teng bo'lsa ism bo'yicha o'sish tartibida.
--- starter
import sqlite3

def baza():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE mijoz (id INTEGER PRIMARY KEY, ism TEXT);
    CREATE TABLE buyurtma (id INTEGER PRIMARY KEY, mijoz_id INTEGER, summa INTEGER, holat TEXT);
    INSERT INTO mijoz VALUES (1,'Laylo'), (2,'Bobur'), (3,'Guli'), (4,'Anvar');
    INSERT INTO buyurtma (mijoz_id, summa, holat) VALUES
        (1,500,'tolangan'), (1,300,'bekor'), (2,900,'tolangan'), (3,100,'bekor');
    """)
    return db

def mijozlar_hisoboti(db):
    return db.execute("SELECT ism, 0, 0 FROM mijoz").fetchall()

for q in mijozlar_hisoboti(baza()):
    print(q)
--- checks
_r = [tuple(q) for q in mijozlar_hisoboti(baza())]
assert len(_r) == 4, f"Buyurtmasi yo'q yoki faqat bekor qilingan mijozlar ham chiqsin (4 ta), hozir {len(_r)} ta. Shartni WHERE emas, ON ichiga yozing."
assert ("Laylo", 1, 500) in _r, "Bekor qilingan buyurtma hisobga olinmasin."
assert _r == [("Bobur", 1, 900), ("Laylo", 1, 500), ("Anvar", 0, 0), ("Guli", 0, 0)], f"Natija: {_r}"
_d = baza(); _d.execute("INSERT INTO mijoz VALUES (5,'Laylo')"); _d.execute("INSERT INTO buyurtma (mijoz_id, summa, holat) VALUES (5,50,'yangi')")
assert len(mijozlar_hisoboti(_d)) == 5, "Bir xil ismli ikki mijoz aralashmasin: id bo'yicha guruhlang."
_n = []; _d = baza(); _d.set_trace_callback(_n.append); mijozlar_hisoboti(_d)
assert len(_n) == 1, f"Bitta so'rov bilan yeching, hozir {len(_n)} ta."
--- solution
import sqlite3

def baza():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE mijoz (id INTEGER PRIMARY KEY, ism TEXT);
    CREATE TABLE buyurtma (id INTEGER PRIMARY KEY, mijoz_id INTEGER, summa INTEGER, holat TEXT);
    INSERT INTO mijoz VALUES (1,'Laylo'), (2,'Bobur'), (3,'Guli'), (4,'Anvar');
    INSERT INTO buyurtma (mijoz_id, summa, holat) VALUES
        (1,500,'tolangan'), (1,300,'bekor'), (2,900,'tolangan'), (3,100,'bekor');
    """)
    return db

def mijozlar_hisoboti(db):
    return db.execute("""
        SELECT m.ism, COUNT(b.id), COALESCE(SUM(b.summa), 0) AS jami
        FROM mijoz m
        LEFT JOIN buyurtma b ON b.mijoz_id = m.id AND b.holat <> 'bekor'
        GROUP BY m.id
        ORDER BY jami DESC, m.ism
    """).fetchall()

for q in mijozlar_hisoboti(baza()):
    print(q)
--- hints
- LEFT JOIN ishlating va holat shartini ON ichiga yozing: WHERE da yozilsa, buyurtmasizlar tushib qoladi.
- SUM bo'sh guruhda NULL beradi: COALESCE(SUM(...), 0).
--- expected
('Bobur', 1, 900)
('Laylo', 1, 500)
('Anvar', 0, 0)
('Guli', 0, 0)
--- task
Yana bir mashhur savol: **har bo'limda maoshi eng yuqori 2 ta** xodim. `eng_yuqori(db)` `(bo'lim, ism, maosh)` qaytarsin: bo'lim bo'yicha, ichida maosh kamayish tartibida. Teng maoshda ism alifbosi hal qiladi va har bo'limdan **ko'pi bilan 2 ta** satr chiqsin. Bitta so'rov ishlating.
--- starter
import sqlite3

def baza():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE xodim (ism TEXT, bolim TEXT, maosh INTEGER);
    INSERT INTO xodim VALUES ('Ali','IT',900), ('Vali','IT',700), ('Guli','IT',900),
        ('Nodir','HR',400), ('Aziza','IT',650);
    """)
    return db

def eng_yuqori(db):
    return db.execute("SELECT bolim, ism, maosh FROM xodim ORDER BY maosh DESC LIMIT 2").fetchall()

for q in eng_yuqori(baza()):
    print(q)
--- checks
assert [tuple(q) for q in eng_yuqori(baza())] == [("HR", "Nodir", 400), ("IT", "Ali", 900), ("IT", "Guli", 900)], f"Natija: {eng_yuqori(baza())}"
_d = baza(); _d.execute("INSERT INTO xodim VALUES ('Zafar','IT',900), ('Olim','HR',300), ('Said','HR',350)")
assert [tuple(q) for q in eng_yuqori(_d)] == [("HR", "Nodir", 400), ("HR", "Said", 350), ("IT", "Ali", 900), ("IT", "Guli", 900)], "Uch kishining maoshi teng bo'lsa ham, bo'limdan 2 ta chiqsin: RANK emas, ROW_NUMBER."
_n = []; _d = baza(); _d.set_trace_callback(_n.append); eng_yuqori(_d)
assert len(_n) == 1, f"Bitta so'rov bilan yeching, hozir {len(_n)} ta."
--- solution
import sqlite3

def baza():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE xodim (ism TEXT, bolim TEXT, maosh INTEGER);
    INSERT INTO xodim VALUES ('Ali','IT',900), ('Vali','IT',700), ('Guli','IT',900),
        ('Nodir','HR',400), ('Aziza','IT',650);
    """)
    return db

def eng_yuqori(db):
    return db.execute("""
        WITH t AS (
            SELECT bolim, ism, maosh,
                   ROW_NUMBER() OVER (PARTITION BY bolim ORDER BY maosh DESC, ism) AS orin
            FROM xodim
        )
        SELECT bolim, ism, maosh FROM t WHERE orin <= 2 ORDER BY bolim, orin
    """).fetchall()

for q in eng_yuqori(baza()):
    print(q)
--- hints
- ROW_NUMBER() OVER (PARTITION BY bolim ORDER BY maosh DESC, ism) har bo'limda 1, 2, 3... raqam beradi.
- Oyna funksiyasini WHERE da ishlatib bo'lmaydi: WITH yoki ichki so'rov kerak.
--- expected
('HR', 'Nodir', 400)
('IT', 'Ali', 900)
('IT', 'Guli', 900)
