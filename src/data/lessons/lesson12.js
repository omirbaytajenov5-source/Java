const lesson12 = {
  id: 12,
  supplement: {
    goal: "Stek bilan qavslar ketma-ketligini tekshirish.",
    outcomes: [
      "Mos qavsni stek tepasidan tekshiradi va navbatdan kelgan ifodalarni tartib bilan qayta ishlaydi"
    ],
    sections: [
      {
        title: "Nega qavslarni stekka joylaymiz?",
        paragraphs: [
          "Formulada ichkaridagi ochuvchi qavs avval yopiladi. Ochuvchi qavsni `push` qiling. Yopuvchi belgida `isEmpty()` bilan ochilgan qavs borligini tekshiring, so‘ng `pop` bilan oxirgisini oling.",
          "`([)]` da ikki turdan bittadan ochuvchi va yopuvchi qavs bor, lekin `)` navbati kelganda `[` tepada turadi. Sanashning o‘zi yetmaydi. Yopuvchiga mos ochuvchini tekshiring."
        ]
      },
      {
        title: "To‘g‘ri yakun va xato holatlari",
        paragraphs: [
          "`()` to‘liq juftlik. `(()` tugaganda ochuvchi qavs stekda qoladi. `)(` birinchi belgidayoq xato, chunki stek bo‘sh. `{}` ham qo‘shilsa, `}` uchun `{` mosligini alohida tekshiring."
        ]
      },
      {
        title: "Bir nechta ifodani tartibda tekshirish",
        paragraphs: [
          "Har bir ifoda uchun bo‘sh stekdan boshlang. Navbat ishlatilsa, ifodalar kelish tartibida `offer` qilinib, `poll` orqali olinadi. Oldingi ifodadan qolgan qavs keyingisiga ta’sir qilmasligi kerak."
        ]
      },
      {
        title: "Qoldiqlarni stek bilan teskari chiqarish",
        paragraphs: [
          "Sonni 2 ga bo‘lgandagi qoldiq 0 yoki 1. Qoldiqlar o‘ngdan chapga hosil bo‘ladi. Ularni `push` bilan stekka joylab, `pop` bilan olsangiz, yozish uchun kerakli chapdan o‘ngga tartib chiqadi.",
          "Masalan 6, 3, 1 ni ketma-ket 2 ga bo‘lganda qoldiqlar 0, 1, 1. Stekdan 1, 1, 0 chiqadi, ya’ni `110`. n=0 bo‘lsa, siklga kirmasdan `0` yoziladi."
        ]
      },
      {
        title: "Navbatda qolganlarni sanash",
        paragraphs: [
          "`offer` mijozni navbat oxiriga qo‘yadi, `poll` xizmat ko‘rsatilgan mijozni boshidan oladi. Besh yozuvdan ikkitasi olinganda `size()` uchni beradi. `peek()` ishlatilsa mijoz hali navbatda qoladi, shuning uchun son kamaymaydi."
        ]
      },
    ],
    examples: [
      {
        title: "Yumaloq qavslar ketma-ketligi",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(togri(\"(())\"));\n        System.out.println(togri(\"())(\"));\n    }\n\n    static boolean togri(String satr) {\n        java.util.Deque<Character> stek = new java.util.ArrayDeque<>();\n        for (char c : satr.toCharArray()) {\n            if (c == '(') stek.push(c);\n            else if (c == ')' && !stek.isEmpty()) stek.pop();\n            else return false;\n        }\n        return stek.isEmpty();\n    }\n}",
        output: "true\nfalse",
        steps: [
          "Dastur `togri` metodiga `(())` va `())(` satrlarini alohida beradi.",
          "Birinchi satr stekka ikkita ochuvchi qavs qo‘yib, ikkalasini ham olib tashlaydi. Yakunda `true`.",
          "Ikkinchi satrda uchinchi `)` kelganda stek bo‘sh. Metod darhol `false` qaytaradi."
        ]
      },
      {
        title: "Ikki tur qavs",
        input: "([)]",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        java.util.Deque<Character> stek = new java.util.ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[') {\n                stek.push(c);\n            } else if (c == ')' || c == ']') {\n                char kerak = c == ')' ? '(' : '[';\n                if (stek.isEmpty() || stek.pop() != kerak) {\n                    System.out.println(\"Xato\");\n                    return;\n                }\n            }\n        }\n        System.out.println(stek.isEmpty() ? \"To'g'ri\" : \"Xato\");\n    }\n}",
        output: "Xato",
        steps: [
          "Kirish `([)]`; `(` va `[` ketma-ket stekka qo‘shiladi.",
          "Keyingi `)` ga `(` kerak, lekin tepada `[` turganini `pop` ko‘rsatadi.",
          "Moslik buzilgan joyda `Xato` chiqadi. Qolgan belgi natijani o‘zgartirmaydi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Yumaloq qavslar",
        text: "Faqat yumaloq qavslar berilgan. To‘g‘ri joylashsa To‘g‘ri, bo‘lmasa Xato chiqaring.",
        constraints: "1–50 ta `(` yoki `)` belgisi, bo‘sh joysiz. Chiqish aynan `To‘g‘ri` yoki `Xato`.",
        samples: [
          {
            input: "(())",
            output: "To‘g‘ri"
          },
          {
            input: "(()",
            output: "Xato"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Uch tur qavs",
        text: "(), [] va {} turlarini tekshiring. Ichma-ich joylashish buzilsa Xato chiqaring.",
        constraints: "1–50 ta `(`, `)`, `[`, `]`, `{` yoki `}` belgisi. To‘liq mos ifodada `To‘g‘ri`, aks holda `Xato`.",
        samples: [
          {
            input: "{[}]",
            output: "Xato"
          },
          {
            input: "{[()]}",
            output: "To‘g‘ri"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Uch ifoda navbati",
        text: "Uchta qavsli ifoda kelgan tartibda qayta ishlanadi. Har biri uchun alohida natija yozing.",
        constraints: "Aniq 3 qator, har biri 1–50 ta qavsdan iborat. Uch turga ruxsat berilgan. Har qatorga `To‘g‘ri` yoki `Xato` chiqaring.",
        samples: [
          {
            input: "()\n([)]\n[]",
            output: "To‘g‘ri\nXato\nTo‘g‘ri"
          },
          {
            input: "(\n{}\n][",
            output: "Xato\nTo‘g‘ri\nXato"
          }
        ]
      }
    ],
    recap: "Yopuvchi qavs stek tepasidagi ochuvchi qavsga mos bo‘ladi. Oxirida stek bo‘sh qoladi.",
    questions: [
      "Nega ochuvchi va yopuvchi qavslarni sanash kifoya qilmaydi?",
      "Tekshiruvdan keyin stek bo‘sh bo‘lmasa nima anglashiladi?"
    ],
    readiness: "Qavslarni qo‘lda stekka qo‘yib kuzatish, aralash turlarni tekshirish va FIFO so‘rov tartibini saqlash."
  },
  module_index: 4,
  module_title: '4-modul: Ma’lumotlar Tuzilmalari',
  title: 'Amaliy mashg‘ulot: Stack, Queue tuzilmalari',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'stack-queue',
  labTitle: '5-laboratoriya: Stack (LIFO), Queue (FIFO) va Qavslar Tekshirgich',
  goals: [
    'Stack va Queue tuzilmalarini Java kodida amaliy qo‘llashni o‘rganish;',
    'java.util.Stack va java.util.LinkedList (Queue sifatida) sinflaridan foydalanishni mashq qilish;',
    'qavslarni tekshirish kabi klassik masalani Stack yordamida yechishni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Stack va Queue sinflari', duration: '15 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '15 daq' },
    { label: 'Mustaqil amaliy ish', duration: '10 daq' },
  ],
  intro: {
    hookTitle: 'Kompilyator qavslarni qanday tekshiradi?',
    story:
      'Matematik ifoda yoki Java kodini yozganingizda `((a + b) * [c - d])` kabi ko‘plab qavslar ishlatasiz. Agar bitta yopiluvchi qavs yetishmasa yoki noto‘g‘ri joyga qo‘yilsa, Java darhol xato topadi. Kompilyator buni qanday biladi? U har bir ochilgan qavsni `Stack` ga soladi va yopilgan qavs uchraganda stekdan olib juftini tekshiradi!',
    whyNeeded:
      'Qavslar balansini tekshirish — dasturchilar suhbatida (interview) va olimpiadalarda eng ko‘p so‘raladigan klassik `Stack` masalasidir.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Qavslarni tekshirish algoritmi mantig‘i',
      blocks: [
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Algoritm qadamlari',
          text: '1. Har bir ochilgan qavs (`(`, `[`, `{`) Stack’ga `push` qilinadi.\n2. Yopilgan qavs (`)`, `]`, `}`) uchrasa: agar Stack bo‘sh bo‘lsa → **noto‘g‘ri** (ortiqcha yopilgan qavs). Aks holda `pop()` qilib, mos juft ekanligini tekshiramiz.\n3. Sikl tugagach Stack bo‘sh bo‘lsa → **to‘g‘ri**, bo‘sh bo‘lmasa → **noto‘g‘ri** (yopilmagan ochiq qavs qolgan).',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Queue sifatida LinkedList metodlari',
      blocks: [
        {
          type: 'p',
          text: "`LinkedList` bilan `addLast(x)` navbat oxiriga qo‘shadi; `removeFirst()` boshidagi yozuvni oladi. `removeFirst()` bo‘sh navbatda istisno beradi. Bo‘sh holatda `null` ma’qul bo‘lsa, `pollFirst()` ishlating.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Oddiy qavslarni () tekshirish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String ifoda = "(a+b)*(c-d)";
        Stack<Character> stek = new Stack<>();
        boolean togri = true;

        for (char c : ifoda.toCharArray()) {
            if (c == '(') {
                stek.push(c);
            } else if (c == ')') {
                if (stek.isEmpty()) {
                    togri = false;
                    break;
                }
                stek.pop();
            }
        }

        if (!stek.isEmpty()) togri = false;
        System.out.println(togri ? "Qavslar to'g'ri" : "Qavslar noto'g'ri");
    }
}`,
      output: `Qavslar to'g'ri`,
      lineByLine: [
        '10-11-qatorlar: Ochilgan `(` stekka qo‘shiladi.',
        '13-17-qatorlar: Yopilgan `)` kelganda stek bo‘sh bo‘lsa xato, aks holda bitta `(` olib tashlanadi.',
        '21-qator: Oxirida stek bo‘sh qolishi shart.',
      ],
    },
    {
      title: '2-misol. Stack yordamida o‘nlik sonni ikkilikka (binar) o‘tkazish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int son = 25;
        Stack<Integer> qoldiqlar = new Stack<>();
        while (son > 0) {
            qoldiqlar.push(son % 2);
            son /= 2;
        }
        System.out.print("25 ning binar ko'rinishi: ");
        while (!qoldiqlar.isEmpty()) {
            System.out.print(qoldiqlar.pop());
        }
    }
}`,
      output: `25 ning binar ko'rinishi: 11001`,
      lineByLine: [
        '7-10-qatorlar: 2 ga bo‘lishdagi qoldiqlar stekka tashlanadi.',
        '12-14-qatorlar: Stekdan `pop()` qilinganda qoldiqlar teskari (to‘g‘ri) tartibda chiqadi.',
      ],
    },
    {
      title: '3-misol. Queue (LinkedList) orqali mijozlarga xizmat ko‘rsatish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> navbat = new LinkedList<>();
        navbat.addLast("Ali");
        navbat.addLast("Vali");
        navbat.addLast("Dilnoza");

        System.out.println("Birinchi xizmat: " + navbat.removeFirst());
        System.out.println("Navbatda qolganlar: " + navbat);
    }
}`,
      output: `Birinchi xizmat: Ali
Navbatda qolganlar: [Vali, Dilnoza]`,
      lineByLine: [
        '6-8-qatorlar: `addLast` mijozlarni navbat oxiriga qo‘shadi.',
        '10-qator: `removeFirst` birinchi kelgan mijozni chaqiradi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Qavslar tekshiruvida oxirida stek bo‘shligini unutish',
      wrongCode: `// "((a+b)" uchun sikl tugagach togri = true bo'lib qoladi!`,
      rightCode: `if (!stek.isEmpty()) togri = false; // Yopilmay qolgan '(' bormi?`,
      explanation: 'Sikl ichida xato chiqmasa ham, oxirida stekda ochiq qavslar qolib ketgan bo‘lishi mumkin.',
    },
    {
      title: '2. Har xil qavslar ([]) da faqat sonini sanash',
      wrongCode: `// "([)]" da qavslar soni teng, lekin tartibi XATO!`,
      rightCode: `// pop() qilingan ochiq qavs joriy yopiq qavsga mos juft ekanligini tekshirish shart!`,
      explanation: 'Shuning uchun oddiy hisoblagich emas, aynan `Stack` kerak bo‘ladi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Qavslar balansi', def: 'Har bir ochilgan qavsning o‘z tartibi bo‘yicha yopiluvchi juftiga ega bo‘lishi.' },
      { term: 'addLast() / removeFirst()', def: 'LinkedList ni Queue (navbat) sifatida ishlatish metodlari.' },
    ],
    reviewQuestions: [
      'Java’da Stack sinfining asosiy metodlari qaysilar?',
      'Qavslarni tekshirish algoritmida Stack qanday rol o‘ynaydi?',
    ],
    homework: [
      'Stack yordamida berilgan sonning ikkilik (binar) tasvirini hosil qiling.',
      'Restoran navbati: mijozlar ismlari Queue’ga qo‘shiladi, «Keyingi mijoz» buyrug‘ida birinchi mijoz xizmat ko‘radi.',
      'Qavslarni tekshirish algoritmini (), [] va {} qavslari uchun kengaytiring.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: '5 ta sonni teskari chiqarish',
      description: '5 ta butun son kiritiladi. `Stack<Integer>` dan foydalanib, ularni teskari tartibda chiqaring.',
      samples: [{ input: '1 2 3 4 5', output: '5 4 3 2 1' }],
      hint: '5 marta `push`, keyin `while (!s.isEmpty())` da `pop`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i < 5; i++) s.push(sc.nextInt());
        while (!s.isEmpty()) System.out.print(s.pop() + " ");
    }
}`,
      solutionExplanation: 'LIFO tartibi teskari natija beradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Oddiy qavslarni () tekshirish',
      description: "Bitta qatorda 0–100 ta belgili matematik ifoda beriladi. Faqat `(` va `)` qavslarining tartibi tekshiriladi. Boshqa belgilar e’tiborga olinmaydi. Mos bo‘lsa `To'g'ri`, aks holda `Noto'g'ri` yozing.",
      samples: [
        { input: '(a+b)*(c-d)', output: "To'g'ri" },
        { input: '((a+b)', output: "Noto'g'ri" },
      ],
      hint: '`Stack<Character>` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        Stack<Character> st = new Stack<>();
        boolean ok = true;
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(c);
            else if (c == ')') {
                if (st.isEmpty()) { ok = false; break; }
                st.pop();
            }
        }
        if (!st.isEmpty()) ok = false;
        System.out.println(ok ? "To'g'ri" : "Noto'g'ri");
    }
}`,
      solutionExplanation: "Har bir `)` uchun stekdan mos `(` olinadi.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Binar (ikkilik) sanoq tizimiga o‘tkazish',
      description: "0 ≤ n ≤ 1000000000. n ni stek yordamida ikkilik sanoq tizimida yozing. Nol uchun `0` chiqaring.",
      samples: [
        {
          input: "19",
          output: "10011"
        },
        {
          input: "0",
          output: "0"
        }
      ],
      hint: '`n % 2` ni `push` qiling va `n /= 2` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n == 0) { System.out.println(0); return; }
        Stack<Integer> st = new Stack<>();
        while (n > 0) { st.push(n % 2); n /= 2; }
        while (!st.isEmpty()) System.out.print(st.pop());
    }
}`,
      solutionExplanation: 'Qoldiqlar stekda teskari tartibda saqlanib, to‘g‘ri tartibda chiqadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Restoran navbati simulyatori',
      description: "Besh qatorning har birida bitta mijoz ismi beriladi. Kelish tartibida dastlabki ikkitasiga xizmat ko‘rsating. Har biri uchun `Xizmat: <ism>`, oxirida `Qoldi: <son>` yozing.",
      samples: [{ input: 'Ali\nVali\nSalim\nOlim\nZuhra', output: 'Xizmat: Ali\nXizmat: Vali\nQoldi: 3' }],
      hint: '`LinkedList<String>` da `addLast` va `removeFirst` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> q = new LinkedList<>();
        for (int i = 0; i < 5; i++) q.addLast(sc.nextLine());
        System.out.println("Xizmat: " + q.removeFirst());
        System.out.println("Xizmat: " + q.removeFirst());
        System.out.println("Qoldi: " + q.size());
    }
}`,
      solutionExplanation: 'Ikki marta `removeFirst()` navbat boshidan 2 mijozni chiqaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Barcha turdagi qavslarni (), [], {} tekshirish',
      description: "Bitta ifoda beriladi. `()`, `[]` va `{}` qavslarining turi va ichma-ich tartibini tekshiring. Qavsdan boshqa belgilar tekshirilmaydi. To‘g‘ri ifodada `To'g'ri`, aks holda `Noto'g'ri` chiqaring.",
      samples: [
        { input: '[(a+b)*{c}]', output: "To'g'ri" },
        { input: '([)]', output: "Noto'g'ri" },
      ],
      hint: '`pop()` qilingan belgi bilan joriy belgi juft ekanligini (`(top == \'(\' && c == \')\') || ...`) tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        Stack<Character> st = new Stack<>();
        boolean ok = true;
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                st.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (st.isEmpty()) { ok = false; break; }
                char top = st.pop();
                if (!((top == '(' && c == ')') || (top == '[' && c == ']') || (top == '{' && c == '}'))) {
                    ok = false; break;
                }
            }
        }
        if (!st.isEmpty()) ok = false;
        System.out.println(ok ? "To'g'ri" : "Noto'g'ri");
    }
}`,
      solutionExplanation: "Har bir yopiluvchi qavs stekning eng tepasidagi ochuvchi qavs bilan turi bo‘yicha mos kelishi shart.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`"([)]"` qavslar ketma-ketligi to‘g‘rimi?',
      options: ['Ha, to‘g‘ri', 'Yo‘q, noto‘g‘ri', 'Faqat Java’da to‘g‘ri', 'Bilmayman'],
      correctIndex: 1,
      explanation: 'Ichidagi "[" yopilmasdan turib ")" kelib qolgan.',
    },
    {
      question: 'LinkedList’dan Queue sifatida foydalanish uchun qaysi metod juftligi ishlatiladi?',
      options: ['addFirst / removeFirst', 'addLast / removeFirst', 'addLast / removeLast', 'push / pop'],
      correctIndex: 1,
      explanation: 'Oxiriga qo‘shib (addLast), boshidan olish (removeFirst) FIFO ni beradi.',
    },
    {
      question: '10 sonini binar sanoqqa o‘tkazishda Stack’ga qoldiqlar qaysi tartibda tushadi?',
      options: ['1, 0, 1, 0', '0, 1, 0, 1', '1, 1, 0, 0', '0, 0, 1, 1'],
      correctIndex: 1,
      explanation: '10%2=0, 5%2=1, 2%2=0, 1%2=1 -> pop qilganda 1010 chiqadi.',
    },
    {
      question: 'Qavslar tekshiruvida `)` uchrasa-yu Stack bo‘sh bo‘lsa, bu nimani bildiradi?',
      options: ['Hammasi to‘g‘ri', 'Ortiqcha yopilgan qavs bor', 'Ochiq qavs qolib ketgan', 'Hech narsa'],
      correctIndex: 1,
      explanation: 'Jufti yo‘q yopiluvchi qavs uchragan.',
    },
    {
      question: 'Stack yordamida `"Salom"` satrini pop() qilsak birinchi qaysi harf chiqadi?',
      options: ['S', 'a', 'm', 'o'],
      correctIndex: 2,
      explanation: 'Oxirgi qo‘shilgan \'m\' birinchi chiqadi.',
    },
  ],
};

export default lesson12;
