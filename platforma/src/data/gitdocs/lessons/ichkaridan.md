Shu paytgacha buyruqlarni o'rgandingiz. Endi ular **nima ustida** ishlayotganini ko'ramiz. Git'ning ichi kutilganidan sodda: to'rt xil obyekt va ularga qo'yilgan nomlar. Buni bilgan odam `reset`, `rebase` va «detached HEAD» ni yodlamaydi, tushunadi.

## .git papkasi

```git run
@sayt
ls .git
cat .git/HEAD
cat .git/refs/heads/main
git rev-parse main
```

- `objects/` — hamma mazmun: fayllar, papkalar, commit'lar.
- `refs/` — nomlar: branch, teg, masofadagi branch'lar.
- `HEAD` — «hozir qayerdasiz» degan bitta satr.
- `index` — keyingi commit'ga tayyorlangan ro'yxat.
- `config` — shu repozitoriy sozlamalari.

**Branch — ichida bitta hash yozilgan matn fayl**, 41 bayt. Shuning uchun branch yaratish bir zumda bo'ladi, uni o'chirish esa commit'larni o'chirmaydi.

## To'rt xil obyekt

| Obyekt | Ichida | Nimasi yo'q |
| --- | --- | --- |
| **blob** | Faylning mazmuni | Fayl nomi yo'q |
| **tree** | Papka: nomlar, huquqlar, blob va boshqa tree hash'lari | Sana, muallif |
| **commit** | Bitta tree, ota commit, muallif, sana, xabar | O'zgarishlar ro'yxati |
| **tag** | Izohli teg: qaysi commit, kim, qachon, nima uchun | |

Har birini `git cat-file` bilan ochish mumkin: `-t` turini, `-p` mazmunini ko'rsatadi. Commit'dan boshlab pastga tushamiz:

```git run
@sayt
git cat-file -t HEAD
git cat-file -p HEAD
git cat-file -p HEAD^{tree}
git cat-file -p HEAD:menyu.txt
```

Zanjir shunday: commit → tree → blob. `HEAD:menyu.txt` — «`HEAD` dagi `menyu.txt` ning blob'i».

Commit'da **farq saqlanmaydi**, unda loyihaning to'liq surati bor. `git show` va `git diff` farqni har safar ikki suratni solishtirib hisoblaydi. «Git o'zgarishlarni saqlaydi» degan keng tarqalgan gap shu ma'noda noto'g'ri.

## Hash qayerdan keladi

Hash — mazmundan hisoblangan barmoq izi. Mazmun bir xil bo'lsa, hash ham bir xil, istalgan kompyuterda:

```git run
@sayt
echo "salom" | git hash-object --stdin
echo "salom" | git hash-object --stdin
echo "salom!" | git hash-object --stdin
cp menyu.txt nusxa.txt
git add nusxa.txt
git ls-files -s
```

`menyu.txt` va `nusxa.txt` da bitta hash: mazmun **bir marta** saqlanadi, nom ikkita. Oldingi commit'dan beri o'zgarmagan fayllar ham shunday: yangi tree eski blob'ga ishora qiladi, joy olinmaydi.

Bundan ikki muhim xulosa chiqadi:

1. Commit hash'iga xabar, sana, tree va **otasining hash'i** ham kiradi. Demak eski commit'ni o'zgartirsangiz, undan keyingi **hammasining** hash'i o'zgaradi. Rebase'dan keyin hash'lar almashishining sababi shu.
2. Tarixni sezdirmay o'zgartirib bo'lmaydi. Bitta hash butun o'tmishni tasdiqlaydi.

Hash 40 belgi (SHA-1), yozishda dastlabki 7 tasi odatda yetadi. Yangi repozitoriyni SHA-256 bilan ham ochish mumkin: `git init --object-format=sha256`.

## Buyruqlar aslida nima qiladi

Endi tanish buyruqlarni shu tilda aytamiz:

| Buyruq | Ichkarida |
| --- | --- |
| `git add` | Blob yaratadi, index'ga yozadi |
| `git commit` | Index'dan tree, undan commit yaratadi, branch'dagi hash'ni yangisiga almashtiradi |
| `git branch x` | `refs/heads/x` faylini yozadi |
| `git switch x` | `HEAD` ga `ref: refs/heads/x` yozadi, fayllarni o'sha tree'ga moslaydi |
| `git reset --hard X` | Branch'dagi hash'ni almashtiradi, index va fayllarni moslaydi |
| `git rebase` | Yangi commit'lar yaratadi, branch'ni oxirgisiga qo'yadi. Eskilari joyida |

Detached HEAD ham jumboq emas: `HEAD` faylida branch nomi o'rnida to'g'ridan-to'g'ri hash turibdi.

```git run
@sayt
cat .git/HEAD
git switch --detach HEAD~1
cat .git/HEAD
git switch main
```

## Commit qilinmagan faylni qutqarish

`git add` blob yaratadi, deganmiz. Demak add qilingan, lekin commit qilinmay `reset --hard` bilan yo'qolgan fayl ham **o'chmagan**, faqat nomi yo'q. Reflog uni ko'rsatmaydi, chunki u commit'larni yozadi. Yordam beradigan buyruq — `git fsck`:

```git
git fsck --lost-found
dangling blob 5f2a1c9e...
git cat-file -p 5f2a1c9e
git cat-file -p 5f2a1c9e > reja.txt
```

Bizning terminalda `fsck` yo'q, lekin hash ma'lum bo'lsa, qolgan qismi ishlaydi:

```git run
@sayt
echo "Ertangi reja: somsa qo'shish" > reja.txt
git add reja.txt
git ls-files -s reja.txt
git reset --hard
ls
git cat-file -p 1e166e1
```

Umuman `git add` qilinmagan fayl uchun Git'da hech narsa yo'q. Unda muharrirning o'z tarixi (VS Code'da **Timeline**) qoladi.

## Tozalash

Hech qanday nom yetib bormaydigan obyektlar abadiy turmaydi. `git gc` (Git uni vaqti-vaqti bilan o'zi ham ishga tushiradi) obyektlarni bitta *pack* faylga zichlaydi va eskirganlarini o'chiradi. Reflog odatda 90 kun, branch'larning birortasidan ham ko'rinmaydigan yozuvlari 30 kun saqlanadi. «Yo'qolgan» commit'ni topishga shuncha vaqtingiz bor.

## Ko'p uchraydigan xatolar

- **`.git` ichidagi faylni qo'lda tahrirlash.** O'qish xavfsiz, yozish esa repozitoriyni buzishi mumkin. Har ish uchun buyruq bor.
- **Katta faylni o'chirsam, repozitoriy kichrayadi deb o'ylash.** Blob tarixda qoladi. Video va arxivlar uchun Git LFS yoki boshqa ombor.
- **Loyihani ko'chirganda `.git` ni qoldirib ketish.** U yashirin papka. Usiz bu shunchaki fayllar, tarix yo'q.

## Xulosa

- Blob — mazmun, tree — papka, commit — surat va otasi, tag — izohli nom.
- Commit farqni emas, to'liq suratni saqlaydi. Hash mazmundan hisoblanadi.
- Branch — bitta hash yozilgan fayl, `HEAD` — hozirgi branch nomi.
- `git add` qilingan narsa yo'qolmaydi: `git fsck`, keyin `git cat-file -p`.

--- task
Hamkasb `reja.txt` ni `git add` qilgan, keyin `git reset --hard` yozib yo'qotgan. U `git fsck` dan chiqqan hash'larni `topilma.txt` ga yozib bergan: ular orasida har xil turdagi obyektlar bor.

Kerakli blob'ni toping va mazmunini papkadagi `reja.txt` ga qaytaring. Commit qilish shart emas.
--- setup
@sayt
@ nano reja.txt
| 1. Somsa narxini aniqlash
| 2. Juma aksiyasi
| 3. Yangi suratlar
@ git add reja.txt
@ git rev-parse HEAD~2 > topilma.txt
@ git rev-parse HEAD^{tree} >> topilma.txt
@ git rev-parse HEAD~3:menyu.txt >> topilma.txt
@ git hash-object reja.txt >> topilma.txt
@ git reset --hard
--- checks
fayl reja.txt bor :: reja.txt hali yo'q.
fayl reja.txt = 1. Somsa narxini aniqlash\n2. Juma aksiyasi\n3. Yangi suratlar :: reja.txt ichida boshqa narsa turibdi. Har hash'ni git cat-file -t va -p bilan ko'rib chiqing.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- `cat topilma.txt`, keyin har biriga `git cat-file -t HASH`. Fayl mazmuni faqat **blob** da bo'ladi.
- Ikkita blob bor. `git cat-file -p HASH` bilan o'qing, kerakligini `git cat-file -p HASH > reja.txt` bilan saqlang.
--- solution
cat topilma.txt
git cat-file -t 167564f
git cat-file -p 167564f > reja.txt
cat reja.txt
--- wrong
git cat-file -p HEAD~3:menyu.txt > reja.txt
-
cat topilma.txt
-
git cat-file -p HEAD^{tree} > reja.txt

--- task
`main` va `eski` branch'laridagi `menyu.txt` bir xilmi? Fayllarni o'qimasdan, **hash orqali** aniqlang.

- `main` dagi `menyu.txt` **blob**'ining to'liq hash'ini `blob.txt` ga yozing.
- Agar `eski` dagi blob ham xuddi shu bo'lsa, `javob.txt` ga `ha`, aks holda `yoq` deb yozing.
--- setup
@sayt
@ git switch -c eski HEAD~1
@ echo "Eski dizayn" > dizayn.txt
@ git add .
@ git commit -m "Eski dizayn eslatmasi"
@ git switch main
--- checks
fayl blob.txt bor :: blob.txt hali yo'q.
fayl blob.txt = 2f06e8809689fefc7128f72180c06a0cf3fa18c0 :: blob.txt dagi hash main'dagi menyu.txt blob'iniki emas. Commit hash'i bilan adashtirmang.
fayl javob.txt bor :: javob.txt hali yo'q.
fayl javob.txt ~ ^ha$ :: Ikki hash'ni yana bir bor solishtiring.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- `git rev-parse main:menyu.txt` blob hash'ini beradi. `eski:menyu.txt` uchun ham shunday.
- `git rev-parse main:menyu.txt > blob.txt`, keyin `echo ha > javob.txt` yoki `echo yoq > javob.txt`.
--- solution
git rev-parse main:menyu.txt > blob.txt
git rev-parse eski:menyu.txt
cat blob.txt
echo ha > javob.txt
--- alt
git ls-tree main menyu.txt
git ls-tree eski menyu.txt
git hash-object menyu.txt > blob.txt
echo ha > javob.txt
--- wrong
git rev-parse main > blob.txt
echo ha > javob.txt
-
git rev-parse main:menyu.txt > blob.txt
echo yoq > javob.txt
