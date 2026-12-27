Test — kodingiz va'da qilganini bajarishining isboti. Testsiz kodni o'zgartirish qo'rqinchli, testli kodni o'zgartirish esa oddiy ish. Portfolio loyihangizda testlar bo'lsa, siz ko'pchilik nomzoddan oldindasiz.

## Birinchi test

Python'dagi amaliy standart — **pytest**. O'rnatish: `pip install pytest`. Fayl nomi `test_` bilan, funksiya nomi ham `test_` bilan boshlanadi. Ishga tushirish: `pytest`.

```python pytest
import pytest

def chegirma(narx, foiz):
    if not 0 <= foiz <= 100:
        raise ValueError("foiz 0–100 oralig'ida bo'lsin")
    return narx * (100 - foiz) / 100

def test_oddiy_chegirma():
    assert chegirma(200, 25) == 150

def test_notogri_foiz():
    with pytest.raises(ValueError, match="0–100"):
        chegirma(200, 120)

@pytest.mark.parametrize("narx, foiz, kutilgan", [
    (100, 0, 100),          # chegara
    (100, 100, 0),          # chegara
    (0, 50, 0),
])
def test_chegaralar(narx, foiz, kutilgan):
    assert chegirma(narx, foiz) == kutilgan
```

Oddiy `assert` yetadi: pytest xato bo'lganda ikkala tomonning qiymatini ko'rsatadi.

## Yaxshi test tuzilishi

**Tayyorla → bajar → tekshir**. Har testda bitta g'oya, nomi esa qoidani aytsin: `test_bosh_savatda_jami_nol`.

Nimani sinash kerak:

- oddiy holat;
- **chegaralar**: bo'sh, bitta, eng katta, nol, manfiy;
- xato holatlari;
- ilgari topilgan har bir xato (regressiya testi).

Nimani sinamaslik kerak: begona kutubxonani va ichki tafsilotni. Test **natijani** tekshirsin, shunda refaktoringda sinmaydi.

## Fixture

Takrorlanadigan tayyorgarlik. `yield` dan keyingisi tozalash:

```python pytest
import json
import pytest

class Ombor:
    def __init__(self, yol):
        self.yol = yol
    def saqla(self, d):
        self.yol.write_text(json.dumps(d), encoding="utf-8")
    def yukla(self):
        return json.loads(self.yol.read_text(encoding="utf-8")) if self.yol.exists() else {}

@pytest.fixture
def ombor(tmp_path):                    # tmp_path: har testga alohida papka
    return Ombor(tmp_path / "ombor.json")

def test_bosh_ombor(ombor):
    assert ombor.yukla() == {}

def test_saqlab_oqish(ombor):
    ombor.saqla({"daftar": 3})
    assert ombor.yukla() == {"daftar": 3}
```

Testlar **mustaqil** bo'lsin: biri ikkinchisining natijasiga tayansa, tartib o'zgarganda sinadi.

## Soxta obyektlar

Test haqiqiy email yubormasligi, tarmoqqa chiqmasligi kerak. `Mock` chaqiruvlarni yozib boradi:

```python run
from unittest.mock import Mock

def buyurtma_ber(pochta, mijoz, summa):
    if summa <= 0:
        raise ValueError("summa musbat bo'lsin")
    pochta.yubor(mijoz, f"Jami: {summa}")
    return True

pochta = Mock()
buyurtma_ber(pochta, "a@example.com", 500)
pochta.yubor.assert_called_once_with("a@example.com", "Jami: 500")

pochta = Mock()
pochta.yubor.side_effect = ConnectionError("server o'chiq")
try:
    buyurtma_ber(pochta, "a@example.com", 500)
except ConnectionError as xato:
    print("xato holati ham sinaldi:", xato)
```

Bog'liqlik argument bo'lib kelsa, soxtasini berish oson. Aks holda `unittest.mock.patch` yoki pytest'ning `monkeypatch` vositasi kerak. `patch("modul.nom")` da nom **ishlatilgan** joydagi modul ko'rsatiladi, aniqlangan joydagi emas.

Har narsani mock qilmang: unda test faqat mock'larni sinaydi.

## Test turlari

| Tur | Nimani | Tezligi | Soni |
| --- | --- | --- | --- |
| Birlik (unit) | bitta funksiya yoki klass | ms | ko'p |
| Integratsiya | baza, API bilan birga | soniya | o'rtacha |
| Oxirigacha (e2e) | butun tizim, foydalanuvchi kabi | daqiqa | oz |

## Qamrov

`pytest --cov=ombor` (`pytest-cov` paketi) qaysi satrlar bajarilganini ko'rsatadi. 80% yaxshi mo'ljal, lekin yuqori qamrov sifat degani emas: satr bajarilgan, natijasi esa tekshirilmagan bo'lishi mumkin. Yaxshiroq savol: "kodni buzsam, test yiqiladimi?"

## TDD

**Qizil → yashil → refaktoring**: avval yiqiladigan test, keyin uni o'tkazadigan eng sodda kod, so'ng tozalash. Xato tuzatishda ayniqsa foydali: avval xatoni ko'rsatadigan test yozing. U yiqilsa, muammoni to'g'ri tushungansiz.
--- task
Bu safar **testni siz yozasiz**. `tekshir(hafta_maoshi)` funksiyasi berilgan amalga oshirishni `assert` lar bilan sinasin. Qoidalar:

- 40 soatgacha: `soat * stavka`; 40 dan oshgan soatlar **1.5** baravar;
- manfiy soat yoki stavka: `ValueError`.

Tekshiruvda testingiz to'g'ri variantda o'tishi, bir nechta **buzilgan** variantda esa yiqilishi kerak.
--- starter
def hafta_maoshi(soat, stavka):
    if soat < 0 or stavka < 0:
        raise ValueError("manfiy qiymat")
    ortiqcha = max(0, soat - 40)
    return (soat - ortiqcha) * stavka + ortiqcha * stavka * 1.5

def tekshir(hafta_maoshi):
    assert hafta_maoshi(10, 100) == 1000

tekshir(hafta_maoshi)
print("testlar o'tdi")
--- checks
def _togri(s, t):
    if s < 0 or t < 0: raise ValueError("manfiy")
    o = max(0, s - 40)
    return (s - o) * t + o * t * 1.5
def _v(chegara=40, k=1.5, soat=True, stavka=True, hamma=False):
    def f(s, t):
        if (soat and s < 0) or (stavka and t < 0): raise ValueError("manfiy")
        if hamma and s > 40: return s * t * k
        o = max(0, s - chegara)
        return (s - o) * t + o * t * k
    return f
def _otadi(f):
    try:
        tekshir(f)
        return True
    except (AssertionError, ValueError, TypeError):
        return False
assert _otadi(_togri), "Testingiz to'g'ri amalga oshirishda yiqilyapti: kutilgan qiymatlarni qayta hisoblang."
for _f, _m in [(_v(k=1), "ortiqcha soat 1.5 baravar hisoblanmagan"), (_v(k=2), "ortiqcha soat 2 baravar hisoblangan"), (_v(hamma=True), "40 dan oshganda BARCHA soatlar 1.5 baravar hisoblangan"), (_v(chegara=41), "chegara 41 soat (41 soatni ham sinang)"), (_v(chegara=39), "chegara 39 soat (aynan 40 soatni ham sinang)"), (_v(soat=False), "manfiy soatda xato chiqmaydi"), (_v(stavka=False), "manfiy stavkada xato chiqmaydi")]:
    assert not _otadi(_f), f"Buzilgan variant testdan o'tib ketdi: {_m}."
--- solution
def hafta_maoshi(soat, stavka):
    if soat < 0 or stavka < 0:
        raise ValueError("manfiy qiymat")
    ortiqcha = max(0, soat - 40)
    return (soat - ortiqcha) * stavka + ortiqcha * stavka * 1.5

def tekshir(hafta_maoshi):
    holatlar = [(0, 100, 0), (10, 100, 1000), (40, 100, 4000), (41, 100, 4150), (50, 100, 5500)]
    for soat, stavka, kutilgan in holatlar:
        assert hafta_maoshi(soat, stavka) == kutilgan, (soat, stavka)
    for yomon in [(-1, 100), (10, -100)]:
        try:
            hafta_maoshi(*yomon)
        except ValueError:
            continue
        raise AssertionError(f"ValueError kutilgan edi: {yomon}")

tekshir(hafta_maoshi)
print("testlar o'tdi")
--- hints
- Chegaralarni sinang: 0, 40, 41 va ancha katta qiymat.
- ValueError ni try/except bilan tekshiring. Xato chiqmasa, AssertionError chiqaring.
--- expected
testlar o'tdi
