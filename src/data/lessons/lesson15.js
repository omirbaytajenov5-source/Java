const lesson15 = {
  id: 15,
  supplement: {
    goal: "Qidiruv usulini tanlash va ikkilik qidiruv chegaralarini yuritish.",
    outcomes: [
      "Qidiruv usulini kirish tartibiga qarab tanlaydi",
      "indeks va topilmadi holatini farqlaydi"
    ],
    sections: [
      {
        title: "Chiziqli qidiruv",
        paragraphs: [
          "`a[i] == x` yordamida har bir qiymatni ketma-ket tekshiring. Indeks 0 dan boshlanadi. Birinchi moslikda `break` yoki `return` bilan to‘xtasangiz birinchi indeks olinadi. `-1` massivda yaroqli indeks bo‘lmagani uchun topilmadi belgisi bo‘la oladi."
        ]
      },
      {
        title: "Ikkilik qidiruvning chegaralari",
        paragraphs: [
          "Bu usul o‘sish tartibida saralangan massivni kutadi. `chap` va `ong` hali tekshirilishi mumkin bo‘lgan chegaralar. `orta = chap + (ong - chap) / 2`. Markazdagi qiymat kichik bo‘lsa, `chap = orta + 1`; katta bo‘lsa, `ong = orta - 1`.",
          "`{2, 5, 8, 12, 20}` da 12 izlanganda markaz avval 8. Chap chegara 3 ga o‘tadi, keyingi markazda 12 topiladi. `chap <= ong` sharti bitta indeks qolgan holatni ham tekshiradi."
        ]
      },
      {
        title: "Takroriy qiymatda chapdagi indeks",
        paragraphs: [
          "Mos qiymat topilsa, indeksni vaqtincha natijaga yozib, uning chapini tekshirishda davom eting. `{8, 8, 8}` da markazdagi 8 topilishi bilan tugatsangiz 1 chiqadi. Chap tomonga qaytsangiz 0 ni ham topasiz."
        ]
      },
      {
        title: "Kamayuvchi massivda yo‘nalish",
        paragraphs: [
          "Kamayuvchi massivda chapdagi qiymatlar kattaroq. Markaz x dan kichik bo‘lsa chapga, katta bo‘lsa o‘ngga o‘ting. `[9, 6, 3]` da 9 ni izlasangiz, 6 ni ko‘rib chapdagi 9 ga borasiz.",
          "O‘suvchi va kamayuvchi tartib uchun markaz hisoblash bir xil; faqat taqqoslashdan keyingi yo‘nalish almashadi."
        ]
      },
      {
        title: "Indeks bilan qadam sonini ajratish",
        paragraphs: [
          "Indeks topilgan joyni, qadamlar soni esa qancha element ko‘rilganini bildiradi. Bitta elementli massivda birinchi indeks 0, lekin qadamlar soni 1 bo‘ladi. Bo‘sh massivda indeks topilmaydi va tekshiruvlar soni 0."
        ]
      },
    ],
    examples: [
      {
        title: "Saralangan massivda ikkilik qidiruv",
        code: "public class Main {\n    public static void main(String[] args) {\n        int[] ballar = {2, 5, 8, 12, 20};\n        System.out.println(qidir(ballar, 12));\n        System.out.println(qidir(ballar, 9));\n    }\n\n    static int qidir(int[] a, int x) {\n        int chap = 0, ong = a.length - 1;\n        while (chap <= ong) {\n            int orta = chap + (ong - chap) / 2;\n            if (a[orta] == x) return orta;\n            if (a[orta] < x) chap = orta + 1;\n            else ong = orta - 1;\n        }\n        return -1;\n    }\n}",
        output: "3\n-1",
        steps: [
          "Dastur `{2, 5, 8, 12, 20}` massivida avval 12 ni qidiradi. Markazda 8 ko‘rinadi.",
          "Chap qism chiqarib tashlanadi. Keyingi markaz indeks 3 da 12 ni topadi va 3 chiqadi.",
          "9 qidirilganda markaz 8, keyin 12. Oraliq bo‘shab, ikkinchi qatorda -1 chiqadi."
        ]
      },
      {
        title: "Saralanmagan ro‘yxatda birinchi indeks",
        input: "5\n7 2 9 2 4\n2",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int x = sc.nextInt(), joy = -1;\n        for (int i = 0; i < n; i++) {\n            if (a[i] == x) {\n                joy = i;\n                break;\n            }\n        }\n        System.out.println(joy);\n    }\n}",
        output: "1",
        steps: [
          "Kirish 5 ta qiymat va x=2 dan iborat. Qidiruv 7 dan boshlanadi.",
          "Ikkinchi o‘rinda 2 topiladi, `joy` 1 ga o‘zgaradi.",
          "`break` ikkinchi 2 ga yetmasdan to‘xtatadi. Birinchi indeks `1` chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Birinchi uchrashuv",
        text: "n, n ta son va x berilgan. Chiziqli usulda x ning birinchi indeksini, topilmasa -1 chiqaring.",
        constraints: "0 ≤ n ≤ 100, qiymatlar va x −1000 dan 1000 gacha. Format n, n ta qiymat, x. Indeks 0 dan boshlanadi.",
        samples: [
          {
            input: "4 9 3 7 3 3",
            output: "1"
          },
          {
            input: "0 7",
            output: "-1"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Saralangan qiymatni qidirish",
        text: "n, n ta saralangan takrorlanmas son va x berilgan. Ikkilik qidiruv bilan indeks yoki -1 chiqaring.",
        constraints: "0 ≤ n ≤ 100, qiymatlar −1000…1000 va qat’iy o‘suvchi. x ham shu oraliqda. Indeks yoki -1.",
        samples: [
          {
            input: "5 2 5 8 12 20 20",
            output: "4"
          },
          {
            input: "1 6 6",
            output: "0"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Eng chap indeks",
        text: "Saralangan massivda x takrorlanishi mumkin. Eng chap indeksni toping, mavjud bo‘lmasa -1 chiqaring. Format: n, massiv, x.",
        constraints: "0 ≤ n ≤ 100. Qiymatlar va x −1000…1000. Massiv kamaymaydigan tartibda; teng qiymatlar mumkin.",
        samples: [
          {
            input: "6 2 5 8 8 8 12 8",
            output: "2"
          },
          {
            input: "4 1 1 3 3 2",
            output: "-1"
          }
        ]
      }
    ],
    recap: "Chiziqli qidiruvda tartib talab qilinmaydi. Ikkilik qidiruvda har qadam oraliqni qisqartiradi.",
    questions: [
      "Nega massiv saralangan bo‘lishi kerak?",
      "Qayerda qidiruv muvaffaqiyatsiz tugaydi?"
    ],
    readiness: "Chiziqli yoki ikkilik usulni tanlash, oraliqni kichraytirish va topilmagan qiymat uchun −1 qaytarish."
  },
  module_index: 5,
  module_title: '5-modul: Qidirish, Saralash va Big O',
  title: 'Qidirish algoritmlari (chiziqli, ikkilik)',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'search-sort',
  labTitle: '7-laboratoriya: Binary Search & Insertion Sort Vizualizatori',
  goals: [
    'chiziqli qidiruv algoritmini takrorlash va mustahkamlash;',
    'ikkilik (binary) qidiruv algoritmini hamda chap + (ong - chap) / 2 formulasini o‘rganish;',
    'ikkilik qidiruv faqat saralangan massivda ishlashini va Arrays.binarySearch() ni tushunish;',
    'chiziqli va ikkilik qidiruvning tezlik farqini baholashni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Chiziqli qidiruv (takrorlash)', duration: '10 daq' },
    { label: 'Ikkilik qidiruv', duration: '18 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '7 daq' },
  ],
  intro: {
    hookTitle: 'Lug‘atdan so‘z qidirish va "Sonni top" o‘yini',
    story:
      'Qalin inglizcha-o‘zbekcha lug‘atdan "Program" so‘zini qidirayapsiz. Siz 1-betdan boshlab har bir betni birma-bir varaqlamaysiz-ku! Shartta kitobning o‘rtasini ochasiz: "M" harfi chiqdi. "P" harfi "M" dan keyin kelgani uchun chap tomonni butunlay tashlab, o‘ng yarmining o‘rtasini ochasiz! Atigi 5-6 ta ochishda 1000 betlik kitobdan kerakli so‘zni topasiz.',
    whyNeeded:
      '1 millionta foydalanuvchisi bor saytda chiziqli qidiruv 1 000 000 qadam sarflasa, Ikkilik qidiruv (Binary Search) atigi **20 ta qadam**da topadi! Bu aql bovar qilmas tezlik farqidir.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Chiziqli qidiruv (Linear Search) ni eslaymiz',
      blocks: [
        {
          type: 'p',
          text: 'Chiziqli qidiruv massivni boshidan oxirigacha birma-bir tekshiradi. U har qanday (hatto saralanmagan) massivda ishlaydi, lekin katta hajmli ma’lumotlarda sekin (eng yomon holatda `n` ta tekshiruv).',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Ikkilik qidiruv (Binary Search) va `chap + (ong - chap) / 2` siri',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>Ikkilik qidiruv (Binary Search)</b> — <b>saralangan</b> massivda qiymatni har safar qidiruv doirasini yarmiga qisqartirib topuvchi algoritm.',
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ Muhim shart',
          text: "Ikkilik qidiruv saralangan massivda ishlaydi. Quyidagi misollar o‘sish tartibiga mos. Kamayish tartibida qaysi tomonga o‘tish shartlari teskari bo‘ladi.",
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Nima uchun `(chap + ong) / 2` o‘rniga `chap + (ong - chap) / 2` yoziladi?',
          text: 'Agar massiv juda katta bo‘lsa (`chap` va `ong` 2 milliard atrofida), `chap + ong` qo‘shilganda `int` chegarasidan (`Integer.MAX_VALUE ≈ 2.14 mlrd`) oshib ketib **Integer Overflow** xatosi yuz berishi mumkin! `chap + (ong - chap) / 2` formulasi esa matematik jihatdan bir xil natijani beradi, lekin hech qachon chegaradan oshib ketmaydi.',
        },
        {
          type: 'table',
          headers: ['Qadam', 'Chap–O‘ng', 'O‘rta indeks', 'O‘rtadagi qiymat', 'Xulosa ({2,5,8,12,16,23,38,45,56,72} da 23 qidirish)'],
          rows: [
            ['1', '0–9', '4', '16', '16 < 23, o‘ngga qarash kerak (`chap = 5`)'],
            ['2', '5–9', '7', '45', '45 > 23, chapga qarash kerak (`ong = 6`)'],
            ['3', '5–6', '5', '23', 'Topildi! Indeks = 5'],
          ],
        },
      ],
    },
    {
      sn: '§3',
      title: 'Taqqoslash va tayyor `Arrays.binarySearch()`',
      blocks: [
        {
          type: 'table',
          headers: ['Xususiyat', 'Chiziqli qidiruv', 'Ikkilik qidiruv'],
          rows: [
            ['Shart', 'saralangan bo‘lishi shart emas', 'massiv **saralangan** bo‘lishi shart'],
            ['Eng yomon holat', '`n` ta tekshiruv', "n ≥ 1 bo‘lsa, ko‘pi bilan ⌊log₂(n)⌋ + 1 ta element ko‘riladi"],
            ['1000 elementda', '1000 tekshiruv', '~10 tekshiruv'],
            ['1 000 000 elementda', '1 000 000 tekshiruv', '~20 tekshiruv'],
          ],
        },
        {
          type: 'p',
          text: "`Arrays.binarySearch(massiv, qiymat)` sonlarning o‘sish tartibida saralangan massivini kutadi. Topilmasa manfiy qiymat, teng qiymatlardan bir nechtasi bo‘lsa ularning bir indeksini qaytaradi. Eng chap indeksni alohida qidirish kerak.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Binary Search to‘liq kodi',
      code: `import java.util.*;

public class Main {
    static int binarySearch(int[] m, int qidirilayotgan) {
        int chap = 0;
        int ong = m.length - 1;

        while (chap <= ong) {
            int orta = chap + (ong - chap) / 2;

            if (m[orta] == qidirilayotgan) {
                return orta; // topildi!
            } else if (m[orta] < qidirilayotgan) {
                chap = orta + 1; // o'ng yarmini qidirish
            } else {
                ong = orta - 1; // chap yarmini qidirish
            }
        }
        return -1; // topilmadi
    }

    public static void main(String[] args) {
        int[] sonlar = {2, 5, 8, 12, 16, 23, 38, 45, 56, 72};
        System.out.println("23 ning indeksi: " + binarySearch(sonlar, 23));
        System.out.println("50 ning indeksi: " + binarySearch(sonlar, 50));
    }
}`,
      output: `23 ning indeksi: 5
50 ning indeksi: -1`,
      lineByLine: [
        '8-qator: `chap <= ong` sharti 1 ta element qolganda ham tekshirish imkonini beradi.',
        '9-qator: Overflow’dan himoyalangan o‘rta indeks formulasi.',
        '14-16-qatorlar: `chap = orta + 1` yoki `ong = orta - 1` orqali diapazon yarmiga qisqaradi.',
      ],
    },
    {
      title: '2-misol. Tayyor Arrays.sort() va Arrays.binarySearch()',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = {45, 12, 78, 3, 29};
        Arrays.sort(m); // Avval saralash shart!
        System.out.println("Saralangan: " + Arrays.toString(m));
        int idx = Arrays.binarySearch(m, 29);
        System.out.println("29 indeksi: " + idx);
    }
}`,
      output: `Saralangan: [3, 12, 29, 45, 78]
29 indeksi: 2`,
      lineByLine: [
        '6-qator: Massiv avval `Arrays.sort(m)` bilan saralandi.',
        '8-qator: Tayyor `Arrays.binarySearch` 29 ning indeksini (`2`) topdi.',
      ],
    },
    {
      title: '3-misol. Chiziqli va ikkilik qidiruv qadamlarini sanash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = new int[1000];
        for (int i = 0; i < 1000; i++) m[i] = i * 2;
        int target = 1998;

        int linSteps = 0;
        for (int x : m) {
            linSteps++;
            if (x == target) break;
        }

        int binSteps = 0, l = 0, r = m.length - 1;
        while (l <= r) {
            binSteps++;
            int mid = l + (r - l) / 2;
            if (m[mid] == target) break;
            else if (m[mid] < target) l = mid + 1;
            else r = mid - 1;
        }

        System.out.println("Chiziqli qadamlar: " + linSteps);
        System.out.println("Ikkilik qadamlar: " + binSteps);
    }
}`,
      output: `Chiziqli qadamlar: 1000
Ikkilik qadamlar: 10`,
      lineByLine: [
        '10-13-qatorlar: Oxirgi elementni topish uchun chiziqli qidiruv 1000 qadam yurdi.',
        '16-22-qatorlar: Ikkilik qidiruv esa 10-qadamda oxirgi elementni topadi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Saralanmagan massivda Binary Search ishlatish',
      wrongCode: `int[] m = {40, 10, 30, 20};\nArrays.binarySearch(m, 10); // Noto'g'ri natija!`,
      rightCode: `Arrays.sort(m);\nArrays.binarySearch(m, 10); // TO'G'RI`,
      explanation: 'Binary Search ishlashi uchun massiv albatta saralangan bo‘lishi shart.',
    },
    {
      title: '2. while (chap < ong) yozib oxirgi elementni o‘tkazib yuborish',
      wrongCode: `while (chap < ong) // agar chap == ong bo'lsa siklga kirmaydi!`,
      rightCode: "while (chap <= ong) {\n    // O‘rta indeksni tekshiring va oraliqni toraytiring.\n}",
      explanation: '`chap == ong` holati qidiruv doirasida bitta element qolganini bildiradi, uni ham tekshirish kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Binary Search (ikkilik qidiruv)', def: 'Saralangan massivda qidiruv doirasini yarmiga qisqartirib qidiruvchi algoritm.' },
      { term: 'log₂(n)', def: 'Sonni necha marta 2 ga bo‘lish mumkinligini bildiruvchi matematik funksiya.' },
    ],
    reviewQuestions: [
      'Ikkilik qidiruv qanday ishlaydi?',
      'Ikkilik qidiruv uchun qanday shart bajarilishi zarur?',
      '1 000 000 (bir million) elementli massivda taxminan nechta qadamda ikkilik qidiruv natija beradi? (~20)',
    ],
    homework: [
      '15 ta sondan iborat saralangan massiv yaratib, foydalanuvchi kiritgan sonni ikkilik qidiruv yordamida toping.',
      'Chiziqli va ikkilik qidiruvni bitta dasturda birlashtirib, ikkalasi ham bir xil indeks berishini tekshiring.',
      'Saralanmagan massivda 100 marta qidiruv qilish kerak bo‘lsa, avval saralab keyin Binary Search ishlatish tejamliroqmi?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Binary Search bilan indeksni topish',
      description: "Qat’iy o‘sish tartibida saralangan 10 ta butun son va x beriladi. Ikkilik qidiruv yordamida x ning 0 dan boshlanadigan indeksini chiqaring. Topilmasa `-1` yozing.",
      samples: [{ input: '2 5 8 12 16 23 38 45 56 72\n23', output: '5' }],
      hint: '`chap = 0, ong = 9` dan boshlab `while (chap <= ong)` yozing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] m = new int[10];
        for (int i = 0; i < 10; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        int l = 0, r = 9, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (m[mid] == x) { ans = mid; break; }
            else if (m[mid] < x) l = mid + 1;
            else r = mid - 1;
        }
        System.out.println(ans);
    }
}`,
      solutionExplanation: 'Har qadamda diapazon yarmiga qisqaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Qadamlar sonini ham chiqarish',
      description: "0 ≤ n ≤ 100; keyin n ta qat’iy o‘suvchi butun son va x. Topilgan indeks yoki −1, so‘ng ko‘rilgan elementlar sonini namuna shaklida chiqaring. Har sikl qadami bitta ko‘rilgan element.",
      samples: [
        {
          input: "8\n10 20 30 40 50 60 70 80\n60",
          output: "Indeks: 5\nQadamlar: 2"
        },
        {
          input: "0\n4",
          output: "Indeks: -1\nQadamlar: 0"
        }
      ],
      hint: 'Sikl ichida `steps++` qo‘shing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        int l = 0, r = n - 1, ans = -1, steps = 0;
        while (l <= r) {
            steps++;
            int mid = l + (r - l) / 2;
            if (m[mid] == x) { ans = mid; break; }
            else if (m[mid] < x) l = mid + 1;
            else r = mid - 1;
        }
        System.out.println("Indeks: " + ans);
        System.out.println("Qadamlar: " + steps);
    }
}`,
      solutionExplanation: 'Har bir `while` aylanishi bitta qadam hisoblanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Chiziqli va Ikkilik qidiruvni taqqoslash',
      description: "0 ≤ n ≤ 100; keyin n ta turli butun son va x. Massivni saralang va x ni chiziqli hamda ikkilik usul bilan toping. Har usul uchun indeksni yozing; x bo‘lmasa −1. Qiymatlar turli bo‘lgani uchun topilgan indekslar mos keladi.",
      samples: [{ input: '5\n30 10 50 20 40\n30', output: 'Chiziqli: 2\nIkkilik: 2' }],
      hint: 'Saralangandan keyin `30` soni `2`-indeksda turadi.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        Arrays.sort(m);
        int lin = -1;
        for (int i = 0; i < n; i++) if (m[i] == x) { lin = i; break; }
        int bin = Arrays.binarySearch(m, x);
        if (bin < 0) bin = -1;
        System.out.println("Chiziqli: " + lin);
        System.out.println("Ikkilik: " + bin);
    }
}`,
      solutionExplanation: 'Ikkala usul ham saralangan massivda bir xil indeks qaytaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Kamayish tartibidagi massivda Binary Search',
      description: "0 ≤ n ≤ 100; keyin n ta qat’iy kamayuvchi butun son va x. Kamayish tartibiga mos ikkilik qidiruv bilan indeksni toping; qiymat bo‘lmasa −1.",
      samples: [{ input: '5\n100 80 60 40 20\n40', output: '3' }],
      hint: 'Agar `m[mid] < x` bo‘lsa, endi `x` chap tomonda (`ong = mid - 1`), aks holda o‘ng tomonda (`chap = mid + 1`)!',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        int l = 0, r = n - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (m[mid] == x) { ans = mid; break; }
            else if (m[mid] < x) r = mid - 1;
            else l = mid + 1;
        }
        System.out.println(ans);
    }
}`,
      solutionExplanation: 'Kamayish tartibida shart ishoralari teskarisiga o‘zgaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Takrorlangan elementning BIRINCHI uchrashgan indeksini topish',
      description: "0 ≤ n ≤ 100. Avval n, keyin kamaymaydigan tartibdagi n ta butun son va x beriladi. Ikkilik qidiruv bilan eng chap mos indeksni toping. Topilmasa `-1` chiqaring.",
      samples: [
        {
          input: "6\n2 5 8 8 8 12\n8",
          output: "2"
        },
        {
          input: "4\n8 8 8 8\n8",
          output: "0"
        }
      ],
      hint: '`m[mid] == x` topilganda ham to‘xtamang! `ans = mid; ong = mid - 1;` qilib chap tomonda yana bor-yo‘qligini tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        int l = 0, r = n - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (m[mid] == x) {
                ans = mid;
                r = mid - 1;
            } else if (m[mid] < x) l = mid + 1;
            else r = mid - 1;
        }
        System.out.println(ans);
    }
}`,
      solutionExplanation: 'Topilgan indeksni eslab qolib, chap yarmidan yanada ertaroq indeks qidiriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Binary Search ishlashi uchun asosiy shart nima?',
      options: [
        'Massiv faqat musbat sonlardan iborat bo‘lishi',
        'Massiv saralangan bo‘lishi',
        'Massiv uzunligi juft bo‘lishi',
        'Hech qanday shart yo‘q',
      ],
      correctIndex: 1,
      explanation: 'Saralanmagan massivda o‘rta elementga qarab qaysi yarmiga o‘tishni aniqlab bo‘lmaydi.',
    },
    {
      question: '1 000 000 elementli saralangan massivda Binary Search eng ko‘pi bilan taxminan necha qadamda topadi?',
      options: ['1 000 000', '500 000', '20', '100'],
      correctIndex: 2,
      explanation: 'log2(1 000 000) ≈ 20.',
    },
    {
      question: '`chap + (ong - chap) / 2` formulasi nima uchun ishlatiladi?',
      options: [
        'Tezroq hisoblash uchun',
        'chap + ong int chegarasidan oshib ketishining (overflow) oldini olish uchun',
        'Faqat juft sonlar uchun',
        'Xato chiqarish uchun',
      ],
      correctIndex: 1,
      explanation: 'Juda katta indekslarda chap + ong Integer.MAX_VALUE dan oshib ketishi mumkin.',
    },
    {
      question: 'Element massivda topilmasa, biz yozgan `binarySearch` odatda nima qaytaradi?',
      options: ['0', 'null', '-1', 'm.length'],
      correctIndex: 2,
      explanation: '-1 mavjud bo‘lmagan indeks sifatida qaytariladi.',
    },
    {
      question: 'Chiziqli qidiruvning eng yomon holatdagi tekshiruvlar soni nechta?',
      options: ['1', 'log₂(n)', 'n', 'n²'],
      correctIndex: 2,
      explanation: 'Element oxirida bo‘lsa yoki umuman bo‘lmasa barcha n ta element tekshiriladi.',
    },
  ],
};

export default lesson15;
