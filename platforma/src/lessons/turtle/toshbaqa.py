# Bolalar uchun chizish buyruqlari. harness.py bu kodni o'quvchi dasturidan oldin shu nomlar fazosida bajaradi.
# Har buyruq _H['yol'] ga voqea qo'shadi, sahifadagi oyna (Stage.jsx) uni satrma-satr chizib beradi.
# Boshlanish: maydon markazi, yuqoriga qarab. x o'ngga, y yuqoriga oshadi, maydon -200..200.
import ast as _ast, difflib as _dl, io as _io2, math as _math, random as _random, re as _re, sys as _sys2

_RANG = {
    'qora': '#1e293b', 'qizil': '#dc2626', 'yashil': '#16a34a', "ko'k": '#2563eb', 'sariq': '#facc15', "to'q sariq": '#f97316',
    'pushti': '#ec4899', 'binafsha': '#7c3aed', 'jigarrang': '#92400e', 'kulrang': '#94a3b8', 'havorang': '#38bdf8', 'oq': '#ffffff',
}
_BUYRUQ = {
    'oldinga': 'oldinga(100)', 'orqaga': 'orqaga(100)', 'ongga': 'ongga(90)', 'chapga': 'chapga(90)', 'rang': 'rang("qizil")',
    'qalinlik': 'qalinlik(5)', 'kotar': 'kotar()', 'tushir': 'tushir()', 'nuqta': 'nuqta(20)', 'doira': 'doira(50)',
    'toldir': 'toldir("sariq")', 'fon': 'fon("havorang")', 'yoz': 'yoz("Salom")',
    'joyga': 'joyga(50, 100)', 'masofa': 'masofa(50, 100)', 'tozala': 'tozala()', 'tanla': 'tanla("Qayoqqa?", "chapga", "ongga")',
}
_CHEK = 4000


class _Buyruq(Exception):
    def __init__(self, xabar, satr=None):
        super().__init__(xabar)
        self.satr = satr


class _Kutish(BaseException):
    """Javob kerak: harness.py dasturni shu yerda to'xtatadi, sahifa javobni so'rab, dasturni boshidan yangi javob bilan bajaradi."""
    def __init__(self, matn, tanlov=None):
        self.sorov = {'matn': matn, 'tanlov': tanlov}


def _yangi():
    # Bir xil urug' — bir xil tasodif: javobdan keyin qayta bajarilganda rasm o'zgarib qolmaydi
    _random.seed(globals().get('_urug', 1))
    return {'x': 0.0, 'y': 0.0, 'b': 0.0, 'rang': 'qora', 'qalin': 3, 'qalam': True, 'yol': [], 'shakl': [(0.0, 0.0)], 'soni': 0, 'javob': 0, 'quti': {}}


_BOSH = {}
_H = _yangi()


def _qutilar(f, satr):
    """O'zgaruvchilarning hozirgi qiymati: o'zgargan bo'lsa, 'v' voqeasi yoziladi."""
    q = {}
    for k, v in {**f.f_globals, **f.f_locals}.items():
        if k[0] != '_' and k not in _BUYRUQ and k not in _BOSH and isinstance(v, (int, float, str, list)) and len(q) < 8:
            q[k] = repr(round(v, 2) if isinstance(v, float) else v)[:60]
    if q != _H['quti']:
        _H['quti'] = q
        _H['yol'].append(['v', satr, q])


def _qosh(tur, *q):
    _H['soni'] += 1
    if _H['soni'] > _CHEK:
        raise _Buyruq(f"Toshbaqa {_CHEK} ta buyruq bajarib charchadi. Takrorlash to'xtaydimi, tekshiring.")
    f, satr = _sys2._getframe(1), 0
    while f:
        if f.f_code.co_filename == 'dastur.py':
            satr = f.f_lineno
            _qutilar(f, satr)
            break
        f = f.f_back
    _H['yol'].append([tur, satr, *[round(v, 2) if isinstance(v, float) else v for v in q]])


def _bitta(nom, q, tur='son'):
    namuna = _BUYRUQ[nom]
    if len(q) != 1:
        kerak = 'bitta son' if tur == 'son' else 'bitta matn'
        raise _Buyruq(f"«{nom}» qavsi ichida {kerak} bo'lishi kerak. Masalan: {namuna}")
    v = q[0]
    if tur == 'son' and (isinstance(v, bool) or not isinstance(v, (int, float)) or not _math.isfinite(v)):
        izoh = "Sonni qo'shtirnoqsiz yozing" if isinstance(v, str) else 'Qavs ichiga son yozing'
        raise _Buyruq(f"{izoh}. Masalan: {namuna}")
    return v


def _rang(nom, q):
    v = str(_bitta(nom, q, 'matn')).strip().lower().replace('’', "'").replace('‘', "'").replace('ʻ', "'").replace('`', "'")
    v = {'kok': "ko'k", 'toq sariq': "to'q sariq"}.get(v, v)
    if v not in _RANG:
        yaqin = _dl.get_close_matches(v, _RANG, 1)
        raise _Buyruq(f"«{v}» degan rang yo'q. " + (f"Balki «{yaqin[0]}» demoqchidirsiz?" if yaqin else 'Ranglar: ' + ', '.join(_RANG) + '.'))
    return v


def _yur(n):
    r = _math.radians(_H['b'])
    x, y = _H['x'], _H['y']
    _H['x'], _H['y'] = x + n * _math.sin(r), y + n * _math.cos(r)
    if _H['qalam']:
        _qosh('l', x, y, _H['x'], _H['y'], _H['rang'], _H['qalin'])
        if not isinstance(_H['shakl'], list):
            _H['shakl'] = [(x, y)]
        _H['shakl'].append((_H['x'], _H['y']))
    else:
        _qosh('m', x, y, _H['x'], _H['y'])
        _H['shakl'] = [(_H['x'], _H['y'])]


def _bur(d):
    b = _H['b']
    _H['b'] = b + d
    _qosh('t', float(b), float(_H['b']))


def oldinga(*q): _yur(_bitta('oldinga', q))
def orqaga(*q): _yur(-_bitta('orqaga', q))
def ongga(*q): _bur(_bitta('ongga', q))
def chapga(*q): _bur(-_bitta('chapga', q))


def rang(*q):
    _H['rang'] = _rang('rang', q)
    _qosh('p', _H['rang'], _H['qalam'])


def qalinlik(*q):
    n = _bitta('qalinlik', q)
    if not 1 <= n <= 100:
        raise _Buyruq("Qalinlik 1 dan 100 gacha bo'ladi. Masalan: qalinlik(5)")
    _H['qalin'] = n
    _qosh('p', _H['rang'], _H['qalam'])


def kotar(*q):
    if q:
        raise _Buyruq("«kotar» qavsi bo'sh turadi: kotar()")
    _H['qalam'] = False
    _qosh('p', _H['rang'], False)


def tushir(*q):
    if q:
        raise _Buyruq("«tushir» qavsi bo'sh turadi: tushir()")
    _H['qalam'] = True
    _H['shakl'] = [(_H['x'], _H['y'])]
    _qosh('p', _H['rang'], True)


def nuqta(*q): _qosh('d', _H['x'], _H['y'], abs(_bitta('nuqta', q)), _H['rang'])


def doira(*q):
    r = abs(_bitta('doira', q))
    _qosh('c', _H['x'], _H['y'], r, _H['rang'], _H['qalin'])
    _H['shakl'] = (_H['x'], _H['y'], r)


def toldir(*q):
    v, s = _rang('toldir', q), _H['shakl']
    if isinstance(s, list) and len(s) < 3:
        raise _Buyruq("To'ldirish uchun avval shakl chizing, keyin toldir() yozing.")
    _qosh('f', v, [[round(a, 2), round(b, 2)] for a, b in s] if isinstance(s, list) else [round(a, 2) for a in s])
    _H['shakl'] = [(_H['x'], _H['y'])]


def _ikki(nom, q):
    if len(q) != 2 or any(isinstance(v, bool) or not isinstance(v, (int, float)) for v in q):
        raise _Buyruq(f"«{nom}» qavsi ichida vergul bilan ikkita son bo'ladi. Masalan: {_BUYRUQ[nom]}")
    return q


def joyga(*q):
    x, y = _ikki('joyga', q)
    _qosh('m', _H['x'], _H['y'], float(x), float(y))
    _H['x'], _H['y'] = float(x), float(y)
    _H['shakl'] = [(_H['x'], _H['y'])]


def masofa(*q):
    x, y = _ikki('masofa', q)
    return round(_math.hypot(x - _H['x'], y - _H['y']))


def tozala(*q):
    _qosh('x')
    _H['shakl'] = [(_H['x'], _H['y'])]


def _javob_ol(matn, tanlov=None):
    javoblar = globals().get('_stdin', '').splitlines()
    n = _H['javob']
    if n >= len(javoblar):
        raise _Kutish(matn, tanlov)
    _H['javob'] = n + 1
    print(f'{matn} {javoblar[n]}'.strip())
    return javoblar[n]


def input(matn=''): return _javob_ol(str(matn).strip())


def tanla(savol, *tanlov):
    if len(tanlov) < 2:
        raise _Buyruq(f"Kamida ikkita tanlov kerak: {_BUYRUQ['tanla']}")
    return _javob_ol(str(savol), [str(t) for t in tanlov])


def fon(*q): _qosh('b', _rang('fon', q))
def yoz(*q): _qosh('w', _H['x'], _H['y'], str(_bitta('yoz', q, 'matn'))[:60], _H['rang'])


def _oldin(src):
    """Dasturdan oldin: qavssiz yozilgan buyruqni topadi (Python uni jimgina o'tkazib yuboradi)."""
    try:
        daraxt = _ast.parse(src)
    except (SyntaxError, ValueError, RecursionError):
        return
    for n in _ast.walk(daraxt):
        if isinstance(n, _ast.Expr) and isinstance(n.value, _ast.Name) and n.value.id in _BUYRUQ:
            raise _Buyruq(f"Buyruqdan keyin qavs kerak: {_BUYRUQ[n.value.id]}", n.lineno)


def _maslahat(e, src):
    """Bolaga tushunarli maslahat. Bo'sh qaytsa, harness.py dagi umumiy maslahat qoladi."""
    if isinstance(e, _Buyruq):
        return str(e)
    if isinstance(e, NameError):
        yaqin = _dl.get_close_matches(str(e.name).lower(), _BUYRUQ, 1, 0.6)
        return f"«{e.name}» degan nom yo'q. " + (f"Balki {_BUYRUQ[yaqin[0]]} demoqchidirsiz? Kichik harf bilan yozing." if yaqin else "Imlosini tekshiring. Matn bo'lsa, qo'shtirnoq ichiga oling.")
    if isinstance(e, TypeError) and 'not callable' in str(e):
        band = next((k for k in _BUYRUQ if not callable(globals().get(k))), None)
        if band:
            return f"«{band}» — buyruq nomi, siz esa uni quticha qilib qo'ygansiz. O'zgaruvchiga boshqa nom bering."
    if isinstance(e, TypeError) and 'concatenate' in str(e):
        return "Matn bilan son qo'shilmaydi. Sonni matnga aylantiring: str(son)"
    if isinstance(e, ValueError) and 'int()' in str(e):
        return "Bu javob son emas. Raqam bilan yozing, masalan: 50"
    if isinstance(e, IndentationError):
        return "Bu satr ortiqcha ichkariga surilgan." if 'unexpected' in e.msg else "Ikki nuqtadan keyingi satrlar 4 ta bo'sh joy bilan ichkaridan boshlanadi."
    if isinstance(e, SyntaxError):
        if "expected ':'" in e.msg:
            return "Satr oxirida ikki nuqta (:) yetishmayapti."
        if "'=='" in e.msg:
            return "Solishtirish uchun ikkita tenglik yoziladi: =="
        satr = (src.splitlines() + [''])[max(0, min((e.lineno or 1) - 1, len(src.splitlines())))]
        m = _re.match(r"\s*(\w+)\s*[\d\"'-]", satr)
        if m and m[1] in _BUYRUQ:
            return f"Buyruqdan keyin qavs kerak: {_BUYRUQ[m[1]]}"
        if 'never closed' in e.msg:
            return "Ochilgan qavs yopilmagan. Oxiriga ) qo'ying."
        if 'unmatched' in e.msg:
            return "Ortiqcha qavs bor. Ochilgan va yopilgan qavslar soni teng bo'lsin."
        if 'unterminated' in e.msg:
            return "Qo'shtirnoq yopilmagan: matnning ikki tomonida ham \" turadi."
    return ''


# --- Tekshiruv uchun ---

def _chiziqlar(yol, rangli):
    """Ustma-ust va ketma-ket chiziqlar birlashtiriladi: 100 ni 50 + 50 qilib chizsa ham bir xil."""
    guruh = {}
    for v in yol:
        if v[0] != 'l':
            continue
        x1, y1, x2, y2 = v[2:6]
        uz = _math.hypot(x2 - x1, y2 - y1)
        if uz < 0.5:
            continue
        a = round(_math.degrees(_math.atan2(y2 - y1, x2 - x1)) % 180, 0) % 180
        c, s = _math.cos(_math.radians(a)), _math.sin(_math.radians(a))
        d = -s * x1 + c * y1
        k = next((k for k in guruh if k[0] == a and abs(k[1] - d) < 1 and k[2] == (v[6] if rangli else '')), None)
        if k is None:
            k = (a, d, v[6] if rangli else '')
            guruh[k] = []
        guruh[k].append(sorted((c * x1 + s * y1, c * x2 + s * y2)))
    natija = []
    for (a, d, r), oraliq in guruh.items():
        c, s = _math.cos(_math.radians(a)), _math.sin(_math.radians(a))
        oraliq.sort()
        jami = [oraliq[0][:]]
        for p, q in oraliq[1:]:
            if p <= jami[-1][1] + 1:
                jami[-1][1] = max(jami[-1][1], q)
            else:
                jami.append([p, q])
        natija += [((c * p - s * d, s * p + c * d), (c * q - s * d, s * q + c * d), r) for p, q in jami]
    return natija


def _belgilar(yol, rangli):
    b = [((p, q), 'l' + r) for p, q, r in _chiziqlar(yol, rangli)]
    for v in yol:
        if v[0] == 'd':
            b.append((((v[2], v[3]),), f"d{round(v[4])}{v[5] if rangli else ''}"))
        elif v[0] == 'c':
            b.append((((v[2], v[3]),), f"c{round(v[4])}{v[5] if rangli else ''}"))
        elif v[0] == 'f' and rangli:
            n = v[3]
            if isinstance(n[0], list):
                xs, ys = [p[0] for p in n], [p[1] for p in n]
                b.append((((min(xs), min(ys)), (max(xs), max(ys))), 'f' + v[2]))
            else:
                b.append((((n[0] - n[2], n[1] - n[2]), (n[0] + n[2], n[1] + n[2])), 'f' + v[2]))
    return b


def _teng(a, b):
    if len(a) != len(b):
        return False

    def surish(s):
        p = [q for x, _ in s for q in x]
        mx, my = min(q[0] for q in p), min(q[1] for q in p)
        return [([(q[0] - mx, q[1] - my) for q in x], t) for x, t in s]

    b = surish(b)
    for ag in (1, -1):
        for bur in range(4):
            def al(q):
                x, y = q[0] * ag, q[1]
                for _ in range(bur):
                    x, y = -y, x
                return x, y
            # To'ldirilgan yuza ikki burchagi bilan beriladi, aylantirilgach qaytadan tartiblanadi
            c = surish([([al(q) for q in x], t) for x, t in a])
            qoldi = b[:]
            for x, t in c:
                def yaqin(y):
                    if len(x) != len(y[0]) or y[1] != t:
                        return False
                    if t[0] == 'f':
                        k = lambda z: (min(q[0] for q in z), min(q[1] for q in z), max(q[0] for q in z), max(q[1] for q in z))
                        return all(abs(m - n) < 3 for m, n in zip(k(x), k(y[0])))
                    juft = lambda z: all(abs(p[0] - q[0]) < 3 and abs(p[1] - q[1]) < 3 for p, q in zip(x, z))
                    return juft(y[0]) or juft(y[0][::-1])
                i = next((i for i, y in enumerate(qoldi) if yaqin(y)), None)
                if i is None:
                    break
                qoldi.pop(i)
            else:
                return True
    return False


def _yechimni_bajar():
    global _H
    meniki, _H, eski = _H, _yangi(), _sys2.stdout
    ns = {**_BOSH, '_stdin': globals().get('_stdin', '')}
    _sys2.stdout = chiq = _io2.StringIO()
    try:
        exec(compile(_yechim, 'yechim.py', 'exec'), ns)
        return _H['yol'], chiq.getvalue()
    finally:
        _H, _sys2.stdout = meniki, eski


def chiqish_mos():
    """print() bilan chiqqan matn yechimdagidek (bir xil javoblar va tasodif bilan)."""
    _, kerak = _yechimni_bajar()
    toza = lambda s: [' '.join(x.split()).lower() for x in s.splitlines() if x.strip()]
    a, b = toza(_out), toza(kerak)
    for i, x in enumerate(b):
        assert i < len(a), f"Yana shu satr chiqishi kerak edi: «{x}»"
        assert a[i] == x, f"«{x}» chiqishi kerak edi, sizda «{a[i]}»."
    assert len(a) == len(b), f"Ortiqcha satr chiqdi: «{a[len(b)]}»"


def voqealar(tur): return [v for v in _H['yol'] if v[0] == tur]
def yozuvlar(): return [v[4] for v in voqealar('w')]


def sonli(nom):
    """Buyruq qavsiga to'g'ridan-to'g'ri son necha marta yozilgani (quticha o'rniga)."""
    return sum(isinstance(n, _ast.Call) and isinstance(n.func, _ast.Name) and n.func.id == nom and bool(n.args) and isinstance(n.args[0], _ast.Constant) for n in _ast.walk(_ast.parse(_src)))


def takrorlar(): return sum(isinstance(n, (_ast.For, _ast.While)) for n in _ast.walk(_ast.parse(_src)))
def shartlar(): return sum(isinstance(n, _ast.If) for n in _ast.walk(_ast.parse(_src)))
def funksiyalar(): return [n.name for n in _ast.walk(_ast.parse(_src)) if isinstance(n, _ast.FunctionDef)]


def mos(rangli=False):
    """Rasm yechimdagi rasm bilan bir xilmi: joyi va qaysi tomonga burilgani ahamiyatsiz."""
    meniki = _H
    namuna, _ = _yechimni_bajar()
    men = meniki['yol']
    a, b = _belgilar(men, False), _belgilar(namuna, False)
    assert a, "Toshbaqa hali hech narsa chizmadi."
    if not _teng(a, b):
        uz = lambda s: sum(_math.dist(*x) for x, t in s if t == 'l')
        n, m = uz(a), uz(b)
        assert n >= m - 5, "Chiziqlar yetmayapti. Namunaga qarang: qaysi qismi hali chizilmagan?"
        assert n <= m + 5, "Chiziqlar ortiqcha yoki uzunroq. Namunaning o'lchamlariga qarang."
        assert False, "Rasm namunaga o'xshamayapti. Burilishlarni birma-bir tekshiring."
    if rangli:
        assert _teng(_belgilar(men, True), _belgilar(namuna, True)), "Shakl to'g'ri! Endi ranglarini namuna bilan solishtiring."


def ishlatilgan(nom):
    """Dasturda buyruq necha marta yozilgani."""
    return sum(isinstance(n, _ast.Call) and isinstance(n.func, _ast.Name) and n.func.id == nom for n in _ast.walk(_ast.parse(_src)))


_BOSH = {k: v for k, v in globals().items()}
