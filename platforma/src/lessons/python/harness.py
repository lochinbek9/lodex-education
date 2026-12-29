# Dastur bajaruvchi: o'quvchi kodini ishga tushiradi, natijani yig'adi va topshiriqni tekshiradi.
# Brauzerda Pyodide (pyWorker.js), testlarda oddiy Python (scripts/check-python.py) ishlatadi.
import ast as _ast, importlib as _il, io as _io, json as _json, os as _os, shutil as _sh, sys as _sys, traceback as _tb

_MAX_OUT = 20000

_HINTS = {
    'SyntaxError': "Yozuvda xato: qavs, qo'shtirnoq yoki satr oxiridagi ikki nuqta (:) qolib ketmaganini tekshiring.",
    'IndentationError': "Satr boshidagi bo'sh joylar noto'g'ri. Blok ichidagi satrlar 4 ta bo'sh joy bilan boshlanadi.",
    'TabError': "Tab va bo'sh joy aralashib ketgan. Hamma joyda 4 ta bo'sh joy ishlating.",
    'NameError': "Bunday nom topilmadi: imlosini tekshiring yoki undan oldin qiymat bering.",
    'UnboundLocalError': "Funksiya ichida o'zgaruvchi qiymat olishidan oldin ishlatilgan.",
    'TypeError': "Turlar mos emas: masalan, matn bilan sonni qo'shib bo'lmaydi yoki argumentlar soni noto'g'ri.",
    'ValueError': "Qiymat mos emas: masalan, int('abc') songa aylanmaydi.",
    'IndexError': "Ro'yxatda bunday raqamli element yo'q. Sanash 0 dan boshlanishini unutmang.",
    'KeyError': "Lug'atda bunday kalit yo'q. Avval `in` bilan tekshiring yoki .get() ishlating.",
    'AttributeError': "Bu obyektda bunday xususiyat yoki metod yo'q.",
    'ZeroDivisionError': "Nolga bo'lib bo'lmaydi.",
    'RecursionError': "Funksiya o'zini to'xtamasdan chaqiryapti: to'xtash shartini tekshiring.",
    'FileNotFoundError': "Bunday fayl topilmadi.",
    'ModuleNotFoundError': "Bunday modul yo'q yoki brauzerda mavjud emas.",
    'EOFError': "input() uchun kirish ma'lumoti yetmadi: «Kirish ma'lumotlari» oynasiga yana satr qo'shing.",
}


class _Out(_io.StringIO):
    def write(self, s):
        if self.tell() < _MAX_OUT:
            super().write(s)
        return len(s)


def _explain(e):
    name = type(e).__name__
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno
        msg = e.msg
    else:
        for f in _tb.extract_tb(e.__traceback__):
            if f.filename == 'dastur.py':
                line = f.lineno
        msg = str(e)
    hint = next((_HINTS[c.__name__] for c in type(e).__mro__ if c.__name__ in _HINTS), '')
    return {'name': name, 'msg': msg, 'line': line, 'hint': hint}


# Bitta Python barcha oynalarga xizmat qiladi. Har dasturdan keyin uning izi o'chiriladi:
# yaratgan fayllari, modullarga kiritgan o'zgarishlari (math.pi = 3), muhit va jurnal sozlamalari.
_KEEP = ('sys', '__main__', 'js', 'pyodide', '_pyodide')
_NO_PRELOAD = {'this', 'antigravity', 'turtle', 'tkinter', 'idlelib'}


def _preload(src):
    # Kerakli modullar oldindan yuklanadi, shunda ularning asl holatini eslab qolish mumkin
    try:
        tree = _ast.parse(src)
    except (SyntaxError, ValueError, RecursionError):
        return
    for n in _ast.walk(tree):
        names = [a.name for a in n.names] if isinstance(n, _ast.Import) else [n.module] if isinstance(n, _ast.ImportFrom) and n.module and not n.level else []
        for name in names:
            top = name.split('.')[0]
            if (top in _sys.stdlib_module_names and top not in _NO_PRELOAD) or top in ('numpy', 'pandas', 'sklearn'):
                try:
                    _il.import_module(name)
                except Exception:
                    pass


def _files(root):
    return {_os.path.join(d, x) for d, dirs, files in _os.walk(root) for x in dirs + files}


def _snapshot():
    cwd = _os.getcwd()
    mods = {k: (m, dict(vars(m))) for k, m in list(_sys.modules.items())
            if k.split('.')[0] not in _KEEP and hasattr(m, '__dict__')}
    return cwd, _files(cwd), mods, _sys.path[:], _sys.getrecursionlimit(), dict(_os.environ)


def _restore(snap):
    cwd, files, mods, path, limit, env = snap
    for m, old in mods.values():
        now = vars(m)
        for k in [k for k in now if k not in old]:
            # Quyi modul (concurrent.futures) keyin import qilingan bo'lsa, u joyida qoladi
            if not isinstance(now[k], type(_sys)):
                del now[k]
        for k, v in old.items():
            if k not in now or now[k] is not v:
                now[k] = v
    for k, m in list(_sys.modules.items()):
        if k not in mods and (getattr(m, '__file__', None) or '').startswith(cwd + _os.sep):
            del _sys.modules[k]
    _sys.modules.pop('this', None)   # faqat birinchi importda matn chiqaradi
    _sys.path[:] = path
    _sys.setrecursionlimit(limit)
    if dict(_os.environ) != env:
        _os.environ.clear()
        _os.environ.update(env)
    log = _sys.modules.get('logging')
    if log:
        log.root.handlers.clear()
        log.root.setLevel(log.WARNING)
        log.root.manager.loggerDict.clear()
        log.disable(log.NOTSET)
    dec = _sys.modules.get('decimal')
    if dec:
        dec.setcontext(dec.Context())
    _os.chdir(cwd)
    for p in sorted(_files(cwd) - files):
        if _os.path.isdir(p) and not _os.path.islink(p):
            _sh.rmtree(p, ignore_errors=True)
        elif _os.path.lexists(p):
            _os.remove(p)
    _il.invalidate_caches()


# prelude — o'quvchi kodidan oldin shu nomlar fazosida bajariladigan kod (lessons/turtle/toshbaqa.py)
def run_code(src, checks='', stdin='', prelude=''):
    _preload(src)
    snap = _snapshot()
    try:
        return _run(src, checks, stdin, prelude)
    finally:
        _restore(snap)


def _run(src, checks, stdin, prelude):
    """Natija: {out, error, passed, message}. passed=None — tekshiruv bo'lmagan."""
    out = _Out()
    lines = iter(stdin.splitlines())

    def _input(prompt=''):
        try:
            v = next(lines)
        except StopIteration:
            raise EOFError("kirish ma'lumoti tugadi") from None
        print(f'{prompt}{v}')
        return v

    ns = {'__name__': '__main__', 'input': _input}
    old = _sys.stdout, _sys.stderr
    _sys.stdout = _sys.stderr = out
    res = {'out': '', 'error': None, 'passed': None, 'message': ''}
    try:
        if prelude:
            ns['_stdin'] = stdin
            exec(compile(prelude, 'toshbaqa.py', 'exec'), ns)
        oldin, maslahat = ns.get('_oldin'), ns.get('_maslahat')
        try:
            if oldin:
                oldin(src)
            exec(compile(src, 'dastur.py', 'exec'), ns)
        except SystemExit:
            pass
        except BaseException as e:
            sorov = getattr(e, 'sorov', None)
            if sorov:   # dastur javob kutyapti (toshbaqa.py)
                res['sorov'] = _json.dumps(sorov)
            else:
                res['error'] = _explain(e)
            if maslahat and not sorov:
                res['error']['hint'] = maslahat(e, src) or res['error']['hint']
                res['error']['line'] = res['error']['line'] or getattr(e, 'satr', None)
        if prelude:
            res['yol'] = _json.dumps(ns['_H']['yol'])
        res['out'] = out.getvalue()
        if checks and res.get('sorov'):
            res['passed'], res['message'] = False, "Dastur kerakligidan ko'proq savol berdi. Savollar sonini va to'xtash shartini tekshiring."
        elif checks and not res['error']:
            ns['_out'], ns['_src'] = res['out'], src
            try:
                exec(compile(checks, 'tekshiruv.py', 'exec'), ns)
                res['passed'] = True
            except AssertionError as e:
                res['passed'], res['message'] = False, str(e) or "Natija kutilganidek emas."
            except NameError as e:
                res['passed'], res['message'] = False, f"«{e.name}» nomli o'zgaruvchi yoki funksiya topilmadi."
            except BaseException as e:
                res['passed'], res['message'] = False, f"Tekshirishda xato chiqdi: {type(e).__name__}: {e}"
    finally:
        _sys.stdout, _sys.stderr = old
    return res
