// Dars formati: markdown matn, keyin mashq qismlari ("--- task", starter, checks, solution, expected, hints, stdin).
// Bitta darsda bir nechta mashq bo'lishi mumkin: har bir "--- task" yangisini boshlaydi.
// Matn ichida ```python run — ishga tushadigan oyna. Qo'shimcha belgilar:
//   error — kod ataylab xato beradi;  stdin=Ali|12 — input() uchun satrlar
const RUN = /^```python run([^\n]*)\n([\s\S]*?)^```$/gm;

function split(body) {
  const out = [];
  let last = 0;
  for (const m of body.matchAll(RUN)) {
    if (body.slice(last, m.index).trim()) out.push({ type: 'md', text: body.slice(last, m.index) });
    const stdin = m[1].match(/stdin=(\S+)/)?.[1];
    out.push({ type: 'run', code: m[2].trimEnd(), error: /\berror\b/.test(m[1]), stdin: stdin ? stdin.split('|').join('\n') : null });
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
      hints: (s.hints || '').split('\n').map(x => x.replace(/^- /, '').trim()).filter(Boolean),
    })),
  };
}

// Darsning "## " sarlavhalari (kod ichidagi # izohlarsiz): AI ustozga qaysi joyi tushunarsizligi shu orqali aytiladi
export const headings = text => [...text.split(/^--- task$/m)[0].replace(/^```[\s\S]*?^```$/gm, '').matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
