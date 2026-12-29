Dasturchi vaqtining katta qismini kod muharririda o'tkazadi. Ular ikki turga bo'linadi: **IDE** (to'liq ish muhiti) va **yengil muharrir**.

## IDE

IDE butun loyihani tushunadi: fayllar orasida o'tish, loyihani to'liq hisobga olgan holda nom to'ldirish, versiyalar tizimi, testlar va xato qidirish vositasi bitta oynada. Eng mashhurlari:

- [Visual Studio Code](https://code.visualstudio.com/) — bepul, Windows, macOS va Linux'da ishlaydi. Kengaytmalar bilan IDE darajasiga yetadi.
- [WebStorm](https://www.jetbrains.com/webstorm/) — veb uchun tayyor sozlangan IDE. Notijorat maqsadda bepul, ish uchun pullik.

Nima tanlashni bilmasangiz, VS Code'dan boshlang: bu darslikdagi hamma narsa uchun yetarli.

## Yengil muharrirlar

Ular bitta faylni bir zumda ochib tuzatish uchun qulay: [Sublime Text](https://www.sublimetext.com/), [Notepad++](https://notepad-plus-plus.org/) (Windows), shuningdek terminalda ishlaydigan [Vim](https://www.vim.org/) va [Neovim](https://neovim.io/). Serverga SSH orqali kirganda ko'pincha faqat Vim yoki nano bo'ladi, shuning uchun ularda faylni ochib, o'zgartirib, saqlab chiqishni bilish foydali.

Chegara shartli: yengil muharrir ham kengaytmalar bilan IDE'ga yaqinlashadi.

## VS Code'ni sozlash

**Kengaytmalar.** Boshlanishiga uchtasi yetadi:

- **ESLint** — ehtimoliy xatolarni yozish paytida ko'rsatadi: ishlatilmagan o'zgaruvchi, e'lon qilinmagan nom.
- **Prettier** — kodni saqlashda bir xil ko'rinishga keltiradi. Chekinish va qo'shtirnoq haqida bahs qolmaydi.
- **Live Server** — HTML faylni mahalliy manzilda ochadi va har saqlashda yangilaydi.

**Sozlamalar.** `Ctrl+Shift+P` → `Preferences: Open User Settings (JSON)`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "files.autoSave": "onFocusChange"
}
```

**Tezkor tugmalar.** macOS'da `Ctrl` o'rniga `Cmd`:

| Tugma | Vazifasi |
| --- | --- |
| `Ctrl+P` | Faylni nomi bo'yicha ochish |
| `Ctrl+Shift+F` | Butun loyihadan qidirish |
| `F12` | E'lon qilingan joyga o'tish |
| `F2` | Nomni hamma joyda birga o'zgartirish |
| `Ctrl+D` | Keyingi bir xil so'zni ham belgilash |
| `Alt+↑ / Alt+↓` | Satrni ko'chirish |
| `Ctrl+/` | Satrni izohga aylantirish |

## Birinchi loyiha

1. Papka yarating va uni VS Code'da oching (`File → Open Folder`). Alohida fayl emas, aynan **papka** ochilsa, qidiruv va nom to'ldirish butun loyihada ishlaydi.
2. `index.html` faylini yarating, `!` yozib `Tab` bosing: HTML qolipi chiqadi.
3. `<body>` oxiriga `<script src="script.js"></script>` qo'shing va yoniga `script.js` faylini yarating.
4. Faylni brauzerda oching.

## Brauzerdan tashqarida ishlatish

[Node.js](https://nodejs.org) o'rnatilgan bo'lsa, skript terminalda ham ishlaydi:

```text
node script.js
node --watch script.js
```

Ikkinchisi fayl har saqlanganda dasturni qayta ishga tushiradi.

## AI yordamchilar

Muharrirga o'rnatiladigan AI yordamchi kodning davomini taklif qiladi. O'rganish davrida undan ehtiyot bo'lib foydalaning: tayyor javobni qabul qilish o'z yozganingizdek mustahkam esda qolmaydi. Foydali tartib — avval o'zingiz yozing, keyin yordamchidan kamchiligini ko'rsatishni so'rang.

## Xulosa

Muharrir tanlash did masalasi. Muhimi — uning tezkor tugmalarini, qidiruvini va xato qidirish vositasini yaxshi bilish. Vaqt o'tib boshqasiga o'tsangiz ham, bu ko'nikmalar saqlanadi.
