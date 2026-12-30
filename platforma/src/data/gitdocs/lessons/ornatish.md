Git bir marta o'rnatiladi va bir marta sozlanadi. Bu dars kompyuteringizdagi haqiqiy Git uchun, lekin sozlash buyruqlarini avval shu sahifada sinab ko'rasiz.

## Avval tekshiring

Ko'p kompyuterda Git allaqachon bor. Terminalni oching va yozing:

```git
git --version
```

`git version 2.54.0` kabi javob chiqsa, o'rnatish kerak emas. `command not found` yoki «не является внутренней или внешней командой» chiqsa, Git yo'q.

Terminal qayerda:

- **Windows:** Git o'rnatilgach, **Git Bash** dasturi paydo bo'ladi. Kursdagi buyruqlar aynan unda ishlaydi.
- **macOS:** Terminal dasturi (Command + bo'sh joy, keyin `Terminal`).
- **Linux:** Terminal dasturi, odatda Ctrl + Alt + T.

## O'rnatish

| Tizim | Qanday o'rnatiladi |
| --- | --- |
| Windows | [git-scm.com](https://git-scm.com/downloads) saytidan o'rnatuvchini yuklab oling. Savollarda tayyor belgilangan javoblarni qoldirsangiz bo'ladi |
| macOS | Terminalda `xcode-select --install` yoki Homebrew bo'lsa, `brew install git` |
| Ubuntu, Debian | `sudo apt install git` |
| Fedora | `sudo dnf install git` |

Windows o'rnatuvchisi ikki narsani so'raydi. Muharrir sifatida Vim o'rniga o'zingizga tanishini (masalan, VS Code yoki Notepad) tanlang. Asosiy branch nomi so'ralganda `main` ni tanlang.

## Ism va email

Har commit'ga muallif yoziladi. Git buni bilmasa, commit qilmaydi. Quyidagi terminal — endigina o'rnatilgan, sozlanmagan Git. Uchinchi va to'rtinchi satr shu darsning keyingi qismlarida tushuntiriladi.

```git run clean
git config --global user.name "Aziza Karimova"
git config --global user.email "aziza@misol.uz"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global --list
```

`git config` jim ishladi: xabar yo'q degani — xato ham yo'q. Bu Git'ning umumiy odati.

- **`user.name`** — commit'da ko'rinadigan ism. Ish loyihasida haqiqiy ism-familiya yoziladi.
- **`user.email`** — GitHub shu manzil orqali commit'ni hisobingizga bog'laydi, shuning uchun GitHub'dagi email bilan bir xil bo'lgani ma'qul. Ochiq loyihada u **hammaga ko'rinadi**. Buni istamasangiz, GitHub `...@users.noreply.github.com` ko'rinishidagi maxsus manzil beradi.
- Bu parol yoki ro'yxatdan o'tish emas. Git ismni tekshirmaydi, u shunchaki imzo.

## Asosiy branch nomi

`init.defaultBranch` sozlanmasa, yangi repozitoriyning asosiy branch'i `master` deb nomlanadi va Git har safar uzun eslatma chiqaradi:

```git run clean
mkdir sinov
cd sinov
git init
```

GitHub va yangi loyihalarning ko'pi `main` nomini ishlatadi. Bu kursda ham shunday. Eski loyihada `master` ko'rsangiz, hayron bo'lmang: vazifasi bir xil, faqat nomi boshqa.

## Uch daraja

Sozlama uch joyda turishi mumkin. Torrog'i kengrog'idan ustun:

| Belgi | Kimga ta'sir qiladi | Fayl |
| --- | --- | --- |
| `--system` | Kompyuterdagi hammaga | `/etc/gitconfig` |
| `--global` | Sizning hamma loyihalaringizga | `~/.gitconfig` |
| belgisiz (`--local`) | Faqat shu repozitoriyga | `.git/config` |

Amalda bu shunday kerak bo'ladi: shaxsiy loyihalarda bir email, ish loyihasida boshqa email. Global sozlama shaxsiy bo'lib qoladi, ish loyihasining ichida esa alohida yoziladi:

```git run
@ mkdir ish-loyihasi
@ cd ish-loyihasi
@ git init
git config user.email
git config user.email "a.karimova@korxona.uz"
git config user.email
cd ..
git config user.email
```

Qiymat berilmasa, `git config kalit` hozirgi qiymatni ko'rsatadi. Loyiha papkasidan chiqqach, yana global email qaytdi.

## Muharrir

`git commit` ni xabarsiz yozsangiz, Git xabar uchun matn muharririni ochadi. Sozlanmagan bo'lsa, bu ko'pincha **Vim** bo'ladi va undan chiqish yangi boshlovchini qiynaydi. Chiqish yo'li: `Esc` bosing, `:q!` yozing, Enter bosing.

Bunga tushmaslik uchun tanish muharrirni belgilang:

```git
git config --global core.editor "code --wait"
git config --global core.editor nano
```

Birinchisi VS Code uchun (`--wait` — oyna yopilguncha kutish), ikkinchisi oddiy terminal muharriri uchun. Bittasini tanlaysiz.

## Yordam olish

```git
git help commit
git commit -h
```

Birinchisi to'liq hujjatni ochadi, ikkinchisi belgilarning qisqa ro'yxatini chiqaradi. Bu sahifadagi terminalda ular yo'q, uning o'z ro'yxatini `help` ko'rsatadi.

## Ko'p uchraydigan xatolar

- **«Please tell me who you are».** Ism va email sozlanmagan. Yuqoridagi ikki buyruq yetarli.
- **Ismni qo'shtirnoqsiz yozish.** `git config --global user.name Aziza Karimova` da faqat `Aziza` saqlanadi yoki xato chiqadi. Ichida bo'sh joy bor qiymat qo'shtirnoqqa olinadi.
- **Emailda xato.** Commit GitHub'da hisobingizga bog'lanmaydi. Tuzatish keyingi commit'larga ta'sir qiladi, eskilari o'zgarmaydi.
- **Boshqa kompyuterda ham sozlangan deb o'ylash.** Sozlama har kompyuterda alohida.

## Xulosa

- `git --version` Git borligini tekshiradi.
- Birinchi ish: `user.name`, `user.email` va `init.defaultBranch main`, hammasi `--global` bilan.
- Loyiha ichida belgisiz yozilgan sozlama globaldan ustun turadi.
- `git config --global --list` nima sozlanganini ko'rsatadi.

--- task
Sizga yangi kompyuter berildi, Git o'rnatilgan, lekin sozlanmagan. Uni sozlang:

1. ism: `Jasur Aliyev`;
2. email: `jasur@misol.uz`;
3. yangi repozitoriylarning asosiy branch'i: `main`.

Hammasi shu kompyuterdagi **hamma** loyihalar uchun ishlasin. Oxirida ro'yxatni chiqarib, tekshiring.
--- clean
--- checks
sozlama user.name = Jasur Aliyev :: Ism hali to'g'ri sozlanmagan. git config --global user.name ko'rsatgan qiymatni tekshiring, ism va familiya bitta qo'shtirnoq ichida bo'lsin.
sozlama user.email = jasur@misol.uz :: Email sozlanmagan yoki xato yozilgan.
sozlama init.defaultbranch = main :: Asosiy branch nomi hali main emas: init.defaultBranch.
yozdi (--list|-l|\blist\b) :: Endi ro'yxatni chiqarib tekshiring: git config --global --list.
--- hints
- Har sozlama alohida buyruq: `git config --global KALIT "QIYMAT"`.
- Uchinchi sozlamaning kaliti `init.defaultBranch`.
- Ro'yxat: `git config --global --list`.
--- solution
git config --global user.name "Jasur Aliyev"
git config --global user.email "jasur@misol.uz"
git config --global init.defaultBranch main
git config --global --list
--- wrong
git config --global user.name "Jasur"
git config --global user.email "jasur@misol.uz"
git config --global init.defaultBranch main
git config --global --list
-
git config --global user.name "Jasur Aliyev"
git config --global user.email "jasur@misol.uz"
git config --global --list
