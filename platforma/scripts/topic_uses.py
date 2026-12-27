"""Dars kodida qaysi mavzular ishlatilganini sanaydi (check-docs.mjs chaqiradi): {slug: {mavzu: soni}}."""
import ast, collections, json, sys, textwrap

MODULES = {'abc': 'klasslar',
 'asyncio': 'asyncio',
 'bisect': 'standart-tuzilmalar',
 'collections': 'standart-tuzilmalar',
 'concurrent': 'parallellik',
 'contextlib': 'kontekst-menejerlari',
 'csv': 'csv',
 'dataclasses': 'klasslar',
 'datetime': 'vaqt',
 'enum': 'standart-tuzilmalar',
 'fastapi': 'fastapi',
 'heapq': 'standart-tuzilmalar',
 'httpx': 'http-api',
 'inspect': 'introspeksiya',
 'itertools': 'standart-tuzilmalar',
 'json': 'serializatsiya',
 'logging': 'xato-qidirish',
 'multiprocessing': 'parallellik',
 'numpy': 'numpy',
 'pandas': 'pandas',
 'pickle': 'serializatsiya',
 'pydantic': 'tiplash',
 'pytest': 'testlash',
 're': 'regex',
 'requests': 'http-api',
 'sqlite3': 'sql',
 'threading': 'parallellik',
 'timeit': 'samaradorlik',
 'typing': 'tiplash',
 'unittest': 'testlash',
 'weakref': 'xotira-modeli',
 'zoneinfo': 'vaqt'}
NODES = {'Assert': 'testlash',
 'AsyncFor': 'asyncio',
 'AsyncFunctionDef': 'asyncio',
 'AsyncWith': 'asyncio',
 'Await': 'asyncio',
 'ClassDef': 'klasslar',
 'Dict': 'lugatlar',
 'DictComp': 'list-comprehension',
 'For': 'sikllar',
 'FunctionDef': 'funksiyalar',
 'GeneratorExp': 'generatorlar',
 'If': 'shartlar',
 'IfExp': 'shartlar',
  'Lambda': 'lambda',
 'List': 'royxatlar',
 'ListComp': 'list-comprehension',
 'Match': 'shartlar',
 'Nonlocal': 'closure',
 'Raise': 'xatolar',
 'Set': 'toplamlar',
 'SetComp': 'list-comprehension',
 'Starred': 'argumentlar',
 'Try': 'xatolar',
 'While': 'sikllar',
 'With': 'kontekst-menejerlari',
 'Yield': 'generatorlar',
 'YieldFrom': 'generatorlar'}
PLAIN = {'property', 'classmethod', 'staticmethod', 'abstractmethod'}


def uses(src):
    found = collections.Counter()
    for n in ast.walk(ast.parse(src)):
        kind = type(n).__name__
        if kind in NODES:
            found[NODES[kind]] += 1
        if kind in ('FunctionDef', 'AsyncFunctionDef'):
            found['argumentlar'] += bool(n.args.vararg or n.args.kwarg)
            for d in map(ast.unparse, n.decorator_list):
                found['dekoratorlar'] += d not in PLAIN and not d.endswith('.setter')
        if kind in ('Import', 'ImportFrom'):
            found['modullar'] += 1
            for name in [n.module] if kind == 'ImportFrom' else [a.name for a in n.names]:
                topic = MODULES.get((name or '').split('.')[0])
                if topic:
                    found[topic] += 1
        found['partial'] += kind == 'Attribute' and n.attr == 'partial' or kind == 'Name' and n.id == 'partial'
    return found


result = {}
for topic in json.load(open(sys.argv[1], encoding='utf-8')):
    total = collections.Counter()
    code = [p['code'] for p in topic['parts'] if p['type'] == 'run'] + [x['code'] for x in topic['local']]
    for e in topic['exercises']:
        code += [e['starter'], e['solution']]
    for src in code:
        try:
            total += uses(textwrap.dedent(src))
        except SyntaxError:
            pass  # ataylab xato misollar
    total.pop(topic['slug'], None)
    result[topic['slug']] = {k: v for k, v in total.items() if v}
print(json.dumps(result))
