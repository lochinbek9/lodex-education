`git reset --hard` yozdingiz va bir kunlik ish `git log` dan yo'qoldi. Commit qilingan bo'lsa, **u hali o'chmagan**. Git `HEAD` ning har bir harakatini alohida jurnalga yozib boradi: bu **reflog**.

## Yo'qolgan commit'ni qaytarish

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
git log --oneline -3
git reset --hard HEAD~3
git log --oneline
git reflog
git reset --hard HEAD@{1}
git log --oneline -3
```

Chizmada reset'dan keyin commit'lar xira, uzuq chiziqli bo'lib qoldi: ular turibdi, faqat birorta branch ularga qaramaydi. `HEAD@{1}` — «`HEAD` bitta harakatdan oldin turgan joy», ya'ni reset'dan oldingi commit.

## Reflog'ni o'qish

```
1a2b3c4 HEAD@{0}: reset: moving to HEAD~3
9f8e7d6 HEAD@{1}: commit: Menyuga norin qo'shildi
5c4b3a2 HEAD@{2}: commit: Telefon raqami qo'shildi
```

Eng yuqorisi — eng oxirgi harakat. Har satrda: harakatdan **keyingi** commit, uning reflog'dagi o'rni va nima qilingani.

| Yozuv | Nima bo'lgan |
| --- | --- |
| `commit: …` | Yangi commit |
| `commit (amend): …` | Oxirgi commit almashtirilgan |
| `reset: moving to …` | `git reset` |
| `revert: …` | `git revert` |
| `checkout: moving from A to B` | Branch almashgan |

`HEAD~1` va `HEAD@{1}` ni adashtirmang. **`HEAD~1`** — tarix bo'yicha oldingi commit (ota). **`HEAD@{1}`** — vaqt bo'yicha oldingi joy. Yuqoridagi misolda ular butunlay boshqa commit'lar.

## Qaytarishning xavfsiz yo'li

`git reset --hard HEAD@{1}` hozirgi holatni almashtiradi. Hozirgi ishni ham yo'qotmaslik uchun topilgan commit'ga **branch qo'yish** kifoya:

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ git reset --hard HEAD~1
@ echo "Somsa 8000" >> menyu.txt
@ git commit -am "Menyuga somsa qo'shildi"
git reflog -4
git branch qutqarilgan HEAD@{2}
git log --oneline -2 qutqarilgan
git log --oneline -2
```

Endi commit yana branch'ga ega, xira emas. `main` ga umuman tegilmadi. [Branch'lar](/git/branch-nima) haqida keyingi bo'limda, hozircha «commit'ga qo'yilgan nom» deb biling.

Bitta fayl kerak bo'lsa, butun holatni qaytarish shart emas:

```git run
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ git reset --hard HEAD~1
git show HEAD@{1}:menyu.txt
git restore --source HEAD@{1} menyu.txt
git status -s
```

## Amend'ni bekor qilish

`--amend` ham eskisini o'chirmaydi:

```git run
@sayt
git commit --amend -m "Xato xabar"
git reflog -2
git reset --soft HEAD@{1}
git log --oneline -2
```

`--soft`: fayllar bir xil, faqat branch'ni ko'chirish kerak.

## Nima qaytmaydi

- **Hech qachon commit qilinmagan tahrir.** Reflog commit'larni biladi, fayllarni emas. `git restore .` va `git reset --hard` o'chirgan saqlanmagan ish ketdi. `git add` qilingan bo'lsa, `git fsck --lost-found` bilan topish imkoni bor, lekin bunga suyanmang.
- **Juda eskilari.** Branch'siz qolgan commit yozuvi odatda 30 kun, qolganlari 90 kun saqlanadi. Keyin Git tozalashi mumkin.
- **Boshqa kompyuterdagilari.** Reflog faqat sizniki, u serverga yuborilmaydi. Yangi ko'chirilgan repozitoriyda reflog bo'sh boshlanadi.
- **`.git` papkasi o'chgan bo'lsa.** Reflog ham o'sha yerda edi.

Bundan bitta amaliy xulosa: **tez-tez commit qiling**. Commit qilingan narsani yo'qotish qiyin.

## Bo'lim yakuni: qaysi buyruq kerak

| Holat | Buyruq |
| --- | --- |
| Fayldagi saqlanmagan tahrir kerak emas | `git restore fayl` |
| Fayl ortiqcha tanlangan | `git restore --staged fayl` |
| Fayl eski holatida kerak | `git restore --source COMMIT fayl` |
| Oxirgi commit xabari yoki tarkibi xato, hali yuborilmagan | `git commit --amend` |
| Bir necha oxirgi commit'ni birlashtirish yoki ajratish, hali yuborilmagan | `git reset --soft` yoki `git reset` |
| Oxirgi commit'lar butunlay kerak emas, hali yuborilmagan | `git reset --hard` |
| Commit serverga yuborilgan | `git revert` |
| Commit yo'qoldi | `git reflog`, keyin `git branch` yoki `git reset` |

Ikki savol yetarli: **commit qilinganmi?** va **serverga yuborilganmi?**

## Ko'p uchraydigan xatolar

- **Vahimada ketma-ket buyruq yozish.** Har `reset` jurnalga yana satr qo'shadi, `HEAD@{1}` endi boshqa joy bo'lib qoladi. To'xtang, `git reflog` ni o'qing, hash'ni toping.
- **Repozitoriyni o'chirib, qaytadan ko'chirib olish.** Reflog bilan birga hamma imkoniyat ketadi. Bu eng oxirgi chora.
- **`HEAD@{1}` ni qavssiz yozish.** Ba'zi terminallarda (PowerShell) uni qo'shtirnoqqa olish kerak: `"HEAD@{1}"`.

## Xulosa

- `git reflog` — `HEAD` turgan joylar jurnali, eng yangisi yuqorida.
- `git reset` va `--amend` dan keyin eski commit bir muddat saqlanadi.
- Xavfsiz yo'l: `git branch nom HASH`.
- Commit qilinmagan ish reflog'da yo'q.

--- task
Siz `git reset --hard` ni xato yozdingiz: oxirgi **ikki** commit (norin va aloqa sahifasi) `main` dan yo'qoldi. Undan keyin hech narsa qilmadingiz. `main` ni xatodan oldingi holatga to'liq qaytaring.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ echo "<h1>Aloqa</h1>" > aloqa.html
@ git add .
@ git commit -m "Aloqa sahifasi ochildi"
@ git reset --hard HEAD~2
--- checks
branch main :: Siz main'da emassiz.
head menyu.txt ~ norin :: Norin hali qaytmagan. git reflog da «Aloqa sahifasi ochildi» satrini toping.
head aloqa.html bor :: Faqat norin qaytdi, undan keyingi commit ham kerak.
commitlar =7 :: Tarixda yettita commit bo'lishi kerak.
xabar HEAD ~ ^Aloqa sahifasi ochildi$ :: Commit'larni qaytadan yozish emas, eskilarini qaytarish kerak edi.
xabar HEAD~1 ~ ^Menyuga norin qo.shildi$ :: Oldingi commit boshqacha.
toza :: Saqlanmagan o'zgarish qoldi.
yozdi git\s+(reset|switch|checkout|branch) :: Commit'ni reflog'dan topib, main ni unga qaytaring.
--- hints
- `git reflog` ni yozing. Eng yuqorida — xato reset, undan pastda — kerakli holat.
- `git reset --hard HEAD@{1}` yoki o'sha satrdagi hash bilan.
--- solution
git reflog
git reset --hard HEAD@{1}
git log --oneline -3
--- wrong
git reset --hard HEAD@{2}
-
git reset --soft HEAD@{1}
-
git branch qutqarilgan HEAD@{1}

--- task
Kecha `--amend` bilan xato qilgansiz: menyudagi norin commit'i boshqa xabar va boshqa mazmun bilan almashib ketgan, ustiga yana bitta yangi commit ham qilingan. Eski commit'ni toping va unga **`eski-norin`** nomli branch qo'ying. `main` o'zgarmasin.
--- setup
@sayt
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
@ sed -i 's/Norin 32000/Lag.mon 30000/' menyu.txt
@ git commit -a --amend -m "Menyuga lag'mon qo'shildi"
@ echo "p { color: gray; }" >> uslub.css
@ git commit -am "Matn rangi berildi"
--- checks
teng main BOSH :: main o'zgarib ketgan, unga tegmaslik kerak edi. «Boshidan» bosing.
bor eski-norin :: eski-norin branch'i hali yo'q: git branch eski-norin HASH.
xabar eski-norin ~ ^Menyuga norin qo.shildi$ :: Branch boshqa commit'ga qo'yilgan. Reflog'da «commit: Menyuga norin qo'shildi» satrini toping.
commit eski-norin menyu.txt ~ norin :: Bu commit'da norin yo'q.
--- hints
- `git reflog` da amend'dan **oldingi** satrni toping: `commit: Menyuga norin qo'shildi`.
- `git branch NOM HASH` hozirgi joyingizni o'zgartirmaydi.
- Bu holatda `git branch eski-norin HEAD@{2}`.
--- solution
git reflog
git branch eski-norin HEAD@{2}
git log --oneline -2 eski-norin
--- wrong
git branch eski-norin HEAD@{1}
-
git branch eski-norin
-
git reset --hard HEAD@{2}
git branch eski-norin
