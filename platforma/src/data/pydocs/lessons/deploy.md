"Mening kompyuterimda ishlaydi" yetarli emas. Kod serverda, har safar bir xil va avtomatik ishga tushishi kerak. Ishga kiruvchidan Kubernetes talab qilinmaydi, lekin **Docker, CI va jurnalni o'qish** ko'p e'lonlarda bor.

## Docker nima

**Image** — dastur va uning butun muhiti joylangan o'zgarmas paket. **Konteyner** — ishlayotgan image. Virtual mashinadan farqi: operatsion tizim yadrosi umumiy, shuning uchun yengil va tez ochiladi.

```dockerfile
FROM python:3.12-slim
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
RUN useradd -m ilova
USER ilova

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Tartib tasodifiy emas. Har satr — **qatlam**, o'zgarmagani keshdan olinadi. Kod tez-tez o'zgaradi, bog'liqliklar kam: shuning uchun `requirements.txt` oldin nusxalanadi. Aks holda har o'zgarishda hamma paket qaytadan o'rnatiladi.

- `0.0.0.0`: `127.0.0.1` bo'lsa, konteynerga tashqaridan ulanib bo'lmaydi;
- `USER`: root ostida ishlatmang;
- `.dockerignore` ga `.git`, `.venv`, `.env` ni yozing.

```bash
docker build -t ombor .
docker run --rm -p 8000:8000 --env-file .env ombor
docker logs -f <konteyner>
docker exec -it <konteyner> sh
```

## Bir nechta xizmat

```yaml
# compose.yaml
services:
  web:
    build: .
    ports: ["8000:8000"]
    environment:
      BAZA_URL: postgresql://ombor:${BAZA_PAROL}@db/ombor
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: ombor
      POSTGRES_PASSWORD: ${BAZA_PAROL}
    volumes: [malumot:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ombor"]
      interval: 3s
volumes:
  malumot:
```

`docker compose up` hammasini ko'taradi. Xizmatlar bir-birini nomi bilan topadi (`db`). `volumes` bo'lmasa, konteyner o'chganda baza ham yo'qoladi.

## CI: har push'da tekshiruv

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip
      - run: pip install -e ".[dev]"
      - run: ruff check .
      - run: mypy src
      - run: pytest
```

**CI** — har o'zgarish avtomatik tekshiriladi. **CD** — tekshiruvdan o'tgani avtomatik joylanadi. README'dagi yashil belgi ish beruvchiga ham ko'rinadi.

## Ishlab chiqarish muhiti

[Twelve-Factor App](https://12factor.net) ning asosiy fikrlari:

- sozlama **muhitda**, kodda emas;
- jurnal faylga emas, **stdout** ga, uni platforma yig'adi;
- jarayon **holatsiz**: fayl va sessiya diskda emas, baza yoki Redis'da. Shunda nusxalar sonini oshirish mumkin;
- ishlab chiqish va ishlab chiqarish muhiti iloji boricha bir xil.

Yana kerak bo'ladigani:

| Narsa | Nega |
| --- | --- |
| `/health` manzili | platforma jonliligini tekshiradi |
| `SIGTERM` da toza yopilish | yangilashda so'rovlar uzilmaydi |
| Migratsiya deploy'ning alohida qadami | baza va kod mos tushadi |
| Orqaga qaytarish rejasi | yangi versiya buzuq bo'lsa |
| Monitoring (Sentry, Prometheus) | xatoni mijozdan oldin bilish |
| Zaxira nusxa va uni **tiklab ko'rish** | sinalmagan zaxira — zaxira emas |

## Toza yopilish

```python local
import os, signal, threading, time

toxtash = threading.Event()
signal.signal(signal.SIGTERM, lambda *_: toxtash.set())

threading.Timer(0.2, os.kill, (os.getpid(), signal.SIGTERM)).start()      # platforma o'rniga
while not toxtash.is_set():
    time.sleep(0.05)                       # navbatdagi ish
print("ulanishlar yopildi, chiqish")
```

## Qayerga joylash

Portfolio uchun Render, Railway yoki Fly.io kabi platformalar yetadi: repozitoriyni ulaysiz, ular image yig'ib, ishga tushiradi. Bepul tariflar shartlari o'zgarib turadi, tekshirib oling. Keyingi bosqich — oddiy VPS, Nginx va HTTPS (Let's Encrypt): bu ko'p narsani tushuntiradi.
--- task
Platformalar yangi versiyani **bosqichma-bosqich** yoyadi. Shu jarayonni yozing. `yoyish(nusxalar, versiya, soglommi, partiya=1)`:

- `nusxalar` — `{nom: versiya}` lug'ati. Alifbo tartibida `partiya` tadan yangilanadi;
- har partiyadan keyin undagi har nusxa uchun `soglommi(nom, versiya)` tekshiriladi;
- birortasi sog'lom bo'lmasa, **shu paytgacha yangilangan barcha** nusxalar eski versiyasiga qaytadi va `False` qaytadi;
- hammasi yaxshi bo'lsa, `True`. `nusxalar` joyida o'zgaradi.
--- starter
def yoyish(nusxalar, versiya, soglommi, partiya=1):
    for nom in nusxalar:
        nusxalar[nom] = versiya
    return True

n = {"a": "v1", "b": "v1", "c": "v1"}
print(yoyish(n, "v2", lambda nom, v: True), n)
print(yoyish(n, "v3", lambda nom, v: nom != "b"), n)
--- checks
_n = {"c": "1", "a": "1", "b": "0"}
_k = []
def _s(nom, v):
    _k.append((nom, sorted(x for x in _n if _n[x] == "2")))
    return True
assert yoyish(_n, "2", _s) is True and _n == {"c": "2", "a": "2", "b": "2"}, "Hammasi yangilanishi kerak."
assert _k == [("a", ["a"]), ("b", ["a", "b"]), ("c", ["a", "b", "c"])], f"Bittadan, alifbo tartibida yangilab, darhol tekshiring: {_k}"
_n = {"c": "1", "a": "1", "b": "0"}
assert yoyish(_n, "2", lambda nom, v: nom != "b") is False, "Nosog'lom nusxada False qaytsin."
assert _n == {"c": "1", "a": "1", "b": "0"}, f"Har nusxa O'Z eski versiyasiga qaytsin: {_n}"
_n = {x: "1" for x in "abcde"}; _k = []
yoyish(_n, "2", lambda nom, v: _k.append(sum(q == "2" for q in _n.values())) or True, partiya=2)
assert _k == [2, 2, 4, 4, 5], f"partiya=2: ikkitadan yangilansin: {_k}"
assert yoyish({}, "2", lambda n, v: True) is True, "Bo'sh to'plamda True."
--- solution
def yoyish(nusxalar, versiya, soglommi, partiya=1):
    nomlar, eski = sorted(nusxalar), {}
    for i in range(0, len(nomlar), partiya):
        guruh = nomlar[i:i + partiya]
        for nom in guruh:
            eski[nom] = nusxalar[nom]
            nusxalar[nom] = versiya
        if not all(soglommi(nom, versiya) for nom in guruh):
            nusxalar.update(eski)
            return False
    return True

n = {"a": "v1", "b": "v1", "c": "v1"}
print(yoyish(n, "v2", lambda nom, v: True), n)
print(yoyish(n, "v3", lambda nom, v: nom != "b"), n)
--- hints
- Yangilashdan oldin eski versiyani alohida lug'atga yozib boring.
- range(0, len(nomlar), partiya) bilan bo'laklarga ajrating.
--- expected
True {'a': 'v2', 'b': 'v2', 'c': 'v2'}
False {'a': 'v2', 'b': 'v2', 'c': 'v2'}
