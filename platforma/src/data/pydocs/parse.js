// Dars formati: markdown matn, keyin mashq qismlari ("--- task", starter, checks, solution, expected, hints, stdin).
// Bitta darsda bir nechta mashq bo'lishi mumkin: har bir "--- task" yangisini boshlaydi.
// Matn ichida ```python run (JavaScript darslikda ```js run, ```js page, ```html run, SQL kursida ```sql run, Git kursida ```git run) — ishga tushadigan oyna. Qo'shimcha belgilar:
//   clean — Git hali sozlanmagan kompyuter;  error — kod ataylab xato beradi;  bad — HTML ataylab noto'g'ri yozilgan (test:html qoidalarni tekshirmaydi);  stdin=Ali|12 — input() uchun satrlar;  height=200 — sahifa oynasining balandligi;  en — oyna enini o'zgartirib ko'rish mumkin (moslashuvchan dizayn)
const RUN = /^```(python run|js run|js page|html run|sql run|git run)([^\n]*)\n([\s\S]*?)^```$/gm;

function split(body) {
  const out = [];
  let last = 0;
  for (const m of body.matchAll(RUN)) {
    if (body.slice(last, m.index).trim()) out.push({ type: 'md', text: body.slice(last, m.index) });
    const [lang, how] = m[1].split(' '), stdin = m[2].match(/stdin=(\S+)/)?.[1];
    out.push({ type: 'run', lang, code: m[3].trimEnd(), error: /\berror\b/.test(m[2]), bad: /\bbad\b/.test(m[2]), clean: /\bclean\b/.test(m[2]), stdin: stdin ? stdin.split('|').join('\n') : null,
      ...(how === 'page' || lang === 'html' ? { page: true, height: Number(m[2].match(/height=(\d+)/)?.[1] || (lang === 'html' ? 140 : 0)), sized: /\ben\b/.test(m[2]) } : null) });
    last = m.index + m[0].length;
  }
  if (body.slice(last).trim()) out.push({ type: 'md', text: body.slice(last) });
  return out;
}

// Brauzerda ishlamaydigan misollar (server, oqimlar, pytest): sahifada oddiy kod, test:docs ularni kompyuterda ishga tushiradi
const LOCAL = /^```python (local|pytest)\n([\s\S]*?)^```$/gm;

export function parseTopic(raw) {
  const [body, ...rest] = raw.split(/^--- (?=\w+$)/m);
  const exercises = [];
  for (const part of rest) {
    const nl = part.indexOf('\n');
    const name = part.slice(0, nl).trim();
    if (name === 'task') exercises.push({});
    // Boshidagi bo'sh joylar saqlanadi: jadval ko'rinishidagi natijada ular muhim
    exercises.at(-1)[name] = part.slice(nl + 1).replace(/^\n+/, '').trimEnd();
  }
  return {
    parts: split(body.replace(LOCAL, '```python\n$2```')),
    local: [...body.matchAll(LOCAL)].map(m => ({ kind: m[1], code: m[2] })),
    exercises: exercises.map(s => ({
      ...s,
      starter: s.starter || '',
      expected: s.expected || '',
      stdin: s.stdin ?? null,
      // "--- page" (ichida height=200): mashq kodi HTML sahifa, tekshiruv uning ichida o'tadi
      page: s.page == null ? null : { height: Number(s.page.match(/height=(\d+)/)?.[1] || 160), sized: /\ben\b/.test(s.page) },
      hints: (s.hints || '').split('\n').map(x => x.replace(/^- /, '').trim()).filter(Boolean),
    })),
  };
}

// Darsning "## " sarlavhalari (kod ichidagi # izohlarsiz): AI ustozga qaysi joyi tushunarsizligi shu orqali aytiladi
export const headings = text => [...text.split(/^--- task$/m)[0].replace(/^```[\s\S]*?^```$/gm, '').matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
