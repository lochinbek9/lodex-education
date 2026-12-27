# Dastur bajaruvchi: o'quvchi kodini ishga tushiradi, natijani yig'adi va topshiriqni tekshiradi.
# Brauzerda Pyodide (pyWorker.js), testlarda oddiy Python (scripts/check-python.py) ishlatadi.
import io as _io, sys as _sys, traceback as _tb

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


def run_code(src, checks='', stdin=''):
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
        try:
            exec(compile(src, 'dastur.py', 'exec'), ns)
        except SystemExit:
            pass
        except BaseException as e:
            res['error'] = _explain(e)
        res['out'] = out.getvalue()
        if checks and not res['error']:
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
