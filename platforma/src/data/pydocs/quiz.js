// Bo'lim testi formati (quiz/<bo'lim>.md): "## mavzu-slug", savol matni, "+ " to'g'ri javob, "- " noto'g'rilari, "> " izoh.
// ```python (yoki ```js) kodi test:docs (test:jsdocs) da ishga tushiriladi va to'g'ri javob bilan solishtiriladi; ```python nocheck — tekshirilmaydi.
export function parseQuiz(raw) {
  return raw.split(/^## (?=[\w-]+$)/m).slice(1).map(block => {
    const nl = block.indexOf('\n');
    const lines = block.slice(nl + 1).split('\n');
    const from = lines.lastIndexOf('```') + 1;             // koddagi "- " bilan boshlangan satr variant emas
    const at = lines.findIndex((l, i) => i >= from && /^[+-] /.test(l));
    const rest = lines.slice(at);
    const pick = mark => rest.filter(l => l.startsWith(mark)).map(l => l.slice(2).trim());
    const question = lines.slice(0, at).join('\n').trim();
    return {
      slug: block.slice(0, nl).trim(),
      question: question.replace(/```(python|js) nocheck/, '```$1'),
      code: question.match(/^```(?:python|js)\n([\s\S]*?)^```$/m)?.[1] ?? null,   // nocheck bo'lsa null
      correct: pick('+ '),
      wrong: pick('- '),
      why: pick('> ').join(' '),
    };
  });
}
