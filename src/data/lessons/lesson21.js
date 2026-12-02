const lesson21 = {
  id: 21,
  supplement: {
    goal: "Bo‘sh qiymat va indeks chegarasi xatolarini topib, chegara misollari bilan sinash.",
    outcomes: [
      "Null va indeks xatolarini qayta hosil qiladi",
      "to‘g‘ri chegara yordamida tuzatadi va testlaydi"
    ],
    sections: [
      {
        title: "Xatoni qayta hosil qilish",
        paragraphs: [
          "Avval xato bergan kirishni yozib oling. Masalan, bitta elementli massiv odatda chegaradagi xatoni darhol ko‘rsatadi. Keyin dastur to‘xtagan satrni topib, o‘sha joydagi qiymatlarni qo‘lda hisoblang."
        ]
      },
      {
        title: "Off-by-one: bitta ortiqcha qadam",
        paragraphs: [
          "Massivda `a.length` son, oxirgi indeks esa `a.length - 1`. `i <= a.length` oxirida mavjud bo‘lmagan o‘ringa kiradi. Barcha elementlarni yurishda `i < a.length`, bitta so‘ralgan indeksda esa `0 <= i && i < a.length` shartini ishlating.",
          "`[6, 9, 12]` uchun −1 va 3 yaroqsiz, 2 esa oxirgi qiymat 12 ni beradi. Yaroqlilikni tekshirmasdan `a[i]` ni o‘qimang, aks holda xatolik shartdan oldin yuz beradi."
        ]
      },
      {
        title: "Null va bo‘sh tuzilma",
        paragraphs: [
          "`poll()` bo‘sh navbatda `null` beradi. `null` obyekt yo‘qligini bildiradi. Bo‘sh satr esa mavjud obyekt bo‘lib, uzunligi 0. `null` natijaga `length()` chaqirsangiz `NullPointerException` chiqadi.",
          "Bo‘sh stekda `pop()` ham xato beradi. Tuzatgach bo‘sh, bitta elementli va oddiy kirishni sinang. Bo‘sh holat uchun tushunarli xabar chiqishi va eski ishlagan holatning javobi saqlanishini kuzating."
        ]
      },
      {
        title: "Buyruqni o‘qish va bo‘sh stekni ajratish",
        paragraphs: [
          "`PUSH -3` qatorida buyruq va qiymat bor. `POP` da qiymat yo‘q, shu sababli ikkinchi bo‘lakni har qatordan bir xil tartibda o‘qimang. Olayotganda stekning bo‘shligini oldindan tekshiring.",
          "Bitta `POP` bilan bo‘sh holatni, keyin `PUSH` va `POP` bilan oddiy holatni sinang. Bir qiymatni olib bo‘lgach yana `POP` qiling: dastur navbatdagi amalni ham xatosiz bajarishi kerak."
        ]
      },
    ],
    examples: [
      {
        title: "Bo‘sh navbatda NullPointerExceptionning oldini olish",
        code: "public class Main {\n    public static void main(String[] args) {\n        java.util.Queue<String> navbat = new java.util.ArrayDeque<>();\n        String kitob = navbat.poll();\n        if (kitob == null) {\n            System.out.println(\"Navbat bo'sh\");\n        } else {\n            System.out.println(kitob.length());\n        }\n    }\n}",
        output: "Navbat bo'sh",
        steps: [
          "Dastur bo‘sh navbat yaratadi. `poll()` kitob topmaydi va `null` qaytaradi.",
          "Shart `kitob == null` qiymatini tekshiradi. Bu holatda `length()` chaqirilmaydi.",
          "`Navbat bo'sh` chiqadi. Navbatga yozuv qo‘shilsa, `else` uning uzunligini beradi."
        ]
      },
      {
        title: "Indeks chegarasini tuzatish",
        input: "3\n6 9 12\n3",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int i = sc.nextInt();\n        if (i < 0 || i >= a.length) {\n            System.out.println(\"Indeks xato\");\n        } else {\n            System.out.println(a[i]);\n        }\n    }\n}",
        output: "Indeks xato",
        steps: [
          "Kirishdan uchta son va i=3 olinadi. Yaroqli indekslar 0, 1, 2.",
          "Shart `i >= a.length` rost. Massiv o‘qilmasdan `Indeks xato` yoziladi.",
          "Tekshiruv uchun ayni massivda i=2 ni berilsa oxirgi qiymat `12` chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Sikl chegarasini tuzatish",
        text: "i <= length ishlatgan siklni tuzating. n va n ta son berilganda barchasini bitta qatorda yozing.",
        constraints: "0 ≤ n ≤ 50; keyin n ta butun son (−1000…1000). Tartib saqlansin. n=0 bo‘lsa, bo‘sh qator chiqaring.",
        samples: [
          {
            input: "1 12",
            output: "12"
          },
          {
            input: "3 -2 0 9",
            output: "-2 0 9"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Bo‘sh navbatni tekshirish",
        text: "Avval bo‘sh navbatdan olib, natijaning uzunligini chiqaradigan kodni tuzating. Kirishdagi 0 navbat bo‘shligini bildiradi.",
        constraints: "Kirish `0` yoki `1 so‘z`. 1 bo‘lsa, 1–15 belgili ASCII lotin so‘zini navbatga qo‘shing. Olingan so‘z uzunligini yoki aynan `Navbat bo‘sh` yozing.",
        samples: [
          {
            input: "0",
            output: "Navbat bo‘sh"
          },
          {
            input: "1 Java",
            output: "4"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Uchta indeksni tekshirish",
        text: "n, massiv va uchta indeks berilgan. Har bir indeks uchun qiymat yoki Indeks xato chiqaring.",
        constraints: "0 ≤ n ≤ 50 va n ta butun son (−1000…1000), keyin uchta indeks (−100…100). Har javob alohida qatorda. Yaroqsiz indeks uchun `Indeks xato`.",
        samples: [
          {
            input: "3 6 9 12 -1 2 3",
            output: "Indeks xato\n12\nIndeks xato"
          },
          {
            input: "1 42 0 1 -1",
            output: "42\nIndeks xato\nIndeks xato"
          }
        ]
      }
    ],
    recap: "Bo‘sh qiymat, oxirgi indeks va bitta elementli kirish tuzatishni sinashda yordam beradi.",
    questions: [
      "null va bo‘sh satr nimasi bilan farq qiladi?",
      "Siklda i <= length nega xato?"
    ],
    readiness: "Xato bergan kirishni topish, bo‘sh tuzilma va oxirgi indeksni sinash, tuzatish odatiy ishlashni buzmaganini tekshirish."
  },
  module_index: 6,
  module_title: '6-modul: BSB-4 va Yakuniy Tahlil',
  title: 'Xatolar ustida ishlash (II bob yakuni)',
  duration: '45 daqiqa',
  type: 'Amaliy + umumlashtirish',
  tools: 'Kompyuter, IDE',
  labId: null,
  labTitle: null,
  goals: [
    'BSB-4 nazorat ishida uchragan tipik xatolarni tahlil qilish;',
    'NullPointerException, ArrayIndexOutOfBoundsException, EmptyStackException va off-by-one xatolarini tuzatish;',
    'II bob davomida o‘rgangan bilimlarni umumlashtirish;',
    'III bobga (obyektga yo‘naltirilgan dasturlash — OOP) o‘tishga tayyorgarlik ko‘rish.',
  ],
  timeDistribution: [
    { label: 'BSB-4 natijalarini muhokama qilish', duration: '8 daq' },
    { label: 'Tipik xatolar tahlili', duration: '17 daq' },
    { label: 'Xatolarni topish mashqi', duration: '15 daq' },
    { label: 'II bob yakuni, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Katta dasturlardagi 4 ta mashhur "tuzoq" va OOP ga ko‘prik',
    story:
      '10-mavzuda biz `String ==` va `substring` xatolarini ko‘rgan edik. Endi II bob yakunida ma’lumotlar tuzilmalari bilan ishlaganda uchraydigan jiddiyroq Runtime xatolarni — `NullPointerException`, `EmptyStackException`, `ArrayIndexOutOfBoundsException` va "bitta adashish" (**off-by-one**) xatolarini o‘rganamiz!',
    whyNeeded:
      'Bu xatolarni mustaqil o‘qib tuzata olgan o‘quvchi III bob — Obyektga yo‘naltirilgan dasturlash (OOP) ga 100% tayyor bo‘ladi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'II bobga xos tipik xatolar jadvali',
      blocks: [
        {
          type: 'table',
          headers: ['№', 'Xato', 'Nima uchun yuz beradi', 'To‘g‘ri yechim'],
          rows: [
            ['1', '`char c = "A";`', 'qo‘sh tirnoq char uchun emas', '`char c = \'A\';`'],
            ['2', '`if (satr1 == satr2)`', 'String’lar `==` bilan noto‘g‘ri solishtiriladi', '`satr1.equals(satr2)`'],
            ['3', 'rekursiv funksiyada bazaviy holat yo‘q', '`StackOverflowError` yuzaga keladi', 'har doim to‘xtatuvchi shart qo‘shish'],
            ['4', 'Stack bo‘sh bo‘lganda `pop()`', '`EmptyStackException` xatosi', 'oldindan `!stek.isEmpty()` tekshirish'],
            ['5', 'ikkilik qidiruv saralanmagan massivda', 'noto‘g‘ri yoki to‘liqsiz natija', 'avval massivni saralash'],
          ],
        },
      ],
    },
    {
      sn: '§2',
      title: 'NullPointerException, EmptyStackException va Off-by-one xatolari',
      blocks: [
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ 1. NullPointerException (NPE)',
          text: '`Queue<String> q = new LinkedList<>();` bo‘sh bo‘lganda `q.poll()` `null` qaytaradi. Agar tekshirmasdan `q.poll().length()` desangiz — **NullPointerException** chiqadi! Yechim: avval `String s = q.poll(); if (s != null) ...` deb tekshiring.',
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ 2. Off-by-one (Bitta adashish) xatosi',
          text: '`for (int i = 0; i <= m.length; i++)` yozilsa, oxirgi qadamda `m[m.length]` ga murojaat qilinadi va **ArrayIndexOutOfBoundsException** chiqadi! To‘g‘risi: `i < m.length`.',
        },
      ],
    },
    {
      sn: '§3',
      title: 'II bob yakuni — nimalarni o‘rgandik?',
      blocks: [
        {
          type: 'table',
          headers: ['Mavzu', 'Asosiy g‘oya'],
          rows: [
            ['char, String', 'matn bilan ishlashning asosi, ASCII/Unicode'],
            ['Funksiyalar, rekursiya', 'kodni qayta ishlatish, o‘z-o‘zini chaqirish'],
            ['Stack, Queue, LinkedList', 'massivdan boshqacha, maxsus tartibli tuzilmalar'],
            ['Qidirish, saralash', 'ma’lumotni tez topish va tartiblash algoritmlari'],
            ['Big O', 'algoritm samaradorligini baholash'],
          ],
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Keyingi qadam — III bob (OOP)',
          text: "Keyingi o‘rganish mavzularidan biri — obyektga yo‘naltirilgan dasturlash (OOP). Unda ma’lumot va shu ma’lumot ustida ishlaydigan metodlar sinfda birlashtiriladi.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. NullPointerException dan himoyalanish (Queue.poll)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Queue<String> q = new LinkedList<>();
        String element = q.poll(); // Bo'sh bo'lsa null qaytaradi

        if (element != null) {
            System.out.println("Uzunligi: " + element.length());
        } else {
            System.out.println("Navbat bo'sh, null qaytdi!");
        }
    }
}`,
      output: `Navbat bo'sh, null qaytdi!`,
      lineByLine: [
        '6-qator: `q.poll()` bo‘sh navbatdan `null` qaytardi.',
        '8-qator: `element != null` tekshiruvi `NullPointerException` ni oldini oldi.',
      ],
    },
    {
      title: '2-misol. EmptyStackException dan himoyalanish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Stack<Integer> st = new Stack<>();
        st.push(10);

        while (!st.isEmpty()) {
            System.out.println("Olindi: " + st.pop());
        }
        // Endi xavfsiz tekshirish:
        if (!st.isEmpty()) {
            System.out.println(st.pop());
        } else {
            System.out.println("Stek bo'sh, pop() qilish mumkin emas!");
        }
    }
}`,
      output: `Olindi: 10
Stek bo'sh, pop() qilish mumkin emas!`,
      lineByLine: [
        '12-qator: `!st.isEmpty()` tekshiruvi `EmptyStackException` chiqishini to‘xtatadi.',
      ],
    },
    {
      title: '3-misol. Off-by-one (ArrayIndexOutOfBoundsException) va char casting',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = {10, 20, 30};
        // TO'G'RI: i < m.length (<= emas!)
        for (int i = 0; i < m.length; i++) {
            System.out.print(m[i] + " ");
        }
        System.out.println();

        char c = 'z';
        char keyingi = (char) (c + 1); // casting shart!
        System.out.println("Keyingi belgi: " + keyingi);
    }
}`,
      output: `10 20 30 
Keyingi belgi: {`,
      lineByLine: [
        '7-qator: `i < m.length` 0, 1, 2 indekslarni oladi (`3` ga o‘tmaydi).',
        '13-qator: `(char)(c + 1)` int dan char ga xavfsiz o‘giradi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Off-by-one (<= m.length)',
      wrongCode: `for (int i = 0; i <= m.length; i++) { sum += m[i]; } // ArrayIndexOutOfBoundsException!`,
      rightCode: `for (int i = 0; i < m.length; i++) { sum += m[i]; }`,
      explanation: 'Massivning oxirgi indeksi `m.length - 1` ga teng.',
    },
    {
      title: '2. char + 1 ni (char) siz yozish',
      wrongCode: `char c = 'z'; char keyingi = c + 1; // Kompilyatsiya xatosi!`,
      rightCode: "char c = 'y';\nchar keyingi = (char) (c + 1); // 'z'",
      explanation: '`c + 1` natijasi `int` bo‘ladi, shuning uchun `(char)` casting kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'NullPointerException', def: "`null` havola orqali obyektning metodi yoki maydoniga murojaat qilinganda yuz beradigan xato." },
      { term: 'EmptyStackException', def: 'Bo‘sh Stack dan pop() yoki peek() qilinganda chiqadigan xato.' },
      { term: 'Off-by-one xatosi', def: 'Sikl chegarasida 1 taga adashish (< o‘rniga <= yozish).' },
    ],
    reviewQuestions: [
      'char va String orasidagi farqni tushuntiring.',
      'Stack va Queue’ni qachon tanlash kerakligini misollar bilan tushuntiring.',
      'Rekursiya va oddiy sikl orasidagi farqni ayting.',
      'Big O yozuvining amaliy ahamiyati nimada?',
    ],
    homework: [
      'Ushbu darsda ko‘rilgan 3 ta xato mashqini o‘z so‘zlaringiz bilan qayta yozib chiqing.',
      'II bob davomida o‘rgangan 5 ta asosiy tushunchani (char, String, rekursiya, Stack/Queue, Big O) qisqacha konspekt qiling.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Xatoni tuzat: Off-by-one massiv sikli',
      description: "0 ≤ n ≤ 100; keyin n ta butun son (−10000…10000). Ataylab xato berilgan `i <= m.length` siklini tuzatib, yig‘indini chiqaring. n=0 bo‘lsa, yig‘indi 0.",
      samples: [
        {
          input: "4\n10 20 30 40",
          output: "100"
        },
        {
          input: "0",
          output: "0"
        }
      ],
      hint: '`<=` ni `<` ga almashtiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int sum = 0;
        for (int i = 0; i < m.length; i++) sum += m[i];
        System.out.println(sum);
    }
}`,
      solutionExplanation: '`i < m.length` oxirgi indeksdan oshib ketmaydi.',
      starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int sum = 0;
        for (int i = 0; i <= m.length; i++) sum += m[i];
        System.out.println(sum);
    }
}`,
      maxScore: 15,
      debugNote: "Boshlang‘ich koddagi sikl chegarasi ataylab xato. Bitta elementli va bo‘sh massivda qaysi indeksda muammo chiqishini kuzating.",
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Xavfsiz Stack pop() (EmptyStackException siz)',
      description: "0 ≤ n ≤ 50. Keyingi n qatorning har biri `PUSH x` (−10000 ≤ x ≤ 10000) yoki `POP`. Faqat `POP` uchun qator chiqaring. Stek bo‘sh bo‘lsa aynan `Bosh`, aks holda olingan sonni yozing.",
      samples: [
        {
          input: "3\nPUSH 5\nPOP\nPOP",
          output: "5\nBosh"
        },
        {
          input: "4\nPOP\nPUSH -3\nPOP\nPOP",
          output: "Bosh\n-3\nBosh"
        }
      ],
      hint: '`if (st.isEmpty()) System.out.println("Bosh"); else System.out.println(st.pop());`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < n; i++) {
            String line = sc.nextLine();
            if (line.startsWith("PUSH ")) st.push(Integer.parseInt(line.substring(5)));
            else {
                if (st.isEmpty()) System.out.println("Bosh");
                else System.out.println(st.pop());
            }
        }
    }
}`,
      solutionExplanation: '`isEmpty()` tekshiruvi `EmptyStackException` dan saqlaydi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'NullPointerException dan himoyalangan Queue',
      description: "Ikki qatorda bittadan 1–20 belgili ASCII so‘zi beriladi. Ularni navbatga qo‘shing va uch marta `poll()` qiling. Har safar olingan so‘z uzunligini yoki null bo‘lsa `Topilmadi` deb yozing.",
      samples: [{ input: 'Java\nKod', output: '4\n3\nTopilmadi' }],
      hint: '`String s = q.poll(); if (s == null) ... else System.out.println(s.length());`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Queue<String> q = new LinkedList<>();
        q.offer(sc.nextLine());
        q.offer(sc.nextLine());
        for (int i = 0; i < 3; i++) {
            String s = q.poll();
            if (s == null) System.out.println("Topilmadi");
            else System.out.println(s.length());
        }
    }
}`,
      solutionExplanation: '`s == null` tekshiruvi NPE ni oldini oladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Xatoni tuzat: char + 1 casting',
      description: "`a` dan `y` gacha bitta kichik ASCII lotin harfi beriladi. `(char) (c + 1)` yordamida keyingi harfni chiqaring. Alifbo oxiridan boshiga qaytish talab qilinmaydi.",
      samples: [
        {
          input: "a",
          output: "b"
        },
        {
          input: "y",
          output: "z"
        }
      ],
      hint: '`(char) (c + 1)`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = sc.next().charAt(0);
        char keyingi = (char) (c + 1);
        System.out.println(keyingi);
    }
}`,
      solutionExplanation: 'Aniq `(char)` casting kompilyatsiya xatosini tuzatadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'II bob yakuniy mini-loyiha: Xavfsiz Saralash + Qidiruv',
      description: "0 ≤ n ≤ 100. n dan keyin n ta turli butun son va qidiriladigan x beriladi. n=0 bo‘lsa `Massiv bosh` chiqaring. Aks holda o‘sish tartibida saralab, `Topildi: <indeks>` yoki `Topilmadi` yozing. Indeks 0 dan boshlanadi.",
      samples: [
        {
          input: "4\n30 10 40 20\n20",
          output: "Topildi: 1"
        },
        {
          input: "0\n5",
          output: "Massiv bosh"
        }
      ],
      hint: 'Chegara holat (`n == 0`) ni birinchi tekshiring!',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n <= 0) { System.out.println("Massiv bosh"); return; }
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        int x = sc.nextInt();
        Arrays.sort(m);
        int idx = Arrays.binarySearch(m, x);
        System.out.println(idx >= 0 ? "Topildi: " + idx : "Topilmadi");
    }
}`,
      solutionExplanation: 'Barcha chegara holatlar xavfsiz tekshirildi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Qiymati `null` bo‘lgan o‘zgaruvchi ustida `.length()` chaqirilsa qaysi xato chiqadi?',
      options: ['EmptyStackException', 'NullPointerException', 'StackOverflowError', 'Sintaksis xatosi'],
      correctIndex: 1,
      explanation: 'null obyekt ustida metod chaqirish NullPointerException beradi.',
    },
    {
      question: "`for (int i = 0; i <= m.length; i++)` sikli har qadamda `m[i]` ni o‘qisa, qaysi xato yuz beradi?",
      options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'EmptyStackException', 'Xato bermaydi'],
      correctIndex: 1,
      explanation: 'Off-by-one xatosi: m[m.length] mavjud emas.',
    },
    {
      question: '`EmptyStackException` qachon yuz beradi?',
      options: [
        'Stack ga ko‘p element qo‘shilganda',
        'Bo‘sh Stack dan pop() yoki peek() qilinganda',
        'String solishtirilganda',
        'Massiv saralanganda',
      ],
      correctIndex: 1,
      explanation: 'Bo‘sh stekdan element olib bo‘lmaydi.',
    },
    {
      question: '`char c = \'z\'; char k = c + 1;` qaysi turdagi xato beradi?',
      options: ['Runtime xato', 'Kompilyatsiya xatosi', 'Mantiqiy xato', 'Xato bermaydi'],
      correctIndex: 1,
      explanation: 'c + 1 int bo‘lgani uchun kompilyator (char) casting talab qiladi.',
    },
    {
      question: "Sinf, obyekt va meros tushunchalari qaysi dasturlash usuliga tegishli?",
      options: ['HTML/CSS', 'Obyektga yo‘naltirilgan dasturlash (OOP)', 'Excel jadvallari', 'Grafik dizayn'],
      correctIndex: 1,
      explanation: "Obyektga yo‘naltirilgan dasturlashda sinf obyekt tuzilishi va xatti-harakatini ifodalaydi.",
    },
  ],
};

export default lesson21;
