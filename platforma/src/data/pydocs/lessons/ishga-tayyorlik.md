Darslikni tugatish ishga kirish uchun yetarli emas. Ish beruvchi sertifikatni emas, **qila olishingizni** ko'radi. Bu darsda o'rganganlaringizni ish taklifiga aylantirish rejasi. Yakunda esa imtihon loyihasi bor.

## Yo'nalish tanlang

| Yo'nalish | Python'dan tashqari kerak | Bu darslikdan muhimi |
| --- | --- | --- |
| Backend | PostgreSQL, Docker, Redis, FastAPI yoki Django | SQL, FastAPI, asyncio, testlash |
| Ma'lumot tahlili | SQL, statistika, BI vositalari | Pandas, SQL, CSV |
| Data engineering | SQL, Airflow, bulut | generatorlar, SQL, parallellik |
| Machine learning | matematika, scikit-learn, PyTorch | NumPy, Pandas, samaradorlik |
| Avtomatlashtirish va QA | Selenium yoki Playwright, pytest | testlash, regex, HTTP |

Bittasini tanlang. Birdaniga hammasini o'rganish eng ko'p uchraydigan sabab: olti oydan keyin ham hech biri tayyor emas.

O'z bozoringizdagi **30 ta e'lonni** o'qing va takrorlangan talablarni sanang. Shu ro'yxat istalgan umumiy maslahatdan aniqroq reja beradi.

## Taxminiy reja

Haftasiga 12–15 soat ajratilganda. Bu va'da emas, mo'ljal: oldingi tajriba va bo'sh vaqtga qarab ancha farq qiladi.

| Bosqich | Mazmun | Natija |
| --- | --- | --- |
| 1–2-oy | Asoslar va Yuqori daraja bo'limlari | barcha mashqlar mustaqil yechilgan |
| 3-oy | Chuqur Python, Git, testlash | birinchi loyiha GitHub'da |
| 4-oy | SQL, HTTP, FastAPI | bazali, testli API |
| 5-oy | Docker, CI, xavfsizlik | loyiha internetda ishlayapti |
| 6-oy va keyin | Algoritmlar, suhbat, ariza | har hafta ariza va masalalar |

## Portfolio

Uchta sayoz loyihadan **bitta tugallangan** loyiha yaxshi. Belgilari:

- haqiqiy muammoni hal qiladi: o'quv markaz jadvali, do'kon qoldig'i, oilaviy xarajat;
- internetda ochiladi yoki bitta buyruq bilan ishga tushadi;
- README, testlar, CI, mazmunli commitlar bor;
- har bir qaroringizni tushuntira olasiz: nega PostgreSQL, nega bunday jadval.

Video darslikdagi loyihani ko'chirish hisoblanmaydi: uni minglab nomzod ko'rsatadi.

Loyiha g'oyalari:

1. **Ombor va savdo API'si**: rollar, hisobotlar, testlar.
2. **Narx kuzatuvchi**: saytdan ma'lumot olish, jadval bo'yicha ishga tushish, Telegram xabari.
3. **O'quv markaz tizimi**: guruhlar, davomat, to'lov, Excel hisobot.
4. **Ochiq ma'lumot tahlili**: savol, tozalash, grafik, xulosa.

## Rezyume

Bir bet. Yuqorida yo'nalish, GitHub va aloqa. Har band **natijani** aytsin:

- yomon: "Python, SQL bilan ishlaganman";
- yaxshi: "Savdo hisoboti API'sini yozdim (FastAPI, PostgreSQL), asosiy so'rovni indeks bilan 4 s dan 0.2 s ga tushirdim".

Raqamlar **haqiqiy** bo'lsin: suhbatda birinchi bo'lib shular so'raladi. Bilmagan texnologiyani yozmang.

## Ish qidirish

- Talablarning 60–70% iga mos kelsangiz, ariza yuboring.
- Amaliyot (internship), kichik kompaniya, frilans va o'z ishingizdagi avtomatlashtirish ham tajriba.
- Mahalliy hamjamiyatlar, uchrashuvlar, tanishlar orqali tavsiya ko'pincha e'londan samaraliroq.
- Rad javobi odatiy. Har suhbatdan keyin bilmagan savollaringizni yozib oling — keyingi haftaning rejasi tayyor.

## O'zingizni tekshiring

Quyidagilarni **qidirmasdan** qila olsangiz, ariza yuborish vaqti keldi:

- [ ] funksiya, klass va ularga test yozish;
- [ ] traceback'dan xato sababini topish;
- [ ] uch jadvalli `JOIN` va `GROUP BY`;
- [ ] bazali CRUD API va uni Docker'da ishga tushirish;
- [ ] branch ochish, ziddiyatni hal qilish, PR yuborish;
- [ ] lug'at, ikki ko'rsatkich va BFS masalalarini 30 daqiqada yechish;
- [ ] o'z loyihangizni 5 daqiqada tushuntirish.

## Ishga kirgandan keyin

Dastlabki oylarda hech kim sizdan hamma narsani bilishni kutmaydi. Kutiladigani: 30–60 daqiqa mustaqil urinib, keyin aniq savol berish, kichik PR, va'da qilingan muddatni oldindan ogohlantirish. O'qishni davom ettiring: [Python hujjatlari](https://docs.python.org/3/), *Fluent Python*, *Effective Python*, yaxshi ochiq loyihalar kodi.
--- task
**Yakuniy loyiha.** Kichik navbat tizimi `Navbat`. Vaqt `soat()` funksiyasidan olinadi, test uni o'zi boshqaradi.

- `qosh(nom, ustuvorlik=0, kechikish=0)` — vazifa raqamini qaytaradi: 1, 2, 3...;
- `ol()` — vaqti kelganlardan ustuvorligi **eng katta**sini `(raqam, nom)` ko'rinishida beradi, tenglikda oldin qo'shilgani. Yo'q bo'lsa `None`;
- olingan vazifa 30 soniya **ijarada**: `tugat(raqam)` chaqirilmasa, yana navbatga qaytadi;
- `tugat(raqam)` — ijaradagi vazifani yakunlaydi va `True` qaytaradi. Ijarada bo'lmasa yoki muddati o'tgan bo'lsa, `False`;
- uch marta olinib, tugatilmagan vazifa **o'lik** hisoblanadi: qaytib berilmaydi, `oliklar()` ro'yxatida (raqamlar, o'sish tartibida) ko'rinadi.
--- starter
import time

class Navbat:
    IJARA = 30
    URINISH = 3

    def __init__(self, soat=time.monotonic):
        self.soat = soat

    def qosh(self, nom, ustuvorlik=0, kechikish=0):
        return 0

    def ol(self):
        return None

    def tugat(self, raqam):
        return False

    def oliklar(self):
        return []

vaqt = [0]
n = Navbat(lambda: vaqt[0])
n.qosh("hisobot")
n.qosh("to'lov", ustuvorlik=5)
print(n.ol(), n.ol(), n.ol())
print(n.tugat(2))
vaqt[0] = 30
print(n.ol())
--- checks
_v = [0]
_n = Navbat(lambda: _v[0])
assert _n.ol() is None, "Bo'sh navbatda None."
assert [_n.qosh("a"), _n.qosh("b", ustuvorlik=5), _n.qosh("c", ustuvorlik=5), _n.qosh("d", ustuvorlik=9, kechikish=10)] == [1, 2, 3, 4], "Raqamlar 1 dan boshlab o'ssin."
assert [_n.ol(), _n.ol(), _n.ol(), _n.ol()] == [(2, "b"), (3, "c"), (1, "a"), None], "Ustuvorlik, keyin qo'shilish tartibi. Kechiktirilgani hali berilmaydi."
_v[0] = 10
assert _n.ol() == (4, "d"), "Kechikish tugagach (vaqt >= 10), vazifa berilsin."
assert _n.tugat(2) is True and _n.tugat(2) is False and _n.tugat(99) is False, "Ijaradagi vazifa bir marta tugatiladi."
_v[0] = 29
assert _n.ol() is None, "Ijara 30 soniya: 29-soniyada hali band."
_v[0] = 30
assert _n.tugat(3) is False, "Ijara muddati o'tgan vazifani tugatib bo'lmaydi."
assert _n.ol() == (3, "c") and _n.tugat(3) is True, "Muddati o'tgan vazifa qayta berilsin va endi tugatilsin."
assert _n.ol() == (1, "a"), "a ikkinchi marta berilsin."
_v[0] = 60
assert _n.ol() == (4, "d") and _n.tugat(4), "d ustuvorligi bo'yicha oldin."
assert _n.ol() == (1, "a") and _n.oliklar() == [], "a uchinchi marta berildi, hali o'lik emas."
_v[0] = 90
assert _n.oliklar() == [1], f"Uchinchi ijara ham tugadi: a o'lik. Hozir {_n.oliklar()} (ol() chaqirilmasdan ham ko'rinsin)."
assert _n.ol() is None and _n.tugat(1) is False, "O'lik vazifa berilmaydi va tugatilmaydi."
_n = Navbat(lambda: 0)
for _i in range(5000): _n.qosh(str(_i), ustuvorlik=_i % 7)
import time as _t
_b = _t.perf_counter()
for _i in range(5000): _n.tugat(_n.ol()[0])
assert _t.perf_counter() - _b < 3, "Juda sekin: har ol() da hammasini saralamang, heapq ishlating."
--- solution
import heapq
import time

class Navbat:
    IJARA = 30
    URINISH = 3

    def __init__(self, soat=time.monotonic):
        self.soat = soat
        self.vazifa = {}          # raqam -> [nom, ustuvorlik, olingan marta]
        self.kutish = []          # (vaqt, raqam): hali vaqti kelmaganlar
        self.tayyor = []          # (-ustuvorlik, raqam)
        self.ijara = {}           # raqam -> tugash vaqti, o'sish tartibida
        self.olik = []

    def qosh(self, nom, ustuvorlik=0, kechikish=0):
        raqam = len(self.vazifa) + 1
        self.vazifa[raqam] = [nom, ustuvorlik, 0]
        heapq.heappush(self.kutish, (self.soat() + kechikish, raqam))
        return raqam

    def _yangila(self):
        hozir = self.soat()
        while self.ijara and next(iter(self.ijara.values())) <= hozir:
            raqam = next(iter(self.ijara))
            tugash = self.ijara.pop(raqam)
            if self.vazifa[raqam][2] >= self.URINISH:
                self.olik.append(raqam)
            else:
                heapq.heappush(self.kutish, (tugash, raqam))
        while self.kutish and self.kutish[0][0] <= hozir:
            _, raqam = heapq.heappop(self.kutish)
            heapq.heappush(self.tayyor, (-self.vazifa[raqam][1], raqam))

    def ol(self):
        self._yangila()
        if not self.tayyor:
            return None
        _, raqam = heapq.heappop(self.tayyor)
        self.vazifa[raqam][2] += 1
        self.ijara[raqam] = self.soat() + self.IJARA
        return raqam, self.vazifa[raqam][0]

    def tugat(self, raqam):
        self._yangila()
        return self.ijara.pop(raqam, None) is not None

    def oliklar(self):
        self._yangila()
        return sorted(self.olik)

vaqt = [0]
n = Navbat(lambda: vaqt[0])
n.qosh("hisobot")
n.qosh("to'lov", ustuvorlik=5)
print(n.ol(), n.ol(), n.ol())
print(n.tugat(2))
vaqt[0] = 30
print(n.ol())
--- hints
- Ikki uyum kerak: vaqti kelmaganlar (vaqt, raqam) va tayyorlar (-ustuvorlik, raqam).
- Har metod boshida "vaqtni yangilash" qadamini chaqiring: muddati o'tgan ijaralar va kelgan vazifalar.
- Ijara muddati doim bir xil, shuning uchun lug'atdagi birinchi ijara eng oldin tugaydi.
--- expected
(2, "to'lov") (1, 'hisobot') None
True
(1, 'hisobot')
