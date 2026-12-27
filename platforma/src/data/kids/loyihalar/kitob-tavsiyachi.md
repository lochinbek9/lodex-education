Siz do'stlarning tanloviga qarab kitob tavsiya qiladigan dastur yozasiz. U kitob nima haqida ekanini bilmaydi: faqat kimga nima yoqqanini solishtiradi. Video va musiqa xizmatlari ham shu g'oyadan foydalanadi, faqat ularda ma'lumot ancha ko'p.

## Kerak bo'ladi

- [To'plamlar](/python/toplamlar), [lug'atlar](/python/lugatlar), [funksiyalar](/python/funksiyalar).

## 1-qadam. Kim kimga o'xshaydi?

Har bir o'quvchiga yoqqan kitoblar to'plam (`set`) bo'lib saqlanadi. `&` ikkala to'plamda bor kitoblarni, `|` hamma kitobni beradi. O'xshashlik — umumiy kitoblar soni jami kitoblar soniga bo'lingani: 0 dan 1 gacha.

```python
def oxshashlik(a, b):
    return len(a & b) / len(a | b)

sardor = {"Shum bola", "Robinzon Kruzo", "Garri Potter"}
laylo = {"Shum bola", "Garri Potter", "Kichkina shahzoda"}
jasur = {"O'tkan kunlar"}

print(sorted(sardor & laylo))
print("Sardor va Laylo:", oxshashlik(sardor, laylo))
print("Sardor va Jasur:", oxshashlik(sardor, jasur))
```

```text
['Garri Potter', 'Shum bola']
Sardor va Laylo: 0.5
Sardor va Jasur: 0.0
```

## 2-qadam. Tavsiya

Har bir kitob ballar yig'adi: uni yoqtirgan odam sizga qancha o'xshasa, kitob shuncha ko'p ball oladi.

```python
YOQQAN = {
    "O'quvchi 1": {"Shum bola", "Robinzon Kruzo", "Garri Potter"},
    "O'quvchi 2": {"Shum bola", "Garri Potter", "Kichkina shahzoda"},
    "O'quvchi 3": {"O'tkan kunlar", "Kecha va kunduz"},
    "O'quvchi 4": {"Robinzon Kruzo", "Garri Potter", "Sirli orol"},
    "O'quvchi 5": {"O'tkan kunlar", "Shum bola", "Kecha va kunduz"},
}

def oxshashlik(a, b):
    return len(a & b) / len(a | b)

def tavsiya(yoqqan, nechta=2):
    ball = {}
    for kitoblar in YOQQAN.values():
        yaqinlik = oxshashlik(yoqqan, kitoblar)
        for kitob in kitoblar - yoqqan:
            ball[kitob] = ball.get(kitob, 0) + yaqinlik
    tartib = sorted(ball, key=lambda k: (-ball[k], k))
    return [(k, round(ball[k], 2)) for k in tartib if ball[k] > 0][:nechta]

print(tavsiya({"Robinzon Kruzo", "Garri Potter"}))
print(tavsiya({"O'tkan kunlar"}))
print(tavsiya({"Alifbe"}))
```

```text
[('Shum bola', 0.92), ('Sirli orol', 0.67)]
[('Kecha va kunduz', 0.83), ('Shum bola', 0.33)]
[]
```

Uchinchi o'quvchi yoqtirgan kitobni boshqa hech kim yozmagan, shuning uchun ro'yxat bo'sh. Bu **sovuq start** muammosi: yangi odam haqida hech narsa ma'lum emas.

## Sinaymiz

Tavsiya yaxshimi? Buni tekshirish uchun bittadan kitobni yashiramiz va dastur uni topa oladimi, qaraymiz.

1. Sinfdoshlaringizdan so'rang: har kim yoqqan 4–6 ta kitobini yozsin. Ism o'rniga raqam qo'ying.
2. Bir o'quvchining bitta kitobini ro'yxatdan olib turing.
3. Qolgan kitoblari bo'yicha 3 ta tavsiya so'rang. Yashirilgan kitob ichida bormi?
4. Buni kamida 10 o'quvchida takrorlab, topilganlar ulushini hisoblang.

## O'ylab ko'ring

1. Bir kitobni deyarli hamma yozgan bo'lsa, tavsiyalar qanday bo'ladi? Kam taniqli yaxshi kitobga nima bo'ladi?
2. Dastur doim o'xshash odamlarning kitobini bersa, bir yildan keyin nima o'zgaradi?
3. O'quvchilarning kitob ro'yxati shaxsiy ma'lumotmi? Kimdan ruxsat so'rash kerak?

## Davom ettiring

- Bo'sh ro'yxat o'rniga eng ko'p yozilgan ikki kitobni qaytaring.
- Har tavsiyaga sabab yozing: «Shum bola yoqqanlar buni ham tanlagan».
- Uchinchi tavsiyani ataylab boshqa turdan tanlang.

## O'qituvchiga

- **1-savolga.** Ommabop kitob hamma ro'yxatda chiqadi va yana ommaboplashadi. Kam taniqlisi hech qachon ball yig'olmaydi.
- **2-savolga.** Tanlov torayadi. «Axborot pufagi» atamasini shu yerda kiriting.
- **3-savolga.** Ism bilan birga — ha. Shuning uchun raqam ishlatiladi. Kichik sinfda raqam ham yetarli emas: noyob kitob egasini fosh qilishi mumkin. Buni oldindan ayting.
- **Qoqiladigan joy.** `kitoblar - yoqqan` yozilmasa, dastur o'qilgan kitobni qayta tavsiya qiladi.
- **Bo'sh to'plam.** Ikkala to'plam ham bo'sh bo'lsa, nolga bo'lish xatosi chiqadi. Kuchli o'quvchilardan shu holatni topib, tuzatishni so'rang.
