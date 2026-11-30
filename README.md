# 8-sinf Informatika (II-chorak, II bob — 1–21-mavzular) Interaktiv O‘quv Platformasi

8-sinf Informatika fanining II bobidagi barcha **21 ta mavzu** uchun mo‘ljallangan, qo‘shimcha manbaga ehtiyoj qoldirmaydigan **All-in-One** LMS va interaktiv darslik platformasi.

## Asosiy imkoniyatlar
- **21 ta to‘liq kengaytirilgan darslik modullari (Lazy Loading):** Har bir dars 7 qismdan iborat (hayotiy kirish, maydalab tushuntirilgan nazariya, 3–4 ta qatorma-qator tahlilli Java kod, ko‘p uchraydigan xatolar, jonli laboratoriya, 5 pog‘onali amaliy masalalar va 5 ta tezkor mini-test).
- **8 ta Jonli Interaktiv Laboratoriya:** ASCII & `char` konvertor, String metodlari sinovxonasi, Call-Stack & Scope simulyatori, Rekursiya vizualizatori, Stack/Queue & Qavslar tekshirgich, LinkedList Node konstruktori, Binary Search & Insertion Sort vizualizatori, Big O kalkulyatori.
- **Jonli Java Kompilyator (Piston API):** Avto-to‘g‘rilash (`public class Main`, burchakli tirnoqlar), bo‘sh `Stdin` ogohlantirishi, o‘zbekcha xato izohlari, `localStorage` auto-save va Admin tomonidan `Ctrl+V` cheklovi.
- **Ko‘p sinfli tizim (8-A, 8-B + yangi sinflar):** Har bir sinf uchun alohida ochiq mavzular chegarasi, e’lonlar, Top-10 reyting, Gradebook va Excel/CSV eksport.
- **Antigravity Batch Eksport/Import:** API kalitsiz `ungraded_submissions.json` yuklab olish va `graded_results.json` ni Preview modal orqali bazaga import qilish.
- **BSB-3 (9-mavzu) va BSB-4 (20-mavzu):** 15 tadan aralashtiriladigan test, 3 tadan amaliy kod masalasi, 35 daqiqalik taymer va 1 marta topshirish cheklovi.
- **Demo / Fallback rejimi:** `.env` kiritilmagan bo‘lsa ham avtomatik LocalStorage rejimida ishlaydi.

---

## 1. Supabase bazasini ulash
1. [supabase.com](https://supabase.com) saytida yangi loyiha yarating.
2. **SQL Editor** bo‘limiga kiring va loyihadagi [`supabase_schema.sql`](supabase_schema.sql) fayli ichidagi barcha SQL kodni nusxalab **Run** tugmasini bosing.
3. **Project Settings → API** bo‘limidan `Project URL` va `anon public` kalitini oling.
4. Loyiha ildizida `.env` faylini yarating (`.env.example` asosida):
   ```env
   VITE_SUPABASE_URL=https://sizning-loyihangiz.supabase.co
   VITE_SUPABASE_ANON_KEY=sizning-anon-kalitingiz
   ```

## 2. GitHub + Vercel'ga deploy qilish
1. Loyihani GitHub repository'ga yuklang (`git init`, `git add .`, `git commit -m "Initial"`, `git push`).
2. [vercel.com](https://vercel.com) ga kiring va **Add New Project** orqali GitHub repozitoriyangizni tanlang.
3. **Environment Variables** bo‘limiga `VITE_SUPABASE_URL` va `VITE_SUPABASE_ANON_KEY` qiymatlarini kiriting.
4. **Deploy** tugmasini bosing (`vercel.json` SPA routing uchun allaqachon sozlangan).

## 3. Boshlang‘ich kirish ma’lumotlari
- **Admin (O‘qituvchi):** Login: `admin` | Parol: `admin123`
- **8-A demo o‘quvchi:** Login: `aziz_8a` | Parol: `12345`
- **8-B demo o‘quvchi:** Login: `sardor_8b` | Parol: `12345`
