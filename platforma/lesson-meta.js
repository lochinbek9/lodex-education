import fs from 'node:fs';

// Kurs sahifalari, progress va qidiruv uchun darsning faqat sarlavhasi kerak. `mN.md?meta` shu ro'yxatni beradi,
// dars matni esa `?raw` orqali alohida bo'lakda, dars ochilganda yuklanadi.
export function lessonMeta() {
  return {
    name: 'lesson-meta',
    enforce: 'pre',
    load(id) {
      const [file, query] = id.split('?');
      if (query !== 'meta' || !file.endsWith('.md')) return null;
      this.addWatchFile(file);
      const [head, ...parts] = fs.readFileSync(file, 'utf8').split(/^=== /m);
      const lessons = parts.map(p => {
        const [lid, type, title, minutes] = p.slice(0, p.indexOf('\n')).split('|').map(x => x.trim());
        return { id: lid, type, title, minutes: Number(minutes) };
      });
      return `export default ${JSON.stringify({ title: head.replace(/^#\s*/, '').trim(), lessons })}`;
    },
  };
}
