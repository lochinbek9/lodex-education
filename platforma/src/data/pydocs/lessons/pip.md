Standart kutubxonadan tashqari yuz minglab paketlar [PyPI](https://pypi.org) (Python Package Index) omborida turadi. **pip** ularni o'rnatadi, yangilaydi va o'chiradi. Veb-xizmat, ma'lumotlar tahlili yoki mashinaviy o'qitish bilan ishlashda usiz bo'lmaydi.

> Bu darsdagi buyruqlar Python kodi emas: ular **terminalda** yoziladi. Windows'da — PowerShell, macOS va Linux'da — Terminal.

## Tekshirish

```
python --version
python -m pip --version
```

macOS va Linux'da `python` o'rniga `python3` bo'lishi mumkin. Python yo'q bo'lsa, [python.org](https://www.python.org/downloads/) dan oling. Windows'da o'rnatish oynasida **Add python.exe to PATH** katagini belgilang. Ba'zi Linux tizimlarida pip alohida paket: `sudo apt install python3-pip python3-venv`.

Nega `pip` emas, `python -m pip`? Kompyuterda bir nechta Python bo'lsa, `pip` ulardan boshqasiga tegishli bo'lishi mumkin. `python -m pip` esa paketni aynan shu `python` ga o'rnatadi.

## Asosiy buyruqlar

| Buyruq | Vazifasi |
| --- | --- |
| `python -m pip install requests` | oxirgi mos versiyani o'rnatish |
| `python -m pip install requests==2.32.3` | aniq versiya |
| `python -m pip install "numpy>=1.26,<3"` | versiya oralig'i |
| `python -m pip install --upgrade requests` | yangilash |
| `python -m pip uninstall requests` | o'chirish |
| `python -m pip list` | o'rnatilganlar ro'yxati |
| `python -m pip list --outdated` | eskirganlari |
| `python -m pip show requests` | versiya, bog'liqliklar, joylashuv |
| `python -m pip check` | bog'liqliklar mosligini tekshirish |

`>` belgisi terminalda maxsus ma'noga ega, shuning uchun versiya oralig'ini qo'shtirnoqqa oling.

## Virtual muhit

Bir loyihaga kutubxonaning 1-versiyasi, boshqasiga 2-versiyasi kerak bo'lsa, ular umumiy muhitda to'qnashadi. **Virtual muhit** har bir loyihaga alohida paketlar papkasini beradi:

```
python -m venv .venv
```

| Tizim | Yoqish |
| --- | --- |
| Windows (PowerShell) | `.venv\Scripts\Activate.ps1` |
| Windows (cmd) | `.venv\Scripts\activate.bat` |
| macOS, Linux | `source .venv/bin/activate` |

Yoqilganda satr boshida `(.venv)` paydo bo'ladi, `deactivate` uni o'chiradi. `.venv` papkasi git'ga qo'shilmaydi: uni istalgan payt qayta yaratish mumkin.

Yangi Linux va macOS (Homebrew) tizimlarida virtual muhitsiz o'rnatish `externally-managed-environment` xatosini beradi. Bu tizim Python'ini himoya qiladi: `--break-system-packages` bilan aylanib o'tmang, virtual muhit yarating.

## Loyiha muhitini takrorlash

Ishlaydigan versiyalarni faylga yozib qo'ying:

```
python -m pip freeze > requirements.txt
```

Boshqa kompyuterda xuddi shu muhit bitta buyruq bilan tiklanadi:

```
python -m pip install -r requirements.txt
```

`freeze` bilvosita bog'liqliklarni ham aniq versiya bilan yozadi. Kutubxona yaratayotganlar esa bog'liqliklarni `pyproject.toml` faylida **oraliq** ko'rinishida ko'rsatadi.

## Versiya raqamlari

Ko'p paketlar **semantik versiyalash** qoidasiga amal qiladi: `2.32.3` — major, minor, patch. Major o'zgarsa, eski kod ishlamay qolishi mumkin. `~=2.32.0` yozuvi `2.32` ichidagi yangilanishlarga ruxsat beradi, `2.33` ga bermaydi.

Versiyalarni **matn sifatida** solishtirib bo'lmaydi:

```python run
def versiya(matn):
    return tuple(int(x) for x in matn.split("."))

print("2.9.0" > "2.32.3")                      # noto'g'ri xulosa
print(versiya("2.9.0") > versiya("2.32.3"))
```

## Koddan tekshirish

```python run
import importlib.util
from importlib.metadata import version, PackageNotFoundError

for nom in ["json", "mavjud_emas"]:
    print(nom, importlib.util.find_spec(nom) is not None)

try:
    print(version("mavjud-emas"))
except PackageNotFoundError as xato:
    print("O'rnatilmagan:", xato.name)
```

Paket nomi va import nomi har doim ham bir xil emas: `pip install beautifulsoup4` — `import bs4`, `pip install scikit-learn` — `import sklearn`, `pip install pillow` — `import PIL`.

## Xavfsizlik

- PyPI'ga istalgan odam paket joylashi mumkin, o'rnatish paytida esa uning kodi ishga tushishi mumkin.
- Nomni diqqat bilan yozing: mashhur nomlarga o'xshatilgan zararli paketlar uchraydi (typosquatting).
- O'rnatishdan oldin PyPI sahifasidagi muallif, manba kodi va oxirgi yangilanish sanasini ko'ring.
- `sudo pip install` ishlatmang: u tizim fayllariga administrator huquqi bilan yozadi.

## Boshqa vositalar

`pipx` buyruq qatori dasturlarini alohida muhitlarga o'rnatadi. `uv` va `poetry` virtual muhit, bog'liqlik va versiyalarni birga boshqaradi. `conda` esa Python'dan tashqari kutubxonalarni ham o'rnatadi va ilmiy muhitda keng tarqalgan.
--- task
`talablar` — `requirements.txt` fayli matni. `kutubxonalar` lug'atini tuzing: kalit — kutubxona nomi, qiymat — `==` dan keyingi versiya. Bo'sh satrlar va `#` bilan boshlangan izohlarni o'tkazib yuboring.
--- starter
talablar = """
# asosiy kutubxonalar
numpy==1.26.4
pandas==2.2.0

requests==2.32.3
"""

kutubxonalar = {}

for satr in talablar.splitlines():
    pass

for nom, versiya in kutubxonalar.items():
    print(nom, versiya)
--- checks
assert kutubxonalar == {"numpy": "1.26.4", "pandas": "2.2.0", "requests": "2.32.3"}, f"Hozirgi natija: {kutubxonalar}"
--- solution
talablar = """
# asosiy kutubxonalar
numpy==1.26.4
pandas==2.2.0

requests==2.32.3
"""

kutubxonalar = {}

for satr in talablar.splitlines():
    satr = satr.strip()
    if not satr or satr.startswith("#"):
        continue
    nom, versiya = satr.split("==")
    kutubxonalar[nom] = versiya

for nom, versiya in kutubxonalar.items():
    print(nom, versiya)
--- hints
- Keraksiz satrlar uchun continue ishlating.
- satr.split("==") nom va versiyani ajratadi.
--- expected
numpy 1.26.4
pandas 2.2.0
requests 2.32.3
--- task
Versiyalarni tekshiring. `mos(versiya, shart)` — versiya shartga mos kelsa `True`. Shart vergul bilan ajratilgan qismlardan iborat: `">=2.1,<3"`. Amallar: `==`, `!=`, `>=`, `<=`, `>`, `<`, `~=`.

- `2.10` **katta** `2.9` dan (matn sifatida emas), `2.0` va `2` teng;
- `~=2.1` — `>=2.1,<3` degani, `~=2.1.4` esa `>=2.1.4,<2.2`;
- bo'sh shart har doim mos. Versiyalar faqat raqam va nuqtalardan iborat.
--- starter
def mos(versiya, shart):
    return versiya >= shart.lstrip(">=")

print(mos("2.10", ">=2.9"))
print(mos("2.5.1", "~=2.1"), mos("3.0", "~=2.1"))
--- checks
for _v, _s, _j in [("2.10", ">=2.9", True), ("2.0", "==2", True), ("2", "==2.0.0", True), ("2.5.1", ">=2.1,<3", True), ("3.0", ">=2.1,<3", False), ("2.1", "!=2.1", False), ("2.2", "!=2.1", True), ("2.5.1", "~=2.1", True), ("3.0", "~=2.1", False), ("2.0", "~=2.1", False), ("2.1.9", "~=2.1.4", True), ("2.2", "~=2.1.4", False), ("1.0", "", True), ("1.0", ">1", False), ("1.0", "<=1", True), ("2.1", ">= 2.1, < 3", True)]:
    assert mos(_v, _s) is _j, f"mos({_v!r}, {_s!r}) = {_j} bo'lishi kerak."
--- solution
import operator

AMAL = {"==": operator.eq, "!=": operator.ne, ">=": operator.ge,
        "<=": operator.le, ">": operator.gt, "<": operator.lt}

def raqamlar(v):
    r = [int(x) for x in v.strip().split(".")]
    while len(r) > 1 and r[-1] == 0:
        r.pop()
    return r

def mos(versiya, shart):
    v = raqamlar(versiya)
    for qism in shart.split(","):
        qism = qism.strip()
        if not qism:
            continue
        if qism.startswith("~="):
            asl = [int(x) for x in qism[2:].strip().split(".")]
            yuqori = asl[:-1]
            yuqori[-1] += 1
            if not (raqamlar(qism[2:]) <= v < yuqori):
                return False
            continue
        belgi = qism[:2] if qism[:2] in AMAL else qism[0]
        if not AMAL[belgi](v, raqamlar(qism[len(belgi):])):
            return False
    return True

print(mos("2.10", ">=2.9"))
print(mos("2.5.1", "~=2.1"), mos("3.0", "~=2.1"))
--- hints
- Versiyani sonlar ro'yxatiga aylantiring, oxiridagi nollarni olib tashlang: ro'yxatlar element bo'yicha taqqoslanadi.
- Avval ikki belgili amallarni tekshiring, keyin bir belgililarni.
- ~= uchun yuqori chegara: oxirgi qismni tashlab, undan oldingisini 1 ga oshiring.
--- expected
True
True False
