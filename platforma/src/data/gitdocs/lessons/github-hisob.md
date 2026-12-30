**GitHub** — Git repozitoriylari turadigan eng katta sayt. Git kompyuteringizdagi dastur, GitHub esa uning ustiga qurilgan xizmat: serverdagi nusxa, kodni birga ko'rib chiqish, vazifalar ro'yxati, avtomatik tekshiruvlar. Ish beruvchi ham ko'pincha avval GitHub sahifangizni ochadi.

Bu dars o'z kompyuteringizda va brauzerda bajariladi. Hisobni o'zingiz ochasiz, kurs uni so'ramaydi.

## Hisob ochish

1. `github.com` da **Sign up**. Email ish yoki o'qish uchun doimiy ishlatadiganingiz bo'lsin: hisobni tiklash shunga bog'liq.
2. **Foydalanuvchi nomi.** U har repozitoriy manzilida va rezyumeda turadi: `github.com/aziza-karimova`. Ism-familiyaga yaqin, lotin harfida tanlang. `superkoder2009` besh yildan keyin noqulay bo'ladi. O'zgartirish mumkin, lekin eski havolalar buziladi.
3. Emailga kelgan kodni tasdiqlaysiz.

## Hisobni himoyalash

GitHub hisobi — hamma kodingizga kalit. Kod yozadiganlardan ikki bosqichli kirish talab qilinadi.

- **Settings → Password and authentication → Two-factor authentication**. Telefondagi autentifikator ilovasi SMS'dan ishonchliroq.
- **Recovery codes** ni albatta yuklab olib, telefondan boshqa joyda saqlang. Telefon yo'qolsa, hisobga faqat shular bilan kirasiz.

## Commit'lar sizga yozilishi uchun

GitHub commit muallifini **email** bo'yicha taniydi. `git config user.email` dagi manzil GitHub hisobingizga qo'shilgan bo'lmasa, commit'lar begona odamnikidek ko'rinadi va profilingizda hisoblanmaydi.

```git run
@onlayn
git config user.name
git config user.email
git log -1
```

Email hammaga ko'rinishini istamasangiz: **Settings → Emails → Keep my email addresses private**. GitHub sizga `...@users.noreply.github.com` ko'rinishidagi manzil beradi, uni `git config --global user.email` ga yozasiz.

## SSH kalit nima

GitHub push paytida hisob parolini **qabul qilmaydi**. Kompyuteringizni tanitishning eng qulay yo'li — SSH kalit. U ikki fayldan iborat:

| Fayl | Nima | Kimga beriladi |
| --- | --- | --- |
| `id_ed25519.pub` | Ochiq kalit, qulfga o'xshaydi | GitHub'ga qo'yiladi |
| `id_ed25519` | Yopiq kalit | **Hech kimga**, hech qayerga yuborilmaydi |

## Kalit yaratish va ulash

Buyruqlar uch tizimda ham bir xil (Windows'da **Git Bash** da yozing).

**1. Bor-yo'qligini tekshirish.** Ikkala fayl ko'rinsa, yangisini yaratish shart emas:

```git
ls ~/.ssh
```

**2. Yaratish:**

```git
ssh-keygen -t ed25519 -C "aziza@misol.uz"
```

Fayl joyini so'raganda Enter bosing. Keyin **passphrase** so'raladi: bu kalitning o'z paroli. Noutbuk o'g'irlansa, kalitdan foydalanib bo'lmasligi uchun kerak. Yozayotganda ekranda hech narsa ko'rinmaydi, bu normal.

**3. Ochiq kalitni ko'chirib olish.** Chiqqan bitta uzun satr `ssh-ed25519` bilan boshlanadi:

```git
cat ~/.ssh/id_ed25519.pub
```

**4. GitHub'ga qo'yish.** **Settings → SSH and GPG keys → New SSH key**. Title: qaysi kompyuter (`Ish noutbuki`). Key: ko'chirilgan satr butunligicha.

**5. Tekshirish:**

```git
ssh -T git@github.com
```

Birinchi ulanishda server haqiqiyligini so'raydi va izini ko'rsatadi. GitHub'ning ED25519 izi: `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`. Mos kelsa, `yes` deb yozing. Kutilgan javob: `Hi aziza! You've successfully authenticated, but GitHub does not provide shell access.` Oxirgi qismi xato emas, ulanish ishladi.

## HTTPS'dan SSH'ga o'tish

Kalit faqat SSH manzil bilan ishlaydi. Repozitoriy HTTPS bilan olingan bo'lsa, manzilni almashtirasiz:

```git run
@onlayn
git remote -v
git remote set-url origin git@github.com:aziza/sayt.git
git remote -v
git push
```

HTTPS'da qolmoqchi bo'lsangiz ham mumkin: Windows va macOS'dagi Git birinchi push'da brauzerni ochib, GitHub'ga kirishni so'raydi va eslab qoladi. Yana bir yo'l — GitHub'ning o'z dasturi: `gh auth login`.

## Repozitoriy ochish

GitHub'da o'ng yuqoridagi **+ → New repository**:

- **Repository name:** qisqa, lotin harfi va chiziqcha: `oshxona-sayti`.
- **Public** — hamma ko'radi, portfolio uchun. **Private** — faqat siz va taklif qilganlaringiz.
- **Add README, .gitignore, license.** Kompyuterda tayyor loyiha bo'lsa, **hech birini qo'shmang**. Noldan boshlayotgan bo'lsangiz, qo'shib, keyin `git clone` qiling.

Keyin GitHub ko'rsatgan manzilni [ulaysiz](/git/clone): `git remote add origin ...`, `git push -u origin main`.

## Ulanish xatolari

| Xabar | Sabab | Yechim |
| --- | --- | --- |
| `Permission denied (publickey)` | GitHub bu kompyuterning kalitini tanimaydi | Kalit yaratilgan va GitHub'ga qo'yilganmi? `ssh -T git@github.com` |
| `Password authentication is not supported` | HTTPS'da hisob paroli yozilgan | Brauzer orqali kiring, token yoki SSH ishlating |
| `Repository not found` | Imlo xato yoki ruxsat yo'q | `git remote -v`, qaysi hisob bilan kirganingiz |
| `Permission to ... denied to ...` | Boshqa hisob kaliti ishlayapti | `ssh -T` javobidagi ismga qarang |

## Ko'p uchraydigan xatolar

- **Yopiq kalitni ko'chirib qo'yish.** Oxirida `.pub` bo'lishi shart. Yopiq kalit bir joyga chiqib ketgan bo'lsa, uni GitHub'dan o'chirib, yangisini yarating.
- **Bitta kalitni hamma kompyuterga ko'chirish.** Har kompyuterga o'z kaliti: bittasi yo'qolsa, faqat shuni o'chirasiz.
- **Umumiy kompyuterda** (o'quv markazi, kutubxona) kalit qoldirish. Ish tugagach, GitHub'dan o'chiring.

## Xulosa

- Ikki bosqichli kirishni yoqing, tiklash kodlarini saqlang.
- `git config user.email` GitHub'dagi email bilan bir xil bo'lsin.
- `ssh-keygen -t ed25519`, `.pub` faylni GitHub'ga, tekshirish: `ssh -T git@github.com`.
- SSH uchun manzil `git@github.com:ism/loyiha.git` ko'rinishida bo'ladi.

--- task
SSH kalitni yaratib, GitHub'ga qo'ydingiz. Loyiha esa hali HTTPS manzil bilan ulangan va yuborilmagan bitta commit bor:

- `origin` manzilini SSH ko'rinishiga o'tkazing: egasi `aziza`, repozitoriy `sayt`;
- commit'ni yuboring.
--- setup
@onlayn
@ echo "Norin 32000" >> menyu.txt
@ git commit -am "Menyuga norin qo'shildi"
--- checks
manzil origin ~ ^git@github.com:aziza/sayt(\.git)?$ :: origin manzili SSH ko'rinishida emas. Andoza: git@github.com:ega/nom.git
yuborilgan main :: Commit hali serverga yuborilmagan.
saqlangan :: Tarix o'zgarib ketgan.
--- hints
- SSH manzilda `https://` yo'q, `github.com` dan keyin esa `/` emas, `:` turadi.
- `git remote set-url origin git@github.com:aziza/sayt.git`, keyin `git push`.
--- solution
git remote -v
git remote set-url origin git@github.com:aziza/sayt.git
git push
git status
--- alt
git remote remove origin
git remote add origin git@github.com:aziza/sayt.git
git push -u origin main
--- wrong
git push
-
git remote set-url origin git@github.com:aziza/sayt.git
-
git remote set-url origin git@github.com/aziza/sayt.git
git push

--- task
Ish noutbukida commit'lar GitHub'da sizniki bo'lib ko'rinmayapti: `user.email` noto'g'ri sozlangan ekan. GitHub hisobingizdagi email: `aziza@misol.uz`

- sozlamani tuzating;
- keyin `menyu.txt` ga `Somsa 8000` satrini qo'shib, commit qiling va yuboring.
--- setup
@onlayn
@ git config --global user.email "aziza@ish-noutbuk"
--- checks
head menyu.txt ~ Somsa :: menyu.txt dagi yangi satr commit qilinmagan.
muallif HEAD = aziza@misol.uz :: Yangi commit hali eski email bilan qilingan. Avval sozlama, keyin commit.
yuborilgan main :: Commit serverga yuborilmagan.
butun main :: Serverdagi eski commit'lar o'zgarib ketgan.
--- hints
- Avval `git config user.email` bilan hozirgi qiymatni ko'ring. Sozlama faqat keyingi commit'larga ta'sir qiladi.
- `git config --global user.email "aziza@misol.uz"`, satr qo'shish, commit, `git push`.
--- solution
git config user.email
git config --global user.email "aziza@misol.uz"
echo "Somsa 8000" >> menyu.txt
git commit -am "Menyuga somsa qo'shildi"
git log -1
git push
--- alt
git config user.email aziza@misol.uz
echo "Somsa 8000" >> menyu.txt
git commit -am "Somsa"
git push
--- wrong
echo "Somsa 8000" >> menyu.txt
git commit -am "Somsa"
git config --global user.email "aziza@misol.uz"
git push
-
git config --global user.email "aziza@misol.uz"
echo "Somsa 8000" >> menyu.txt
git commit -am "Somsa"
