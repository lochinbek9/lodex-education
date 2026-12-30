import { textLoader } from '../../text.js';

// "Git va GitHub" kursi (/git): mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Matn, misol va mashqlar o'zimizniki. Har misol haqiqiy Git'da ham bajarilib, natijasi solishtiriladi (test:git).
// Har mavzu: [slug, nomi, qisqacha mazmuni, git-scm.com dagi yo'li yoki to'liq manzil]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Git nimaga kerak, u qanday o'rnatiladi va birinchi loyiha tarixi qanday boshlanadi.",
    topics: [
      ['git-nima', 'Git nima va nega kerak?', "Versiyalar tarixi, commit, Git va GitHub farqi, qayerda ishlatiladi", 'book/en/v2/Getting-Started-What-is-Git%3F'],
      ['ornatish', "O'rnatish va sozlash", "Windows, macOS, Linux, ism va email, asosiy branch nomi, muharrir", 'book/en/v2/Getting-Started-First-Time-Git-Setup'],
      ['terminal', 'Terminal asoslari', "Papkalar bo'ylab yurish, fayl yaratish, ko'chirish va o'chirish, yo'llar", 'book/en/v2/Getting-Started-The-Command-Line'],
      ['birinchi-repozitoriy', 'Birinchi repozitoriy', "git init, git add, git commit, .git papkasi, ko'p uchraydigan boshlang'ich xatolar", 'docs/git-init'],
    ],
  },
  {
    id: 'saqlash', title: "O'zgarishlarni saqlash", about: "Har kuni takrorlanadigan ish: tanlash, saqlash, tekshirish va tarixni o'qish.",
    topics: [
      ['add', 'Uch joy va git add', "Ishchi papka, index, repozitoriy, faylning holatlari, qismlab tanlash", 'docs/git-add'],
      ['commit', 'git commit va yaxshi xabar', "Bitta commit — bitta ish, sarlavha va izoh, commit -a, Conventional Commits", 'docs/git-commit'],
      ['diff', 'status va diff', "Nima o'zgardi, diff'ni o'qish, --staged, ikki commit farqi", 'docs/git-diff'],
      ['log', 'Tarix: git log va git show', "Qisqa ko'rinish, qidirish, bitta fayl tarixi, HEAD~2 kabi manzillar", 'docs/git-log'],
      ['gitignore', '.gitignore', "Nima saqlanmaydi, andozalar, istisno, allaqachon saqlangan fayl, maxfiy kalit", 'docs/gitignore'],
    ],
  },
  {
    id: 'qaytarish', title: 'Orqaga qaytish', about: "Xatoni tuzatish yo'llari: saqlanmagan o'zgarishdan butun commit'gacha.",
    topics: [
      ['restore', 'Faylni tiklash: git restore', "O'zgarishdan voz kechish, index'dan chiqarish, eski commit'dan olish", 'docs/git-restore'],
      ['amend', "git commit --amend: oxirgi commit'ni tuzatish", "commit --amend, esdan chiqqan fayl, xabarni almashtirish, qachon mumkin emas", 'docs/git-commit#Documentation/git-commit.txt---amend'],
      ['revert', "git revert: commit'ni bekor qilish", "Teskari commit, eski commit'ni bekor qilish, konflikt, revert'ni qaytarish", 'docs/git-revert'],
      ['reset', 'git reset: soft, mixed, hard', "Uch rejim, branch'ni orqaga surish, revert bilan farqi", 'docs/git-reset'],
      ['reflog', "reflog: yo'qolganni topish", "Reflog nima, o'chgan commit'ni qaytarish, nima qaytmaydi, qaysi buyruqni tanlash", 'docs/git-reflog'],
    ],
  },
  {
    id: 'branch', title: 'Branch', about: "Har ishni alohida chiziqda olib borish, birlashtirish va konfliktni hal qilish.",
    topics: [
      ['branch-nima', 'git branch: branch nima?', "Commit'ga qo'yilgan nom, HEAD, ikki chiziq, branch nomlash, adashib main'ga qilingan commit", 'book/en/v2/Git-Branching-Branches-in-a-Nutshell'],
      ['switch', "git switch: branch'lar orasida ishlash", "Yaratib o'tish, saqlanmagan o'zgarish bilan o'tish, o'chirish, nomini almashtirish, detached HEAD, checkout", 'docs/git-switch'],
      ['merge', 'git merge: birlashtirish', "Fast-forward, merge commit, --no-ff, --squash, birlashtirishni bekor qilish", 'docs/git-merge'],
      ['konflikt', 'Konfliktni hal qilish', "Konflikt belgilari, to'rt qadam, --ours va --theirs, merge --abort, VS Code", 'book/en/v2/Git-Branching-Basic-Branching-and-Merging'],
      ['rebase', 'git rebase', "Tarixni bitta chiziq qilish, merge bilan farqi, oltin qoida, rebase paytida konflikt", 'docs/git-rebase'],
      ['stash', "git stash: ishni vaqtincha olib qo'yish", "Yarim ishni saqlab turish, yangi fayllar, ro'yxat, qaytarishda konflikt", 'docs/git-stash'],
    ],
  },
  {
    id: 'masofa', title: 'Masofadagi repozitoriy', about: "Kodni serverga yuborish, hamkasb ishini olish va rad etilgan push bilan ishlash.",
    topics: [
      ['clone', 'git clone va git remote', "Nusxa olish, origin, manzil turlari, bor loyihani serverga ulash", 'docs/git-clone'],
      ['push', 'git push: serverga yuborish', "Birinchi push, upstream, ahead va behind, yangi branch yuborish va o'chirish", 'docs/git-push'],
      ['pull', 'git fetch va git pull', "Serverdagi yangilikni ko'rish va olish, origin/main, merge yoki rebase bilan pull", 'docs/git-pull'],
      ['rad-etilgan-push', 'Push rad etilganda', "fetch first, non-fast-forward, pull'dagi konflikt, --force-with-lease", 'docs/git-push#_note_about_fast_forwards'],
    ],
  },
  {
    id: 'github', title: 'GitHub', about: "Hisob va SSH kalit, pull request, kod ko'rib chiqish, issue va begona loyihaga hissa qo'shish.",
    topics: [
      ['github-hisob', 'GitHub hisobi va SSH kalit', "Hisobni himoyalash, SSH kalit yaratish va ulash, repozitoriy ochish, ulanish xatolari", 'https://docs.github.com/en/authentication/connecting-to-github-with-ssh'],
      ['pull-request', 'Pull request', "Branch'dan pull request'gacha, yaxshi tavsif, birlashtirishning uch turi, keyingi tozalash", 'https://docs.github.com/en/pull-requests/reference/pull-requests'],
      ['code-review', "Kod ko'rib chiqish (code review)", "Nimaga qaraladi, izoh yozish, javob berish, o'zgarish so'ralganda, branch'ni sinab ko'rish", 'https://docs.github.com/en/pull-requests/reference/pull-request-reviews'],
      ['issue-fork', 'Issue va fork', "Yaxshi issue, vazifani yopish, fork, upstream, ochiq loyihaga birinchi hissa", 'https://docs.github.com/en/pull-requests/reference/forks'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, path]) => ({ slug, title, about, source: path.startsWith('https:') ? path : `https://git-scm.com/${path}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = textLoader(id => quizzes[`./quiz/${id}.md`]());
