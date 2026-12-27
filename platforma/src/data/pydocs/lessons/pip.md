Python'ning kuchi — tayyor kutubxonalarda. Ular [PyPI](https://pypi.org) omborida turadi, **pip** esa ularni kompyuteringizga o'rnatadi.

> Bu buyruqlar Python kodi emas: ular **terminalda** yoziladi. Windows'da — PowerShell, macOS va Linux'da — Terminal.

## Python bormi?

```
python --version
python -m pip --version
```

macOS va Linux'da `python` o'rniga `python3` yozish kerak bo'lishi mumkin. Python o'rnatilmagan bo'lsa, uni [python.org](https://www.python.org/downloads/) saytidan oling. Windows'da o'rnatish paytida **Add python.exe to PATH** katagini belgilang.

## O'rnatish va o'chirish

```
python -m pip install requests
python -m pip install "numpy>=1.26,<3"
python -m pip install --upgrade requests
python -m pip uninstall requests
python -m pip list
```

`python -m pip` deb yozish qulay: kutubxona aynan shu Python'ga o'rnatilishi aniq bo'ladi.

## Virtual muhit

Bir loyihaga kutubxonaning eski, boshqasiga yangi versiyasi kerak bo'lishi mumkin. **Virtual muhit** har bir loyihaga alohida quti beradi. Yangi loyihani doim shundan boshlang:

```
python -m venv .venv
```

Muhitni yoqish:

| Tizim | Buyruq |
| --- | --- |
| Windows (PowerShell) | `.venv\Scripts\Activate.ps1` |
| macOS, Linux | `source .venv/bin/activate` |

Yoqilganda satr boshida `(.venv)` chiqadi. O'chirish uchun `deactivate` yoziladi.

## requirements.txt

Loyihaga kerakli kutubxonalar ro'yxati shu faylda saqlanadi. Boshqa odam ularni bitta buyruq bilan o'rnatadi:

```
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
```

## Xavfsizlik

- Kutubxona nomini diqqat bilan yozing: mashhur nomlarga o'xshatilgan zararli paketlar uchraydi.
- O'rnatishdan oldin PyPI sahifasida muallif va manba kodini ko'ring.

## Nima o'rnatilganini koddan bilish

```python run
import importlib.util

for nom in ["json", "mavjud_emas"]:
    bor = importlib.util.find_spec(nom) is not None
    print(nom, "bor" if bor else "yo'q")
```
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
