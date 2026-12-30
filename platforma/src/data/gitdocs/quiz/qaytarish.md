## restore

`git restore index.html` nimani o'chiradi?
+ Fayldagi tanlanmagan tahrirni
- Fayl haqidagi butun tarixni, birinchi commit'dan boshlab
- Oxirgi commit'ni
- Faylning o'zini diskdan
> Tahrir commit qilinmagan bo'lsa, uni qaytarib bo'lmaydi. Avval `git diff` ni ko'ring.

## restore

Ortiqcha faylni `git add` qilib qo'ydingiz. Tahrirni saqlagan holda uni index'dan chiqarish:
+ `git restore --staged fayl`
- `git restore fayl`
- `git rm fayl`
- `git clean -f fayl`
> `--staged` faqat index'ga ta'sir qiladi.

## restore

Uch commit oldin o'chirilgan fayl kerak bo'ldi. Tarixni buzmasdan qanday olasiz?
+ `git restore --source` bilan u bor commit'dan
- `git reset --hard` bilan o'sha commit'ga qaytib, keyin davom etib
- `git clean -n` bilan
- `git commit --amend` bilan
> Fayl papkaga yangi o'zgarish bo'lib tushadi, keyin commit qilinadi.

## amend

`git commit --amend` dan keyin commit hash'i nega o'zgaradi?
+ Eski commit o'rniga yangisi yaratiladi
- Git hash'larni har kuni yangilaydi
- Branch nomi o'zgargani uchun
- Hash o'zgarmaydi, faqat xabar almashadi
> Hash commit mazmunidan hisoblanadi. Eski commit reflog'da bir muddat turadi.

## amend

Qaysi holatda `--amend` ishlatish **mumkin emas**?
+ Commit umumiy `main` branch'iga yuborilgan bo'lsa
- Xabarda imlo xatosi bo'lsa
- Bitta fayl esdan chiqqan bo'lsa
- Commit besh daqiqa oldin qilingan bo'lsa
> Hamkasblaringizda eski commit turibdi, tarix ikkiga ajraladi.

## revert

`git revert HEAD~2` nima qiladi?
+ Faqat o'sha bitta commit'ning teskarisini yangi commit qilib qo'shadi
- Oxirgi ikki commit'ni tarixdan o'chiradi
- Loyihani ikki commit oldingi holatga qaytaradi
- `HEAD~2` commit'ining xabarini o'zgartiradi
> Undan keyingi commit'lar va ularning ishi joyida qoladi.

## revert

Revert konflikt berdi va siz fikringizdan qaytdingiz. Boshlanish holatiga qaytish:
+ `git revert --abort`
- `git revert --continue`
- `git add .`
- `git revert HEAD`
> `--continue` hal qilingan konfliktdan keyin yakunlaydi, `--abort` bekor qiladi.

## revert

Nega umumiy branch'da `reset` emas, `revert` ishlatiladi?
+ Revert tarixni qayta yozmaydi
- Revert tezroq bajariladi
- Reset faqat bitta fayl bilan ishlaydi, branch'ga umuman tegmaydi
- Revert xato commit'ni serverdan butunlay o'chirib tashlaydi
> Yangi commit qo'shiladi, hamkasblardagi tarix bilan mos qoladi.

## reset

Oxirgi uchta commit'ni bittaga birlashtirmoqchisiz, o'zgarishlar index'da tayyor tursin. Qaysi biri?
+ `git reset --soft HEAD~3`
- `git reset --hard HEAD~3`
- `git revert HEAD~3`
- `git restore --source HEAD~3 .`
> `--soft` faqat branch'ni suradi, keyin bitta `git commit` yetarli.

## reset

`git reset HEAD~1` (belgisiz) dan keyin oxirgi commit'dagi o'zgarishlar qayerda bo'ladi?
+ Ishchi papkada, tanlanmagan holda
- Index'da, tanlangan holda
- Hech qayerda, ular o'chadi
- Git o'zi ochadigan alohida zaxira branch'da
> Belgisiz reset — `--mixed`: index almashadi, papkaga tegilmaydi.

## reset

`git reset --hard` dan keyin nimani qaytarib **bo'lmaydi**?
+ Hech qachon commit qilinmagan tahrirni
- Kecha qilingan commit'ni
- Orqada qolgan ikki commit'ni
- O'zgargan commit xabarini
> Commit'lar reflog orqali topiladi. Saqlanmagan tahrirning nusxasi yo'q.

## reflog

`HEAD~1` va `HEAD@{1}` farqi nimada?
+ Birinchisi ota commit, ikkinchisi `HEAD` ning oldingi joyi
- Birinchisi mahalliy, ikkinchisi serverdagi commit
- Birinchisi commit, ikkinchisi fayl
- Farqi yo'q, ikkalasi doim bitta commit'ni bildiradi
> Reset yoki amend'dan keyin ular boshqa-boshqa commit'larga qaraydi.

## reflog

Reflog'dan kerakli commit topildi. Hozirgi ishga tegmasdan uni saqlab qolishning eng xavfsiz yo'li?
+ Unga yangi branch qo'yish
- `git reset --hard` bilan unga o'tish
- Repozitoriyni qaytadan ko'chirib olish
- Hash'ni qog'ozga yozib qo'yish
> `git branch nom HASH` hozirgi branch'ni o'zgartirmaydi.

## reflog

Hamkasbingiz o'z kompyuterida commit'ni yo'qotdi. Uni **sizning** reflog'ingizdan topsa bo'ladimi?
+ Yo'q, reflog har kompyuterda alohida
- Ha, reflog serverda umumiy saqlanadi
- Ha, agar branch nomi bir xil bo'lsa
- Ha, lekin faqat 30 kun ichida
> Reflog serverga yuborilmaydi. U o'z kompyuterida `git reflog` yozishi kerak.
