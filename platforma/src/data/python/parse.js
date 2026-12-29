// Python kursi modullari .md fayllarda yoziladi. Format:
//   # Modul nomi
//   === id | text|code|quiz | Dars nomi | daqiqa | Dars maqsadi (bolalar kurslarida yozilmaydi)
//   text: faqat markdown matn
//   code: markdown matn, keyin "--- bo'lim" qismlari:
//     task, starter, checks (Python assert), solution, hints ("- " bilan), stdin, so ("id | izoh")
//   quiz: "? savol", keyin "- noto'g'ri" va "* to'g'ri" javoblar, ixtiyoriy "! izoh"
//   match: "chap | o'ng" qatorlari, birinchi qator topshiriq matni
//   story: suhbatli matn (lessons/StoryLesson.jsx), lab: matn, "--- kind" va "--- config" (JSON; lessons/labs)
import SO_TITLES from './so-titles.json';

const rows = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);

function parseQuiz(text) {
  const questions = [];
  for (const line of rows(text)) {
    const value = line.slice(1).trim();
    if (line[0] === '?') { questions.push({ q: value, options: [], answer: -1 }); continue; }
    const q = questions[questions.length - 1];
    if (line[0] === '!') { q.why = value; continue; }
    if (line[0] === '*') q.answer = q.options.length;
    q.options.push(value);
  }
  return { passPercent: 60, questions };
}

function parseCode(text) {
  const [body, ...rest] = text.split(/^--- (?=\w+$)/m);
  const s = {};
  for (const part of rest) {
    const nl = part.indexOf('\n');
    s[part.slice(0, nl).trim()] = part.slice(nl + 1).trim();
  }
  return {
    body: body.trim(),
    task: s.task,
    starter: `${s.starter || ''}\n`,
    checks: s.checks,
    solution: s.solution,
    stdin: s.stdin ?? null,
    hints: rows(s.hints).map(x => x.replace(/^- /, '')),
    so: rows(s.so).map(x => {
      const [id, note] = x.split('|').map(y => y.trim());
      return { id, note, title: SO_TITLES[id] };
    }),
  };
}

function parseMatch(text) {
  const [intro, ...pairs] = rows(text);
  return { intro, pairs: pairs.map(x => { const [left, right] = x.split('|').map(y => y.trim()); return { left, right }; }) };
}

function parseLab(text) {
  const [body, kind, config] = text.split(/^--- (?:kind|config)$/m).map(x => x.trim());
  return { body, kind, config: JSON.parse(config) };
}

// turtle — bolalar Python kursi (lessons/TurtleLesson.jsx): code bilan bir xil, chips — bosib qo'shiladigan buyruqlar
const parseTurtle = text => ({ ...parseCode(text), chips: rows(text.match(/^--- chips\n([\s\S]*?)(?=^--- |$(?![\s\S]))/m)?.[1]) });

const PARSERS = { turtle: parseTurtle, quiz: parseQuiz, match: parseMatch, lab: parseLab, code: parseCode };
const parseText = text => ({ body: text.trim() });

export function parseModule(id, raw) {
  const [head, ...parts] = raw.split(/^=== /m);
  return {
    id,
    title: head.replace(/^#\s*/, '').trim(),
    lessons: parts.map(p => {
      const nl = p.indexOf('\n');
      const [lid, type, title, minutes, goal] = p.slice(0, nl).split('|').map(x => x.trim());
      const text = p.slice(nl + 1);
      return { id: lid, type, title, minutes: Number(minutes), goal, ...(PARSERS[type] || parseText)(text) };
    }),
  };
}
