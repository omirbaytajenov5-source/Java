const lesson18 = {
  id: 18,
  supplement: {
    goal: "Bir masalada tuzilmalar vazifasini ajratib, ish va xotira o‘sishini baholash.",
    outcomes: [
      "Massiv va stekka alohida vazifa beradi",
      "vaqt va xotira o‘sishini misolda baholaydi"
    ],
    sections: [
      {
        title: "Massiv va stekka vazifa berish",
        paragraphs: [
          "Massiv barcha ballarni tartib bilan saqlaydi. `Deque<Integer>` ga ayrim ballarning indeksi qo‘yilishi mumkin. Qiymatni qayta olishda indeks bilan massivga murojaat qilinadi. Jurnalda ballning o‘zi va oxirgi o‘zgargan qator raqami turli ma’lumot."
        ]
      },
      {
        title: "Amallar soni qanday o‘sadi?",
        paragraphs: [
          "`n` bu elementlar soni. Har elementni bir marta ko‘rish n qadam, o‘sish tartibi O(n). Ikki ketma-ket n qadamli sikl 2n qadam qiladi, o‘sish baribir O(n). Ichma-ich siklda tashqi qadamlar ichki ishni takrorlaydi.",
          "Faqat `i < j` bo‘lgan juftlarni olishda `i` dan keyingi indekslarni ko‘rasiz. Uchta elementda (0,1), (0,2), (1,2) juftlari bor. O‘sish O(n²), natija esa aniq juftlar soni."
        ]
      },
      {
        title: "Xotira va teskari tartib",
        paragraphs: [
          "Chegaraga mos indeksni `push` bilan stekka qo‘ysangiz, `pop` oxirgi topilganidan boshlaydi. Hammasi mos kelsa stek n ta o‘rin egallaydi. Bo‘sh stekdan `pop` qilmang. Indekslar sonini sanash bilan ularning qiymatini chiqarish ikki boshqa vazifa."
        ]
      },
      {
        title: "Ikki maksimum va ikki ro‘yxat kesishmasi",
        paragraphs: [
          "Eng katta ikkita elementni saqlash uchun yangi qiymat birinchi maksimumdan katta bo‘lsa, eski maksimum ikkinchiga o‘tadi. Qolgan qiymatlarni ikkinchi o‘rin bilan solishtiring. Masalan 9, 2, 9 da ikki o‘ringa ham 9 tushishi mumkin.",
          "Ikki saralangan ro‘yxatda har birining joriy qiymatini solishtiring. Teng bo‘lsa umumiy qiymat topildi va ikkala indeks siljiydi. Farqli bo‘lsa kichik qiymat turgan indeks siljiydi. Har indeks faqat oldinga yurgani uchun jami vaqt O(n + m)."
        ]
      },
      {
        title: "Yarimga bo‘lishni sanash",
        paragraphs: [
          "Butun bo‘lishda 10 → 5 → 2 → 1 bo‘lishi uchun uch qadam kerak. Boshlang‘ich qiymat 1 bo‘lsa, birorta bo‘lish bajarilmaydi. Bu sinov oraliq hajmi qanday qisqarishini ko‘rsatadi; qidiruvdagi aniq qadamlar qaysi qiymat izlanishiga ham bog‘liq."
        ]
      },
    ],
    examples: [
      {
        title: "Ballarni tekshirish va indekslarni saqlash",
        code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 8, 4};\n        java.util.Deque<Integer> indekslar = new java.util.ArrayDeque<>();\n        int qadam = 0;\n        for (int i = 0; i < a.length; i++) {\n            qadam++;\n            if (a[i] >= 5) indekslar.push(i);\n        }\n        System.out.println(qadam);\n        System.out.println(indekslar.pop());\n    }\n}",
        output: "4\n2",
        steps: [
          "Dastur 5, 2, 8, 4 ballarini birma-bir tekshiradi. To‘rt qadam bo‘ladi.",
          "5 va 8 chegaraga mos. Ularning 0 va 2 indekslari stekka tushadi.",
          "Birinchi qatorda 4 chiqadi. `pop()` dan olingan oxirgi indeks 2 ikkinchi qatorga chiqadi."
        ]
      },
      {
        title: "Tanlangan ballarni teskari tartibda olish",
        input: "5\n3 8 6 4 9\n7",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int chegara = sc.nextInt();\n        java.util.Deque<Integer> indekslar = new java.util.ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            if (a[i] >= chegara) indekslar.push(i);\n        }\n        java.util.StringJoiner javob = new java.util.StringJoiner(\" \");\n        while (!indekslar.isEmpty()) {\n            javob.add(Integer.toString(a[indekslar.pop()]));\n        }\n        System.out.println(javob);\n        System.out.println(n);\n    }\n}",
        output: "9 8\n5",
        steps: [
          "Beshta ball va 7 chegara o‘qiladi. 8 va 9 ga tegishli indekslar stekka qo‘yiladi.",
          "Avval 9, keyin 8 ning indeksi chiqadi; indeks orqali qiymat olinadi. Birinchi qator `9 8`.",
          "Ikkinchi qatorda tekshirilgan ballar soni 5. Bu chiqishda saralash amali yo‘q."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Bitta yurish qadamlari",
        text: "n va n ta son berilgan. Har elementni bir marta tekshirgan algoritmning qadamlar sonini yozing.",
        constraints: "0 ≤ n ≤ 100, keyin n ta butun son (−1000…1000). Har element bitta qadam.",
        samples: [
          {
            input: "4 5 2 8 4",
            output: "4"
          },
          {
            input: "0",
            output: "0"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Tanlangan qiymatlar teskari tartibda",
        text: "n ta son va chegara berilgan. Chegaradan kam bo‘lmagan qiymatlarni teskari uchrashish tartibida chiqaring.",
        constraints: "1 ≤ n ≤ 100, butun qiymatlar va chegara −1000…1000. Mos qiymatlarni bo‘sh joy bilan ajrating; mos kelmasa `-1` yozing.",
        samples: [
          {
            input: "4 5 2 8 4 5",
            output: "8 5"
          },
          {
            input: "3 2 4 6 7",
            output: "-1"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Indeks juftlarini sanash",
        text: "n ta elementning i < j shartli indeks juftlarini ichma-ich siklda sanang.",
        constraints: "Kirish faqat n (0–100). Har bir 0 ≤ i < j < n juftini bir marta hisoblang.",
        samples: [
          {
            input: "4",
            output: "6"
          },
          {
            input: "1",
            output: "0"
          }
        ]
      }
    ],
    recap: "n ni belgilang. Ish uchun amallar, xotira uchun saqlanadigan elementlarni sanang.",
    questions: [
      "Ketma-ket ikkita n qadamli sikl qanday o‘sadi?",
      "Stek eng yomon holatda nechta indeks saqlaydi?"
    ],
    readiness: "n ni aniqlash, tuzilmalarni vazifaga mos tanlash, bitta va ichma-ich siklning o‘sishini ajratish."
  },
  module_index: 5,
  module_title: '5-modul: Qidirish, Saralash va Big O',
  title: 'Aralash ma’lumotlar tuzilmasi. Algoritm samaradorligi (Big O)',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'big-o-calc',
  labTitle: '8-laboratoriya: Big O Samaradorlik Kalkulyatori',
  goals: [
    'bir nechta ma’lumotlar tuzilmasini birgalikda qo‘llash g‘oyasini o‘rganish;',
    'algoritm samaradorligini baholash zarurligini tushunish;',
    'Big O (katta O) yozuvi bilan tanishish: O(1), O(log n), O(n), O(n log n), O(n²);',
    'sikllar soniga qarab Big O ni topish va Space Complexity (xotira murakkabligi) ni tushunish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Aralash tuzilmalar', duration: '10 daq' },
    { label: 'Algoritm samaradorligi, Big O', duration: '20 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Toshkentdan Samarqandga piyoda borish vs Poyezdda borish',
    story:
      'Toshkentdan Samarqandga piyoda ham, Afrosiyob poyezdida ham yetib borish mumkin — ikkalasi ham «to‘g‘ri natija» beradi. Lekin vaqt farqi juda katta! Dasturlashda ham ikkita dastur bir xil natija chiqarishi mumkin, ammo biri 1 millionta ma’lumotni 0.001 soniyada, ikkinchisi esa 3 soatda bajaradi. Algoritmning tezligini o‘lchaydigan universal o‘lchov birligi — <b>Big O</b> dir.',
    whyNeeded:
      'Katta IT kompaniyalar (Google, Uzum, Yandex) dasturchilardan faqat ishlaydigan kod emas, balki **samarali** kod yozishni talab qiladi. Big O sizga kodingiz katta ma’lumotlarda qotib qolmasligini oldindan bashorat qilishga yordam beradi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Aralash ma’lumotlar tuzilmasi',
      blocks: [
        {
          type: 'p',
          text: 'Amaliyotda ko‘pincha bitta masalani yechish uchun bir nechta tuzilma **birgalikda** ishlatiladi. Masalan, massivdan boshlang‘ich vazifalarni olib, bajarish tartibini teskari eslab qolish uchun `Stack` ga joylash mumkin.',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Big O yozuvi va Asosiy murakkablik darajalari',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: "<b>Big O</b> kirish hajmi oshganda ish miqdori qanday o‘sishini yuqoridan chegaralaydi. Bu yozuv sekund yoki aynan nechta amal bajarilishini bildirmaydi.",
        },
        {
          type: 'table',
          headers: ['Yozuv', 'Nomi', 'Misol algoritm', 'n = 1000 da taxminiy amallar'],
          rows: [
            ['`O(1)`', "Kirish hajmiga bog‘liq bo‘lmagan ish miqdori", 'Massiv elementiga indeks orqali murojaat (`m[3]`)', '1 qadam'],
            ['`O(log n)`', 'Logarifmik', 'Ikkilik qidiruv (Binary Search)', '~10 qadam'],
            ['`O(n)`', 'Chiziqli', 'Chiziqli qidiruv, bitta `for` sikli', '1 000 qadam'],
            ['`O(n log n)`', 'Chiziqli-logarifmik', "Masalan, birlashtirish orqali saralash", "n=1000 uchun n × log₂(n) taxminan 10 000"],
            ['`O(n²)`', "Kvadratik o‘sish", 'Bubble Sort, Insertion Sort, ichma-ich 2 ta sikl', '1 000 000 qadam'],
          ],
        },
        {
          type: 'svg',
          caption: 'Big O murakkablik darajalarining n ortishi bilan o‘sish grafigi',
          svg: `<svg viewBox="0 0 560 230" class="w-full max-w-xl mx-auto" role="img" aria-label="Big O o'sish grafigi">
            <line x1="50" y1="190" x2="520" y2="190" stroke="currentColor" stroke-width="1.5"/>
            <line x1="50" y1="190" x2="50" y2="20" stroke="currentColor" stroke-width="1.5"/>
            <text x="510" y="208" font-size="11" fill="currentColor">n (hajm)</text>
            <text x="15" y="28" font-size="11" fill="currentColor">Vaqt</text>
            <!-- O(1) -->
            <line x1="50" y1="180" x2="500" y2="180" stroke="#10b981" stroke-width="2.5"/>
            <text x="505" y="183" font-size="11" fill="#10b981" font-weight="bold">O(1)</text>
            <!-- O(log n) -->
            <path d="M 50 180 Q 150 160, 500 152" fill="none" stroke="#06b6d4" stroke-width="2.5"/>
            <text x="505" y="155" font-size="11" fill="#06b6d4" font-weight="bold">O(log n)</text>
            <!-- O(n) -->
            <line x1="50" y1="180" x2="480" y2="95" stroke="#6366f1" stroke-width="2.5"/>
            <text x="485" y="98" font-size="11" fill="#6366f1" font-weight="bold">O(n)</text>
            <!-- O(n log n) -->
            <path d="M 50 180 Q 250 120, 410 35" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
            <text x="415" y="38" font-size="11" fill="#f59e0b" font-weight="bold">O(n log n)</text>
            <!-- O(n^2) -->
            <path d="M 50 180 Q 140 150, 210 25" fill="none" stroke="#ef4444" stroke-width="2.5"/>
            <text x="215" y="30" font-size="11" fill="#ef4444" font-weight="bold">O(n²)</text>
          </svg>`,
        },
      ],
    },
    {
      sn: '§3',
      title: 'Sikllar soniga qarab Big O ni topish va Space Complexity',
      blocks: [
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Big O ni tezda aniqlash algoritmi',
          text: '1. Sikl yo‘q (oddiy amal, `m[3]`) → **`O(1)`**.\n2. Bitta `for` sikli (`0` dan `n` gacha) → **`O(n)`**.\n3. Sikl har qadamda `n` ni yarmiga bo‘lsa (`chap/ong`, `n /= 2`) → **`O(log n)`**.\n4. Ichma-ich 2 ta `for` sikli (`n × n`) → **`O(n²)`**.\n5. Ketma-ket 2 ta alohida sikl (`O(n) + O(n)`) → konstantalar tashlanadi, **`O(n)`** qoladi!',
        },
        {
          type: 'p',
          text: '<b>Space Complexity (Xotira murakkabligi):</b> Algoritm ishlashi uchun qo‘shimcha qancha RAM xotira talab qilishini o‘lchaydi. Agar faqat 2-3 ta `int` o‘zgaruvchi ochilsa — `O(1)` xotira. Agar `n` uzunlikdagi yangi massiv yoki `n` chuqurlikdagi rekursiya ochilsa — `O(n)` xotira sarflanadi.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Aralash tuzilma: Massiv va Stack birgalikda',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] navbatdagiVazifalar = {3, 1, 4, 1, 5};
        Stack<Integer> bajarilganlar = new Stack<>();

        for (int vazifa : navbatdagiVazifalar) {
            bajarilganlar.push(vazifa);
        }
        System.out.println("Oxirgi bajarilgan: " + bajarilganlar.peek());
    }
}`,
      output: `Oxirgi bajarilgan: 5`,
      lineByLine: [
        '5-6-qatorlar: Massiv va Stack bir vazifani bajarish uchun birlashtirildi.',
        '8-10-qatorlar: Bitta sikl → vaqt murakkabligi `O(n)`, Stack xotirasi `O(n)`.',
      ],
    },
    {
      title: '2-misol. O(1), O(n) va O(n²) ni kodda ko‘rish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 4;
        int[] m = {10, 20, 30, 40};

        // O(1) - doimiy vaqt
        System.out.println("O(1): " + m[2]);

        // O(n) - bitta sikl
        int sum = 0;
        for (int i = 0; i < n; i++) sum += m[i];
        System.out.println("O(n) yig'indi: " + sum);

        // O(n^2) - ichma-ich sikl
        int juftliklar = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                juftliklar++;
            }
        }
        System.out.println("O(n^2) qadamlar: " + juftliklar);
    }
}`,
      output: `O(1): 30
O(n) yig'indi: 100
O(n^2) qadamlar: 16`,
      lineByLine: [
        '9-qator: Indeks orqali murojaat doim 1 qadam (`O(1)`).',
        '13-qator: `n = 4` marta aylanadi (`O(n)`).',
        '18-22-qatorlar: `4 × 4 = 16` marta aylanadi (`O(n²)`).',
      ],
    },
    {
      title: '3-misol. O(log n) — sikl har safar yarmiga qisqaradi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 1024;
        int qadam = 0;
        while (n > 1) {
            n /= 2;
            qadam++;
        }
        System.out.println("1024 ni 1 gacha bo'lish: " + qadam + " qadam");
    }
}`,
      output: `1024 ni 1 gacha bo'lish: 10 qadam`,
      lineByLine: [
        '8-qator: Har safar 2 ga bo‘lingani uchun `log₂(1024) = 10` qadamda tugaydi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Ketma-ket ikkita siklni O(n²) deb o‘ylash',
      wrongCode: `for (int i=0; i<n; i++) {}\nfor (int j=0; j<n; j++) {}\n// Bu O(n^2) EMAS!`,
      rightCode: `// Ketma-ket sikllar qo'shiladi: O(n + n) = O(2n) = O(n)!`,
      explanation: 'Faqat **ichma-ich** (nested) sikllar ko‘paytiriladi (`n * n = n²`). Ketma-ket sikllar qo‘shiladi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Big O yozuvi', def: 'Algoritm samaradorligini ma’lumotlar hajmiga bog‘liq holda ifodalovchi yozuv.' },
      { term: 'O(n)', def: 'Chiziqli — ma’lumotlar hajmi bilan bir xil tezlikda o‘suvchi murakkablik.' },
      { term: 'O(n²)', def: 'Kvadratik — ma’lumotlar hajmining kvadrati bilan o‘suvchi murakkablik.' },
      { term: 'Space Complexity', def: 'Algoritm talab qiladigan qo‘shimcha xotira hajmi.' },
    ],
    reviewQuestions: [
      'Big O yozuvi nima uchun kerak?',
      'O(n) va O(n²) orasidagi farqni tushuntiring.',
      'Ikkilik qidiruv nima uchun O(log n) hisoblanadi?',
    ],
    homework: [
      'Insertion Sort kodini qayta ko‘rib chiqing va uning Big O darajasini sikllar sonidan kelib chiqib asoslang.',
      'Kundalik hayotdan Big O g‘oyasiga o‘xshash 2 ta misol toping.',
      'Tezroq lekin murakkab algoritm bilan sekinroq lekin oddiy algoritm orasidan qachon qaysi birini tanlash kerak?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Amallar sonini hisoblash (O(n) vs O(n²))',
      description: "0 ≤ n ≤ 1000000000. Har yurishda bitta amal bajarilsa, n yurishli sikl va har biri n yurishli ichma-ich ikki sikl amallari sonini namuna shaklida chiqaring. Natijalarni `long` da saqlang.",
      samples: [{ input: '100', output: 'O(n): 100\nO(n^2): 10000' }],
      hint: 'Shunchaki `n` va `n * n` ni sikl yoki formula bilan hisoblang.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println("O(n): " + n);
        System.out.println("O(n^2): " + (n * n));
    }
}`,
      solutionExplanation: 'n = 100 da farq 100 barobar.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Logarifmik qadamlar sonini topish',
      description: "1 ≤ n ≤ 1000000000. Butun bo‘lish bilan n ni 2 ga bo‘lib boring va 1 ga yetguncha nechta bo‘lish bajarilganini chiqaring. Bu oraliq qisqarishini modellashtiradi; ikkilik qidiruvning aniq tekshiruvlari qidirilayotgan qiymatga ham bog‘liq.",
      samples: [{ input: '10000000', output: '23' }],
      hint: '`int steps = 0; while (n > 1) { n /= 2; steps++; }`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        int steps = 0;
        while (n > 1) { n /= 2; steps++; }
        System.out.println(steps);
    }
}`,
      solutionExplanation: '10 million elementda ham atigi ~23 qadam!',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Aralash tuzilma: Massiv + Stack bilan juft sonlarni teskari chiqarish',
      description: "0 ≤ n ≤ 100; keyin n ta butun son. Faqat juft sonlarni stekka qo‘yib, ular uchragan tartibga teskari chiqaring. Juft son bo‘lmasa, bo‘sh qator yozing.",
      samples: [
        {
          input: "6\n1 2 3 4 5 6",
          output: "6 4 2"
        },
        {
          input: "3\n1 -3 5",
          output: ""
        }
      ],
      hint: '`if (x % 2 == 0) st.push(x);`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            if (x % 2 == 0) st.push(x);
        }
        StringJoiner javob = new StringJoiner(" ");
        while (!st.isEmpty()) javob.add(Integer.toString(st.pop()));
        System.out.println(javob);
    }
}`,
      solutionExplanation: 'Vaqt murakkabligi O(n), xotira murakkabligi O(n).',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'O(n) tezlikda ikkita eng katta sonni topish',
      description: "2 ≤ n ≤ 100; keyin n ta butun son. Saralamasdan eng katta ikkita elementni chiqaring. Ular teng bo‘lishi mumkin, agar qiymat ikki marta uchragan bo‘lsa.",
      samples: [
        {
          input: "5\n10 45 23 89 67",
          output: "1-katta: 89\n2-katta: 67"
        },
        {
          input: "3\n9 2 9",
          output: "1-katta: 9\n2-katta: 9"
        }
      ],
      hint: '`max1` va `max2` o‘zgaruvchilarini `Integer.MIN_VALUE` qilib oling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            if (x > max1) { max2 = max1; max1 = x; }
            else if (x > max2) { max2 = x; }
        }
        System.out.println("1-katta: " + max1);
        System.out.println("2-katta: " + max2);
    }
}`,
      solutionExplanation: 'Bitta siklda ham O(n) vaqt, ham O(1) qo‘shimcha xotira bilan ishlaydi!',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: "Ikki massiv kesishmasi (ikki indeks, O(n + m))",
      description: "0 ≤ n, m ≤ 100. Avval n va qat’iy o‘suvchi n ta son, so‘ng m va qat’iy o‘suvchi m ta son beriladi. Ikkala massivda ham bor qiymatlarni bo‘sh joy bilan ajratib yozing. Mos qiymat yo‘q bo‘lsa, bo‘sh natija. Ikki indeksdan foydalaning.",
      samples: [{ input: '4\n1 3 5 7\n4\n2 3 5 8', output: '3 5' }],
      hint: '`i = 0, j = 0` ko‘rsatkichlaridan foydalaning: `if (a[i] == b[j])` chop etib ikkalasini oshiring; `a[i] < b[j]` bo‘lsa `i++`, aks holda `j++`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        int i = 0, j = 0;
        while (i < n && j < m) {
            if (a[i] == b[j]) { System.out.print(a[i] + " "); i++; j++; }
            else if (a[i] < b[j]) i++;
            else j++;
        }
    }
}`,
      solutionExplanation: 'Bu O(n²) o‘rniga O(n + m) da ishlaydigan klassik Two-Pointers usuli.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: "Quyidagi Big O darajalaridan qaysi biri kirish hajmiga bog‘liq holda o‘smaydi?",
      options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'],
      correctIndex: 3,
      explanation: 'O(1) — doimiy vaqt, hajmga bog‘liq emas.',
    },
    {
      question: 'Bubble Sort va Insertion Sort ning eng yomon holatdagi Big O murakkabligi qanday?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctIndex: 3,
      explanation: 'Ichma-ich ikkita sikl tufayli O(n²).',
    },
    {
      question: 'Massiv elementiga `m[3]` orqali murojaat qilishning Big O darajasi nima?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'Indeks orqali to‘g‘ridan-to‘g‘ri manzilga boriladi: O(1).',
    },
    {
      question: 'Ikkilik qidiruv (Binary Search) ning Big O darajasi nima?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctIndex: 1,
      explanation: 'Har qadamda qidiruv sohasi yarmiga qisqaradi.',
    },
    {
      question: 'Space Complexity nimani o‘lchaydi?',
      options: [
        'Kod qatorlari sonini',
        'Algoritm sarflaydigan qo‘shimcha RAM xotirani',
        'Ekran o‘lchamini',
        'Fayl hajmini',
      ],
      correctIndex: 1,
      explanation: 'Space Complexity qo‘shimcha xotira sarfini bildiradi.',
    },
  ],
};

export default lesson18;
