Bitta fayldagi skript bilan jamoada yuritiladigan loyiha orasidagi farq — tuzilish. Bu darsda ish beruvchi GitHub'ingizni ochganda birinchi ko'radigan narsalar: papkalar, sozlamalar, bog'liqliklar va avtomatik tekshiruvlar.

## Papkalar

```
ombor/
├── pyproject.toml        loyiha ta'rifi va vosita sozlamalari
├── README.md             nima, qanday o'rnatiladi, qanday ishlaydi
├── .gitignore
├── .env.example          kerakli muhit o'zgaruvchilari (sirsiz)
├── src/
│   └── ombor/
│       ├── __init__.py
│       ├── __main__.py   python -m ombor
│       ├── sozlama.py
│       ├── model.py      sof mantiq: klasslar va qoidalar
│       ├── baza.py       ma'lumotlar bazasi bilan ishlash
│       └── api.py        tashqi interfeys
└── tests/
    └── test_model.py
```

`src/` ichidagi joylashuv testlar tasodifiy papkani emas, **o'rnatilgan** paketni sinashini ta'minlaydi.

## Qatlamlar

Asosiy qoida: **mantiq tashqi dunyoni bilmasin**. `model.py` bazani, tarmoqni va `print` ni ishlatmaydi. Shunda uni bazasiz sinash, veb-xizmatda ham, buyruq satrida ham ishlatish mumkin.

```python run
from dataclasses import dataclass

@dataclass
class Mahsulot:                          # model: sof mantiq
    nom: str
    soni: int
    def chiqar(self, n: int) -> None:
        if n > self.soni:
            raise ValueError(f"{self.nom}: {self.soni} ta qolgan")
        self.soni -= n

class XotiraOmbori:                      # saqlash: keyin SQL bilan almashtiriladi
    def __init__(self):
        self._d = {}
    def ol(self, nom): return self._d[nom]
    def saqla(self, m): self._d[m.nom] = m

def sotish(ombor, nom, n):               # xizmat: ikkalasini bog'laydi
    m = ombor.ol(nom)
    m.chiqar(n)
    ombor.saqla(m)
    return m.soni

o = XotiraOmbori()
o.saqla(Mahsulot("daftar", 10))
print(sotish(o, "daftar", 3))
```

`sotish` omborni **argument** sifatida oladi. Bu **bog'liqlikni uzatish** (dependency injection): testda xotira, ishda PostgreSQL beriladi.

## pyproject.toml

Zamonaviy loyihaning yagona sozlama fayli:

```toml
[project]
name = "ombor"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27"]

[project.optional-dependencies]
dev = ["pytest", "ruff", "mypy"]

[project.scripts]
ombor = "ombor.__main__:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.ruff]
line-length = 100

[tool.ruff.lint]
select = ["E", "F", "I", "B", "UP"]
```

O'rnatish: `pip install -e ".[dev]"`. `-e` — tahrirlanadigan rejim, kod o'zgarsa, qayta o'rnatish shart emas. Tayyor dasturda aniq versiyalarni qulflash uchun `uv lock` yoki `pip-compile` ishlatiladi.

## Buyruq satri

`argparse` standart kutubxonada, yordam matnini o'zi yasaydi:

```python run
import argparse

def parser_yasa():
    p = argparse.ArgumentParser(prog="ombor", description="Ombor hisobi")
    p.add_argument("--baza", default="ombor.db", help="baza fayli")
    buyruq = p.add_subparsers(dest="buyruq", required=True)
    q = buyruq.add_parser("qosh", help="mahsulot qo'shish")
    q.add_argument("nom")
    q.add_argument("-n", "--soni", type=int, default=1)
    return p

a = parser_yasa().parse_args(["qosh", "daftar", "-n", "5"])
print(a.buyruq, a.nom, a.soni, a.baza)
```

`main(argv=None)` ko'rinishida yozing: testda argumentlarni ro'yxat qilib berish mumkin bo'ladi. Muvaffaqiyatda 0, xatoda boshqa son qaytaring, CI shunga qaraydi.

## Sozlamalar

Kod hamma joyda bir xil, sozlama **muhit o'zgaruvchilaridan** keladi. Parol va kalitlar hech qachon Git'ga tushmaydi:

```python run
import os

os.environ["OMBOR_PORT"] = "9000"             # odatda tashqaridan beriladi
port = int(os.environ.get("OMBOR_PORT", "8000"))
debug = os.environ.get("OMBOR_DEBUG", "0") == "1"
print(port, debug)
```

Majburiy sozlama yo'q bo'lsa, dastur **ishga tushishda** aniq xabar bilan to'xtasin, uch soatdan keyin emas. Pydantic'ning `BaseSettings` klassi shuni qiladi.

## Sifat vositalari

| Vosita | Vazifasi |
| --- | --- |
| `ruff check` | xato va yomon odatlarni topish |
| `ruff format` | kodni bir xil ko'rinishga keltirish |
| `mypy` | turlarni tekshirish |
| `pytest` | testlar |
| `pre-commit` | commit oldidan yuqoridagilarni ishga tushirish |

Uslub haqida bahslashmang: formatlovchi hal qilsin. **PEP 8** ning asosiylari: funksiya va o'zgaruvchi `kichik_harf`, klass `BoshHarf`, o'zgarmas `KATTA_HARF`, importlar yuqorida va guruhlangan.

## README

Ishga oluvchi ko'pincha faqat shuni o'qiydi. Bo'lishi kerak: bir gaplik tavsif, rasm yoki namuna natija, o'rnatish buyruqlari, ishlatish misoli, testni ishga tushirish, qabul qilingan texnik qarorlar.
--- task
`sozlama_oqi(muhit)` funksiyasini yozing. `muhit` — matnli lug'at (`os.environ` kabi). `Sozlama` obyekti qaytsin:

- `BAZA_URL` — majburiy;
- `PORT` — butun son, 1–65535, standart 8000;
- `DEBUG` — `1`, `true`, `yes` (harf farqsiz) rost, boshqasi yolg'on, standart yolg'on.

**Barcha** muammolarni yig'ib, bitta `ValueError` da qaytaring: `BAZA_URL yo'q; PORT noto'g'ri: abc`.
--- starter
from dataclasses import dataclass

@dataclass(frozen=True)
class Sozlama:
    baza_url: str
    port: int
    debug: bool

def sozlama_oqi(muhit):
    return Sozlama("", 0, False)

print(sozlama_oqi({"BAZA_URL": "sqlite:///a.db", "DEBUG": "True"}))
try:
    sozlama_oqi({"PORT": "abc"})
except ValueError as xato:
    print(xato)
--- checks
def _e(m):
    try:
        sozlama_oqi(m)
    except ValueError as x:
        return str(x)
    return None
assert sozlama_oqi({"BAZA_URL": "x"}) == Sozlama("x", 8000, False), "Standart qiymatlar: port 8000, debug False."
assert sozlama_oqi({"BAZA_URL": "x", "PORT": "443", "DEBUG": "YES"}) == Sozlama("x", 443, True), "PORT son, DEBUG=YES rost bo'lsin."
assert sozlama_oqi({"BAZA_URL": "x", "DEBUG": "0"}).debug is False and sozlama_oqi({"BAZA_URL": "x", "DEBUG": "false"}).debug is False, "bool('0') va bool('false') rost chiqadi: qiymatni solishtiring."
assert _e({"PORT": "abc"}) == "BAZA_URL yo'q; PORT noto'g'ri: abc", f"Xabar: {_e({'PORT': 'abc'})}"
assert _e({"BAZA_URL": "x", "PORT": "70000"}) == "PORT noto'g'ri: 70000", "Port 1–65535 oralig'ida bo'lsin."
assert _e({"BAZA_URL": ""}) == "BAZA_URL yo'q", "Bo'sh BAZA_URL ham xato."
--- solution
from dataclasses import dataclass

@dataclass(frozen=True)
class Sozlama:
    baza_url: str
    port: int
    debug: bool

def sozlama_oqi(muhit):
    xatolar = []
    url = muhit.get("BAZA_URL", "")
    if not url:
        xatolar.append("BAZA_URL yo'q")
    xom = muhit.get("PORT", "8000")
    port = int(xom) if xom.isdecimal() else 0
    if not 1 <= port <= 65535:
        xatolar.append(f"PORT noto'g'ri: {xom}")
    if xatolar:
        raise ValueError("; ".join(xatolar))
    return Sozlama(url, port, muhit.get("DEBUG", "").lower() in ("1", "true", "yes"))

print(sozlama_oqi({"BAZA_URL": "sqlite:///a.db", "DEBUG": "True"}))
try:
    sozlama_oqi({"PORT": "abc"})
except ValueError as xato:
    print(xato)
--- hints
- Xatolarni ro'yxatga yig'ing, oxirida bitta ValueError chiqaring.
- Songa aylantirishdan oldin isdecimal() bilan tekshirish mumkin.
--- expected
Sozlama(baza_url='sqlite:///a.db', port=8000, debug=True)
BAZA_URL yo'q; PORT noto'g'ri: abc
