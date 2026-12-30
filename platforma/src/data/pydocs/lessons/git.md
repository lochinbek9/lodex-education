Git — kod tarixini saqlaydigan tizim. Uni bilmasdan jamoada ishlab bo'lmaydi, shuning uchun u Python bilan teng darajada so'raladi.

## Uch joy

```
papka --git add--> index --git commit--> tarix --git push--> server
```

**Commit** — loyihaning to'liq surati va oldingi commit'ga havola. **Branch** — commit'ga qaraydigan nom, xolos. Shuning uchun branch ochish bepul.

## Kundalik ish

```bash
git switch main
git pull
git switch -c chegirma-hisobi       # yangi branch
# ... kod yozasiz ...
git status                          # nima o'zgardi
git diff                            # aniq nima
git add -p                          # bo'laklab tanlash
git commit -m "Chegirma hisobini qo'shish"
git push -u origin chegirma-hisobi
```

Keyin GitHub'da **pull request** ochiladi, hamkasblar ko'rib chiqadi, testlar o'tadi va `main` ga qo'shiladi. `main` ga to'g'ridan-to'g'ri yozilmaydi.

## Yaxshi commit

- bitta mantiqiy o'zgarish, kichik;
- sarlavha qisqa va buyruq ohangida, nima o'zgargani aytilgan;
- kerak bo'lsa, bo'sh satrdan keyin **nega** ekani.

```
Bo'sh savatda jami hisobni tuzatish

sum() dan oldin max() chaqirilgani uchun bo'sh savat ValueError berardi.
```

"fix", "o'zgarishlar", "final2" — tarixni foydasiz qiladi.

## merge va rebase

```
merge:                       rebase:
main   A---B---C---M         main   A---B---C
            \     /                          \
branch       D---E           branch           D'---E'
```

| | `merge` | `rebase` |
| --- | --- | --- |
| Tarix | asl holida, birlashtiruvchi commit bilan | to'g'ri chiziq |
| Commitlar | o'zgarmaydi | **qayta yoziladi** (yangi xesh) |
| Qachon | umumiy branch'lar | faqat o'zingizning branch'ingiz |

**Oltin qoida:** boshqalar ishlatayotgan branch'ni rebase qilmang.

## Ziddiyat (conflict)

Ikki kishi bir satrni o'zgartirsa, Git o'zi hal qilolmaydi:

```
<<<<<<< HEAD
STAVKA = 12
=======
STAVKA = 15
>>>>>>> chegirma-hisobi
```

Ikkala o'zgarishning **maqsadini** tushuning, to'g'ri variantni yozing, belgilarni o'chiring, testni ishga tushiring, keyin `git add` va `git commit` (rebase'da `git rebase --continue`). Boshi berk bo'lsa: `git merge --abort`.

Git uch tomonlama solishtiradi: umumiy ajdod, sizniki va ularniki. Faqat bir tomon o'zgartirgan joy avtomatik olinadi. Shu tamoyilni mashqda o'zingiz yozasiz.

## Orqaga qaytarish

| Vaziyat | Buyruq |
| --- | --- |
| Fayldagi saqlanmagan o'zgarishni tashlash | `git restore fayl.py` |
| `add` ni bekor qilish | `git restore --staged fayl.py` |
| Oxirgi commit xabarini tuzatish (push qilinmagan) | `git commit --amend` |
| Oxirgi commit'ni ochib, o'zgarishlarni saqlash | `git reset --soft HEAD~1` |
| Push qilingan commit'ni bekor qilish | `git revert <commit>` |
| Vaqtincha chetga olish | `git stash`, `git stash pop` |
| "Hammasini yo'qotdim" | `git reflog` |

`git restore` va `git reset --hard` saqlanmagan ishni **butunlay** o'chiradi. Commit qilingan narsa esa odatda `reflog` orqali topiladi. `git push --force` o'rniga `--force-with-lease`: hamkasbingiz qo'shgan commit'ni bosib ketmaydi.

## .gitignore

```
.venv/
__pycache__/
.env
*.db
.pytest_cache/
```

Sir Git'ga tushib qolsa, uni o'chirib commit qilish **yordam bermaydi**: tarixda qoladi. Birinchi ish — kalitni **bekor qilib**, yangisini olish.

## Kod ko'rigi

Ko'rib chiqayotganda: kod haqida gapiring, odam haqida emas. Savol bering: "Bo'sh ro'yxatda nima bo'ladi?" Muhim va mayda izohni ajrating.

Sizning kodingiz ko'rilganda: izoh — shaxsiy tanqid emas. PR'ni kichik qiling (300 satrgacha) va tavsifida nima, nega va qanday sinalganini yozing.

## O'rganish

Bu dars qisqa kirish. Buyruqlarni sahifaning o'zida bajarib, chuqurroq o'rganish uchun [Git va GitHub kursi](/git) bor.

Bitta mashq loyihasida ataylab ziddiyat yarating va hal qiling, commit'ni `revert` qiling, `rebase` ni sinang. [learngitbranching.js.org](https://learngitbranching.js.org) — vizual mashqlar, [git-scm.com/book](https://git-scm.com/book) — to'liq kitob.
--- task
Git'ning **uch tomonlama birlashtirishini** yozing. `birlashtir(asos, biz, ular)` — uchalasi ham `{fayl: mazmun}` lug'ati. `(natija, ziddiyatlar)` qaytsin:

- faqat bir tomon o'zgartirgan (yoki qo'shgan, o'chirgan) fayl — o'sha tomonniki olinadi;
- ikkala tomon **bir xil** o'zgartirsa, ziddiyat emas;
- har xil o'zgartirsa, fayl nomi `ziddiyatlar` ga tushadi (alifbo tartibida), natijada `biz` niki qoladi. O'chirish ham o'zgarish hisoblanadi.
--- starter
def birlashtir(asos, biz, ular):
    return {**asos, **biz, **ular}, []

asos = {"a.py": "1", "b.py": "1", "c.py": "1"}
biz  = {"a.py": "2", "b.py": "1", "c.py": "5"}
ular = {"a.py": "1", "c.py": "7", "d.py": "9"}
print(birlashtir(asos, biz, ular))
--- checks
_a = {"a": "1", "b": "1", "c": "1"}
_n, _z = birlashtir(_a, {"a": "2", "b": "1", "c": "5"}, {"a": "1", "c": "7", "d": "9"})
assert _n.get("a") == "2", "a ni faqat biz o'zgartirdik: bizniki qolsin."
assert "b" not in _n, "b ni ular o'chirgan, biz tegmaganmiz: natijada bo'lmasin."
assert _n.get("d") == "9", "d ni ular qo'shgan: natijada bo'lsin."
assert _z == ["c"] and _n["c"] == "5", f"c ikki tomonda har xil: ziddiyat. Hozir {_z}."
assert birlashtir({"x": "1"}, {"x": "2"}, {"x": "2"}) == ({"x": "2"}, []), "Bir xil o'zgarish ziddiyat emas."
assert birlashtir({"x": "1"}, {}, {"x": "2"}) == ({}, ["x"]), "Biz o'chirdik, ular o'zgartirdi: ziddiyat, natijada bizniki (yo'q)."
assert birlashtir({"x": "1"}, {}, {}) == ({}, []), "Ikkalasi ham o'chirgan."
assert birlashtir({}, {"z": "1", "y": "1"}, {"z": "2", "y": "3"})[1] == ["y", "z"], "Ziddiyatlar alifbo tartibida."
--- solution
def birlashtir(asos, biz, ular):
    natija, ziddiyat = {}, []
    for f in sorted(asos.keys() | biz.keys() | ular.keys()):
        a, b, u = asos.get(f), biz.get(f), ular.get(f)
        if b == u or u == a:
            tanlov = b
        elif b == a:
            tanlov = u
        else:
            tanlov = b
            ziddiyat.append(f)
        if tanlov is not None:
            natija[f] = tanlov
    return natija, ziddiyat

asos = {"a.py": "1", "b.py": "1", "c.py": "1"}
biz  = {"a.py": "2", "b.py": "1", "c.py": "5"}
ular = {"a.py": "1", "c.py": "7", "d.py": "9"}
print(birlashtir(asos, biz, ular))
--- hints
- Uchala lug'at kalitlarining birlashmasi bo'yicha yuring, .get() yo'q fayl uchun None beradi.
- Tartib: ikkalasi teng → u; ular o'zgartirmagan → biz; biz o'zgartirmagan → ular; aks holda ziddiyat.
--- expected
({'a.py': '2', 'c.py': '5', 'd.py': '9'}, ['c.py'])
