Dasturchi vaqtining katta qismi kod yozishga emas, nega ishlamayotganini topishga ketadi. Tajribali odam tezroq topadi, chunki **tartib bilan** qidiradi.

## Traceback o'qish

Pastdan yuqoriga: avval xato turi va xabari, keyin sizning kodingizdagi oxirgi satr. Yuqoridagi qatorlar u yerga qanday kelinganini ko'rsatadi:

```python run error
def ulush(qism, jami):
    return qism / jami

def hisobot(sonlar):
    return [ulush(x, sum(sonlar)) for x in sonlar]

print(hisobot([1, 3]))
print(hisobot([0, 0]))
```

Xato `ulush` da chiqdi, lekin **sababi** `hisobot` da: jami nol bo'lishi hisobga olinmagan. Alomat va sabab ko'pincha turli joyda.

## Qidirish tartibi

1. **Takrorlang.** Barqaror takrorlanmagan xatoni tuzatganingizni bila olmaysiz.
2. **Kichraytiring.** Eng kichik kirish va eng kam kod.
3. **Faraz qiling** va uni bitta tajriba bilan tekshiring. Bir vaqtda bitta narsani o'zgartiring.
4. **Yarmiga bo'ling.** O'rtadagi qiymatni tekshiring: to'g'ri bo'lsa, xato keyingi yarmida.
5. **Sababini** tuzating, alomatini emas.
6. **Test yozing**, qaytib kelmasin.

## breakpoint()

Dasturni shu satrda to'xtatadi va `pdb` ni ochadi:

```python
def ulush(qism, jami):
    breakpoint()
    return qism / jami
```

| Buyruq | Ma'nosi |
| --- | --- |
| `n` | keyingi satr |
| `s` | funksiya ichiga kirish |
| `c` | davom etish |
| `p ifoda` | qiymatni ko'rish |
| `w` | chaqiruvlar zanjiri |
| `u`, `d` | zanjirda yuqori, past |
| `q` | chiqish |

Xatodan **keyin** ochish: `python -m pdb -c continue dastur.py`, testda `pytest --pdb`. VS Code va PyCharm'da xuddi shu imkoniyat sichqoncha bilan: satr yonini bosib, to'xtash nuqtasi qo'yiladi.

Tezkor ko'rish uchun f-satrdagi `=`:

```python run
narx, soni = 250, 3
print(f"{narx=} {soni=} {narx * soni=}")
```

## logging

`print` skriptda yetadi, xizmatda yo'q: daraja, vaqt va manba kerak, ularni kodni o'zgartirmay o'chirib-yoqish ham.

```python run
import logging, sys

logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True,
                    format="%(levelname)s %(name)s: %(message)s")
log = logging.getLogger("ombor.api")

log.debug("ko'rinmaydi: daraja INFO")
log.info("buyurtma qabul qilindi: id=%s", 17)
try:
    {}["narx"]
except KeyError:
    log.exception("narx topilmadi")        # traceback bilan
```

| Daraja | Qachon |
| --- | --- |
| `DEBUG` | ishlab chiquvchi uchun tafsilot |
| `INFO` | odatiy hodisalar |
| `WARNING` | kutilmagan, lekin ishlayapti |
| `ERROR` | amal bajarilmadi |
| `CRITICAL` | dastur davom eta olmaydi |

Qoidalar:

- har modulda `log = logging.getLogger(__name__)`;
- kutubxona ichida `basicConfig` chaqirmang, buni faqat dastur qiladi;
- `log.info("id=%s", x)` yozing: daraja o'chiq bo'lsa, matn yig'ilmaydi;
- parol, token va karta raqamini **hech qachon** jurnalga yozmang;
- xatoni yo yozing, yo yuqoriga uzating. Har qavatda yozsangiz, bitta xato besh marta chiqadi.

Katta tizimlarda jurnal JSON ko'rinishida yoziladi va har so'rovga umumiy `request_id` beriladi. Shunda bitta mijozning yo'lini kuzatish mumkin.

## Xato yo'q, natija noto'g'ri

Eng qiyin tur. **Invariant** qo'ying: doim rost bo'lishi kerak bo'lgan shart. U buzilgan joy — xatoga eng yaqin joy.

```python run error
def otkazma(hisob, a, b, summa):
    oldin = sum(hisob.values())
    hisob[a] -= summa
    hisob[b] += summa * 0.99              # yashirin xato
    assert sum(hisob.values()) == oldin, f"pul yo'qoldi: {oldin - sum(hisob.values())}"

otkazma({"ali": 1000, "vali": 0}, "ali", "vali", 100)
```

`assert` foydalanuvchi kiritganini tekshirish uchun emas: `python -O` rejimida u o'chiriladi. U faqat "bu bo'lishi mumkin emas" degan ichki tekshiruv.

## git bisect

"O'tgan hafta ishlagan edi." `git bisect` yaxshi va yomon commitlar orasidan ikkilik qidiruv bilan aybdor commit'ni topadi. 1000 ta commit uchun 10 ta tekshiruv yetadi.

## Yordam so'rash

Yaxshi savol: nima qilmoqchiman, nima kutdim, nima bo'ldi (to'liq traceback), eng kichik kod, nimalarni sinadim. Ko'pincha savolni yozayotib, javobni o'zingiz topasiz.
--- task
Bu kodda **uchta** xato bor, lekin u traceback bermaydi. Toping va tuzating. `hisobot(satrlar)` jurnal satrlaridan (`"INFO matn"`) quyidagini qaytarishi kerak: har daraja bo'yicha son, `ERROR` xabarlari ro'yxati (takrorsiz, birinchi uchrash tartibida) va xatolar ulushi foizda, bitta kasr xona bilan. Bo'sh satrlar **umuman** hisobga olinmaydi.
--- starter
def hisobot(satrlar, xatolar=[]):
    soni = {}
    for satr in satrlar:
        if not satr.strip():
            continue
        daraja, matn = satr.split(" ", 1)
        soni[daraja] = soni.get(daraja, 1) + 1
        if daraja == "ERROR" and matn not in xatolar:
            xatolar.append(matn)
    ulush = round(soni.get("ERROR", 0) / len(satrlar) * 100, 1) if satrlar else 0
    return {"soni": soni, "xatolar": xatolar, "ulush": ulush}

print(hisobot(["INFO boshlandi", "ERROR baza yo'q", "", "ERROR baza yo'q"]))
print(hisobot(["INFO ok"]))
--- checks
_r = hisobot(["INFO boshlandi", "ERROR baza yo'q", "", "ERROR baza yo'q"])
assert _r["soni"] == {"INFO": 1, "ERROR": 2}, f"Sanash noto'g'ri: {_r['soni']}"
assert _r["xatolar"] == ["baza yo'q"], f"Xatolar: {_r['xatolar']}"
assert _r["ulush"] == 66.7, f"Bo'sh satr ulushga ham kirmasin: 2/3 = 66.7, hozir {_r['ulush']}."
_r = hisobot(["INFO ok"])
assert _r["xatolar"] == [], "Oldingi chaqiruvdagi xatolar qolib ketyapti: standart argumentga qarang."
assert hisobot(["", "  "]) == {"soni": {}, "xatolar": [], "ulush": 0}, "Faqat bo'sh satrlar bo'lsa, ulush 0 va xato chiqmasin."
assert hisobot([])["ulush"] == 0, "Bo'sh ro'yxatda ulush 0."
--- solution
def hisobot(satrlar):
    soni, xatolar = {}, []
    for satr in satrlar:
        if not satr.strip():
            continue
        daraja, matn = satr.split(" ", 1)
        soni[daraja] = soni.get(daraja, 0) + 1
        if daraja == "ERROR" and matn not in xatolar:
            xatolar.append(matn)
    jami = sum(soni.values())
    ulush = round(soni.get("ERROR", 0) / jami * 100, 1) if jami else 0
    return {"soni": soni, "xatolar": xatolar, "ulush": ulush}

print(hisobot(["INFO boshlandi", "ERROR baza yo'q", "", "ERROR baza yo'q"]))
print(hisobot(["INFO ok"]))
--- hints
- Funksiyani ikki marta chaqiring: ikkinchi natijada birinchisidan nima qolgan?
- Birinchi uchragan daraja nechadan boshlab sanalyapti?
- Ulush nimaga bo'linyapti?
--- expected
{'soni': {'INFO': 1, 'ERROR': 2}, 'xatolar': ["baza yo'q"], 'ulush': 66.7}
{'soni': {'INFO': 1}, 'xatolar': [], 'ulush': 0.0}
