Shu paytgacha butun tarix bitta kompyuterda turdi. Noutbuk buzilsa, hammasi yo'qoladi, hamkasb esa ishingizni ko'ra olmaydi. **Masofadagi repozitoriy** (*remote*) — xuddi shu loyihaning serverda turgan nusxasi. U GitHub, GitLab, Bitbucket yoki korxonaning o'z serverida bo'lishi mumkin, buyruqlar bir xil.

Bu bo'limda server ham **shu sahifaning ichida** ishlaydi. Manzillar GitHub'niki kabi yoziladi, lekin hech narsa internetga chiqmaydi va hisob ochish shart emas.

## Tayyor loyihani olish: git clone

```git run
@oshxona
git clone https://github.com/oshxona/sayt.git
cd sayt
ls
git log --oneline
git status
```

Bitta buyruq to'rt ishni qildi: `sayt` papkasini ochdi, **butun tarixni** ko'chirdi, server manzilini eslab qoldi va oxirgi fayllarni papkaga chiqardi. Bu ZIP faylni yuklab olish emas: sizda endi to'liq repozitoriy bor, internetsiz ham commit qilish va tarixni ko'rish mumkin.

Papka nomi manzildan olinadi. Boshqa nom kerak bo'lsa, oxirida yozasiz: `git clone MANZIL yangi-nom`. Clone'dan keyin **`cd` ni unutmang**, bu eng ko'p uchraydigan qoqilish.

## origin nima

```git run
@oshxona
@ git clone https://github.com/oshxona/sayt.git
@ cd sayt
git remote
git remote -v
git branch -a
```

`origin` — server manzilining qisqa nomi. Uni `git clone` o'zi qo'yadi. Maxsus ma'nosi yo'q, shunchaki odat. `fetch` — olish manzili, `push` — yuborish manzili, odatda bir xil.

`git branch -a` da uch xil yozuv bor:

| Yozuv | Nima |
| --- | --- |
| `main` | Sizning branch'ingiz |
| `remotes/origin/main` | Serverdagi `main` ni **oxirgi marta ko'rganingiz** |
| `remotes/origin/HEAD` | Serverning asosiy branch'i qaysi ekani |

`origin/main` — xotira, jonli ko'zgu emas. Bobur hozir serverga yangi commit yuborsa, sizdagi `origin/main` o'zgarmaydi. Uni [git fetch](/git/pull) yangilaydi. Shuning uchun `git status` dagi `up to date with 'origin/main'` «serverda yangilik yo'q» degani **emas**, «oxirgi ko'rganimdan farqi yo'q» degani.

## Manzil turlari

| Turi | Ko'rinishi | Kirish |
| --- | --- | --- |
| HTTPS | `https://github.com/oshxona/sayt.git` | Brauzer orqali kirish yoki token |
| SSH | `git@github.com:oshxona/sayt.git` | [SSH kalit](/git/github-hisob) |

Ochiq loyihani HTTPS bilan hisobsiz ham olish mumkin. Yuborish uchun ikkalasida ham ruxsat kerak. Har kuni ishlaydiganlar odatda SSH'ni tanlaydi: bir marta sozlanadi, keyin parol so'ralmaydi.

Manzil xato bo'lsa:

```git run error
@oshxona
git clone https://github.com/oshxona/sait.git
```

GitHub yopiq repozitoriy uchun ham aynan `not found` deydi: borligini bildirib qo'ymaslik uchun. Demak, bu xabarda uch narsani tekshirasiz: imlo, hisobingiz va ruxsat.

## O'z loyihangizni serverga ulash

Loyihani kompyuterda `git init` bilan boshlagansiz, endi serverga chiqarasiz. Serverda **bo'sh** repozitoriy ochiladi (GitHub'da **New repository**, README qo'shmasdan), keyin manzil ulanadi:

```git run
@sayt
@ github aziza/sayt
git remote -v
git remote add origin https://github.com/aziza/sayt.git
git remote -v
git push -u origin main
```

`git remote add NOM MANZIL` hech narsa yubormaydi, faqat manzilni yozib qo'yadi. Shuning uchun xato manzil ham jimgina qabul qilinadi va xato faqat birinchi [push](/git/push) da chiqadi.

## Manzilni o'zgartirish

```git run
@onlayn
git remote set-url origin git@github.com:aziza/sayt.git
git remote -v
git remote rename origin github
git remote
```

`set-url` — repozitoriy ko'chganda, nomi o'zgarganda yoki HTTPS'dan SSH'ga o'tishda. `git remote remove NOM` ulanishni uzadi: serverdagi repozitoriyga tegmaydi.

Bitta loyihada bir nechta remote bo'lishi mumkin, masalan `origin` va `upstream`. Bu [fork](/git/issue-fork) bilan ishlashda kerak bo'ladi.

## Ko'p uchraydigan xatolar

- **`remote origin already exists`.** Clone qilingan repozitoriyda `origin` bor. `add` emas, `set-url` kerak.
- **Repozitoriy ichida turib clone qilish.** Bir loyiha ichida ikkinchisi paydo bo'ladi. Avval `pwd`.
- **GitHub'dan «Download ZIP» olish.** Unda `.git` yo'q: tarix ham, yuborish imkoni ham bo'lmaydi.
- **Serverda README bilan repozitoriy ochib, keyin bor loyihani ulash.** Ikki tarixning umumiy commit'i bo'lmaydi. Bo'sh repozitoriy oching.

## Xulosa

- `git clone MANZIL` butun tarixni olib keladi va `origin` ni o'zi ulaydi.
- `origin/main` — serverning siz oxirgi ko'rgan holati.
- `git remote -v` manzillarni ko'rsatadi, `add` ulaydi, `set-url` almashtiradi.
- Bor loyiha uchun: serverda bo'sh repozitoriy, `git remote add`, keyin push.

--- task
Ishga yangi keldingiz. Jamoa loyihasi manzili: `https://github.com/oshxona/sayt.git`

- uni **`oshxona-sayti`** nomli papkaga ko'chirib oling;
- shu papkaga kiring;
- `salom` nomli branch oching va unga o'ting.
--- setup
@oshxona
--- checks
repo oshxona-sayti :: oshxona-sayti nomli repozitoriy yo'q. Papka nomi manzildan keyin yoziladi.
joy oshxona-sayti :: Repozitoriy papkasiga kirilmagan: cd oshxona-sayti.
manzil origin ~ ^https://github.com/oshxona/sayt(\.git)?$ :: origin manzili kutilgandek emas: git remote -v.
head menyu.txt ~ Osh :: Loyiha tarixi ko'chirilmagan.
branch salom :: Siz hali salom branch'ida emassiz.
--- hints
- Clone buyrug'ida manzildan keyin yana bitta so'z yozish mumkin: papka nomi.
- `git clone https://github.com/oshxona/sayt.git oshxona-sayti`, `cd oshxona-sayti`, `git switch -c salom`.
--- solution
git clone https://github.com/oshxona/sayt.git oshxona-sayti
cd oshxona-sayti
git switch -c salom
git branch -a
--- wrong
git clone https://github.com/oshxona/sayt.git
cd sayt
git switch -c salom
-
mkdir oshxona-sayti
cd oshxona-sayti
git init
git switch -c salom
-
git clone https://github.com/oshxona/sayt.git oshxona-sayti

--- task
Repozitoriyga `origin` ulangan, lekin manzilida imlo xatosi bor va `git fetch` ishlamayapti. To'g'ri manzil: `https://github.com/aziza/sayt.git`

- manzilni tuzating (nomi `origin` bo'lib qolsin);
- `git fetch` bilan ishlashini tekshiring.
--- setup
@onlayn
@ git remote set-url origin https://github.com/aziza/siat.git
--- checks
manzil origin ~ ^https://github.com/aziza/sayt(\.git)?$ :: origin manzili hali to'g'ri emas: git remote -v.
yozdi git\s+(fetch|pull|push|remote\s+update) :: Manzil to'g'ri. Endi git fetch bilan ulanishni tekshiring.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- `git remote add origin ...` ishlamaydi: bunday nom bor. Bor manzilni almashtirish uchun boshqa amal kerak.
- `git remote set-url origin https://github.com/aziza/sayt.git`, keyin `git fetch`.
--- solution
git remote -v
git remote set-url origin https://github.com/aziza/sayt.git
git fetch
git remote -v
--- alt
git remote remove origin
git remote add origin https://github.com/aziza/sayt.git
git fetch
--- wrong
git remote add origin https://github.com/aziza/sayt.git
git fetch
-
git remote add origin2 https://github.com/aziza/sayt.git
git fetch origin2
-
git remote set-url origin https://github.com/aziza/sayt.git
