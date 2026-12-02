const lesson3 = {
  id: 3,
  supplement: {
    goal: "String metodlari yordamida satrning uzunligini, belgisini va bo‘lagini topish.",
    outcomes: [
      "Satrning uzunligi va bo‘lagini topadi",
      "metod natijasini yangi qiymatga saqlaydi"
    ],
    sections: [
      {
        title: "String, uzunlik va indeks",
        paragraphs: [
          "`String s = \"FAN-08\";` yozuvida `s` satr o‘zgaruvchisidir. `s.length()` bu misolda 6, so‘nggi indeks 5. `s.charAt(5)` oxirgi `'8'` belgisini beradi.",
          "`charAt(s.length())` yozilsa 6-indeks so‘raladi va dastur to‘xtaydi. Bu darsdagi shifrlarda har bir belgi bitta UTF-16 kod birligidan iborat."
        ]
      },
      {
        title: "Ajratgich va satr bo‘lagi",
        paragraphs: [
          "`s.indexOf('-')` birinchi defisning indeksini, defis yo‘q bo‘lsa −1 ni beradi. `substring(a, b)` a dan boshlaydi, b ning o‘zini olmaydi. `substring(a)` a dan satr oxirigacha oladi.",
          "`FAN-08` da defis 3-indeksda. `substring(0, 3)` → FAN, `substring(4)` → 08. Defis talab qilinmagan vazifada −1 ni tekshirmay `substring` ga uzatmang."
        ]
      },
      {
        title: "Natijani saqlash va birlashtirish",
        paragraphs: [
          "`String` o‘zgarmas. `s.toUpperCase()` natijasini o‘zgaruvchiga yozish kerak. Bo‘lim nomlarini yig‘ishda `StringBuilder` ichiga `append` bilan matn qo‘shing. Ajratgichni birinchi bo‘limdan keyingi bo‘limlar oldidan yozsangiz, oxirida ortiqcha vergul qolmaydi."
        ]
      },
      {
        title: "Oxirini tekshirish va satrni teskari yozish",
        paragraphs: [
          "`.endsWith(\".uz\")` satr oxiri aynan shu ko‘rinishda tugaganini tekshiradi. `contains(\"@\")` satr ichida `@` mavjudligini tekshiradi. Talablar birga bajarilishi kerak bo‘lsa, ifodalarni `&&` bilan bog‘lang. Ikki ruxsat etilgan tugashdan kamida bittasi kerak bo‘lsa, ularni qavs ichida `||` bilan bog‘lang.",
          "`replace(\" \", \"\")` oddiy bo‘sh joylarni olib tashlagan yangi satr qaytaradi. `StringBuilder`ga shu natijani berib, `reverse()` bilan ketma-ketlikni aylantirib ko‘ring. Masalan `A B C` yozuvi avval `ABC`, so‘ng `CBA` bo‘ladi."
        ]
      },
    ],
    examples: [
      {
        title: "Kutubxona shifrini o‘qish",
        code: "public class Main {\n    public static void main(String[] args) {\n        String shifr = \"KIT-27\";\n        System.out.println(shifr.length());\n        System.out.println(shifr.charAt(4));\n        System.out.println(shifr.substring(0, 3));\n    }\n}",
        output: "6\n2\nKIT",
        steps: [
          "Dastur `KIT-27` satridan boshlaydi. Satr 6 ta belgidan iborat, birinchi chiqish 6.",
          "Indekslar 0 dan boshlanadi. 4-indeksdagi `2` ikkinchi qatorda chiqadi.",
          "`substring(0, 3)` K, I va T ni oladi. Oxirgi chiqish `KIT`."
        ]
      },
      {
        title: "Defisdan bo‘lak olish",
        input: "FAN-08",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int chegara = s.indexOf('-');\n        System.out.println(s.substring(0, chegara));\n        System.out.println(s.substring(chegara + 1));\n    }\n}",
        output: "FAN\n08",
        steps: [
          "`next()` `FAN-08` yozuvini o‘qiydi. `indexOf('-')` 3 ni topadi.",
          "Birinchi bo‘lak 0 dan defisgacha boradi va `FAN` chiqadi.",
          "`chegara + 1` qiymati 4, ikkinchi bo‘lak `08`. U satr bo‘lib qolgani uchun boshidagi nol saqlanadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Uzunlik va oxirgi belgi",
        text: "Bo‘sh bo‘lmagan shifrning uzunligi va oxirgi belgisini ikki qatorda chiqaring.",
        constraints: "1–30 ta ASCII lotin harfi, raqam yoki defis. Bo‘sh joy yo‘q.",
        samples: [
          {
            input: "FAN-08",
            output: "6\n8"
          },
          {
            input: "A",
            output: "1\nA"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Shifrni ikki qismga ajratish",
        text: "Bitta defisli shifrni defisdan oldin va keyin ikkita qatorga ajrating.",
        constraints: "Bitta defis va uning har ikki tomonida 1–12 ta ASCII lotin harfi yoki raqam. Bo‘sh joy yo‘q.",
        samples: [
          {
            input: "BIO-31",
            output: "BIO\n31"
          },
          {
            input: "A-001",
            output: "A\n001"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Bo‘limlar ro‘yxati",
        text: "Uchta shifr berilgan. Faqat defisgacha bo‘lgan bo‘limlarni vergul bilan ulang.",
        constraints: "Bitta qatorda bo‘sh joy bilan ajratilgan 3 ta shifr. Har bir qism 1–12 ta ASCII lotin harfi yoki raqam; har shifrda bitta defis. Chiqishda vergul yonida bo‘sh joy yo‘q.",
        samples: [
          {
            input: "FAN-08 BIO-31 KIT-27",
            output: "FAN,BIO,KIT"
          },
          {
            input: "A-1 B-2 A-3",
            output: "A,B,A"
          }
        ]
      }
    ],
    recap: "`length()` o‘lchamni, `charAt(i)` elementni beradi. `substring` ning yuqori chegarasi olinmaydi.",
    questions: [
      "charAt(length()) nimaga xato?",
      "toUpperCase natijasi saqlanmasa, eski satr o‘zgaradimi?"
    ],
    readiness: "Indeks va uzunlikni farqlash, bo‘lak chegarasini aniqlash va o‘zgarmas satr bilan ishlash."
  },
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Satrlar bilan ishlash (String, length, charAt, toCharArray)',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'string-lab',
  labTitle: '2-laboratoriya: String Metodlari Sinovxonasi',
  goals: [
    'String sinfi va uning o‘zgarmasligi (immutability) xususiyatini o‘rganish;',
    'String’ning asosiy metodlarini (length, charAt, substring, indexOf, replace, trim, split va h.k.) o‘rganish;',
    'String Pool (xotira manzili va qiymat farqi) hamda StringBuilder bilan tanishish;',
    'satrlarni to‘g‘ri solishtirish qoidalarini (equals vs ==) bilib olish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'String metodlari', duration: '18 daq' },
    { label: 'String taqqoslash, immutability', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Telegramdagi qidiruv va Parol tekshiruvi',
    story:
      'Telegram’da do‘stingiz ismini qidirganingizda, bir nechta harf yozishingiz bilan dastur minglab xabarlar ichidan mosini topadi. Yoki saytga parol kiritganingizda, tizim parolingizdagi ortiqcha bo‘sh joylarni olib tashlaydi va bazadagi parol bilan solishtiradi. Agar har bir so‘zni `char[]` massivida saqlasak, uni kesish, qidirish va birlashtirish juda mashaqqatli bo‘lar edi!',
    whyNeeded:
      'Shuning uchun Java bizga tayyor "super-quti" — `String` sinfini beradi. Bugun uning barcha sirlari: xotirada qanday saqlanishi (`String Pool`), nima uchun o‘zgarmasligi (`Immutability`) va 10 dan ortiq kuchli metodlarini o‘rganamiz.',
  },
  theory: [
    {
      sn: '§1',
      title: 'String sinfi, Immutability (O‘zgarmaslik) va String Pool',
      blocks: [
        {
          type: 'p',
          text: 'O‘tgan ikki darsda siz belgi (`char`) va uning massivi (`char[]`) bilan tanishgan edingiz. <b>String</b> — aslida shu belgilar ketma-ketligini ancha qulayroq boshqarish imkonini beruvchi tayyor Java sinfi.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>String</b> — belgilar ketma-ketligidan (matndan) iborat, Java’dagi maxsus ma’lumot turi. String’lar <b>o‘zgarmas (immutable)</b> — ya’ni bir marta yaratilgan String obyektining tarkibini xotirada o‘zgartirib bo‘lmaydi.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🧠 Xotirada (RAM) String Pool qanday ishlaydi?',
          text: "Bir xil satr literallari bitta internlangan obyektni bildiradi. Masalan, `String a = \"Salom\";` va `String b = \"Salom\";`. `new String(\"Salom\")` yangi obyekt yaratadi. `==` obyektning aynan bir xil ekanini, `equals()` matnlarning tengligini tekshiradi. Matnni solishtirish uchun `equals()` ishlating.",
        },
        {
          type: 'p',
          text: "O‘zgarmaslik sababli ikkita o‘zgaruvchi bir `String` obyektiga qarasa ham, ulardan biriga yangi qiymat berish boshqa o‘zgaruvchining satrini o‘zgartirmaydi.",
        },
      ],
    },
    {
      sn: '§2',
      title: 'String’ning barcha asosiy metodlari',
      blocks: [
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi', 'Misol va natija'],
          rows: [
            ['`length()`', "`char` kod birliklari sonini qaytaradi; bu darsdagi ASCII misollarda u belgilar soniga teng", '`"Java".length()` → `4`'],
            ['`charAt(i)`', 'i-o‘rindagi belgini qaytaradi', '`"Java".charAt(0)` → `\'J\'`'],
            ['`substring(a, b)`', 'a dan b gacha (b kirmaydi) qismini qaytaradi', '`"Salom".substring(1, 3)` → `"al"`'],
            ['`indexOf(str)`', 'qism-satr birinchi uchragan indeksni qaytaradi (-1 topilmasa)', '`"salom".indexOf("lo")` → `2`'],
            ['`lastIndexOf(str)`', 'oxirgi uchragan indeksni qaytaradi', '`"banana".lastIndexOf("a")` → `5`'],
            ['`toUpperCase()` / `toLowerCase()`', 'katta / kichik harflarga o‘tkazadi', '`"ali".toUpperCase()` → `"ALI"`'],
            ['`equals(str)`', 'ikkita satrni mazmunan solishtiradi', '`"a".equals("a")` → `true`'],
            ['`contains(str)`', 'qism-satr mavjudligini tekshiradi', '`"salom".contains("lom")` → `true`'],
            ['`replace(old, new)`', 'belgi yoki qism-satrni almashtiradi', '`"aba".replace("a","o")` → `"obo"`'],
            ['`trim()`', 'boshi va oxiridagi bo‘sh joylarni olib tashlaydi', '`"  hi  ".trim()` → `"hi"`'],
            ['`startsWith(s)` / `endsWith(s)`', 'boshlanishi / tugashini tekshiradi', '`"app.java".endsWith(".java")` → `true`'],
            ['`split(sep)`', 'satrni ajratuvchi bo‘yicha massivga bo‘ladi', '`"a,b".split(",")` → `{"a","b"}`'],
            ['`toCharArray()`', 'satrni `char[]` massiviga aylantiradi', '`"ab".toCharArray()` → `{\'a\',\'b\'}`'],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Diqqat: qavs bormi-yo‘qmi?',
          text: '`String` ning uzunligi `length()` — <b>qavs bilan</b> (metod). Massivning uzunligi esa `length` — <b>qavssiz</b> (maydon). Bu — kam sonli, lekin muhim nozik farq.',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Tezkor StringBuilder (o‘zgaruvchan satr)',
      blocks: [
        {
          type: 'p',
          text: "Sikl ichida `s += \"a\"` o‘sgan satrni qayta-qayta birlashtiradi va katta matnda ortiqcha ishlashga sabab bo‘lishi mumkin. `StringBuilder` tarkibini `append()`, `insert()`, `delete()` yoki `reverse()` orqali o‘zgartiradi. Yakuniy `String`ni `toString()` bilan oling.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Asosiy String metodlarini qo‘llash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String soz = "  Informatika  ";
        String toza = soz.trim();
        System.out.println("Uzunligi: " + toza.length());
        System.out.println("0-belgi: " + toza.charAt(0));
        System.out.println("Qism: " + toza.substring(0, 4));
        System.out.println("Oxirgi 'a' indeksi: " + toza.lastIndexOf("a"));
        System.out.println("Almashtirish: " + toza.replace("a", "@"));
    }
}`,
      output: `Uzunligi: 11
0-belgi: I
Qism: Info
Oxirgi 'a' indeksi: 10
Almashtirish: Inform@tik@`,
      lineByLine: [
        '5-qator: Boshi va oxirida bo‘sh joylari bor satr.',
        '6-qator: `trim()` bo‘sh joylarni olib tashlab, yangi `"Informatika"` satrini qaytardi.',
        '7-qator: `length()` harflar sonini (11) chiqardi.',
        '9-qator: `substring(0, 4)` 0, 1, 2, 3-indekslarni oladi (`"Info"`).',
        '11-qator: Barcha `a` harflari `@` ga almashtirildi.',
      ],
    },
    {
      title: '2-misol. String Pool: == vs equals() farqi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Java";
        String c = new String("Java");

        System.out.println("a == b: " + (a == b));
        System.out.println("a == c: " + (a == c));
        System.out.println("a.equals(c): " + a.equals(c));
    }
}`,
      output: `a == b: true
a == c: false
a.equals(c): true`,
      lineByLine: [
        '5-6-qatorlar: `a` va `b` String Pool’dagi bitta `"Java"` manzilini ko‘rsatadi.',
        '7-qator: `new String("Java")` xotirada alohida yangi manzil ochadi.',
        '9-10-qatorlar: `==` manzilni tekshirgani uchun `a == c` da `false` chiqadi!',
        '11-qator: `equals()` mazmunni tekshirgani uchun `true` qaytaradi.',
      ],
    },
    {
      title: '3-misol. StringBuilder bilan samarali ishlash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Salom");
        sb.append(" Dunyo!");
        sb.insert(5, ",");
        System.out.println("Qo'shilgan: " + sb);
        sb.reverse();
        System.out.println("Teskari: " + sb);
    }
}`,
      output: `Qo'shilgan: Salom, Dunyo!
Teskari: !oynuD ,molaS`,
      lineByLine: [
        '5-qator: O‘zgaruvchan `StringBuilder` yaratildi.',
        '6-qator: `append()` oxiriga `" Dunyo!"` qo‘shdi.',
        '7-qator: `insert(5, ",")` 5-o‘ringa vergul joyladi.',
        '9-qator: `reverse()` butun satrni bitta buyruq bilan teskari qildi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. String metodining natijasini saqlab qolmaslik',
      wrongCode: `String soz = "salom";\nsoz.toUpperCase(); // natija havoda yo'qolib ketadi!\nSystem.out.println(soz); // "salom"`,
      rightCode: `String soz = "salom";\nsoz = soz.toUpperCase(); // TO'G'RI: qayta yozib olish\nSystem.out.println(soz); // "SALOM"`,
      explanation: 'String o‘zgarmas (immutable) bo‘lgani uchun metodlar asl satrni o‘zgartirmaydi, balki yangi satr qaytaradi.',
    },
    {
      title: '2. Satrlarni == bilan solishtirish',
      wrongCode: `if (parol == "12345") { ... }`,
      rightCode: "if (\"12345\".equals(parol)) {\n    // Satrlar mazmunan teng bo‘lgandagi amal.\n}",
      explanation: '`==` xotiradagi manzilni, `equals()` esa satr ichidagi harflarni solishtiradi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'String', def: 'Belgilar ketma-ketligidan iborat, o‘zgarmas Java sinfi.' },
      { term: 'Immutability', def: 'Yaratilgan obyekt tarkibini o‘zgartirib bo‘lmaslik xususiyati.' },
      { term: 'equals()', def: 'Ikki obyektning mazmunini solishtiruvchi metod.' },
    ],
    reviewQuestions: [
      'String nima va u nima uchun o‘zgarmas hisoblanadi?',
      'Satrlarni solishtirishda nima uchun equals() ishlatilishi kerak?',
    ],
    homework: [
      'Foydalanuvchi kiritgan so‘zning uzunligi, birinchi va oxirgi harflarini chiqaruvchi dastur tuzing.',
      'Foydalanuvchi kiritgan email manzilida "@" belgisi mavjudligini contains() yordamida tekshiruvchi dastur tuzing.',
      'Bitta uzun satrni ikkiga bo‘lib, ikkinchi yarmini birinchi yarmi oldiga qo‘yish ("salomdunyo" -> "dunyosalom").',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Uzunlik, birinchi va oxirgi harf',
      description: "Kamida bitta ASCII lotin harfidan iborat so‘z beriladi. Uzunligini, birinchi va oxirgi harfini namuna shaklida chiqaring.",
      samples: [{ input: 'Toshkent', output: 'Uzunlik: 8\nBirinchi: T\nOxirgi: t' }],
      hint: '`soz.charAt(0)` va `soz.charAt(soz.length() - 1)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println("Uzunlik: " + s.length());
        System.out.println("Birinchi: " + s.charAt(0));
        System.out.println("Oxirgi: " + s.charAt(s.length() - 1));
    }
}`,
      solutionExplanation: 'Oxirgi belgi har doim `length() - 1` indeksda turadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Email manzilini tekshirish',
      description: "Bitta yozuvda `@` borligini va yozuv `.uz` yoki `.com` bilan tugashini tekshiring. Ikkala shart bajarilsa `To'g'ri`, aks holda `Noto'g'ri` chiqaring. Bu soddalashtirilgan tekshiruv email haqiqiyligini tasdiqlamaydi.",
      samples: [
        { input: 'ali@mail.uz', output: "To'g'ri" },
        { input: 'alimail.ru', output: "Noto'g'ri" },
      ],
      hint: '`s.contains("@") && (s.endsWith(".uz") || s.endsWith(".com"))`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String email = sc.nextLine().trim();
        if (email.contains("@") && (email.endsWith(".uz") || email.endsWith(".com"))) {
            System.out.println("To'g'ri");
        } else {
            System.out.println("Noto'g'ri");
        }
    }
}`,
      solutionExplanation: '`contains()` va `endsWith()` metodlari email formatini tekshirishda juda qulay.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Ism va familiyani ajratish',
      description: "Bitta qatorda aynan ikki ASCII lotin so‘zi, ism va familiya, bitta bo‘sh joy bilan ajratilgan. `indexOf(\" \")` va `substring()` yordamida ularni namuna shaklida alohida qatorlarda chiqaring.",
      samples: [{ input: 'Ali Valiyev', output: 'Ism: Ali\nFamiliya: Valiyev' }],
      hint: '`int idx = s.indexOf(" ");` toping, so‘ng `s.substring(0, idx)` va `s.substring(idx + 1)` oling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        int idx = s.indexOf(" ");
        System.out.println("Ism: " + s.substring(0, idx));
        System.out.println("Familiya: " + s.substring(idx + 1));
    }
}`,
      solutionExplanation: '`substring(0, idx)` bo‘sh joygacha bo‘lgan qismni, `substring(idx + 1)` esa undan keyingi qismni oladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Satrning ikki yarmini almashtirish',
      description: "Bitta ASCII satr beriladi. Uni `length() / 2` indeksidan ikkiga bo‘ling va ikkinchi bo‘lakni birinchisidan oldin yozing. Toq uzunlikda o‘rtadagi belgi ikkinchi bo‘lakka kiradi.",
      samples: [
        {
          input: "salomdunyo",
          output: "dunyosalom"
        },
        {
          input: "ABCDE",
          output: "CDEAB"
        }
      ],
      hint: '`int mid = s.length() / 2; s.substring(mid) + s.substring(0, mid)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        int mid = s.length() / 2;
        System.out.println(s.substring(mid) + s.substring(0, mid));
    }
}`,
      solutionExplanation: '`substring(mid)` o‘rtadan oxirigacha, `substring(0, mid)` esa boshidan o‘rtasigacha oladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'StringBuilder bilan satrni tahrirlash',
      description: "Bitta qatorda ASCII lotin harflari va oddiy bo‘sh joylardan iborat gap beriladi. Barcha bo‘sh joylarni olib tashlang. Qolgan satrni to‘liq teskari tartibda chiqaring; harflar registrini saqlang.",
      samples: [
        {
          input: "Java zo r",
          output: "rozavaJ"
        },
        {
          input: "A B C",
          output: "CBA"
        }
      ],
      hint: '`s.replace(" ", "")` qilib, `new StringBuilder(...).reverse()` chaqiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().replace(" ", "");
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse().toString());
    }
}`,
      solutionExplanation: '`replace(" ", "")` barcha probellarni o‘chiradi, `reverse()` esa teskarisiga aylantiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`String` obyektlarining "immutable" bo‘lishi nimani anglatadi?',
      options: [
        'Ularni o‘chirib bo‘lmaydi',
        'Yaratilgandan keyin tarkibini o‘zgartirib bo‘lmaydi',
        'Faqat raqamlarni saqlaydi',
        'Uzunligi cheksiz',
      ],
      correctIndex: 1,
      explanation: 'Har bir o‘zgarish yangi String obyektini yaratadi.',
    },
    {
      question: 'Satrlarning mazmunini solishtirish uchun qaysi metod ishlatiladi?',
      options: ['==', 'equals()', 'compare()', 'length()'],
      correctIndex: 1,
      explanation: 'equals() qiymatni, == esa xotira manzilini solishtiradi.',
    },
    {
      question: '`"Salom".substring(1, 3)` natijasi nima?',
      options: ['"Sal"', '"al"', '"alo"', '"lo"'],
      correctIndex: 1,
      explanation: '1-indeks (\'a\') kiradi, 3-indeks (\'o\') kirmaydi: "al".',
    },
    {
      question: 'Massiv va String uzunligini olishdagi farq qaysi?',
      options: [
        'Ikkalasi ham length()',
        'Massivda length, String’da length()',
        'Massivda length(), String’da length',
        'Massivda size()',
      ],
      correctIndex: 1,
      explanation: 'Massivda `.length` maydon, String’da `.length()` metod.',
    },
    {
      question: 'Matn boshidagi va oxiridagi bo‘sh joylarni qaysi metod olib tashlaydi?',
      options: ['split()', 'replace()', 'trim()', 'charAt()'],
      correctIndex: 2,
      explanation: 'trim() boshi va oxiridagi ortiqcha probellarni tozalaydi.',
    },
  ],
};

export default lesson3;
