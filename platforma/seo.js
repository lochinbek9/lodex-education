import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { lessonMeta } from './lesson-meta.js';

// Google va Telegram botlari JavaScript'ni kutmaydi. Shuning uchun build oxirida har bir ochiq sahifa uchun
// o'z sarlavhasi, tavsifi va rasmi bor HTML yoziladi, shuningdek robots.txt va sitemap.xml yaratiladi.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function seo(root) {
  let outDir;
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      const server = await createServer({ root, configFile: false, plugins: [lessonMeta()], logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
      let brand, site, pages;
      try {
        const { BRAND, SITE_URL } = await server.ssrLoadModule('/src/config.js');
        const { COURSES } = await server.ssrLoadModule('/src/data/courses.js');
        const { SECTIONS } = await server.ssrLoadModule('/src/data/pydocs/index.js');
        const { GUIDES } = await server.ssrLoadModule('/src/data/kids/books.js');
        const { BOOK, PROJECTS } = await server.ssrLoadModule('/src/data/kids/loyihalar/index.js');
        const { MENTOR_GUIDES } = await server.ssrLoadModule('/src/data/mentor/index.js');
        const { default: uz } = await server.ssrLoadModule('/src/i18n/uz.js');
        brand = `${BRAND.name} ${BRAND.suffix}`;
        site = SITE_URL;
        pages = [
          { url: '/', title: `${brand} — ${uz.meta.tagline}` },
          { url: '/kurslar', title: `${uz.titles.courses} — ${brand}`, text: uz.catalog.sub },
          { url: '/biz-haqimizda', title: `${uz.titles.about} — ${brand}` },
          ...COURSES.filter(c => c.status === 'open').map(c => ({ url: `/kurslar/${c.slug}`, title: `${c.title} — ${brand}`, text: c.subtitle })),
          { url: '/bolalar', title: `${uz.tracks.bolalar.title} — ${brand}`, text: uz.kids.intro },
          ...GUIDES.map(g => ({ url: `/bolalar/qollanma/${g}`, title: `${uz.kids.guidesTitle}: ${COURSES.find(c => c.slug === g).title} — ${brand}`, text: uz.kids.guidesText })),
          { url: '/bolalar/loyihalar', title: `${BOOK.title} — ${brand}`, text: uz.projects.intro },
          ...PROJECTS.map(p => ({ url: `/bolalar/loyihalar/${p.slug}`, title: `${p.title} — ${BOOK.title}`, text: p.about })),
          { url: '/mentorlar', title: `${uz.nav.mentors} — ${brand}`, text: uz.mentors.intro },
          ...MENTOR_GUIDES.map(g => ({ url: `/mentorlar/qollanma/${g}`, title: `${uz.kids.guidesTitle}: ${COURSES.find(c => c.slug === g).title} — ${brand}`, text: uz.mentors.guideText })),
          { url: '/python', title: `${uz.docs.title} — ${brand}`, text: uz.docs.intro },
          ...SECTIONS.flatMap(s => [
            ...s.topics.map(x => ({ url: `/python/${x.slug}`, title: `${x.title} — ${uz.docs.title} — ${brand}`, text: `${x.about}. O'zbekcha tushuntirish, brauzerda ishlaydigan misollar va mashqlar.` })),
            { url: `/python/test/${s.id}`, title: `${s.title}: bo'lim testi — ${uz.docs.title} — ${brand}`, text: `"${s.title}" bo'limi bo'yicha savollar, javoblar izohi bilan.` },
          ]),
        ];
      } finally { await server.close(); }

      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const common = base.match(/<meta name="description" content="([^"]*)"/)[1];
      for (const p of pages) {
        const text = p.text ? esc(p.text) : common;
        const head = [
          `<title>${esc(p.title)}</title>`,
          `<meta name="description" content="${text}" />`,
          `<link rel="canonical" href="${site}${p.url}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:site_name" content="${esc(brand)}" />`,
          `<meta property="og:title" content="${esc(p.title)}" />`,
          `<meta property="og:description" content="${text}" />`,
          `<meta property="og:url" content="${site}${p.url}" />`,
          `<meta property="og:image" content="${site}/og.png" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ].join('\n    ');
        const html = base.replace(/\s*<meta name="description"[^>]*>/, '').replace(/<title>[^<]*<\/title>/, () => head);
        const file = path.join(outDir, p.url, 'index.html');
        // Bosh sahifa zaxira sahifa ham bo'ladi (kabinet, darslar, 404): unga canonical yozilmaydi
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, p.url === '/' ? html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '') : html);
      }
      const urls = [...pages.map(p => p.url), '/simulyator/', '/qollanma/'];
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${site}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
    },
  };
}
