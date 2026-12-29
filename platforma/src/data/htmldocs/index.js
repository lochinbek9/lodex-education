import { textLoader } from '../../text.js';

// "HTML va CSS" darsligi (/html-css): mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Matn, misol va mashqlar o'zimizniki, atamalar va qoidalar MDN bilan solishtirilgan.
// Har mavzu: [slug, nomi, qisqacha mazmuni, MDN dagi manzili]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Sahifa brauzerga qanday yetib keladi va birinchi sahifani qanday yozish kerak.",
    topics: [
      ['veb-qanday-ishlaydi', 'Veb qanday ishlaydi?', "Brauzer, server, so'rov va javob, HTML, CSS va JavaScript vazifasi", 'Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
      ['birinchi-sahifa', 'Birinchi sahifa', "Teg, element, atribut, ichma-ich joylash, fayl yaratish", 'Learn_web_development/Core/Structuring_content/Basic_HTML_syntax'],
      ['hujjat-tuzilishi', 'Hujjat tuzilishi', "doctype, html, head, body, kodirovka va viewport", 'Learn_web_development/Getting_started/Your_first_website/Creating_the_content'],
      ['dasturchi-asboblari', 'Dasturchi asboblari', "Elements oynasi, DOM va manba kodi farqi, xatoni topish", 'Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools'],
    ],
  },
  {
    id: 'matn', title: 'Matn va havolalar', about: "Matnga tuzilma va ma'no berish, sahifalarni bir-biriga bog'lash.",
    topics: [
      ['sarlavha-paragraf', 'Sarlavha va paragraf', "h1–h6 darajalari, p, br, hr va pre", 'Learn_web_development/Core/Structuring_content/Headings_and_paragraphs'],
      ['royxatlar', "Ro'yxatlar", "ul, ol, dl, ichma-ich ro'yxat, raqamlashni boshqarish", 'Learn_web_development/Core/Structuring_content/Lists'],
      ['havolalar', 'Havolalar', "href, nisbiy va mutlaq yo'l, langar, target, mailto va tel", 'Learn_web_development/Core/Structuring_content/Creating_links'],
      ['matn-manosi', "Matnning ma'nosi", "strong, em, code, time, abbr, iqtibos va b, i farqi", 'Learn_web_development/Core/Structuring_content/Emphasis_and_importance'],
      ['belgilar-va-til', 'Maxsus belgilar va til', "&lt; &amp; &nbsp;, tutuq belgisi, UTF-8, lang", 'Glossary/Character_reference'],
    ],
  },
  {
    id: 'media', title: 'Rasm, media va jadval', about: "Rasm, video va jadvalni to'g'ri, tez va hammaga tushunarli qo'yish.",
    topics: [
      ['rasmlar', 'Rasmlar', "alt matni, o'lcham, format tanlash, loading, figure", 'Learn_web_development/Core/Structuring_content/HTML_images'],
      ['moslashuvchan-rasm', 'Ekranga mos rasm', "srcset, sizes, picture: kichik ekranga kichik fayl", 'Web/HTML/Guides/Responsive_images'],
      ['video-audio', 'Video, audio va iframe', "Boshqaruv, avtomatik ijro, subtitr, boshqa saytni joylash", 'Learn_web_development/Core/Structuring_content/HTML_video_and_audio'],
      ['svg', 'SVG', "Vektor rasm, viewBox, currentColor, ikonka qo'yish yo'llari", 'Learn_web_development/Core/Structuring_content/Including_vector_graphics_in_HTML'],
      ['jadvallar', 'Jadvallar', "thead, tbody, scope, colspan va rowspan, caption", 'Learn_web_development/Core/Structuring_content/HTML_table_basics'],
    ],
  },
  {
    id: 'tuzilma', title: 'Tuzilma va formalar', about: "Sahifa qismlarini nomlash, foydalanuvchidan ma'lumot olish va qidiruvga tayyorlash.",
    topics: [
      ['semantik-teglar', 'Semantik teglar', "header, nav, main, article, section, aside, footer va div", 'Learn_web_development/Core/Structuring_content/Structuring_documents'],
      ['formalar', 'Formalar', "form, label, name, GET va POST, tugma turlari", 'Learn_web_development/Extensions/Forms/Your_first_form'],
      ['maydon-turlari', 'Maydon turlari', "input turlari, select, textarea, datalist, autocomplete", 'Web/HTML/Reference/Elements/input'],
      ['forma-tekshiruvi', 'Forma tekshiruvi', "required, min, pattern, xato matni va server tekshiruvi", 'Learn_web_development/Extensions/Forms/Form_validation'],
      ['qulaylik', 'Hammaga qulay sahifa', "Klaviatura, ekran o'quvchi, ARIA, kontrast", 'Learn_web_development/Core/Accessibility/HTML'],
      ['sahifa-malumoti', "Sahifa haqida ma'lumot", "title, description, Open Graph, favicon, canonical", 'Learn_web_development/Core/Structuring_content/Webpage_metadata'],
    ],
  },
  {
    id: 'css-qoidalar', title: 'CSS qoidalari', about: "Kerakli elementni tanlash va qaysi qoida yutishini oldindan bilish.",
    topics: [
      ['css-ulash', 'CSS ulash va qoida', "Selektor, xossa, qiymat, fayl ulash, xato qator", 'Learn_web_development/Core/Styling_basics/Getting_started'],
      ['selektorlar', 'Selektorlar', "Klass, atribut, avlod, bola va qo'shni element", 'Learn_web_development/Core/Styling_basics/Basic_selectors'],
      ['psevdoklasslar', 'Psevdoklasslar', ":hover, :focus-visible, :nth-child, :not, :is", 'Learn_web_development/Core/Styling_basics/Pseudo_classes_and_elements'],
      ['psevdoelementlar', 'Psevdoelementlar', "::before, ::after, content, ::marker, ::placeholder", 'Web/CSS/Reference/Selectors/Pseudo-elements'],
      ['kaskad', 'Kaskad va ustuvorlik', "Qaysi qoida yutadi, aniqlik hisobi, !important", 'Learn_web_development/Core/Styling_basics/Handling_conflicts'],
      ['meros', 'Meros', "Nima o'tadi, nima o'tmaydi, inherit, initial, unset", 'Web/CSS/Guides/Cascade/Inheritance'],
      ['birliklar', "O'lchov birliklari", "px, rem, em, %, ch, vw, dvh va calc()", 'Learn_web_development/Core/Styling_basics/Values_and_units'],
    ],
  },
  {
    id: 'css-quti', title: 'Quti va bezak', about: "Har element — quti. Uning o'lchami, oralig'i, rangi, shrifti va foni.",
    topics: [
      ['quti-modeli', 'Quti modeli', "content, padding, border, margin va box-sizing", 'Learn_web_development/Core/Styling_basics/Box_model'],
      ['margin-birikishi', 'Margin birikishi', "Nega ikki oraliq bittaga aylanadi va uni qanday boshqarish", 'Web/CSS/Guides/Box_model/Margin_collapsing'],
      ['display', 'display', "block, inline, inline-block, none va visibility", 'Web/CSS/Reference/Properties/display'],
      ['ranglar', 'Ranglar', "hex, rgb, hsl, oklch, shaffoflik va kontrast", 'Web/CSS/Reference/Values/color_value'],
      ['shriftlar', 'Shriftlar', "font-family zaxirasi, @font-face, font-display, qalinlik", 'Learn_web_development/Core/Text_styling/Web_fonts'],
      ['matn-bezagi', 'Matn bezagi', "line-height, qator uzunligi, havola chizig'i, uch nuqta", 'Learn_web_development/Core/Text_styling/Fundamentals'],
      ['fon-gradient', 'Fon va gradient', "background-size, position, bir necha qatlam, gradientlar", 'Web/CSS/Guides/Images/Using_gradients'],
      ['chegara-soya', 'Chegara va soya', "border, border-radius, box-shadow, outline", 'Learn_web_development/Core/Styling_basics/Backgrounds_and_borders'],
    ],
  },
  {
    id: 'css-joylashuv', title: 'Joylashuv asoslari', about: "Brauzer qutilarni qanday teradi va element joyini qanday o'zgartirish mumkin.",
    topics: [
      ['oqim', 'Oddiy oqim', "Blok va qatorlar, kenglik va balandlik, max-width, markazga qo'yish", 'Web/CSS/Guides/Display/Block_and_inline_layout'],
      ['position', 'position', "relative, absolute, fixed, sticky va tayanch element", 'Learn_web_development/Core/CSS_layout/Positioning'],
      ['qatlamlar', 'Qatlamlar', "z-index va u nega ba'zan ishlamaydi", 'Web/CSS/Guides/Positioned_layout/Stacking_context'],
      ['toshib-chiqish', 'Toshib chiqish', "overflow, uzun so'z, sahifaning yonga surilishi", 'Learn_web_development/Core/Styling_basics/Overflow'],
      ['float', 'float', "Matn aylanib o'tadigan rasm va flow-root", 'Learn_web_development/Core/CSS_layout/Floats'],
    ],
  },
  {
    id: 'css-flex', title: 'Flexbox', about: "Elementlarni bir qatorga yoki ustunga terish, bo'sh joyni taqsimlash va tekislash.",
    topics: [
      ['flex-asoslari', 'Flexbox asoslari', "Idish va bolalar, o'qlar, flex-direction, wrap, gap", 'Learn_web_development/Core/CSS_layout/Flexbox'],
      ['flex-olchami', "O'lcham taqsimoti", "flex-grow, flex-shrink, flex-basis va min-width: 0", 'Web/CSS/Guides/Flexible_box_layout/Controlling_flex_item_ratios'],
      ['flex-tekislash', 'Tekislash', "justify-content, align-items, align-self, margin: auto", 'Web/CSS/Guides/Flexible_box_layout/Aligning_items'],
      ['flex-qoliplari', 'Tayyor qoliplar', "Menyu, kartochkalar, media obyekt, yopishqoq footer", 'Web/CSS/Guides/Flexible_box_layout/Use_cases'],
    ],
  },
  {
    id: 'css-grid', title: 'Grid', about: "Qator va ustunli to'r: sahifa skeletidan o'zi moslashadigan kartochkalargacha.",
    topics: [
      ['grid-asoslari', 'Grid asoslari', "Ustun va qatorlar, fr, repeat, minmax, gap", 'Learn_web_development/Core/CSS_layout/Grids'],
      ['grid-joylashtirish', "To'rda joylashtirish", "Chiziqlar, span, o'zi joylashish, ustma-ust qo'yish", 'Web/CSS/Guides/Grid_layout/Line-based_placement'],
      ['grid-maydonlar', 'Nomli maydonlar', "grid-template-areas bilan sahifani chizib yozish", 'Web/CSS/Guides/Grid_layout/Grid_template_areas'],
      ['grid-moslashuvchan', "O'zi moslashadigan to'r", "auto-fit, auto-fill va minmax: @media siz kartochkalar", 'Web/CSS/Guides/Grid_layout/Common_grid_layouts'],
      ['subgrid', 'Subgrid', "Turli kartochkalar ichidagi qismlarni bir chiziqqa tekislash", 'Web/CSS/Guides/Grid_layout/Subgrid'],
    ],
  },
  {
    id: 'css-moslashuv', title: 'Moslashuvchan dizayn', about: "Bitta sahifa telefon, planshet va monitorda birdek qulay bo'lsin.",
    topics: [
      ['viewport', 'Ekran va viewport', "Viewport tegi, CSS pikseli, zich ekran, moslashuv tartibi", 'Learn_web_development/Core/CSS_layout/Responsive_Design'],
      ['media-sorovlar', "Media so'rovlar", "Media query: ekran eni, sichqoncha bormi, chop etish, oraliq yozuvi", 'Web/CSS/Guides/Media_queries/Using'],
      ['mobile-first', 'Avval telefon', "Mobile-first tartib, uzilish nuqtasini (breakpoint) tanlash", 'Learn_web_development/Core/CSS_layout/Media_queries'],
      ['clamp', "clamp() va silliq o'lchamlar", "min, max, clamp, silliq shrift va oraliq", 'Web/CSS/Reference/Values/clamp'],
      ['konteyner-sorovlari', "Konteyner so'rovlari", "Container query: ekranga emas, o'z joyiga moslashadigan element", 'Web/CSS/Guides/Containment/Container_queries'],
    ],
  },
  {
    id: 'css-zamonaviy', title: 'Harakat va yangi imkoniyatlar', about: "O'zgaruvchilar, tungi rejim, animatsiya va katta loyihada tartib.",
    topics: [
      ['ozgaruvchilar', "CSS o'zgaruvchilari", "--nom, var(), zaxira qiymat, dizayn tokenlari", 'Web/CSS/Guides/Cascading_variables/Using_custom_properties'],
      ['tungi-rejim', 'Tungi rejim', "prefers-color-scheme, color-scheme, light-dark(), tugma", 'Web/CSS/Reference/At-rules/@media/prefers-color-scheme'],
      ['transform', 'transform', "Surish, burish, kattalashtirish, 3D va tartib", 'Web/CSS/Guides/Transforms/Using'],
      ['otishlar', "O'tishlar", "transition, tezlik egri chizig'i, nimani harakatlantirish mumkin", 'Web/CSS/Guides/Transitions/Using'],
      ['animatsiya', 'Animatsiya', "@keyframes, takrorlash, fill-mode va kam harakat rejimi", 'Web/CSS/Guides/Animations/Using'],
      ['has-layer', ":has(), @layer va ichma-ich yozish", "Otani tanlash, qatlamli kaskad, zamonaviy yozuv", 'Web/CSS/Reference/Selectors/:has'],
    ],
  },
  {
    id: 'amaliyot', title: 'Ish amaliyoti', about: "Jamoada yoziladigan kod: nomlash, asboblar, tezlik, xato topish va saytni internetga chiqarish.",
    topics: [
      ['bem', 'Klasslarni nomlash: BEM', "Blok, element, modifikator va o'zgartirsa bo'ladigan CSS", 'Learn_web_development/Core/Styling_basics/Organizing'],
      ['sass-tailwind', 'Sass va Tailwind', "Preprotsessor, utilita klasslar, qaysi birini qachon tanlash", 'Learn_web_development/Core/Styling_basics/Organizing'],
      ['sayt-tezligi', 'Sahifa tezligi', "Core Web Vitals (LCP, INP, CLS): rasm, shrift, skript va sakraydigan sahifa", 'Learn_web_development/Extensions/Performance'],
      ['css-xatolari', 'CSS xatosini topish', "CSS debug: belgidan sababga, tekshirish tartibi, tuzoqlar, validator", 'Learn_web_development/Core/Styling_basics/Debugging_CSS'],
      ['brauzer-mosligi', 'Brauzer mosligi', "Baseline, @supports, zaxira qiymat, prefikslar, Safari", 'Learn_web_development/Extensions/Testing'],
      ['github-pages', 'Saytni joylash: GitHub Pages', "Fayl yo'llari, repozitoriy, domen, chiqarishdan oldingi ro'yxat", 'Learn_web_development/Getting_started/Your_first_website/Publishing_your_website'],
    ],
  },
  {
    // exam: bu bo'limning testi butun kurs bo'yicha yakuniy imtihon
    id: 'html-loyihalar', title: 'Yakuniy loyihalar', about: "O'tilganlarni birlashtiradigan to'rtta sahifa va butun kurs bo'yicha imtihon.", exam: true,
    topics: [
      ['loyiha-portfolio', 'Loyiha 1: portfolio', "Oddiy matndan semantik, moslashuvchan shaxsiy sahifagacha", 'Learn_web_development/Core/Structuring_content/Structuring_documents'],
      ['loyiha-mahsulot', 'Loyiha 2: mahsulot sahifasi', "Rasm va ma'lumot yonma-yon, tanlov formasi, xususiyatlar jadvali", 'Learn_web_development/Extensions/Forms/How_to_structure_a_web_form'],
      ['loyiha-blog', 'Loyiha 3: blog maqolasi', "O'qishga qulay tipografika, mundarija, kod bloki, tungi rejim", 'Learn_web_development/Core/Text_styling/Typesetting_a_homepage'],
      ['loyiha-panel', 'Loyiha 4: boshqaruv paneli', "Dashboard: yon menyu, ko'rsatkichlar, keng jadval va holat belgilari", 'Web/CSS/Guides/Grid_layout/Common_grid_layouts'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://developer.mozilla.org/en-US/docs/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
