const lesson13 = {
  id: 13,
  supplement: {
    goal: "LinkedList tugunlari va ro‘yxat chetlaridagi amallarni tushuntirish.",
    outcomes: [
      "Tugunlar bog‘lanishini chizadi",
      "bosh va oxirdagi amallarni mos metod bilan bajaradi"
    ],
    sections: [
      {
        title: "Tugunlar va ro‘yxat chetlari",
        paragraphs: [
          "Bog‘langan ro‘yxat qiymatlarni tugunlarda saqlaydi. Java `LinkedList` tuguni oldingi va keyingi tugunga bog‘lanadi. Bosh va oxir ma’lum bo‘lgani uchun chetlarga ichki elementlarni aylanib chiqmasdan murojaat qilinadi.",
          "`LinkedList<String>` satrlar ro‘yxati. `addFirst` boshiga, `addLast` oxiriga qo‘shadi. Masalan A va B dan oldin VIP qo‘shilsa, `[VIP, A, B]` bo‘ladi."
        ]
      },
      {
        title: "Olish va ko‘rish",
        paragraphs: [
          "`pollFirst` yoki `pollLast` elementni oladi va olib tashlaydi; bo‘sh ro‘yxatda `null` qaytaradi. `peekFirst` birinchi elementga qaraydi, lekin uni olib tashlamaydi. `removeFirst` bo‘sh ro‘yxatda xato beradi."
        ]
      },
      {
        title: "Ro‘yxatni to‘liq ko‘rib chiqish",
        paragraphs: [
          "`for (String soz : royxat)` keyingi tugunga tartib bilan o‘tadi. Har safar `get(i)` ishlatish esa indeksni topish uchun qayta yurishni talab qilishi mumkin. So‘z uzunligi `soz.length()` orqali tekshiriladi. Natijaga faqat mos so‘zlarni avvalgi tartibda qo‘shing."
        ]
      },
      {
        title: "Indeksga qo‘shish va qarama-qarshi o‘rinlarni almashtirish",
        paragraphs: [
          "`add(2, ism)` yangi ismni 2-indeksga joylaydi, avvalgi 2-indeksdagi yozuv undan keyin qoladi. `set(2, ism)` esa o‘sha yozuvni almashtiradi. Ro‘yxat uzunligi faqat qo‘shish yoki olib tashlashda o‘zgaradi.",
          "Teskari tartibda i bilan `size - 1 - i` o‘rinlarini juftlang. Bir qiymat ustiga yozishdan avval uni vaqtincha saqlang. O‘rtadan o‘tib ketmang, aks holda avval almashtirilgan juftlar ikkinchi bor almashadi."
        ]
      },
    ],
    examples: [
      {
        title: "Shoshilinch buyurtmani oldinga qo‘yish",
        code: "public class Main {\n    public static void main(String[] args) {\n        java.util.LinkedList<String> royxat = new java.util.LinkedList<>();\n        royxat.addLast(\"A\");\n        royxat.addLast(\"B\");\n        royxat.addFirst(\"VIP\");\n        System.out.println(royxat.pollFirst());\n        System.out.println(royxat);\n    }\n}",
        output: "VIP\n[A, B]",
        steps: [
          "Kirish talab qilinmaydi. Ro‘yxat oxiriga A va B qo‘yiladi.",
          "`addFirst(\"VIP\")` dan keyin ro‘yxat `[VIP, A, B]`. `pollFirst` VIP ni olib chiqadi.",
          "Qolgan ro‘yxat tartibi o‘zgarmaydi va `[A, B]` chiqadi."
        ]
      },
      {
        title: "Ikki chetdan olish",
        input: "A B C",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        java.util.LinkedList<String> l = new java.util.LinkedList<>();\n        l.addLast(sc.next());\n        l.addLast(sc.next());\n        l.addFirst(sc.next());\n        System.out.println(l.pollFirst());\n        System.out.println(l.pollLast());\n        System.out.println(l);\n    }\n}",
        output: "C\nB\n[A]",
        steps: [
          "A va B oxiriga, kirishdagi uchinchi C boshiga qo‘shiladi.",
          "`pollFirst()` C ni, `pollLast()` B ni olib tashlaydi. Ular alohida qatorlarda chiqadi.",
          "Yagona qolgan A uchinchi qatorda `[A]` ko‘rinishida yoziladi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Oxiriga qo‘shish",
        text: "Uchta yozuvni oxiriga qo‘shing va ro‘yxatni shu tartibda bo‘sh joy bilan chiqaring.",
        constraints: "Aniq 3 ta bo‘sh joy bilan ajratilgan yozuv, har biri 1–15 ta ASCII lotin harfi.",
        samples: [
          {
            input: "A B C",
            output: "A B C"
          },
          {
            input: "nok non olma",
            output: "nok non olma"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Ikki chetdan olish",
        text: "Uch yozuvni oxiriga qo‘shing, so‘ng bosh va oxirdagi yozuvni ikki qatorda chiqaring.",
        constraints: "Aniq 3 ta ASCII lotin harfli so‘z, uzunligi 1–15. Bosh va oxir alohida qatorda yoziladi.",
        samples: [
          {
            input: "A B C",
            output: "A\nC"
          },
          {
            input: "bir ikki uch",
            output: "bir\nuch"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Uzun so‘zlarni saralab olish",
        text: "n ta so‘zni LinkedList ga qo‘shing. For-each bilan uzunligi 3 dan katta so‘zlarni tartib bo‘yicha chiqaring.",
        constraints: "1 ≤ n ≤ 30. n dan keyin 1–15 belgili ASCII lotin so‘zlari. Uzunligi 3 dan katta so‘zlarni qoldiring. Mos so‘z bo‘lmasa `-1`.",
        samples: [
          {
            input: "4 suv olma non kitob",
            output: "olma kitob"
          },
          {
            input: "3 bir suv non",
            output: "-1"
          }
        ]
      }
    ],
    recap: "Bog‘langan ro‘yxat qo‘shni tugunlardan tashkil topadi. Chet amallari va indeks yurishi turli ish bajaradi.",
    questions: [
      "Tugun nega ikki bog‘lanishga ega?",
      "Bo‘sh ro‘yxatda pollFirst nima beradi?"
    ],
    readiness: "Bosh va oxir amallarini kuzatish, bo‘sh ro‘yxatni aniqlash va indeks bo‘yicha yurish xarajatini izohlash."
  },
  module_index: 4,
  module_title: '4-modul: Ma’lumotlar Tuzilmalari',
  title: 'Bog‘langan ro‘yxat (LinkedList) metodlari',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'linkedlist-node',
  labTitle: '6-laboratoriya: LinkedList Tugunlar (Node) Konstruktori',
  goals: [
    'LinkedList (bog‘langan ro‘yxat)ning ichki tuzilishini (Node: data, next, prev) chuqur o‘rganish;',
    'LinkedList’ning asosiy metodlarini (add, remove, get, indexOf, addFirst, addLast) o‘rganish;',
    'LinkedList va ArrayList orasidagi vaqt/xotira farqini amaliy tushunish;',
    'LinkedList’dan Stack va Queue sifatida foydalanish imkoniyatini bilib olish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'LinkedList tuzilishi, metodlar', duration: '18 daq' },
    { label: 'LinkedList vs ArrayList', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Poyezd vagonlari zanjiri va Teatr o‘rindiqlari',
    story:
      'Oddiy massiv (yoki `ArrayList`) — bu kinoteatrdagi bir qator yonma-yon o‘rindiqlar. Agar 1-o‘rindiqqa yangi odam o‘tirmoqchi bo‘lsa, qolgan 100 ta odamning hammasi bitta o‘ngga surilishi kerak! <b>LinkedList</b> esa poyezd vagonlariga o‘xshaydi: vagonlar bir-biriga ilgak (`next` va `prev`) bilan bog‘langan. O‘rtaga yoki boshiga yangi vagon ulash uchun qolganlarni surish shart emas — shunchaki ilgakni qayta ulash kifoya!',
    whyNeeded:
      'Musiqa pleyeridagi qo‘shiqlar ro‘yxati ("keyingi qo‘shiq" / "oldingi qo‘shiq"), brauzer tarixi va tezkor qo‘shish-o‘chirish talab qilinadigan tizimlar aynan `LinkedList` tugunlari (Node) asosida ishlaydi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'LinkedList’ning ichki tuzilishi (Node: data, next, prev)',
      blocks: [
        {
          type: 'p',
          text: "Massiv elementlariga indeks orqali bevosita murojaat qilinadi. `LinkedList` esa qiymatlarni qo‘shni tugunlarga havolalar bilan bog‘laydi. O‘rtadagi indeksga yetish uchun havolalar bo‘ylab yuriladi.",
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>LinkedList (bog‘langan ro‘yxat)</b> — har bir tuguni (**Node**) 3 ta qismdan iborat tuzilma (Java’da ikki tomonlama — Doubly LinkedList):\n1. `data` — saqlanayotgan qiymat (masalan, `"Ali"`).\n2. `next` — keyingi tugunga havola (oxirgi tugunda `null`).\n3. `prev` — oldingi tugunga havola (birinchi tugunda `null`).',
        },
        {
          type: 'svg',
          caption: 'LinkedList’ning zanjirsimon tuzilishi — elementlar faqat havolalar orqali bog‘langan.',
          svg: `<svg viewBox="0 0 640 130" class="w-full max-w-xl mx-auto" role="img" aria-label="LinkedList tuzilishi">
            <defs>
              <marker id="gar3" markerWidth="10" markerHeight="10" refX="7.5" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="currentColor"></polygon>
              </marker>
            </defs>
            <g font-size="12.5" font-family="monospace">
              <rect x="10" y="35" width="110" height="50" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <line x1="65" y1="35" x2="65" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="37" y="65" text-anchor="middle" fill="currentColor">Ali</text>
              <text x="92" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="120" y1="60" x2="165" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <rect x="170" y="35" width="110" height="50" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
              <line x1="225" y1="35" x2="225" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="197" y="65" text-anchor="middle" fill="currentColor">Vali</text>
              <text x="252" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="280" y1="60" x2="325" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <rect x="330" y="35" width="110" height="50" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <line x1="385" y1="35" x2="385" y2="85" stroke="currentColor" stroke-width="1"></line>
              <text x="357" y="65" text-anchor="middle" fill="currentColor">Salim</text>
              <text x="412" y="65" text-anchor="middle" font-size="10" fill="currentColor">→</text>
              <line x1="440" y1="60" x2="485" y2="60" stroke="currentColor" stroke-width="1.5" marker-end="url(#gar3)"></line>
              <text x="530" y="65" text-anchor="middle" font-family="sans-serif" fill="#ef4444" font-weight="bold">null</text>
            </g>
            <text x="320" y="112" text-anchor="middle" font-size="11.5" font-family="sans-serif" fill="currentColor">Har bir «node» ma’lumot va keyingisiga havoladan iborat, oxirgisi null bilan tugaydi.</text>
          </svg>`,
        },
      ],
    },
    {
      sn: '§2',
      title: 'LinkedList’ning asosiy metodlari',
      blocks: [
        {
          type: 'table',
          headers: ['Metod', 'Vazifasi'],
          rows: [
            ['`add(element)`', 'oxiriga yangi element qo‘shadi'],
            ['`add(index, element)`', 'berilgan o‘ringa element qo‘shadi'],
            ['`get(index)`', 'berilgan indeksdagi elementni qaytaradi'],
            ['`remove(index)`', 'berilgan indeksdagi elementni o‘chiradi'],
            ["`addFirst(element) / addLast(element)`", 'boshiga / oxiriga element qo‘shadi'],
            ['`removeFirst() / removeLast()`', 'boshidan / oxiridan elementni o‘chiradi'],
            ['`indexOf(element)`', "elementning birinchi uchragan indeksini yoki topilmasa −1 ni qaytaradi"],
          ],
        },
      ],
    },
    {
      sn: '§3',
      title: 'LinkedList va ArrayList vaqt/xotira taqqoslamasi',
      blocks: [
        {
          type: 'table',
          headers: ['Xususiyat', 'ArrayList', 'LinkedList'],
          rows: [
            ['Ichki tuzilishi', 'dinamik massiv (RAM da ketma-ket)', 'bog‘langan tugunlar (Node: data, next, prev)'],
            ['Indeks orqali murojaat (`get(i)`)', 'Juda tez — O(1) (bevosita manzil)', "O(n); eng yaqin chetdan kerakli tugungacha yuriladi"],
            [
              "Boshiga yoki o‘rtasiga qo‘shish/o‘chirish",
              "O(n); qolgan elementlar siljishi mumkin",
              "Chetlarda O(1); o‘rtadagi indeksni topish O(n)"
            ],
            [
              "Xotira sarfi",
              "Massivda havolalar va bo‘sh sig‘im bo‘lishi mumkin",
              "Har tugunda qo‘shni tugunlarga ikkita havola bor"
            ],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Qachon qaysi birini tanlash kerak?',
          text: "Indeks orqali ko‘p o‘qilsa, `ArrayList` mos. Har ikki chetda tez-tez amal bajarilsa, `LinkedList` yoki mos `Deque` qulay. O‘rtaga indeks bo‘yicha o‘zgartirishda avval kerakli joyga yetish zarur.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. LinkedList asosiy metodlari',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> royxat = new LinkedList<>();
        royxat.add("Ali");
        royxat.add("Vali");
        royxat.addFirst("Salim"); // boshiga qo'shish
        royxat.addLast("Bek");     // oxiriga qo'shish

        System.out.println("Ro'yxat: " + royxat);
        royxat.removeFirst();
        System.out.println("Boshi o'chgach: " + royxat);
        System.out.println("Vali indeksi: " + royxat.indexOf("Vali"));
    }
}`,
      output: `Ro'yxat: [Salim, Ali, Vali, Bek]
Boshi o'chgach: [Ali, Vali, Bek]
Vali indeksi: 1`,
      lineByLine: [
        '8-9-qatorlar: `addFirst` boshiga, `addLast` oxiriga tugun ulaydi.',
        '12-qator: `removeFirst()` birinchi tugunni uzib tashlaydi.',
        '14-qator: `indexOf("Vali")` element o‘rnini topadi.',
      ],
    },
    {
      title: '2-misol. O‘rtasiga element qo‘shish va o‘chirish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> navbat = new LinkedList<>();
        navbat.add("1-o'quvchi");
        navbat.add("2-o'quvchi");
        navbat.add("3-o'quvchi");

        navbat.add(1, "Yangi"); // 1-indeksga qo'yish
        System.out.println(navbat);
        navbat.remove(2); // 2-indeksdagini o'chirish
        System.out.println(navbat);
    }
}`,
      output: `[1-o'quvchi, Yangi, 2-o'quvchi, 3-o'quvchi]
[1-o'quvchi, Yangi, 3-o'quvchi]`,
      lineByLine: [
        '10-qator: `add(1, "Yangi")` 1-indeksdagi tugun oldidan yangi tugun bog‘laydi.',
        '12-qator: `remove(2)` 2-indeksdagi tugunni zanjirdan uzib tashlaydi.',
      ],
    },
    {
      title: '3-misol. LinkedList elementlarini aylanish va yig‘indi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> sonlar = new LinkedList<>(Arrays.asList(5, 10, 15, 20));
        int sum = 0;
        for (int s : sonlar) {
            sum += s;
        }
        System.out.println("Yig'indi: " + sum);
    }
}`,
      output: `Yig'indi: 50`,
      lineByLine: [
        '5-qator: Boshlang‘ich qiymatlar bilan LinkedList yaratildi.',
        '7-9-qatorlar: `for-each` sikli zanjir bo‘ylab barcha tugunlarni aylanadi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. remove(int) va remove(Object) ni adashtirish',
      wrongCode: `LinkedList<Integer> list = new LinkedList<>(Arrays.asList(10, 20, 30));\nlist.remove(20); // IndexOutOfBoundsException! 20-indeksni o'chirmoqchi bo'ladi!`,
      rightCode: `list.remove(Integer.valueOf(20)); // TO'G'RI: qiymati 20 bo'lgan elementni o'chirish`,
      explanation: '`Integer` ro‘yxatida `remove(20)` indeks sifatida tushuniladi. Qiymatni o‘chirish uchun `Integer.valueOf(20)` yozing.',
    },
    {
      title: '2. Mavjud bo‘lmagan indeksga murojaat',
      wrongCode: `list.get(100); // IndexOutOfBoundsException`,
      rightCode: `if (idx >= 0 && idx < list.size()) list.get(idx);`,
      explanation: 'Har doim indeks `0` va `list.size() - 1` oralig‘ida ekanligini tekshiring.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Node (tugun)', def: 'LinkedList’ning ma’lumot va keyingisiga/oldingisiga havoladan iborat bitta elementi.' },
      { term: 'addFirst() / addLast()', def: 'Ro‘yxat boshiga/oxiriga element qo‘shuvchi metodlar.' },
      { term: 'Havola (reference/link)', def: 'Bir node’ning keyingi node’ga ko‘rsatuvchi bog‘lanishi.' },
    ],
    reviewQuestions: [
      'LinkedList’ning ichki tuzilishi qanday (node nima)?',
      'ArrayList va LinkedList orasidagi asosiy farqlar nima?',
      'Qaysi holatlarda LinkedList ArrayList’dan afzalroq?',
    ],
    homework: [
      'LinkedList<Integer> ga 8 ta son qo‘shib, ularning yig‘indisini hisoblang.',
      'LinkedList’dan berilgan qiymatni topib o‘chiruvchi (agar mavjud bo‘lsa) dastur tuzing.',
      'ArrayList va LinkedList da 10 ta elementni boshiga qo‘shish va o‘chirish tezligini solishtiring.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Boshiga va oxiriga qo‘shish',
      description: '3 ta ism kiritiladi (`LinkedList`). Keyin 4-ismni boshiga (`addFirst`), 5-ismni oxiriga (`addLast`) qo‘shib ro‘yxatni chiqaring.',
      samples: [{ input: 'Ali\nVali\nSalim\nBoshi\nOxiri', output: '[Boshi, Ali, Vali, Salim, Oxiri]' }],
      hint: '`list.addFirst(...)` va `list.addLast(...)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 3; i++) l.add(sc.nextLine());
        l.addFirst(sc.nextLine());
        l.addLast(sc.nextLine());
        System.out.println(l);
    }
}`,
      solutionExplanation: '`addFirst` 0-o‘ringa, `addLast` oxiriga joylashtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: '8 ta son yig‘indisi',
      description: "−100000 dan 100000 gacha bo‘lgan sakkizta butun son beriladi. Ularni `LinkedList<Integer>` ga qo‘shing va yig‘indisini chiqaring.",
      samples: [{ input: '1 2 3 4 5 6 7 8', output: '36' }],
      hint: '`for (int x : list) sum += x;`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<Integer> l = new LinkedList<>();
        for (int i = 0; i < 8; i++) l.add(sc.nextInt());
        int sum = 0;
        for (int x : l) sum += x;
        System.out.println(sum);
    }
}`,
      solutionExplanation: '`for-each` zanjir bo‘ylab barcha sonlarni qo‘shadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Kechikkan o‘quvchini o‘rtaga qo‘yish',
      description: '4 ta ism ro‘yxatga kiritiladi. So‘ng 5-ismni ro‘yxatning o‘rtasiga (2-indeksga) `add(2, ism)` bilan qo‘shib chiqaring.',
      samples: [{ input: 'Ali\nVali\nOlim\nZuhra\nMadina', output: '[Ali, Vali, Madina, Olim, Zuhra]' }],
      hint: '`list.add(2, sc.nextLine());`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 4; i++) l.add(sc.nextLine());
        l.add(2, sc.nextLine());
        System.out.println(l);
    }
}`,
      solutionExplanation: '2-indeksdagi tugun oldidan yangi tugun ulanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Qiymatni topib o‘chirish',
      description: "0 ≤ n ≤ 30, keyingi n qatorda bittadan so‘z, so‘ng qidiriladigan so‘z. Faqat birinchi mos so‘zni olib tashlang. Topilmasa `Topilmadi` chiqaring.",
      samples: [
        {
          input: "3\nolma\nanor\nbehi\nanor",
          output: "[olma, behi]"
        },
        {
          input: "3\nolma\nanor\nolma\nolma",
          output: "[anor, olma]"
        }
      ],
      hint: '`int idx = list.indexOf(target);` agar `idx != -1` bo‘lsa `list.remove(idx);`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < n; i++) l.add(sc.nextLine());
        String target = sc.nextLine();
        int idx = l.indexOf(target);
        if (idx != -1) {
            l.remove(idx);
            System.out.println(l);
        } else {
            System.out.println("Topilmadi");
        }
    }
}`,
      solutionExplanation: '`indexOf()` topilmasa `-1` qaytaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'LinkedList ni teskari aylantirish (qo‘shimcha ro‘yxatsiz)',
      description: "0 ≤ n ≤ 30, keyin n ta butun son. Qo‘shimcha ro‘yxat yaratmasdan qarama-qarshi indeksdagi juftlarni almashtiring. Bo‘sh ro‘yxatda `[]` chiqadi.",
      samples: [
        {
          input: "5\n1 2 3 4 5",
          output: "[5, 4, 3, 2, 1]"
        },
        {
          input: "0",
          output: "[]"
        }
      ],
      hint: '`Collections.reverse(list);` yoki `for` siklida `set(i, ...)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        LinkedList<Integer> l = new LinkedList<>();
        for (int i = 0; i < n; i++) l.add(sc.nextInt());
        for (int i = 0; i < n / 2; i++) {
            int tmp = l.get(i);
            l.set(i, l.get(n - 1 - i));
            l.set(n - 1 - i, tmp);
        }
        System.out.println(l);
    }
}`,
      solutionExplanation: 'Juft-juft qilib chetdagi elementlar o‘rni almashtiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'LinkedList’ning bitta tuguni (Node) nimalardan iborat?',
      options: [
        'Faqat indeks va qiymat',
        'Ma’lumot (data) va keyingi/oldingi tugunga havola (next/prev)',
        'Faqat massiv',
        'Faqat String',
      ],
      correctIndex: 1,
      explanation: 'Java’da LinkedList ikki tomonlama bog‘langan tugunlardan iborat.',
    },
    {
      question: 'LinkedList’ning oxirgi tugunining `next` havolasi nimaga teng bo‘ladi?',
      options: ['0', 'Birinchi tugunga', 'null', '-1'],
      correctIndex: 2,
      explanation: 'Oxirgi tugundan keyin hech narsa yo‘q — null.',
    },
    {
      question: 'Indeks orqali tezkor o‘qish (`get(i)`) uchun qaysi biri tezroq?',
      options: ['LinkedList', 'ArrayList', 'Ikkalasi bir xil', 'Stack'],
      correctIndex: 1,
      explanation: 'ArrayList O(1) da bevosita o‘qiydi, LinkedList esa boshidan yurib keladi.',
    },
    {
      question: 'Ro‘yxatning boshiga element qo‘shishda qaysi biri tezroq?',
      options: ['ArrayList', 'LinkedList', 'Ikkalasi sekin', 'Ikkalasi O(n)'],
      correctIndex: 1,
      explanation: 'LinkedList da shunchaki havola o‘zgaradi (O(1)), ArrayList esa barcha elementlarni siljitadi.',
    },
    {
      question: '`indexOf(x)` elementni topa olmasa nima qaytaradi?',
      options: ['0', 'null', '-1', 'false'],
      correctIndex: 2,
      explanation: 'Topilmagan holatda -1 qaytariladi.',
    },
  ],
};

export default lesson13;
