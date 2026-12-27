// Dars formati: markdown matn, keyin mashq qismlari ("--- task", starter, checks, solution, expected, hints, stdin).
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

export function parseTopic(raw) {
  const [body, ...rest] = raw.split(/^--- (?=\w+$)/m);
  const s = {};
  for (const part of rest) {
    const nl = part.indexOf('\n');
    // Boshidagi bo'sh joylar saqlanadi: jadval ko'rinishidagi natijada ular muhim
    s[part.slice(0, nl).trim()] = part.slice(nl + 1).replace(/^\n+/, '').trimEnd();
  }
  return {
    parts: split(body),
    task: s.task,
    starter: s.starter || '',
    checks: s.checks,
    solution: s.solution,
    expected: s.expected || '',
    stdin: s.stdin ?? null,
    hints: (s.hints || '').split('\n').map(x => x.replace(/^- /, '').trim()).filter(Boolean),
  };
}
