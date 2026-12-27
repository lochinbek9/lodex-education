## murakkablik
Bu funksiyaning vaqt murakkabligi qanday?
```python nocheck
def takror(s):
    for i, x in enumerate(s):
        if x in s[i + 1:]:
            return True
    return False
```
+ O(n²)
- O(n)
- O(n log n)
- O(1)
> Kesim ham, `in` ham har qadamda O(n). To'plam bilan bu masala O(n) da yechiladi: `len(set(s)) != len(s)`.

## murakkablik
`list.append` ba'zan butun ro'yxatni ko'chiradi, lekin O(1) deyiladi. Nega?
+ Ko'chirish kam bo'ladi va narxi hamma qo'shishga taqsimlanadi
- Ko'chirishni operatsion tizim fonda bajaradi
- Eng yomon holat Big O da hisobga olinmaydi
- Ko'chirish faqat kichik ro'yxatlarda yuz beradi
> Bu amortizatsiyalangan baho: joy zaxira bilan ajratiladi, shuning uchun n ta qo'shish jami O(n) turadi.

## murakkablik
Kirish hajmi 1000 dan 2000 ga oshganda, O(n²) algoritm taxminan necha marta sekinlashadi?
+ 4 marta
- 2 marta
- 1000 marta
- 11 marta
> (2n)² = 4n². O(n) da vaqt 2 marta, O(n log n) da 2 martadan biroz ko'proq oshardi.

## qidirish-saralash
Ikkilik qidiruv ishlashi uchun qanday shart zarur?
+ Ma'lumot saralangan bo'lishi
- Elementlar soni juft bo'lishi
- Elementlar takrorlanmasligi
- Elementlar faqat son bo'lishi
> Har qadamda yarmini tashlab yuborish faqat tartib ma'lum bo'lganda to'g'ri. Shunda 1 million element uchun 20 ga yaqin qadam yetadi.

## qidirish-saralash
Bu kod nima chiqaradi?
```python
from bisect import bisect_left, bisect_right
s = [1, 3, 3, 3, 7]
print(bisect_right(s, 3) - bisect_left(s, 3))
```
+ `3`
- `1`
- `4`
- `2`
> `bisect_left` birinchi 3 ning o'rnini (1), `bisect_right` oxirgisidan keyingi o'rinni (4) beradi. Farqi takrorlar soni.

## qidirish-saralash
Uzunligi k bo'lgan ketma-ket bo'laklar ichidan yig'indisi eng kattasini O(n) da topish uchun qaysi usul mos?
+ Sirpanuvchi oyna
- Ikkilik qidiruv
- Backtracking
- Quickselect
> Oyna surilganda yig'indi qaytadan hisoblanmaydi: chiqqan element ayiriladi, kirgani qo'shiladi.

## malumot-tuzilmalari
Brauzerdagi "Orqaga" tugmasi uchun qaysi tuzilma tabiiy?
+ Stek (LIFO)
- Navbat (FIFO)
- Ikkilik qidiruv daraxti
- To'plam
> Oxirgi ochilgan sahifa birinchi qaytariladi. Python'da stek uchun oddiy ro'yxat yetadi: `append` va `pop`.

## malumot-tuzilmalari
Saralangan qiymatlar oddiy ikkilik qidiruv daraxtiga ketma-ket qo'shildi. Qidiruv murakkabligi qanday bo'ladi?
+ O(n)
- O(log n)
- O(1)
- O(n log n)
> Daraxt bir tomonga cho'zilib, bog'langan ro'yxatga aylanadi. Muvozanatlanadigan daraxtlar (AVL, qizil-qora) shu holatning oldini oladi.

## malumot-tuzilmalari
Qidiruv satrida so'z boshi bo'yicha takliflar chiqarish uchun qaysi tuzilma maxsus mos?
+ Trie
- Stek
- Uyum (heap)
- Xesh-jadval
> Trie'da umumiy boshlanish bitta yo'lda saqlanadi, qidiruv vaqti so'zlar soniga emas, bosh qism uzunligiga bog'liq. Xesh-jadval faqat to'liq kalitni topadi.

## graflar
Vaznsiz grafda ikki tugun orasidagi eng qisqa yo'lni qaysi algoritm topadi?
+ BFS
- DFS
- Topologik saralash
- Quickselect
> BFS tugunlarni masofa bo'yicha qatlamma-qatlam ko'radi, shuning uchun birinchi yetib kelgan yo'l eng qisqasi.

## graflar
Deykstra algoritmi qaysi holatda noto'g'ri natija berishi mumkin?
+ Manfiy vaznli qirra bo'lsa
- Grafda sikl bo'lsa
- Graf yo'naltirilgan bo'lsa
- Vaznlar har xil bo'lsa
> Deykstra eng yaqin tugunni yakuniy deb hisoblaydi, manfiy qirra esa keyin uni yana yaqinlashtirishi mumkin.

## dinamik
Dinamik dasturlash qachon foyda beradi?
+ Kichik masalalar takrorlansa va yechimi kattasiga xizmat qilsa
- Masalani bir-biriga bog'liq bo'lmagan qismlarga ajratish mumkin bo'lsa
- Har qadamda eng yaxshi tanlov umumiy yechimni bersa
- Ma'lumot oldindan saralangan bo'lsa
> Takrorlanuvchi kichik masalalar va optimal tuzilma: ikki shart. Har qadamda eng yaxshisini olish esa ochko'z usul.

## dinamik
Bu kod nima chiqaradi?
```python
from functools import cache
chaqiruv = 0

@cache
def fib(n):
    global chaqiruv
    chaqiruv += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(30)
print(chaqiruv)
```
+ `31`
- `30`
- `900`
- `1346269`
> Memoizatsiya bilan har n (0 dan 30 gacha) bir marta hisoblanadi. Keshsiz bir million uch yuz mingdan ortiq chaqiruv bo'lardi.

## suhbat
Suhbatda masala shartini eshitgach, birinchi nima qilgan ma'qul?
+ Kirish chegaralari va chekka holatlarni aniqlashtirish
- Darhol eng tez algoritmni yozishga kirishish
- Jim turib, tayyor kodni oxirida ko'rsatish
- O'xshash masalani yoddan yozib berish
> Suhbatdosh fikrlash yo'lini baholaydi. Savollar, oddiy yechim, murakkablik bahosi, keyin yaxshilash: bu tartib natijani ham, muloqotni ham ko'rsatadi.
