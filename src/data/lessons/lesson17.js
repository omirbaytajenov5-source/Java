const lesson17 = {
  id: 17,
  supplement: {
    goal: "Saralash va qidiruvni birlashtirib, topilgan indeksning qaysi massivga tegishli ekanini aniqlash.",
    outcomes: [
      "Saralaydi, keyin qidiradi",
      "yozuvning asl va yangi indekslarini farqlaydi"
    ],
    sections: [
      {
        title: "Avval saralash, keyin qidirish",
        paragraphs: [
          "Bir narxni bir marta izlashda chiziqli qidiruv kifoya qilishi mumkin. Narxlar bo‘yicha ko‘p so‘rov bo‘lsa, ro‘yxatni bir marta tartiblab, keyin ikkilik qidiruv ishlatish mumkin. `asl.clone()` alohida massiv yaratadi. `Arrays.sort(nusxa)` shu nusxani o‘zgartiradi."
        ]
      },
      {
        title: "Asl va yangi o‘rinlar",
        paragraphs: [
          "`Arrays.binarySearch(nusxa, x)` mos indeksni, topilmaganda manfiy qiymatni beradi. Mashqda topilmadi uchun manfiy natijani `-1` ga keltiring. Indeksni qaysi massivdan olgan bo‘lsangiz, shu massivga qo‘llang.",
          "`[45, 20, 35]` tartiblanganda `[20, 35, 45]` bo‘ladi. 35 ning asl indeksi 2, yangisi 1. Agar narxga nom ham bog‘langan bo‘lsa, saralashda ikkalasini juftlik sifatida birga olib yuring."
        ]
      },
      {
        title: "Byudjet chegarasida qidirish",
        paragraphs: [
          "Eng katta mos narxni topishda qiymatning byudjetdan oshmasligi muhim. Markaz mos kelsa, uni eslab, undan kattaroq mos qiymat uchun o‘ng tomonni tekshiring; markaz qimmat bo‘lsa, chap tomonga o‘ting. Hech bir qiymat mos kelmasa `-1` qoladi."
        ]
      },
      {
        title: "Juftliklar va takrorlar",
        paragraphs: [
          "Parallel massivlarda `ismlar[i]` va `baho[i]` bir yozuvdir. Ismni boshqa indeksga surgan har safar uning bahosini ham ayni joyga ko‘chiring. Aks holda qidiruv to‘g‘ri ismni topib, noto‘g‘ri bahoni beradi.",
          "Saralangan massivda teng qiymatlar yonma-yon. Masalan `[1, 2, 2, 5]` da birinchi 2 yoziladi, ikkinchisi tashlab ketiladi. Bu qiymat kirishda aynan bir marta uchrashi shart degani emas."
        ]
      },
      {
        title: "Matn bo‘yicha qidirishda bir xil tartib",
        paragraphs: [
          "Ismlarni `compareTo` tartibida saralagan bo‘lsangiz, qidiruvda ham ayni taqqoslash ishlatilishi kerak. `Ali` va `ali` turli yozuvlar. Qidiruv boshqacha registr qoidasini qo‘llasa, saralangan oraliqni to‘g‘ri yarmiga ajrata olmaydi."
        ]
      },
    ],
    examples: [
      {
        title: "Bir indeks ikki massivda nimani anglatadi?",
        code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {45, 20, 35};\n        int[] b = a.clone();\n        java.util.Arrays.sort(b);\n        int indeks = java.util.Arrays.binarySearch(b, 35);\n        System.out.println(java.util.Arrays.toString(b));\n        System.out.println(indeks);\n        System.out.println(a[indeks]);\n    }\n}",
        output: "[20, 35, 45]\n1\n20",
        steps: [
          "Dastur `[45, 20, 35]` massivini saqlab, nusxasini saralaydi. Birinchi chiqish `[20, 35, 45]`.",
          "Nusxada 35 ning indeksi 1. Bu ikkinchi qator.",
          "Asl massivdagi 1-indeks esa 20. Uchinchi chiqish indekslar nega aralashmasligini ko‘rsatadi."
        ]
      },
      {
        title: "Asl va yangi indeks",
        input: "3\n45 20 35\n35",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] asl = new int[n];\n        for (int i = 0; i < n; i++) asl[i] = sc.nextInt();\n        int x = sc.nextInt(), aslJoy = -1;\n        for (int i = 0; i < n; i++) {\n            if (asl[i] == x) {\n                aslJoy = i;\n                break;\n            }\n        }\n        int[] nusxa = asl.clone();\n        java.util.Arrays.sort(nusxa);\n        int yangi = java.util.Arrays.binarySearch(nusxa, x);\n        System.out.println(aslJoy + \" \" + (yangi < 0 ? -1 : yangi));\n    }\n}",
        output: "2 1",
        steps: [
          "Kirishdagi uchta narx olinadi va x=35 uchun asl massiv ketma-ket ko‘riladi. Asl indeks 2.",
          "Nusxa tartiblangach 35 indeks 1 ga o‘tadi.",
          "Natijada `2 1` chiqadi. Manfiy qidiruv qaytsa, kod uni -1 qilib yozadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Saralangan indeks",
        text: "n, n ta son va x berilgan. Nusxani saralang va x ning yangi indeksini chiqaring. Sonlar turli.",
        constraints: "1 ≤ n ≤ 50, sonlar turli, −1000…1000, x ham shu oraliqda. Topilmasa `-1` yozing.",
        samples: [
          {
            input: "3 45 20 35 45",
            output: "2"
          },
          {
            input: "1 8 7",
            output: "-1"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Ikki xil indeks",
        text: "n, n ta turli qiymat va x berilgan. X ning asl va yangi indeksini yozing. Topilmasa ikki marta -1 yozing.",
        constraints: "1 ≤ n ≤ 50; qiymatlar turli va −1000…1000. x ham shu oraliqda. Asl indeks keyin yangi indeks; 0 dan sanang.",
        samples: [
          {
            input: "3 45 20 35 10",
            output: "-1 -1"
          },
          {
            input: "4 9 4 1 7 1",
            output: "2 0"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Byudjetga mos eng katta narx",
        text: "n ta noyob narx va byudjet berilgan. Byudjetdan oshmaydigan eng katta narxni, topilmasa -1 chiqaring.",
        constraints: "1 ≤ n ≤ 50, turli butun narxlar 1–10000, keyin 0–10000 byudjet. Narxni chiqaring, indeksni emas.",
        samples: [
          {
            input: "5 14 3 10 27 20 19",
            output: "14"
          },
          {
            input: "3 12 20 30 11",
            output: "-1"
          }
        ]
      }
    ],
    recap: "Qidiruv natijasi qidirilgan massiv indeksidir. Nusxa asl tartibni saqlashga yordam beradi.",
    questions: [
      "Nega asl va saralangan indeks farqlanadi?",
      "Bitta so‘rov uchun oldindan saralash doim foydalimi?"
    ],
    readiness: "Qidiruvdan oldin saralash shartini tekshirish, manfiy natijani boshqarish, indeks va unga tegishli ro‘yxatni farqlash."
  },
  module_index: 5,
  module_title: '5-modul: Qidirish, Saralash va Big O',
  title: 'Amaliy mashg‘ulot: qidirish va saralash algoritmlari',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'search-sort',
  labTitle: '7-laboratoriya: Binary Search & Insertion Sort Vizualizatori',
  goals: [
    'qidirish (chiziqli, ikkilik) va saralash (Bubble, Insertion) algoritmlarini birgalikda qo‘llashni mashq qilish;',
    '«avval sarala, keyin tez qidir» naqshini o‘rganish;',
    'real hayotiy masalalarda (ismlar, sinf jurnali, mahsulot narxlari) qidirish va saralashni birlashtirishni chuqurlashtirish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Avval sarala, keyin tez qidir!',
    story:
      'Tasavvur qiling, onlayn do‘konda 50 000 ta mahsulot bor va xaridorlar har soniyada narx bo‘yicha qidiruv qilishadi. Agar narxlar tartibsiz bo‘lsa, har bir qidiruv 50 000 ta elementni ko‘rib chiqadi. Ammo tizim narxlarni bir marta saralab qo‘ysa, keyingi minglab qidiruvlarning har biri atigi 16 ta qadamda (Binary Search) javob beradi!',
    whyNeeded:
      '«Avval sarala, keyin tez qidir» — dasturlashdagi eng kuchli muhandislik naqshlaridan biridir. Bugun biz Insertion Sort va Binary Search ni bitta dasturda birlashtirib, real masalalarni yechamiz.',
  },
  theory: [
    {
      sn: '§1',
      title: '«Avval sarala, keyin tez qidir» naqshi',
      blocks: [
        {
          type: 'p',
          text: "Bir necha qidiruv bir xil massivda bajarilsa, bir martalik saralash keyingi ikkilik qidiruvlarga xizmat qiladi. Bitta so‘rov bo‘lsa yoki ro‘yxat tez-tez o‘zgarsa, saralash xarajatini ham hisobga oling.",
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Funksiyalarga ajratish foydasi',
          text: '`insertionSort(m)` va `binarySearch(m, x)` funksiyalarini alohida yozish kodni toza, o‘qishga qulay va qayta ishlatishga tayyor qiladi.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Insertion Sort + Binary Search hamkorligi',
      code: `import java.util.*;

public class Main {
    static void insertionSort(int[] m) {
        for (int i = 1; i < m.length; i++) {
            int kalit = m[i];
            int j = i - 1;
            while (j >= 0 && m[j] > kalit) {
                m[j + 1] = m[j];
                j--;
            }
            m[j + 1] = kalit;
        }
    }

    static int binarySearch(int[] m, int q) {
        int chap = 0, ong = m.length - 1;
        while (chap <= ong) {
            int orta = chap + (ong - chap) / 2;
            if (m[orta] == q) return orta;
            else if (m[orta] < q) chap = orta + 1;
            else ong = orta - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] sonlar = {45, 12, 78, 3, 29, 61, 8};
        insertionSort(sonlar);
        System.out.print("Saralangan massiv: ");
        for (int son : sonlar) System.out.print(son + " ");

        int indeks = binarySearch(sonlar, 29);
        System.out.println("\\n29 raqamining indeksi: " + indeks);
    }
}`,
      output: `Saralangan massiv: 3 8 12 29 45 61 78 
29 raqamining indeksi: 3`,
      lineByLine: [
        '4-14-qatorlar: Massivni o‘sish tartibida saralaydi.',
        '16-25-qatorlar: Saralangan massivda 29 ni tez topadi.',
        '29-33-qatorlar: Avval saralanadi, so‘ng qidiriladi.',
      ],
    },
    {
      title: '2-misol. Kod bilan ishlash mashqi ({9, 3, 7, 1})',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = {9, 3, 7, 1};
        for (int i = 1; i < m.length; i++) {
            int kalit = m[i];
            int j = i - 1;
            while (j >= 0 && m[j] > kalit) {
                m[j + 1] = m[j];
                j--;
            }
            m[j + 1] = kalit;
        }
        System.out.println(m[0] + " " + m[3]);
    }
}`,
      output: `1 9`,
      lineByLine: [
        'Massiv `[1, 3, 7, 9]` ga saralanadi, shuning uchun `m[0] = 1` va `m[3] = 9`.',
      ],
    },
    {
      title: '3-misol. Sinf jurnali: Ismlarni saralab, bahosini topish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String[] ismlar = {"Zuhra", "Ali", "Madina"};
        int[] baholar = {5, 4, 5};

        // Ismlar bilan birga baholarni ham mos ravishda saralash!
        for (int i = 1; i < ismlar.length; i++) {
            String kIsm = ismlar[i];
            int kBaho = baholar[i];
            int j = i - 1;
            while (j >= 0 && ismlar[j].compareTo(kIsm) > 0) {
                ismlar[j + 1] = ismlar[j];
                baholar[j + 1] = baholar[j];
                j--;
            }
            ismlar[j + 1] = kIsm;
            baholar[j + 1] = kBaho;
        }
        int idx = Arrays.binarySearch(ismlar, "Madina");
        System.out.println("Madina bahosi: " + baholar[idx]);
    }
}`,
      output: `Madina bahosi: 5`,
      lineByLine: [
        '13-16-qatorlar: Ismlar siljiganda ularga bog‘langan `baholar` ham birga siljitiladi (Parallel Arrays)!',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Parallel massivlarda faqat bittasini saralash',
      wrongCode: `Arrays.sort(ismlar); // baholar joyida qolib ketadi va noto'g'ri odamga birikadi!`,
      rightCode: `// Ismlar almashtirilganda baholar ham birga almashtirilishi shart!`,
      explanation: 'Ikkita bog‘liq massivni saralaganda elementlar har doim juft-juft ko‘chirilishi kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Parallel massivlar', def: 'Bir-biriga indeks orqali bog‘langan ikkita alohida massiv (masalan, ism[] va baho[]).' },
    ],
    reviewQuestions: [
      '«Avval sarala, keyin tez qidir» yondashuvi nima uchun samarali?',
      'Saralash va qidirishni alohida funksiyalarga ajratishning afzalligi nima?',
    ],
    homework: [
      '20 ta tasodifiy son (Random) generatsiya qilib, Insertion Sort bilan saralang va ikkilik qidiruv orqali toping.',
      'Sinf jurnali: 12 ta o‘quvchi ismi va bahosi berilgan. Ismlarni saralab, ism kiritilganda bahosini chiqaring.',
      'Massiv har soniyada yangilanib tursa, «avval sarala, keyin qidir» yondashuvi nega sekinlashadi?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Saralash va Binary Search',
      description: "0 ≤ n ≤ 100; keyin n ta butun son va x. Insertion Sort bilan saralang. Ikkilik qidiruvda topilgan 0 dan boshlangan yangi indeksni yozing. Teng qiymatlar bo‘lsa, mos indekslardan istalgan biri qabul qilinadi. Topilmasa −1.",
      samples: [{ input: '5\n40 10 50 20 30\n20', output: '1' }],
      hint: 'Avval `insertionSort`, keyin `binarySearch`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        for (int i = 1; i < n; i++) {
            int k = m[i], j = i - 1;
            while (j >= 0 && m[j] > k) { m[j + 1] = m[j]; j--; }
            m[j + 1] = k;
        }
        int l = 0, r = n - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (m[mid] == x) { ans = mid; break; }
            else if (m[mid] < x) l = mid + 1;
            else r = mid - 1;
        }
        System.out.println(ans);
    }
}`,
      solutionExplanation: "Saralangach `[10, 20, 30, 40, 50]` da `20` 1-indeksda turadi.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Ismlar massivini saralab qidirish',
      description: "Besh qatorda bir-biridan farqli ASCII lotin harfli ismlar, oltinchi qatorda qidiriladigan ism beriladi. Yozilish registri hisobga olinadi. Java satr tartibida saralangan indeksni (0 dan) yoki −1 ni chiqaring.",
      samples: [{ input: 'Zuhra\nAli\nBobur\nVali\nSalim\nSalim', output: '2' }],
      hint: '`Arrays.sort(ismlar)` va `Arrays.binarySearch(ismlar, q)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] m = new String[5];
        for (int i = 0; i < 5; i++) m[i] = sc.nextLine();
        String q = sc.nextLine();
        Arrays.sort(m);
        int idx = Arrays.binarySearch(m, q);
        System.out.println(idx >= 0 ? idx : -1);
    }
}`,
      solutionExplanation: 'Saralangan ismlar: `[Ali, Bobur, Salim, Vali, Zuhra]`.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Sinf jurnali (Ism va Baho)',
      description: "1 ≤ n ≤ 100. Keyingi n yozuvda bo‘sh joysiz, turli ism va 1–5 oralig‘idagi baho beriladi. Oxirgi so‘z izlanayotgan ism. Ism bilan bog‘liq bahoni birga siljiting. Ism topilmasa −1 chiqaring.",
      samples: [{ input: '3\nZuhra 5\nAli 4\nMadina 5\nAli', output: '4' }],
      hint: 'Ikkala massivni `ismlar[j].compareTo(kIsm) > 0` sharti bilan birga saralang.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] ismlar = new String[n];
        int[] baho = new int[n];
        for (int i = 0; i < n; i++) {
            ismlar[i] = sc.next();
            baho[i] = sc.nextInt();
        }
        String target = sc.next();
        for (int i = 1; i < n; i++) {
            String ki = ismlar[i];
            int kb = baho[i], j = i - 1;
            while (j >= 0 && ismlar[j].compareTo(ki) > 0) {
                ismlar[j + 1] = ismlar[j];
                baho[j + 1] = baho[j];
                j--;
            }
            ismlar[j + 1] = ki;
            baho[j + 1] = kb;
        }
        int idx = Arrays.binarySearch(ismlar, target);
        System.out.println(idx >= 0 ? baho[idx] : -1);
    }
}`,
      solutionExplanation: 'Parallel saralash ismlar bilan baholar bog‘liqligini saqlab qoladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Byudjetga mos eng qimmat mahsulot',
      description: "Avval 1–10000 oralig‘idagi 8 ta narx, keyin 0–10000 oralig‘idagi byudjet beriladi. Byudjetdan oshmaydigan eng katta narxni ikkilik qidiruv g‘oyasi bilan toping. Mos narx bo‘lmasa `-1` chiqaring.",
      samples: [
        {
          input: "150 40 90 220 75 300 110 60\n120",
          output: "110"
        },
        {
          input: "150 40 90 220 75 300 110 60\n39",
          output: "-1"
        }
      ],
      hint: '`m[mid] <= B` bo‘lsa `ans = m[mid]; chap = mid + 1;` qilib yanada kattaroq narxni qidiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] p = new int[8];
        for (int i = 0; i < 8; i++) p[i] = sc.nextInt();
        int B = sc.nextInt();
        Arrays.sort(p);
        int l = 0, r = 7, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (p[mid] <= B) {
                ans = p[mid];
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        System.out.println(ans);
    }
}`,
      solutionExplanation: 'Binary Search da shartga mos eng katta qiymatni (upper bound) topish usuli.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Dublikatlarsiz saralangan ro‘yxat',
      description: "0 ≤ n ≤ 100; keyin n ta butun son. Saralab, har bir turli qiymatni o‘sish tartibida bir marta chiqaring. n=0 bo‘lsa, bo‘sh natija.",
      samples: [{ input: '7\n5 2 8 2 5 1 8', output: '1 2 5 8' }],
      hint: 'Saralangandan keyin `m[i] != m[i - 1]` bo‘lsagina chop eting.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        Arrays.sort(m);
        if (n > 0) System.out.print(m[0]);
        for (int i = 1; i < n; i++) {
            if (m[i] != m[i - 1]) System.out.print(" " + m[i]);
        }
    }
}`,
      solutionExplanation: 'Saralangan massivda bir xil sonlar yonma-yon turadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '«Avval sarala, keyin tez qidir» yondashuvi qachon eng foydali?',
      options: [
        'Massivda faqat 1 marta qidirilganda',
        'Bir marta saralab, keyin ko‘p marta qidiruv qilinganda',
        'Massiv 3 ta elementdan iborat bo‘lganda',
        'Hech qachon foydali emas',
      ],
      correctIndex: 1,
      explanation: 'Ko‘p martalik qidiruvlarda O(log n) tezligi saralash xarajatini qoplaydi.',
    },
    {
      question: '`int[] m = {9, 3, 7, 1}` saralangandan keyin `m[0] + " " + m[3]` nima chiqaradi?',
      options: ['9 1', '1 9', '3 7', '1 3'],
      correctIndex: 1,
      explanation: 'Massiv [1, 3, 7, 9] bo‘ladi.',
    },
    {
      question: 'Parallel massivlarni (masalan, ismlar va baholar) saralaganda nima qilish shart?',
      options: [
        'Faqat ismlarni saralash',
        'Ism o‘rni almashganda unga mos bahoni ham birga almashtirish',
        'Baholarni alohida saralash',
        'Stack ishlatish',
      ],
      correctIndex: 1,
      explanation: 'Aks holda o‘quvchilarning baholari chalkashib ketadi.',
    },
    {
      question: 'Saralangan massivda takroriy elementlarni olib tashlash nima uchun oson?',
      options: [
        'Bir xil elementlar yonma-yon joylashgani uchun',
        'Elementlar teskari turgani uchun',
        'Random ishlatilgani uchun',
        'Oson emas',
      ],
      correctIndex: 0,
      explanation: 'Yonma-yon elementlarni (m[i] != m[i-1]) tekshirish kifoya.',
    },
    {
      question: 'Agar massivga har soniyada yangi element qo‘shilib tursa, har safar Insertion Sort + Binary Search ishlatish qanday ta’sir qiladi?',
      options: [
        'Juda tezlashadi',
        'Har qo‘shishda qayta saralash dasturni sekinlashtiradi',
        'Farqi yo‘q',
        'Xotira bo‘shatiladi',
      ],
      correctIndex: 1,
      explanation: 'Tez-tez o‘zgaradigan ma’lumotlar uchun dinamik tuzilmalar kerak bo‘ladi.',
    },
  ],
};

export default lesson17;
