// Git va terminal xabarlarining o'zbekcha izohi. Birinchi mos kelgani ko'rsatiladi.
const RULES = [
  [/^UNKNOWN & /, "Bitta & bu terminalda ishlamaydi. Buyruqlarni ketma-ket bajarish uchun && yozing."],
  [/^UNKNOWN git (merge|rebase|stash|remote|clone|push|pull|fetch|tag|cherry-pick|bisect|blame|worktree)$/, m => `git ${m[1]} haqiqiy Git'da bor, lekin bu terminal uni hali bajarmaydi.`],
  [/^UNKNOWN git add -p/, "git add -p savol-javob bilan ishlaydi, bu terminalda u yo'q. O'z kompyuteringizda sinab ko'ring."],
  [/^UNKNOWN git ([\w-]+) (--?[\w-]+)$/, m => `Bu terminal git ${m[1]} ning ${m[2]} belgisini bilmaydi. Haqiqiy Git'da u bo'lishi mumkin: git ${m[1]} -h bilan tekshiriladi.`],
  [/^UNKNOWN git commit <fayl>/, "Xabar qo'shtirnoqqa olinganmi? Masalan: git commit -m \"Menyu qo'shildi\". Qo'shtirnoqsiz ikkinchi so'z fayl nomi deb tushuniladi."],
  [/^UNKNOWN (\w+) (-\w)$/, m => `Bu terminalda ${m[1]} buyrug'ining ${m[2]} belgisi yo'q.`],
  [/^UNKNOWN (.+)$/, m => m[1]],
  [/^QUOTE (.)/, m => `Qo'shtirnoq yopilmagan: oxiriga ${m[1]} qo'ying.${m[1] === "'" ? " Matnda tutuq belgisi bo'lsa (qo'shildi), butun matnni ikkitalik qo'shtirnoqqa oling." : ''}`],
  [/^REDIRECT/, "Buyruq oxirigacha yozilmagan: >, | yoki && dan keyin nimadir bo'lishi kerak."],
  [/command not found/, (m, line) => (/^\s*(add|commit|status|log|init|diff|restore|reset|revert)\b/.test(line) ? "Oldiga git yozish esdan chiqqan." : "Bunday buyruq yo'q. Imloni tekshiring yoki help yozib, ro'yxatni ko'ring.")],
  [/not a git repository/, "Bu papkada repozitoriy yo'q. cd bilan loyiha papkasiga kiring yoki git init bilan yangisini oching."],
  [/is not a git command/, "Buyruq nomida xato bor. Git o'xshashini topgan bo'lsa, pastda ko'rsatadi."],
  [/Please tell me who you are/, "Git commit'ga kim yozilishini bilmaydi. Ism va emailni git config bilan bir marta sozlang."],
  [/pathspec '(.+)' did not match any files/, m => `«${m[1]}» degan fayl topilmadi. ls bilan nomini va qaysi papkada ekaningizni tekshiring.`],
  [/pathspec '(.+)' did not match any file\(s\) known to git/, m => `Git «${m[1]}» faylini kuzatmaydi: nomi xato yoki u hali hech qachon add qilinmagan.`],
  [/ignored by one of your \.gitignore/, "Bu fayl .gitignore ro'yxatida, shuning uchun qo'shilmadi. Bu xato emas, qoida ishlayapti."],
  [/does not have any commits yet/, "Tarix hali bo'sh. Avval git add va git commit qiling."],
  [/nothing to commit, working tree clean/, "Oxirgi commit'dan beri hech narsa o'zgarmagan, saqlaydigan narsa yo'q."],
  [/nothing to commit \(create/, "Papkada hali fayl yo'q. Avval fayl yarating, keyin git add va git commit."],
  [/no changes added to commit/, "O'zgarish bor, lekin tanlanmagan. Avval git add, keyin commit."],
  [/nothing added to commit but untracked/, "Yangi fayl hali tanlanmagan. Avval git add, keyin commit."],
  [/empty commit message/, "Xabar bo'sh bo'lsa, Git commit yaratmaydi."],
  [/nothing to amend/, "Tuzatadigan commit yo'q: tarix hali bo'sh."],
  [/log for '.+' only has/, "Reflog'da bunday eski yozuv yo'q. git reflog bilan raqamlarni ko'ring."],
  [/ambiguous argument '(.+)'/, m => `Git «${m[1]}» degan commit, branch yoki faylni topmadi. Hash'ni git log --oneline dan ko'chiring. HEAD~5 yozib, tarixda 5 ta oldingi commit bo'lmasa ham shu xabar chiqadi.`],
  [/could not revert/, "Shu satrlar keyin yana o'zgargan, Git o'zi hal qila olmadi. Faylni to'g'rilab, git add va git revert --continue qiling yoki git revert --abort bilan voz keching."],
  [/no cherry-pick or revert in progress/, "Hozir tugallanmagan revert yo'q."],
  [/would be overwritten by (checkout|merge|revert)/, "Saqlanmagan o'zgarishingiz bor va bu buyruq uni o'chirib yuborardi, shuning uchun Git to'xtadi. Avval commit qiling."],
  [/refusing to clean/, "git clean fayllarni butunlay o'chiradi. Avval -n bilan nima o'chishini ko'ring, keyin -f qo'shing."],
  [/not removing '.+' recursively/, "Papkani o'chirish uchun -r kerak."],
  [/has (local modifications|changes staged|staged content)/, "Faylda saqlanmagan o'zgarish bor. Faqat kuzatuvdan chiqarmoqchi bo'lsangiz, --cached qo'shing: fayl diskda qoladi."],
  [/unmerged files/, "Hal qilinmagan konflikt bor. Faylni to'g'rilang, keyin git add qiling."],
  [/invalid reference: (.+)/, m => `«${m[1]}» degan branch yo'q. git branch bilan ro'yxatni ko'ring.`],
  [/a branch is expected/, "Bu branch emas, commit. Eski holatni ko'rish uchun --detach qo'shing."],
  [/already exists/, "Bunday nom allaqachon bor."],
  [/is not fully merged/, "Bu branch'dagi commit'lar boshqa joyda yo'q. O'chirsangiz, ular ko'rinmay qoladi."],
  [/cannot delete branch/, "Turgan branch'ingizni o'chirib bo'lmaydi. Avval boshqasiga o'ting."],
  [/is outside repository/, "Bu yo'l repozitoriydan tashqarida."],
  [/Cannot do (hard|soft) reset with paths/, m => `--${m[1]} butun repozitoriyga tegishli, bitta faylga emas. Bitta faylni qaytarish: git restore fayl.`],
  [/you must specify path/, "Qaysi fayl? Hammasi uchun nuqta: git restore ."],
  [/key does not contain a section/, "Sozlama nomi nuqta bilan yoziladi: user.name, user.email."],
  [/path '(.+)' (does not exist|exists on disk)/, m => `Bu commit'da «${m[1]}» fayli yo'q.`],
  [/^cd: .*Not a directory/, "Bu papka emas, fayl. Ichini ko'rish uchun cat yozing."],
  [/Is a directory|is a directory/, "Bu papka. Ichini ko'rish uchun ls, papkani o'chirish uchun rm -r."],
  [/No such file or directory/, "Bunday fayl yoki papka yo'q. pwd qayerda ekaningizni, ls nima borligini ko'rsatadi."],
  [/File exists/, "Bu nomda papka yoki fayl allaqachon bor."],
];

export function hint(vm, line, msg, code) {
  if (vm.silent === 'revert') { vm.silent = null; return "Haqiqiy Git bu yerda xabarni tahrirlash uchun muharrir ochadi. Bu terminal tayyor xabarni qabul qildi, --no-edit ham shuni qiladi."; }
  if (!code && /^\s*git\s+add\s*$/.test(line)) return "Nima qo'shilishini yozing: fayl nomi yoki hammasi uchun nuqta.";
  if (!code || !msg) return null;
  for (const [re, text] of RULES) { const m = msg.match(re); if (m) return typeof text === 'string' ? text : text(m, line); }
  return null;
}
