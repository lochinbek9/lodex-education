import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

// Sayt qidiruvi ro'yxati (/search.json): kurslar, darslar, darslik mavzulari va bo'limlari, qo'llanmalar, loyihalar, kitoblar.
// Yangi dars yoki mavzu qo'shilsa, ro'yxatga o'zi tushadi. Yozuv maydonlari:
//   u — manzil, k — turi (i18n search.kinds), t — sarlavha, c — qayerdan (kurs, bo'lim), tr/cr — ruschasi,
//   a — qisqa tavsif, h — matndagi "## " sarlavhalar, ha — ularning langari (#b1), w — matndagi muhim so'zlar, m/l — kurs va dars id
const clean = s => String(s).replace(/`|\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<\/?[a-z][^>]*>/g, x => (/^<\/?(b|i|em|strong|code|br)\b/.test(x) ? '' : x)).trim();

// Matndagi qalin yozilgan so'zlar va kod parchalari: "lambda", "append()", "shaxsiy ma'lumot"
function terms(text) {
  const out = new Set(), plain = text.replace(/^```[\s\S]*?^```$/gm, '');
  for (const [, a, b] of plain.matchAll(/\*\*([^*\n]{2,40})\*\*|`([^`\n]{1,30})`/g)) out.add(clean(a || b).replace(/[.:,;]$/, ''));
  return [...out].filter(Boolean).join('|');
}

function classBook(dir) {
  const window = {}, box = vm.createContext({ window });
  for (const [, file] of fs.readFileSync(path.join(dir, 'index.html'), 'utf8').matchAll(/src="(data\/[^"]+\.js)"/g)) vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), box);
  return window.QOLLANMA;
}

// load — Vite'ning ssrLoadModule funksiyasi
export async function buildSearchIndex(root, load) {
  const [{ COURSES, localizeCourse }, py, html, js, sql, git, { GUIDES, BOOKS, loadGuide }, projects, mentor, { headings }, { LINKS }, { default: uz }, { default: ru }] = await Promise.all(
    ['data/courses.js', 'data/pydocs/index.js', 'data/htmldocs/index.js', 'data/jsdocs/index.js', 'data/sqldocs/index.js', 'data/gitdocs/index.js', 'data/kids/books.js', 'data/kids/loyihalar/index.js', 'data/mentor/index.js', 'data/pydocs/parse.js', 'config.js', 'i18n/uz.js', 'i18n/ru.js'].map(f => load(`/src/${f}`)));
  const out = [];
  const add = e => {
    for (const [k, v] of Object.entries(e)) if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete e[k];
    if (e.tr === e.t) delete e.tr;
    if (e.cr === e.c) delete e.cr;
    out.push(e);
  };
  const page = (u, get, about) => add({ u, k: 'page', t: get(uz), tr: get(ru), a: about?.(uz) });

  page('/kurslar', x => x.titles.courses, x => x.catalog.sub);
  page('/qayerdan-boshlayman', x => x.path.title, x => x.path.intro);
  page(LINKS.simulator, x => x.footer.simulator);
  page('/mentorlar', x => x.nav.mentors, x => x.mentors.intro);
  page('/bolalar', x => x.tracks.bolalar.title, x => x.kids.intro);
  page('/biz-haqimizda', x => x.titles.about);
  page('/biz-haqimizda#maxfiylik', x => x.about.privacyTitle);
  page('/kabinet', x => x.nav.cabinet);
  page('/python/sertifikat', x => `${x.docs.title}: ${x.cert.title}`);

  for (const c of COURSES.filter(x => x.status === 'open')) {
    const r = localizeCourse(c, 'ru');
    add({ u: `/kurslar/${c.slug}`, k: 'course', t: c.title, tr: r.title, a: c.subtitle, w: (c.outcomes || []).join('|') });
    for (const [mi, m] of c.modules.entries()) for (const [li, l] of m.lessons.entries()) {
      // Test savollari ro'yxatga kirmaydi: qidiruv javobni ko'rsatib qo'ymasin
      const full = l.type === 'quiz' ? {} : l.load ? await l.load() : l;
      const text = [full.body, full.task, full.intro].filter(x => typeof x === 'string').join('\n');
      add({ u: `/kurslar/${c.slug}/dars/${l.id}`, k: 'lesson', t: clean(l.title), tr: clean(r.modules[mi].lessons[li].title), c: `${c.title} · ${m.title}`, cr: `${r.title} · ${r.modules[mi].title}`,
        a: full.goal && clean(full.goal), h: headings(text).map(clean), w: terms(text), m: c.slug, l: l.id });
    }
  }

  for (const [base, book, ns] of [['/python', py, 'docs'], ['/html-css', html, 'htmldocs'], ['/javascript', js, 'jsdocs'], ['/sql', sql, 'sqldocs'], ['/git', git, 'gitdocs']]) {
    add({ u: base, k: 'course', t: uz[ns].title, tr: ru[ns].title, a: uz[ns].intro });
    for (const s of book.SECTIONS) {
      for (const x of s.topics) {
        const text = (await book.loadTopic(x.slug)).split(/^--- task$/m)[0], h = headings(text).map(clean);
        add({ u: `${base}/${x.slug}`, k: 'topic', t: clean(x.title), c: `${uz[ns].title} · ${s.title}`, cr: `${ru[ns].title} · ${s.title}`, a: clean(x.about), h, ha: h.length ? 'b' : null, w: terms(text) });
      }
      add({ u: `${base}/test/${s.id}`, k: 'quiz', t: s.exam ? uz.docs.quiz.exam : `${s.title}: test`, tr: s.exam ? ru.docs.quiz.exam : `${s.title}: тест`, c: uz[ns].title, cr: ru[ns].title });
    }
  }

  add({ u: '/bolalar/loyihalar', k: 'page', t: projects.BOOK.title, a: uz.projects.intro });
  for (const p of projects.PROJECTS) {
    const text = await projects.loadProject(p.slug);
    add({ u: `/bolalar/loyihalar/${p.slug}`, k: 'project', t: p.title, c: projects.BOOK.title, a: p.about, h: headings(text).map(clean), w: terms(text) });
  }
  for (const b of BOOKS) add({ u: `/kitoblar/${b.file}.pdf`, k: 'book', t: uz.kids[b.kind](b), tr: ru.kids[b.kind](b), c: `PDF · ${uz.search.kinds.book}`, cr: `PDF · ${ru.search.kinds.book}` });

  const guide = async (u, slug, get) => {
    const c = COURSES.find(x => x.slug === slug), text = await get(slug), h = headings(text).map(clean);
    add({ u, k: 'guide', t: `${uz.kids.guidesTitle}: ${c?.title || uz.docs.title}`, tr: `${ru.kids.guidesTitle}: ${c ? localizeCourse(c, 'ru').title : ru.docs.title}`, h, ha: 'm', w: terms(text) });
  };
  for (const g of GUIDES) await guide(`/bolalar/qollanma/${g}`, g, loadGuide);
  for (const g of mentor.MENTOR_GUIDES) await guide(`/mentorlar/qollanma/${g}`, g, mentor.loadMentorGuide);

  // Sinf bo'yicha robototexnika darslari alohida ilovada (/qollanma/)
  const Q = classBook(path.resolve(root, '../qollanma')), name = uz.kids.guidesTitle;
  add({ u: LINKS.mentorGuide, k: 'guide', t: `${name}: robototexnika, 1–8-sinf`, tr: `${ru.kids.guidesTitle}: робототехника, 1–8 классы` });
  for (const ref of ['wedo', 'tudao', 'ev3']) add({ u: `${LINKS.mentorGuide}#/${ref}`, k: 'guide', t: clean(Q[ref].title), a: clean(Q[ref].intro), h: Q[ref].tabs.map(x => x.title) });
  for (const [n, g] of Object.entries(Q.grades)) {
    add({ u: `${LINKS.mentorGuide}#/${n}`, k: 'guide', t: clean(g.title), a: clean(g.desc) });
    for (const l of g.lessons) add({ u: `${LINKS.mentorGuide}#/${n}/${l.n}`, k: 'plan', t: clean(l.t), c: `${n}-sinf · ${l.n}-dars`, cr: `${n} класс · урок ${l.n}`, a: clean(l.goal) });
  }
  return out;
}

// Ishlab chiqishda ro'yxat so'ralganda yig'iladi. Saytda uni seo.js build oxirida faylga yozadi
export function searchDev(root) {
  return {
    name: 'search-dev',
    configureServer(server) {
      server.middlewares.use('/search.json', async (req, res) => {
        try {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(await buildSearchIndex(root, f => server.ssrLoadModule(f))));
        } catch (e) { res.statusCode = 500; res.end(); server.config.logger.error(`/search.json: ${e.stack}`); }
      });
    },
  };
}
