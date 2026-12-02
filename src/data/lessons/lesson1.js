const lesson1 = {
  id: 1,
  supplement: {
    goal: "Bitta belgi, uning kodi va raqamning son qiymatini farqlash. Belgilar massivini yaratib, uni indeks va sikl yordamida o‘qish hamda o‘zgartirish.",
    outcomes: [
      "`char` va `String` uchun mos tirnoqni tanlaysiz.",
      "`'7'`, uning kodi `55` va son qiymati `7` ni izohlaysiz.",
      "`char[]` ichidagi elementni o‘qiysiz, almashtirasiz va `length` yordamida chegarani topasiz.",
      "`for` siklida raqam belgilarini sanaysiz va kichik lotin harflarini tanib, katta harfga o‘girasiz."
    ],
    sections: [
      {
        title: "Bitta belgi va matn",
        paragraphs: [
          "Klaviaturada `A` tugmasini bosganingizni tasavvur qiling. Dastur faqat bitta lotin harfi, bitta raqam belgisi yoki tinish belgisi bilan ishlasa, `char` qulay. Ism, gap yoki bir nechta belgidan iborat yozuv uchun `String` ishlatiladi.",
          "`char harf = 'A';` yozuvida `char` qiymatning turi, `harf` o‘zgaruvchining nomi, `=` qiymat berish amali, `'A'` esa qiymat. Bitta tirnoq `char`ni bildiradi. `String matn = \"A\";` yozuvida qo‘shtirnoq satrni bildiradi. Bu satr hozir bir harfli, lekin `\"Ali\"` yoki `\"\"` kabi qiymatlarni ham saqlay oladi.",
          "`char harf = \"A\";` kompilyatsiyadan o‘tmaydi, chunki `\"A\"` satr. `'AB'` ham yaroqsiz, chunki ikkita harfni bitta `char`ga joylab bo‘lmaydi. Aniqrog‘i, Java `char`i bitta 16 bitli UTF-16 kod birligini saqlaydi. Oddiy lotin harfi uchun bittasi yetadi, ayrim emojilar uchun ikkita kerak. Bu dars mashqlarida faqat ko‘rsatilgan ASCII belgilaridan foydalanamiz."
        ]
      },
      {
        title: "Belgi, kod va son qiymati",
        paragraphs: [
          "Unicode belgilarga kod nuqtalari belgilaydi. ASCII 0–127 oralig‘idagi 128 ta kodni belgilaydi. Bu oraliqda Unicode va ASCII qiymatlari bir xil. Masalan, `'A'` kodi 65, `'0'` kodi 48, `'7'` kodi 55.",
          "Avval `char belgi = '7';` yozamiz. `System.out.println(belgi);` belgining o‘zini, ya’ni ekranda `7` ni ko‘rsatadi. `(int) belgi` esa kod birligini butun songa o‘giradi va `55` beradi. Bu kod bilan raqamning qiymati ikki xil ma’lumotdir.",
          "Raqamning son qiymati kerak bo‘lsa, `belgi >= '0' && belgi <= '9'` bilan oraliqni tekshiramiz. `&&` uchun ikkala shart ham bajarilishi kerak. So‘ng `int qiymat = belgi - '0';` yozamiz. Java kodlarni ayiradi, ya’ni `55 − 48 = 7`. Ekranda ikkala `7` bir xil ko‘rinsa ham, birinchisi `char`, oxirgisi `int`. Hisob-kitobda qiymatdan foydalanamiz."
        ]
      },
      {
        title: "Massivni yaratish, o‘qish va almashtirish",
        paragraphs: [
          "`char[] yorliq = {'K', '7', '!'};` uchta belgiga joy ajratadi. `char[]` tur, `yorliq` massiv nomi, figurali qavs ichidagi qiymatlar esa elementlar. Indeks elementning o‘rnini bildiradi va 0 dan boshlanadi.",
          "`yorliq[0]` belgisi `'K'`, `yorliq[1]` belgisi `'7'`, `yorliq[2]` belgisi `'!'`. `char ikkinchi = yorliq[1];` ikkinchi elementni o‘qiydi. `yorliq[1] = '3';` esa o‘sha elementni almashtiradi. Endi massivda K, 3, ! turadi. Elementlar soni o‘zgarmaydi.",
          "`yorliq.length` elementlar sonini, ya’ni 3 ni beradi. Qavs yozilmaydi. `matn.length()` esa `String` metodi. Massivning oxirgi indeksi `yorliq.length - 1`, bu misolda 2. `yorliq[3]` mavjud emas, shuning uchun unga murojaat qilish bajarilish xatosini keltiradi."
        ]
      },
      {
        title: "for siklida belgilarni tekshirish",
        paragraphs: [
          "`for (int i = 0; i < a.length; i++)` yozuvida `i = 0` birinchi indeksdan boshlaydi. `i < a.length` har kirishdan oldin indeks mavjudligini tekshiradi. `i++` bajarilgan qadamdan so‘ng keyingi o‘ringa o‘tadi. Uchta elementda `i` qiymatlari 0, 1, 2 bo‘ladi. `i` 3 ga yetganda sikl tugaydi.",
          "Raqam belgilarini sanash uchun sikldan oldin `int soni = 0;` deb yozing. Har qadamda `char c = a[i];` bilan belgini oling. `c >= '0' && c <= '9'` rost bo‘lsa, `soni++` hisoblagichni bittaga oshiradi. Masalan, `A`, `0`, `9`, `#` ketma-ketligida hisoblagich 0, 1, 2, 2 bo‘ladi. Raqam qiymatlarini qo‘shish boshqa amal. Sanashda `'0'` ham bitta raqam hisoblanadi.",
          "Kichik lotin harfini `c >= 'a' && c <= 'z'` bilan aniqlang. `Character.toUpperCase(c)` mos katta harfni qaytaradi. Massiv o‘zgarishi uchun natijani `a[i]` ga saqlang. Masalan, `a` → `A`, `z` → `Z`. `.` va `7` shartga tushmagani uchun o‘z joyida qoladi.",
          "Mashqda kirish bitta joysiz yozuv bo‘lsa, `sc.next()` uni `String` sifatida o‘qiydi. `matn.toCharArray()` belgilarni yangi massivga ko‘chiradi. O‘zgartirilgan massivdan qayta matn olish uchun `new String(a)` ishlatiladi."
        ]
      },
      {
        title: "Ketma-ket harflar va alifbo chegarasi",
        paragraphs: [
          "`'f'` dan boshlab ketma-ket harflarni olish uchun joriy indeksni boshlang‘ich belgi kodiga qo‘shing. Java qo‘shish natijasini `int` qiladi, shuning uchun uni massivga yozishdan oldin `char`ga o‘giring. `f` dan boshlangan besh o‘rinda f, g, h, i, j turadi.",
          "Alifbo bo‘ylab aylanadigan siljishda kodni avval 0–25 indeksiga o‘tkazing. Masalan `z` ning o‘rni 25. Birga siljitilganda 26 hosil bo‘ladi, `26 % 26` esa 0. 0-o‘rindagi harf `a`. Shartsiz kod qo‘shish bunday aylanib o‘tishni bajarmaydi."
        ]
      },
    ],
    examples: [
      {
        title: "Massivning ikkinchi elementini o‘qish va almashtirish",
        code: "public class Main {\n    public static void main(String[] args) {\n        char[] yorliq = {'K', '7', '!'};\n        System.out.println(yorliq.length);\n        System.out.println(yorliq[1]);\n\n        yorliq[1] = '3';\n        System.out.println(new String(yorliq));\n    }\n}",
        output: "3\n7\nK3!",
        steps: [
          "Kirish talab qilinmaydi. Dastur figurali qavsdagi uchta qiymatdan boshlaydi. `length` ularni sanaydi va birinchi qatorda `3` chiqadi.",
          "Indekslar 0 dan boshlanadi. `yorliq[1]` ikkinchi belgini o‘qiydi, shuning uchun ikkinchi qatorda `7` chiqadi.",
          "Ikkinchi belgiga `'3'` qiymati yoziladi. `new String(yorliq)` uchta elementni bir satrga yig‘adi va oxirgi qatorda `K3!` chiqadi."
        ]
      },
      {
        title: "Raqam belgisi, uning kodi va son qiymatini chiqarish",
        input: "7",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char belgi = sc.next().charAt(0);\n\n        if (belgi < '0' || belgi > '9') {\n            System.out.println(\"Raqam emas\");\n            return;\n        }\n\n        System.out.println(belgi);\n        System.out.println((int) belgi);\n        System.out.println(belgi - '0');\n    }\n}",
        output: "7\n55\n7",
        steps: [
          "Bitta belgi kiriting. `next()` `\"7\"` satrini o‘qiydi, `charAt(0)` undan `'7'` belgisini oladi.",
          "`||` ikki shartdan biri rost bo‘lsa ishlaydi. `'7'` raqam oralig‘idan tashqarida emas, shuning uchun dastur davom etadi. Masalan, `A` kiritilsa, faqat `Raqam emas` chiqadi.",
          "Birinchi `println` belgini chiqaradi. Ikkinchisi `(int)` orqali `55` kodini chiqaradi. Uchinchisi `55 − 48` ni hisoblaydi va son qiymati `7` ni chiqaradi."
        ]
      },
      {
        title: "Siklda har bir belgini tekshirish",
        code: "public class Main {\n    public static void main(String[] args) {\n        char[] a = {'b', '0', '.', '9'};\n        int soni = 0;\n\n        for (int i = 0; i < a.length; i++) {\n            char c = a[i];\n            if (c >= '0' && c <= '9') {\n                soni++;\n            }\n            if (c >= 'a' && c <= 'z') {\n                a[i] = Character.toUpperCase(c);\n            }\n            System.out.println(i + \": \" + a[i] + \" \" + soni);\n        }\n    }\n}",
        output: "0: B 0\n1: 0 1\n2: . 1\n3: 9 2",
        steps: [
          "Kirish talab qilinmaydi. Massivda `b`, `0`, `.`, `9` bor. Chiqishning har qatorida indeks, shu o‘rindagi belgi va shu paytgacha sanalgan raqamlar soni yoziladi.",
          "`i = 0` da `b` kattalashib `B` bo‘ladi. Raqamlar soni 0. `i = 1` da `'0'` raqam sifatida sanaladi, hisoblagich 1 bo‘ladi.",
          "`i = 2` da nuqta harf ham, raqam ham bo‘lmagani uchun o‘zgarish yo‘q. `i = 3` da `'9'` topiladi va hisoblagich 2 bo‘ladi. `i` 4 ga yetganda sikl tugaydi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "O‘rtadagi harf",
        text: "Bir qatordagi uchta harfdan faqat o‘rtadagisini, kiritilgan registrda, bitta qatorda chiqaring.",
        constraints: "Aniq 3 ta ASCII lotin harfi (`A`–`Z` yoki `a`–`z`). Bo‘sh joy yo‘q. Harflarni `char[]` da saqlang.",
        samples: [
          {
            input: "KIT",
            output: "I"
          },
          {
            input: "xYz",
            output: "Y"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Yorliqdagi raqamlar",
        text: "Yorliqdagi raqam belgilarini sanang. Chiqishda faqat ularning soni yozilsin.",
        constraints: "Bitta qatorda 1–50 ta belgi. Faqat `A`–`Z`, `a`–`z` va `0`–`9`, bo‘sh joysiz. `'0'` ham bitta raqam belgisi.",
        samples: [
          {
            input: "A1B27",
            output: "3"
          },
          {
            input: "kitob",
            output: "0"
          },
          {
            input: "007",
            output: "3"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Yorliqni tartibga keltirish",
        text: "Har bir kichik lotin harfini katta harfga almashtiring. Nuqtalar va raqamlar o‘sha indekslarda qolsin. Chiqishda faqat o‘zgargan yorliq yozilsin.",
        constraints: "Bitta qatorda 1–50 ta belgi. Faqat `a`–`z`, `0`–`9` va `.`; bo‘sh joy yo‘q. Natija uzunligi kirish uzunligiga teng.",
        samples: [
          {
            input: "a.bz",
            output: "A.BZ"
          },
          {
            input: "..7z0a",
            output: "..7Z0A"
          },
          {
            input: "0.",
            output: "0."
          }
        ]
      }
    ],
    recap: "`'A'` belgi, `\"A\"` satr. `(int) '7'` kodi 55, `'7' - '0'` son qiymati 7. Massivni 0 dan `length - 1` gacha o‘qing. Sikl ichida raqam va kichik harfni alohida shartlar bilan tekshiring.",
    questions: [
      "`char c = \"A\";` nega xato? Bu yozuvni ikki xil usulda qanday tuzatish mumkin?",
      "`'7'`, `55` va `7` uchalasi qaysi turdagi ma’lumotni ifodalaydi?",
      "To‘rt elementli massivda birinchi va oxirgi indeks nechaga teng?",
      "Nega sikl sharti `i < a.length` bo‘ladi?",
      "`a0.z9` ketma-ketligida raqam hisoblagichi qaysi qadamlarda o‘zgaradi?"
    ],
    readiness: "Uchta belgi berilganda indeks jadvalini mustaqil yozing. Kod qiymati, raqam qiymati va raqamlar soni so‘ralganini ajrating. Siklni qog‘ozda kuzating va odatiy holatdan tashqari raqamsiz hamda bitta elementli kirishni tekshira oling."
  },
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Belgili o‘zgaruvchilar. Belgili massivlar',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE (yoki onlayn Java kompilyator)',
  labId: 'ascii-char',
  labTitle: '1-laboratoriya: ASCII & char Konvertor',
  goals: [
    'char ma’lumot turi va uning Unicode bilan bog‘liqligini o‘rganish;',
    'belgi o‘zgaruvchilarini e’lon qilish va ular ustida arifmetik amallar bajarishni mashq qilish;',
    'belgi va sonlar orasidagi yashirin bog‘lanishni (ASCII kodlar) tushunish;',
    'char[] massivini yaratish va uni tahlil qilishni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'char turi, ASCII/Unicode', duration: '15 daq' },
    { label: 'char[] massivi', duration: '15 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Telefoningizdagi SMS va klaviatura siri',
    story:
      "Klaviaturada A harfini yozsangiz, dastur uni belgi sifatida o‘qishi mumkin. Java’da `'A'` kod birligining son qiymati 65. Shu yerda ekranda ko‘rinadigan harf va uning kodini ajratib o‘rganamiz.",
    whyNeeded:
      'Dasturlashda parollar tekshirish (katta harf bormi, raqam bormi?), matnlarni shifrlash (Sezar shifri), so‘zlarni tahlil qilish va matn muharrirlarini yaratish uchun aynan belgilar (char) va ularning yashirin raqamli kodlarini bilish shart!',
  },
  theory: [
    {
      sn: '§1',
      title: 'char ma’lumot turi — takrorlash va chuqurlashtirish',
      blocks: [
        {
          type: 'p',
          text: 'I bobning 2-darsida siz `char` turi bilan yuzaki tanishgan edingiz — «bitta belgini saqlaydigan tur» sifatida. Bugun bu turni yanada chuqurroq, uning ichki «siri»ni ochib o‘rganamiz — chunki aynan shu bilim keyingi darslarda (String, satrlar bilan ishlash) muhim asos bo‘ladi.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: "<b>char</b> — Java’da bitta 16 bitli UTF-16 kod birligini saqlovchi tur. Oddiy lotin harflari va ASCII raqamlari uchun bir dona `char` yetadi. Ayrim belgilar, masalan ko‘plab emoji, ikkita kod birligi bilan ifodalanadi. Belgi literali bitta tirnoq ichida yoziladi.",
        },
        {
          type: 'code',
          code: `char harf = 'A';\nchar raqam = '7';\nchar belgi = '@';\nchar boshJoy = ' '; // bo'sh joy ham bitta belgi!`,
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ \' va " ni chalkashtirmang!',
          text: "`char c = \"A\";` xato, chunki qo‘shtirnoq `String` qiymatini bildiradi. `char c = 'A';` to‘g‘ri. `'AB'` ham xato, chunki bu ikki kod birligini o‘z ichiga oladi.",
        },
      ],
    },
    {
      sn: '§2',
      title: 'Har bir belgi — aslida son! (ASCII va Unicode jadvali)',
      blocks: [
        {
          type: 'p',
          text: 'Bu darsning eng muhim va eng qiziq g‘oyasi shu: kompyuter «A» harfini «A» sifatida emas, balki muayyan bir <b>son</b> sifatida eslab qoladi. Tasavvur qiling, sinfdagi har bir o‘quvchiga jurnalda tartib raqami berilganidek, dunyodagi barcha belgilarga ham maxsus raqamli kod berilgan.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🏛️ Unicode va ASCII jadvallari qanday ishlaydi?',
          text: "<b>ASCII</b> 0–127 kodlarni, jumladan lotin harflari, raqamlar va boshqaruv belgilarini belgilaydi. <b>Unicode</b> ko‘proq belgilarga kod nuqtalari beradi; uning birinchi 128 kodi ASCII bilan mos. <b>UTF-16</b> bu kodlarni ifodalash usuli. Bitta Java `char`i bitta UTF-16 kod birligini saqlaydi.",
        },
        {
          type: 'table',
          headers: ['Belgi', 'ASCII / Unicode kodi', 'Tushuntirish'],
          rows: [
            ['\'0\' .. \'9\'', '48 .. 57', 'Raqam belgilari ketma-ket joylashgan'],
            ['\'A\' .. \'Z\'', '65 .. 90', 'Katta lotin harflari (26 ta)'],
            ['\'a\' .. \'z\'', '97 .. 122', 'Kichik lotin harflari (har biridan 32 ga katta)'],
            ['\' \' (probel)', '32', 'Bo‘sh joy belgisi'],
          ],
        },
        {
          type: 'p',
          text: "`char` dan `int` ga o‘tish avtomatik: `int kod = 'A';` natijasi 65. Hisoblangan butun sonni `char`ga qaytarishda `(char)` yoziladi, masalan `char keyingi = (char) (kod + 1);`. Avval qiymat tashqariga chiqmaganini tekshiring. `char c = 65;` kabi diapazonga sig‘adigan butun konstantani Java ayrim hollarda castsiz ham qabul qiladi.",
        },
        {
          type: 'p',
          text: 'ASCII jadvalida katta va kichik lotin harflari orasida doim <b>32</b> birlik farq bor (`\'a\' - \'A\' = 97 - 65 = 32`). Shu sababli katta harfga 32 qo‘shsak kichik harf, kichik harfdan 32 ayirsak katta harf hosil bo‘ladi!',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Character sinfining tayyor yordamchi metodlari',
      blocks: [
        {
          type: 'p',
          text: 'Kod yozishda belgining raqam, harf yoki katta-kichik harf ekanligini har safar ASCII kodlar bilan tekshirish o‘rniga Java’dagi tayyor `Character` sinfidan foydalanish juda qulay:',
        },
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi', 'Misol va natija'],
          rows: [
            ['`Character.isDigit(c)`', "Belgi Unicode’da o‘nlik raqam ekanini tekshiradi. Faqat ASCII raqamlari kerak bo‘lsa, `'0'`–`'9'` oralig‘ini tekshiring.", '`Character.isDigit(\'7\')` → `true`'],
            ['`Character.isLetter(c)`', 'Belgi harf ekanligini tekshiradi', '`Character.isLetter(\'A\')` → `true`'],
            ['`Character.isUpperCase(c)`', 'Katta harf ekanligini tekshiradi', '`Character.isUpperCase(\'B\')` → `true`'],
            ['`Character.isLowerCase(c)`', 'Kichik harf ekanligini tekshiradi', '`Character.isLowerCase(\'b\')` → `true`'],
            ['`Character.toLowerCase(c)`', 'Harfni kichik ko‘rinishga o‘tkazadi', '`Character.toLowerCase(\'D\')` → `\'d\'`'],
            ['`Character.toUpperCase(c)`', 'Harfni katta ko‘rinishga o‘tkazadi', '`Character.toUpperCase(\'d\')` → `\'D\'`'],
          ],
        },
      ],
    },
    {
      sn: '§4',
      title: 'char[] — belgilar massivi va Sezar shifri mantig‘i',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: "<b>char[]</b> indeks orqali olinadigan kod birliklari massivi. Elementlar soni `.length` bilan olinadi.",
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Qiziq xususiyat',
          text: "`System.out.println(massiv)` da `massiv` turi `char[]` bo‘lsa, uning elementlari matn kabi chiqariladi. `int[]` uchun elementlarni ko‘rsatishda `Arrays.toString` kerak.",
        },
        {
          type: 'p',
          text: '<b>Sezar shifri mantig‘i:</b> Rim imperatori Yuliy Sezar maxfiy xatlarni yuborishda har bir harfni alifboda 3 ta o‘ringa o‘ngga siljitgan (`\'a\'` → `\'d\'`, `\'b\'` → `\'e\'`). Agar `\'z\'` ga yetib kelsak-chi? Alifbo 26 ta harfdan iborat bo‘lgani uchun qoldiqli bo‘lish (`% 26`) formulasidan foydalanamiz: `(char) (\'a\' + (c - \'a\' + 3) % 26)`. Bu formula `\'x\'`, `\'y\'`, `\'z\'` harflarini chiroyli qilib alifbo boshiga (`\'a\'`, `\'b\'`, `\'c\'`) aylantirib o‘tkazadi!',
        },
        {
          type: 'code',
          code: `char harf = 'e';\nboolean unli = (harf == 'a' || harf == 'e' || harf == 'i' ||\n                harf == 'o' || harf == 'u');`,
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. char va int orasidagi yashirin bog‘lanish (Type-Casting)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char harf = 'A';
        int kod = harf; // avtomatik casting - char'dan int'ga
        System.out.println("'A' ning kodi: " + kod);

        char harf2 = (char) 66; // int'dan char'ga - qo'lda casting
        System.out.println("66 kodli belgi: " + harf2);

        char kichik = 'a';
        char katta = (char) (kichik - 32);
        System.out.println("'a' -> katta: " + katta);

        char keyingiHarf = (char) ('a' + 1);
        System.out.println("'a' + 1 = " + keyingiHarf);
    }
}`,
      output: `'A' ning kodi: 65
66 kodli belgi: B
'a' -> katta: A
'a' + 1 = b`,
      lineByLine: [
        '5-qator: `harf` o‘zgaruvchisiga `\'A\'` belgisi (xotirada 65) saqlandi.',
        '6-qator: `char` kichikroq (2 bayt), `int` kattaroq (4 bayt) bo‘lgani uchun 65 soni avtomatik `kod` ga ko‘chirildi.',
        '9-qator: `66` sonini `char` ga aylantirish uchun `(char)` yozdik, natijada `\'B\'` hosil bo‘ldi.',
        '13-qator: `\'a\'` (97) dan 32 ayirildi → 65, so‘ng `(char) 65` → `\'A\'` ga aylandi.',
        '16-qator: `\'a\' + 1` → 98, `(char) 98` → `\'b\'` chiqadi.',
      ],
    },
    {
      title: '2-misol. Character sinfi metodlari bilan parol tahlili',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] belgiToplam = {'P', 'a', 'r', '0', 'l', '!'};
        int harfSoni = 0, raqamSoni = 0, kattaSoni = 0;

        for (int i = 0; i < belgiToplam.length; i++) {
            char c = belgiToplam[i];
            if (Character.isLetter(c)) {
                harfSoni++;
                if (Character.isUpperCase(c)) {
                    kattaSoni++;
                }
            } else if (Character.isDigit(c)) {
                raqamSoni++;
            }
        }

        System.out.println("Harflar: " + harfSoni);
        System.out.println("Katta harflar: " + kattaSoni);
        System.out.println("Raqamlar: " + raqamSoni);
    }
}`,
      output: `Harflar: 4
Katta harflar: 1
Raqamlar: 1`,
      lineByLine: [
        '5-qator: 6 ta belgidan iborat `char[]` massivi yaratildi.',
        '8-qator: `for` sikli 0-indeksdan 5-indeksgacha massivni aylanadi.',
        '10-qator: `Character.isLetter(c)` belgi harf bo‘lsa `true` qaytaradi.',
        '12-qator: Harf ichida katta harf bor-yo‘qligini `isUpperCase(c)` tekshiradi.',
        '15-qator: Agar harf bo‘lmasa, `isDigit(c)` raqam ekanligini tekshiradi (`\'0\'` topiladi).',
      ],
    },
    {
      title: '3-misol. char[] massivini sikl bilan aylanish va Sezar shifri',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] soz = {'s', 'a', 'l', 'o', 'm'};
        System.out.print("Asl so'z: ");
        System.out.println(soz);

        for (int i = 0; i < soz.length; i++) {
            soz[i] = (char) ('a' + (soz[i] - 'a' + 3) % 26);
        }

        System.out.print("Shifrlangan (Sezar +3): ");
        System.out.println(soz);
    }
}`,
      output: `Asl so'z: salom
Shifrlangan (Sezar +3): vdorp`,
      lineByLine: [
        '5-qator: `{\'s\', \'a\', \'l\', \'o\', \'m\'}` belgilar massivi yaratildi.',
        '7-qator: `System.out.println(soz)` massivni to‘g‘ridan-to‘g‘ri matn kabi chiqaradi.',
        '10-qator: `soz[i] - \'a\'` harfning alifbodagi o‘rnini (0..25) beradi. `+ 3` siljitadi, `% 26` esa \'z\' dan oshib ketsa boshiga qaytaradi.',
        '14-qator: O‘zgargan massiv ekranga chiqariladi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Qo‘sh tirnoq (" ") va yagona tirnoq (\' \') ni adashtirish',
      wrongCode: `char harf = "A"; // XATO: String ni char ga yozib bo'lmaydi`,
      rightCode: `char harf = 'A'; // TO'G'RI: char uchun yagona tirnoq`,
      explanation: 'Java’da qo‘sh tirnoq har doim `String` obyektini, yagona tirnoq esa `char` belgisini bildiradi.',
    },
    {
      title: '2. (char) casting ni unutish',
      wrongCode: `char c = 'a';\nchar keyingi = c + 1; // XATO: possible lossy conversion from int to char`,
      rightCode: `char c = 'a';\nchar keyingi = (char) (c + 1); // TO'G'RI: natijani char ga o'girish`,
      explanation: 'Java’da `char + int` amali bajarilganda natija avtomatik `int` ga aylanadi. Uni qayta `char` ga saqlash uchun `(char)` yozish majburiy.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'char', def: "Bitta 16 bitli UTF-16 kod birligini saqlovchi Java turi." },
      { term: 'ASCII', def: 'Lotin harflari va belgilarga raqamli kod beruvchi eski standart.' },
      { term: 'Unicode', def: 'Dunyodagi deyarli barcha tillar belgilarini qamrab oluvchi keng standart.' },
      { term: 'char[]', def: 'Belgilar ketma-ketligini saqlovchi massiv.' },
    ],
    reviewQuestions: [
      'char va String yozuvida qanday farq bor?',
      'ASCII va Unicode orasidagi farq nima?',
      'Katta va kichik lotin harflari orasida ASCII kodda qancha farq bor?',
    ],
    homework: [
      'Berilgan harfning ASCII kodini (int’ga aylantirib) chiqaruvchi dastur tuzing.',
      '10 ta ketma-ket harfdan iborat char[] massivini «a»dan boshlab avtomatik to‘ldiruvchi dastur tuzing.',
      'Fikrlash uchun savol: «Sezar shifri» — har bir harfni 3 ta o‘ringa siljitish (\'a\' -> \'d\', \'x\' -> \'a\'). Buni arifmetika va % 26 bilan qanday yozish mumkin?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: "Bitta belgining kodi va keyingi belgi",
      description: "'A'–'Y' yoki 'a'–'y' oralig‘idan bitta ASCII lotin harfi beriladi. Birinchi qatorda `Kod: <son>`, ikkinchisida `Keyingi: <harf>` yozing. Masala alifbo oxiridan boshiga qaytishni talab qilmaydi.",
      samples: [
        { input: 'A', output: 'Kod: 65\nKeyingi: B' },
        { input: 'x', output: 'Kod: 120\nKeyingi: y' },
      ],
      hint: '`char c = sc.next().charAt(0);` orqali belgini o‘qing. Kodini olish uchun `(int) c`, keyingi belgi uchun `(char)(c + 1)` yozing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = sc.next().charAt(0);
        System.out.println("Kod: " + (int) c);
        System.out.println("Keyingi: " + (char) (c + 1));
    }
}`,
      solutionExplanation: '`(int) c` belgining raqamli kodini chiqaradi, `(char)(c + 1)` esa kodi 1 ga katta bo‘lgan keyingi belgini chiqaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni shu yerga yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Kichik harfni katta harfga aylantirish',
      description: "Bitta ASCII lotin harfi beriladi. Kichik harfni ASCII arifmetikasi bilan katta harfga aylantiring. Katta harfni o‘z holicha chiqaring.",
      samples: [
        { input: 'm', output: 'M' },
        { input: 'K', output: 'K' },
      ],
      hint: '`if (c >= \'a\' && c <= \'z\')` shartini tekshiring va `(char)(c - 32)` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = sc.next().charAt(0);
        if (c >= 'a' && c <= 'z') {
            c = (char) (c - 32);
        }
        System.out.println(c);
    }
}`,
      solutionExplanation: 'Kichik harflar `97..122` oralig‘ida joylashgan. 32 ayirish orqali `65..90` oralig‘idagi mos katta harfga o‘tiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char c = sc.next().charAt(0);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Keyingi 5 ta harf massivi',
      description: 'Sizga `a` dan `v` gacha bitta kichik lotin harfi beriladi (masalan, `f`). Shu harfdan boshlab, alifbodagi ketma-ket 5 ta harfni `char[]` massivida hosil qiling va chiqaring.',
      samples: [
        {
          input: "f",
          output: "fghij"
        },
        {
          input: "v",
          output: "vwxyz"
        }
      ],
      hint: '`char[] m = new char[5];` yarating va `for (int i = 0; i < 5; i++) m[i] = (char)(bosh + i);` deb to‘ldiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char bosh = sc.next().charAt(0);
        char[] m = new char[5];
        for (int i = 0; i < 5; i++) {
            m[i] = (char) (bosh + i);
        }
        System.out.println(m);
    }
}`,
      solutionExplanation: 'Har bir sikl qadamida `bosh` harfning kodiga `i` qo‘shilib, `(char)` ga o‘giriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char bosh = sc.next().charAt(0);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: '10 ta harfdan iborat avtomatik massiv',
      description: '`\'a\'` harfidan boshlab 10 ta ketma-ket harfdan iborat `char[]` massivini hosil qiling, so‘ngra undagi unli harflar sonini hisoblab chiqaring.',
      samples: [{ input: '', output: 'Massiv: abcdefghij\nUnlilar: 3' }],
      hint: 'Unlilar: `a, e, i, o, u`. `\'a\'` dan `\'j\'` gacha `a, e, i` unlilari bor.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] m = new char[10];
        int unli = 0;
        for (int i = 0; i < 10; i++) {
            m[i] = (char) ('a' + i);
            char c = m[i];
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                unli++;
            }
        }
        System.out.println("Massiv: " + new String(m));
        System.out.println("Unlilar: " + unli);
    }
}`,
      solutionExplanation: 'Sikl davomida massiv ham to‘ldiriladi, ham har bir harf unli ekanligi tekshiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'To‘liq Sezar shifri (aylanib o‘tish bilan)',
      description: "Birinchi qatorda 1–50 ta kichik ASCII lotin harfidan iborat so‘z, ikkinchi qatorda 0–25 oralig‘ida k beriladi. Har harfni k o‘rin oldinga siljiting. z dan keyin a keladi.",
      samples: [
        { input: 'xyz\n3', output: 'abc' },
        { input: 'salom\n1', output: 'tbmpn' },
      ],
      hint: 'Formula: `(char) (\'a\' + (c - \'a\' + k) % 26)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] soz = sc.next().toCharArray();
        int k = sc.nextInt();
        for (int i = 0; i < soz.length; i++) {
            soz[i] = (char) ('a' + (soz[i] - 'a' + k) % 26);
        }
        System.out.println(soz);
    }
}`,
      solutionExplanation: '`soz[i] - \'a\'` 0 dan 25 gacha indeks beradi. `+ k` va `% 26` esa alifbo bo‘ylab aylanib o‘tishni ta’minlaydi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Java’da char qiymati qanday tirnoq ichida yoziladi?',
      options: ['Qo‘sh tirnoq ("A")', 'Yagona tirnoq (\'A\')', 'Qavssiz (A)', 'Backtick (`A`)'],
      correctIndex: 1,
      explanation: 'char faqat bitta belgini saqlaydi va yagona tirnoq (\' \') ichida yoziladi.',
    },
    {
      question: 'ASCII jadvalida katta va kichik lotin harflari orasidagi kod farqi nechaga teng?',
      options: ['16', '26', '32', '64'],
      correctIndex: 2,
      explanation: 'Masalan, \'A\' = 65, \'a\' = 97. Farq: 97 - 65 = 32.',
    },
    {
      question: '`System.out.println((char) 65);` ekranga nima chiqaradi?',
      options: ['65', 'a', 'A', 'Xato beradi'],
      correctIndex: 2,
      explanation: '65 soni ASCII va Unicode jadvalida katta \'A\' harfining kodidir.',
    },
    {
      question: '`Character.isDigit(\'8\')` metodi qanday qiymat qaytaradi?',
      options: ['8', 'true', 'false', '\'8\''],
      correctIndex: 1,
      explanation: 'isDigit() metodi belgi raqam ekanligini tekshirib, boolean (true/false) qaytaradi.',
    },
    {
      question: '`char[] m = {\'U\', \'z\'}; System.out.println(m);` natijasi nima?',
      options: ['Xotira manzili', 'Uz', 'U z', 'Kompilyatsiya xatosi'],
      correctIndex: 1,
      explanation: 'System.out.println(char[]) maxsus xususiyatga ega: massiv belgilarini ketma-ket chiqaradi.',
    },
  ],
};

export default lesson1;
