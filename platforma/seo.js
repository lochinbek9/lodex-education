import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { lessonMeta } from './lesson-meta.js';
import { buildSearchIndex } from './search-index.js';

// Telegram va ko'p qidiruv botlari JavaScript'ni kutmaydi. Shuning uchun build oxirida har bir ochiq sahifa uchun
// o'z sarlavhasi, tavsifi va to'liq matni bor HTML yoziladi (src/prerender.jsx), shuningdek:
//   app.html — kirish, kabinet va darslar uchun bo'sh qobiq (vercel.json), 404.html — mavjud bo'lmagan manzil,
//   robots.txt, sitemap.xml va qidiruv ro'yxati search.json (search-index.js).
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function seo(root) {
  let outDir;
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      const server = await createServer({ root, configFile: false, plugins: [lessonMeta()], logLevel: 'error', appType: 'custom', esbuild: { jsx: 'automatic' }, resolve: { alias: { 'react-router-dom': 'react-router' } }, server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
      let brand, site, pages, founder, verify, bodies, missing, search;
      try {
        const { BRAND, SITE_URL, FOUNDER, GOOGLE_VERIFY } = await server.ssrLoadModule('/src/config.js');
        const { COURSES } = await server.ssrLoadModule('/src/data/courses.js');
        const { SECTIONS: PY } = await server.ssrLoadModule('/src/data/pydocs/index.js');
        const { SECTIONS: JS } = await server.ssrLoadModule('/src/data/jsdocs/index.js');
        const { SECTIONS: HTML } = await server.ssrLoadModule('/src/data/htmldocs/index.js');
        const { SECTIONS: SQL } = await server.ssrLoadModule('/src/data/sqldocs/index.js');
        const { SECTIONS: GIT } = await server.ssrLoadModule('/src/data/gitdocs/index.js');
        const { GUIDES } = await server.ssrLoadModule('/src/data/kids/books.js');
        const { BOOK, PROJECTS } = await server.ssrLoadModule('/src/data/kids/loyihalar/index.js');
        const { MENTOR_GUIDES } = await server.ssrLoadModule('/src/data/mentor/index.js');
        const { default: uz } = await server.ssrLoadModule('/src/i18n/uz.js');
        const mentorTitle = g => (g === 'python' ? uz.docs.title : COURSES.find(c => c.slug === g).title);
        brand = `${BRAND.name} ${BRAND.suffix}`;
        site = SITE_URL;
        founder = FOUNDER;
        verify = GOOGLE_VERIFY;
        pages = [
          { url: '/', title: `${brand} — ${uz.meta.tagline}` },
          { url: '/kurslar', title: `${uz.titles.courses} — ${brand}`, text: uz.catalog.sub },
          { url: '/qayerdan-boshlayman', title: `${uz.path.title} — ${brand}`, text: uz.path.intro },
          { url: '/biz-haqimizda', title: `${uz.titles.about} — ${brand}`, text: `${brand} haqida. ${uz.about.founderRole}: ${FOUNDER.name}. ${uz.about.founderJob}.` },
          ...COURSES.filter(c => c.status === 'open').map(c => ({ url: `/kurslar/${c.slug}`, title: `${c.title} — ${brand}`, text: c.subtitle, course: c.title })),
          { url: '/bolalar', title: `${uz.tracks.bolalar.title} — ${brand}`, text: uz.kids.intro },
          ...GUIDES.map(g => ({ url: `/bolalar/qollanma/${g}`, title: `${uz.kids.guidesTitle}: ${COURSES.find(c => c.slug === g).title} — ${brand}`, text: `${COURSES.find(c => c.slug === g).title}. ${uz.kids.guidesText}` })),
          { url: '/bolalar/loyihalar', title: `${BOOK.title} — ${brand}`, text: uz.projects.intro },
          ...PROJECTS.map(p => ({ url: `/bolalar/loyihalar/${p.slug}`, title: `${p.title} — ${BOOK.title}`, text: p.about })),
          { url: '/mentorlar', title: `${uz.nav.mentors} — ${brand}`, text: uz.mentors.intro },
          ...MENTOR_GUIDES.map(g => ({ url: `/mentorlar/qollanma/${g}`, title: `${uz.kids.guidesTitle}: ${mentorTitle(g)} — ${brand}`, text: `${mentorTitle(g)}. ${uz.mentors.guideText}` })),
          ...[['/python', uz.docs, PY], ['/html-css', uz.htmldocs, HTML], ['/javascript', uz.jsdocs, JS], ['/sql', uz.sqldocs, SQL], ['/git', uz.gitdocs, GIT]].flatMap(([base, book, sections]) => [
            { url: base, title: `${book.title} — ${brand}`, text: book.intro },
            ...sections.flatMap(s => [
              ...s.topics.map(x => ({ url: `${base}/${x.slug}`, title: `${x.title} — ${book.title} — ${brand}`, text: `${x.about}. O'zbekcha tushuntirish, brauzerda ishlaydigan misollar va mashqlar.` })),
              { url: `${base}/test/${s.id}`, title: `${s.exam ? uz.docs.quiz.exam : `${s.title}: bo'lim testi`} — ${book.title} — ${brand}`, text: `${s.exam ? "Butun kurs" : `"${s.title}" bo'limi`} bo'yicha savollar, javoblar izohi bilan.` },
            ]),
          ]),
        ];
        const { render } = await server.ssrLoadModule('/src/prerender.jsx');
        bodies = new Map();
        for (const p of pages) bodies.set(p.url, await render(p.url));
        search = await buildSearchIndex(root, f => server.ssrLoadModule(f));
        missing = { title: `${uz.titles.notFound} — ${brand}`, body: await render('/404') };
      } finally { await server.close(); }

      fs.writeFileSync(path.join(outDir, 'search.json'), JSON.stringify(search));
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      // Matnda $ belgilari bor: almashtirish faqat funksiya orqali
      const fill = (html, body) => {
        if (!html.includes('<div id="root"></div>')) throw new Error('seo: index.html da bo\'sh #root topilmadi');
        return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
      };
      const noindex = '<meta name="robots" content="noindex" />';
      const org = { '@type': 'EducationalOrganization', '@id': `${site}/#org`, name: brand, url: `${site}/`, logo: `${site}/og.png`, founder: { '@id': `${site}/#asoschi` } };
      const person = { '@type': 'Person', '@id': `${site}/#asoschi`, name: founder.name, image: site + founder.photo, url: `${site}/biz-haqimizda` };
      const byUrl = new Map(pages.map(p => [p.url, p]));
      const schema = p => {
        if (p.url === '/') return [{ '@type': 'WebSite', name: brand, url: `${site}/`, inLanguage: 'uz', publisher: { '@id': org['@id'] } }, org, person];
        if (p.url === '/biz-haqimizda') return [{ '@type': 'AboutPage', name: p.title, url: site + p.url, inLanguage: 'uz', mainEntity: { '@id': org['@id'] } }, org, person];
        // Yo'l: bosh sahifa va sitemap'da bor yuqori bo'limlar
        const parts = p.url.slice(1).split('/');
        const path = parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`).filter(u => byUrl.has(u));
        const crumbs = [['/', brand], ...path.map(u => [u, byUrl.get(u).title.split(' — ')[0]])];
        const out = [{ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([u, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + u })) }];
        if (p.course) out.push({ '@type': 'Course', name: p.course, description: p.text, url: site + p.url, inLanguage: 'uz', provider: { '@type': 'EducationalOrganization', name: brand, url: `${site}/` } });
        return out;
      };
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
          ...(p.url === '/' && verify ? [`<meta name="google-site-verification" content="${esc(verify)}" />`] : []),
          `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema(p) }).replace(/</g, '\\u003c')}</script>`,
        ].join('\n    ');
        const html = base.replace(/\s*<meta name="description"[^>]*>/, '').replace(/<title>[^<]*<\/title>/, () => head);
        const file = path.join(outDir, p.url, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, fill(html, bodies.get(p.url)));
      }
      fs.writeFileSync(path.join(outDir, 'app.html'), base.replace('</title>', () => `</title>\n    ${noindex}`));
      fs.writeFileSync(path.join(outDir, '404.html'), fill(base.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(missing.title)}</title>\n    ${noindex}`), missing.body));
      const urls = [...pages.map(p => p.url), '/simulyator/', '/qollanma/'];
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${site}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
    },
  };
}
