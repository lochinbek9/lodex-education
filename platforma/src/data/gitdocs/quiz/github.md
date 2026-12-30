## github-hisob

GitHub'ga qaysi fayl mazmuni qo'yiladi?
+ `id_ed25519.pub`
- `id_ed25519`
- `.gitconfig`
- Ikkala kalit fayli ham birga
> `.pub` — ochiq kalit. Yopiq kalit kompyuterdan chiqmaydi.

## github-hisob

Commit'laringiz GitHub'da begona odamnikidek ko'rinyapti. Birinchi nimani tekshirasiz?
+ `git config user.email` GitHub'dagi email bilan bir xilligini
- SSH kalit yangi yoki eskiligini
- Repozitoriy ochiq yoki yopiqligini
- Branch nomini
> GitHub muallifni email bo'yicha taniydi.

## pull-request

PR ochdingiz, ko'rib chiquvchi tuzatish so'radi. Nima qilasiz?
+ O'sha branch'ga commit qo'shib, push qilaman
- PR'ni yopib, yangi branch'dan boshqa PR ochaman
- To'g'ridan-to'g'ri `main` ga yozaman
- Tuzatilgan faylni emailda yuboraman
> PR branch'ga bog'langan: push qilinsa, sahifa o'zi yangilanadi.

## pull-request

«Squash and merge» natijasi:
+ PR'dagi hamma commit `main` da bitta commit bo'ladi
- Commit'lar birma-bir, o'z hash'i bilan `main` ga o'tadi
- PR yopiladi, o'zgarish qo'shilmaydi
- `main` tarixi o'chiriladi
> Mayda «tuzatdim» lar ko'p bo'lganda qulay. Keyin lokal branch `-D` bilan o'chiriladi.

## code-review

PR'da nima o'zgarganini to'g'ri ko'rsatadigan buyruq:
+ `git diff main...origin/branch`
- `git status origin/branch`
- `git branch -vv`
- `git log --merges main`
> Uch nuqta — branch ajralgan joydan beri unda qilingan ish. GitHub ham shuni ko'rsatadi.

## code-review

Qaysi izoh foydaliroq?
+ «Savat bo'sh bo'lsa, bu yerda nolga bo'linadi. Boshida tekshirsak-chi?»
- «Bu yer umuman noto'g'ri yozilgan, men bo'lganimda butunlay boshqacha qilardim»
- «Nega bunday?»
- «Yomon»
> Muammo, sabab va taklif bor. Izoh kod haqida, odam haqida emas.

## issue-fork

PR birlashganda issue o'zi yopilishi uchun tavsifga nima yoziladi?
+ `Closes #14`
- `#14`
- `Issue 14 bajarildi, yopib qo'yinglar`
- `git close 14`
> `Fixes` va `Resolves` ham ishlaydi. Yolg'iz `#14` faqat havola.

## issue-fork

Fork'da `upstream` odatda nimani bildiradi?
+ Asl loyihaning manzilini
- O'zingizning GitHub'dagi nusxangizni
- Eng yangi branch'ni
- GitHub serverining o'zini
> `origin` — sizning fork'ingiz, `upstream` — yangilik olinadigan asl loyiha.
