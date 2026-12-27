// Testda to'g'ri javobni uzunligidan topib bo'lmasligi kerak: u savollarning yarmidan ko'pida eng uzun variant bo'lsa, xato.
// quizzes: [{ id, questions: [{ options, answer }] }]
export function quizBalance(quizzes) {
  return quizzes.flatMap(({ id, questions }) => {
    const n = questions.filter(q => q.options[q.answer].length === Math.max(...q.options.map(o => o.length))).length;
    return n > questions.length / 2 ? [`${id}: ${questions.length} savoldan ${n} tasida to'g'ri javob eng uzuni`] : [];
  });
}
