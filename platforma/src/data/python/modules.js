// .md modullardan kurs tuzilmasi: sarlavhalar darhol, dars matni lesson.load() chaqirilganda keladi
const num = path => Number(path.match(/m(\d+)\.md/)[1]);

export function lazyModules(prefix, heads, files) {
  return Object.keys(heads).sort((a, b) => num(a) - num(b)).map(path => {
    const id = `${prefix}${num(path)}`;
    const load = async lessonId => {
      const [{ parseModule }, raw] = await Promise.all([import('./parse.js'), files[path]()]);
      return parseModule(id, raw).lessons.find(l => l.id === lessonId);
    };
    return { id, title: heads[path].title, lessons: heads[path].lessons.map(l => ({ ...l, load: () => load(l.id) })) };
  });
}
