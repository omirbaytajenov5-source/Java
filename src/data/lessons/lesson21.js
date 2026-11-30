const lesson21 = {
  id: 21,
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
          text: 'III bobda siz **obyektga yo‘naltirilgan dasturlash (OOP)** — sinf (`class`), obyekt, meros (`inheritance`) va boshqa muhim tushunchalar bilan tanishasiz. Bu — Java dasturlash tilining eng kuchli tomonlaridan biri!',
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
      rightCode: `char c = 'z'; char keyingi = (char) (c + 1);`,
      explanation: '`c + 1` natijasi `int` bo‘ladi, shuning uchun `(char)` casting kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'NullPointerException', def: 'Qiymati null bo‘lgan obyekt ustida metod chaqirilganda chiqadigan xato.' },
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
      description: 'Quyidagi sikl `ArrayIndexOutOfBoundsException` bermoqda: `for (int i = 0; i <= m.length; i++)`. Uni tuzatib, `n` ta son yig‘indisini chiqaring.',
      samples: [{ input: '4\n10 20 30 40', output: '100' }],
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
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Xavfsiz Stack pop() (EmptyStackException siz)',
      description: '`n` ta buyruq beriladi: `"PUSH x"` yoki `"POP"`. Har `"POP"` da stek bo‘sh bo‘lsa `"Bosh"`, aks holda olingan sonni chiqaring.',
      samples: [{ input: '3\nPUSH 5\nPOP\nPOP', output: '5\nBosh' }],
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
      description: '`Queue<String>` ga 2 ta so‘z qo‘shing, so‘ng 3 marta `poll()` qiling. Agar `null` qaytsa `"Topilmadi"`, aks holda so‘z uzunligini chiqaring.',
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
      description: 'Bitta harf beriladi. Undan keyingi harfni `(char)(c + 1)` casting yordamida chiqaring.',
      samples: [{ input: 'a', output: 'b' }],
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
      description: '`n` ta son va `x` beriladi. Agar `n == 0` bo‘lsa `"Massiv bosh"` chiqaring. Aks holda `Arrays.sort()` qilib Binary Search bilan `x` ni toping (`Topildi: <indeks>` yoki `Topilmadi`).',
      samples: [{ input: '4\n30 10 40 20\n20', output: 'Topildi: 1' }],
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
      question: '`for (int i = 0; i <= m.length; i++)` qaysi xatoga olib keladi?',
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
      question: '8-sinf Informatika III bobida qaysi mavzu o‘rganiladi?',
      options: ['HTML/CSS', 'Obyektga yo‘naltirilgan dasturlash (OOP)', 'Excel jadvallari', 'Grafik dizayn'],
      correctIndex: 1,
      explanation: 'III bobda OOP (sinf, obyekt, meros) o‘rganiladi.',
    },
  ],
};

export default lesson21;
