Mijoz «kechagi versiyada ishlayotgan edi» dedi. Kechagi versiya qaysi commit? Hash'ni hech kim eslab qolmaydi. **Teg** (*tag*) — commit'ga qo'yiladigan doimiy nom: `v1.2.0`. Branch'dan farqi, u **siljimaydi**: yangi commit qo'shilsa ham o'sha joyda turadi.

## Teg qo'yish

```git run
@sayt
git tag -a v1.0.0 -m "Birinchi nashr: bosh sahifa va menyu"
echo "Norin 32000" >> menyu.txt
git commit -am "Menyuga norin qo'shildi"
git log --oneline -3
git tag
git show v1.0.0
```

`main` oldinga ketdi, `v1.0.0` joyida qoldi. Git'da teg ikki xil bo'ladi:

| | Izohli (`-a`) | Yengil |
| --- | --- | --- |
| Yaratish | `git tag -a v1.0.0 -m "…"` | `git tag sinov` |
| Ichida | Kim, qachon, nima uchun, qaysi commit | Faqat commit'ga ishora |
| Qachon | Nashr va versiyalar | O'zingiz uchun vaqtinchalik belgi |

Nashr uchun **doim izohli** teg qo'ying. `git describe` ham odatda faqat shularni hisobga oladi.

Eski commit'ga ham teg qo'yish mumkin, oxiriga hash yoki manzil yoziladi:

```git run
@sayt
@ git tag -a v1.0.0 -m "Birinchi nashr"
git tag -a v0.9.0 -m "Sinov nashri" HEAD~2
git tag -n
git log --oneline
```

## Raqamni qanday tanlash

Keng tarqalgan qoida — **semantik versiyalash** (*SemVer*): `KATTA.KICHIK.TUZATISH`.

| O'zgarish | Misol | Qaysi raqam |
| --- | --- | --- |
| Xato tuzatildi, boshqa hech narsa o'zgarmadi | Telefon raqami to'g'rilandi | `1.2.0` → `1.2.1` |
| Yangi imkoniyat, eskisi ishlayveradi | Onlayn buyurtma qo'shildi | `1.2.1` → `1.3.0` |
| Eskisi bilan mos kelmaydi | Buyurtma API'sining manzili o'zgardi | `1.3.0` → `2.0.0` |

Chapdagi raqam oshsa, o'ngdagilar nolga tushadi. `0.x` — «hali barqaror emas, hamma narsa o'zgarishi mumkin». Oldidagi `v` harfi Git talabi emas, odat.

Bu raqamlar bezak emas. `npm install` sizga `1.x` ichidagi yangilanishni bemalol beradi, `2.0.0` ga esa o'zicha o'tmaydi, chunki u nimadir buzilishini bildiradi.

## Serverga alohida yuboriladi

`git push` teglarni **yubormaydi**. Eng ko'p unutiladigan narsa shu:

```git run
@onlayn
@ git tag -a v1.0.0 -m "Birinchi nashr"
git push
git ls-remote --tags origin
git push origin v1.0.0
git ls-remote --tags origin
```

| Buyruq | Nima yuboradi |
| --- | --- |
| `git push origin v1.0.0` | Bitta tegni |
| `git push --follow-tags` | Commit'larni va ularga tegishli **izohli** teglarni |
| `git push --tags` | Hamma tegni, vaqtinchaliklarini ham |

`--follow-tags` qulay: sinov uchun qo'yilgan yengil teglar tashqariga chiqib ketmaydi. Uni doimiy qilish: `git config --global push.followTags true`.

## Tegdan foydalanish

Ikki versiya orasida nima o'zgarganini ko'rish — nashr izohini yozishning eng tez yo'li:

```git run
@sayt
@ git tag -a v1.0.0 -m "Birinchi nashr" HEAD~2
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ git tag -a v1.1.0 -m "Norin va telefon"
git log --oneline v1.0.0..v1.1.0
git diff --stat v1.0.0 v1.1.0
git show v1.0.0:menyu.txt
git switch --detach v1.0.0
cat menyu.txt
git switch main
```

`git switch --detach v1.0.0` sizni o'sha versiyaga olib boradi. Teg branch emas, shuning uchun `--detach` kerak. Eski versiyani **tuzatish** kerak bo'lsa, undan branch oching: `git switch -c 1.0-tuzatish v1.0.0`.

`git describe` joriy commit'ni teglarga nisbatan nomlaydi:

```git run
@sayt
@ git tag -a v1.0.0 -m "Birinchi nashr" HEAD~2
git describe
git describe --abbrev=0
```

O'qilishi: «`v1.0.0` dan keyin 2 ta commit, hozirgi hash …» (`g` — Git belgisi). Dasturning «Versiya haqida» oynasida shunday satrni ko'rgan bo'lishingiz mumkin.

## O'chirish va xato teg

```git run
@onlayn
@ git tag -a v1.0.0 -m "Birinchi nashr"
@ git tag sinov
@ git push origin v1.0.0 sinov
git tag -d sinov
git push origin --delete sinov
git tag
```

Teg noto'g'ri commit'ga qo'yilib, **hali yuborilmagan** bo'lsa, o'chirib qaytadan qo'ying. Yuborilgan bo'lsa, **ko'chirmang**. Kimdir `v1.0.0` ni yuklab olgan, siz uni almashtirsangiz, bir nom ostida ikki xil dastur paydo bo'ladi. Git ham bunga yo'l bermaydi:

```git run error
@onlayn
@ git tag -a v1.0.0 -m "Birinchi nashr" HEAD~1
@ git push origin v1.0.0
git tag -d v1.0.0
git tag -a v1.0.0 -m "Birinchi nashr"
git push origin v1.0.0
```

To'g'ri yo'l — `v1.0.1` chiqarish. Raqam bepul.

## GitHub Releases

Teg serverga yetgach, GitHub'da **Releases → Draft a new release** orqali unga sahifa ochiladi: nima o'zgargani, yuklab olish uchun fayllar. **Generate release notes** tugmasi birlashtirilgan pull request'lardan ro'yxat tuzib beradi. Uni albatta odam tiliga o'giring: foydalanuvchiga «refactor» emas, nima o'zgargani qiziq.

Loyihada `CHANGELOG.md` ham bo'lsa, tartib bunday: fayl yangilanadi, commit qilinadi, **shu commit'ga** teg qo'yiladi, keyin `git push --follow-tags`.

## Ko'p uchraydigan xatolar

- **Teg qo'yildi, serverda yo'q.** `git push origin NOM` unutilgan.
- **Teg commit'dan oldin qo'yilgan.** Oxirgi tuzatish versiyaga kirmay qoldi. Avval `git status` va `git log -1`.
- **Teg va branch'ga bir xil nom berish.** `1.0` ham branch, ham teg bo'lsa, Git qaysi birini aytayotganingizni bilmay ogohlantiradi. Teg `v1.0.0`, branch `1.0-tuzatish`.

## Xulosa

- Teg — commit'ning siljimaydigan nomi, nashrga izohlisi qo'yiladi: `git tag -a v1.0.0 -m "…"`.
- Raqam: katta (mos kelmaydi), kichik (yangi imkoniyat), tuzatish.
- `git push` tegni yubormaydi: `git push origin v1.0.0` yoki `--follow-tags`.
- Nashr etilgan teg ko'chirilmaydi, yangi raqam chiqariladi.

--- task
Saytning oldingi nashri `v1.2.0`. Undan keyin ikkita commit qo'shilgan. `git log v1.2.0..main` bilan ularni o'qing va **semantik versiyalash** bo'yicha keyingi raqamni o'zingiz tanlang.

Oxirgi commit'ga shu raqam bilan **izohli** teg qo'ying va serverga yuboring.
--- setup
@onlayn
@ git tag -a v1.2.0 -m "Telefon raqami"
@ sed -i 's/22:00/23:00/' index.html
@ git commit -am "Ish vaqtidagi xato tuzatildi"
@ echo "<form>Taom va manzil</form>" > buyurtma.html
@ git add .
@ git commit -m "Onlayn buyurtma sahifasi qo'shildi"
@ git push --follow-tags
--- checks
teg v1.2.1 yoq :: v1.2.1 faqat xato tuzatilganda qo'yiladi. Bu yerda yangi imkoniyat ham bor.
teg v2.0.0 yoq :: v2.0.0 eskisi bilan mos kelmaydigan o'zgarish uchun. Bu yerda eski sahifalar ishlayapti.
teg v1.3.0 bor :: Kerakli teg hali yo'q. Qo'shilganlar orasida yangi imkoniyat bor, demak o'rtadagi raqam oshadi va oxirgisi nol bo'ladi.
teg v1.3.0 izohli :: Nashrga izohli teg kerak: git tag -a … -m "…".
teng v1.3.0 BOSH:main :: Teg oxirgi commit'da turishi kerak.
serverteg v1.3.0 bor :: Teg hali serverda yo'q: git push uni o'zicha yubormaydi.
serverteg v1.2.0 bor :: Eski teg serverdan o'chib ketgan.
--- hints
- Bitta tuzatish va bitta yangi imkoniyat bor. Kattasi hal qiladi.
- `git tag -a v1.3.0 -m "Onlayn buyurtma"`, keyin `git push origin v1.3.0`.
--- solution
git log --oneline v1.2.0..main
git tag -a v1.3.0 -m "Onlayn buyurtma"
git push origin v1.3.0
git ls-remote --tags origin
--- alt
git tag -a v1.3.0 -m "Onlayn buyurtma"
git push --follow-tags
--- wrong
git tag v1.3.0
git push origin v1.3.0
-
git tag -a v1.3.0 -m "Onlayn buyurtma"
git push
-
git tag -a v1.2.1 -m "Yangi nashr"
git push origin v1.2.1
-
git tag -a v1.3.0 -m "Onlayn buyurtma" HEAD~1
git push origin v1.3.0

--- task
`v1.0.0` ni ishlatayotgan mijoz bor, u yangi versiyaga o'tolmaydi. O'sha versiyada osh narxi noto'g'ri: `35000` emas, `36000` bo'lishi kerak.

- `v1.0.0` dan `1.0-tuzatish` branch'ini oching va narxni tuzatib, commit qiling.
- Unga `v1.0.1` izohli tegini qo'ying.
- `main` o'zgarmasin.
--- setup
@sayt
@ git tag -a v1.0.0 -m "Birinchi nashr" HEAD~2
@ git tag -a v1.1.0 -m "Telefon raqami"
--- checks
bor 1.0-tuzatish :: 1.0-tuzatish branch'i hali yo'q.
teg v1.0.1 izohli :: v1.0.1 izohli tegi hali yo'q.
commit v1.0.1 menyu.txt ~ ^Osh 36000$ :: v1.0.1 dagi menyuda osh narxi 36000 emas.
commit v1.0.1 index.html !~ Tel: :: Tuzatish yangi versiyaga qo'yilgan. Branch v1.0.0 dan ochilishi kerak.
teng v1.0.1~1 v1.0.0 :: v1.0.1 da v1.0.0 dan keyin faqat bitta commit bo'lishi kerak.
teng v1.0.1 1.0-tuzatish :: Teg branch'ning oxirgi commit'ida turishi kerak.
teng main BOSH:main :: main o'zgarmasligi kerak edi.
teg v1.0.0 izohli :: Eski v1.0.0 tegi yo'qolgan yoki almashgan.
--- hints
- Branch'ni tegdan ochish: `git switch -c 1.0-tuzatish v1.0.0`.
- `sed -i 's/Osh 35000/Osh 36000/' menyu.txt`, commit, `git tag -a v1.0.1 -m "Osh narxi tuzatildi"`.
--- solution
git switch -c 1.0-tuzatish v1.0.0
sed -i 's/Osh 35000/Osh 36000/' menyu.txt
git commit -am "Osh narxi tuzatildi"
git tag -a v1.0.1 -m "Osh narxi tuzatildi"
git log --oneline --graph --all
--- wrong
git switch -c 1.0-tuzatish
sed -i 's/Osh 38000/Osh 36000/' menyu.txt
git commit -am "Osh narxi tuzatildi"
git tag -a v1.0.1 -m "Osh narxi tuzatildi"
-
git switch -c 1.0-tuzatish v1.0.0
git tag -a v1.0.1 -m "Osh narxi tuzatildi"
sed -i 's/Osh 35000/Osh 36000/' menyu.txt
git commit -am "Osh narxi tuzatildi"
-
git switch -c 1.0-tuzatish v1.0.0
sed -i 's/Osh 35000/Osh 36000/' menyu.txt
git commit -am "Osh narxi tuzatildi"
git tag v1.0.1
