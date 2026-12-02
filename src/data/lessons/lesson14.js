const lesson14 = {
  id: 14,
  supplement: {
    goal: "LinkedList yordamida xizmat tartibini dasturlash.",
    outcomes: [
      "Ikki guruhli xizmat tartibini yozadi va guruh ichidagi kelish tartibini saqlaydi"
    ],
    sections: [
      {
        title: "Har guruhga alohida navbat",
        paragraphs: [
          "Xizmat markazida odatiy va ustuvor keluvchilar bor. Har guruh o‘z tartibini saqlashi uchun `Queue<String>` turida ikkita `LinkedList` yarating. `T` tezkor, `O` odatiy. Har ikkisiga `offer` bilan oxiridan qo‘shing.",
          "Hamma tezkor odamlarni bitta ro‘yxatga `addFirst` bilan qo‘shsangiz, oxirgi kelgan birinchi chiqadi. Bu guruh ichidagi kelish tartibini buzadi."
        ]
      },
      {
        title: "Xizmat qoidasini tanlash",
        paragraphs: [
          "Kamida bitta navbatda odam bor ekan, xizmatni davom ettiring. Ustuvorlar oldin chiqadigan vazifada `tez.isEmpty()` bo‘lsa odatiydan oling. Har ikkisi bo‘sh bo‘lsa hech kimni olmang."
        ]
      },
      {
        title: "Navbatlarga muvozanat berish",
        paragraphs: [
          "Har ikki tezkor odamdan keyin odatiyga xizmat qilish uchun nechta tezkor xizmat olganini sanang. Odatiy navbatdan odam olinganda hisobni yangidan boshlang. Odatiylar tugasa, tezkorni kutib turish shart emas. Tezkorlar tugasa, odatiylar o‘z tartibida chiqadi."
        ]
      },
      {
        title: "Kitob raqami va ikki chetdan tekshirish",
        paragraphs: [
          "`indexOf` 0 dan sanaydi. Katalog 1 dan raqamlansa, faqat moslik topilganda indeksga 1 qo‘shing. −1 natijasiga 1 qo‘shsangiz, topilmagan kitob noto‘g‘ri ravishda 0-o‘ringa aylanadi.",
          "Palindromda eng chap va eng o‘ng harflar juftlik hosil qiladi. `radar` da r/r, a/a tekshiriladi, o‘rtadagi d uchun juft kerak emas. Shu sababli ikki chetdan olishdan avval ro‘yxatda kamida ikki belgi borligini tekshiring."
        ]
      },
      {
        title: "Navbatdagi ma’lum o‘rinni bo‘shatish",
        paragraphs: [
          "Kelish tartibidagi uchinchi mijoz 2-indeksda turadi. `remove(2)` shu o‘rindagi yozuvni olib tashlaydi. Keyingi yozuvlar indeksi bittaga kichrayadi, lekin o‘zaro tartibi saqlanadi."
        ]
      },
    ],
    examples: [
      {
        title: "Ikki guruhga kelish tartibini saqlash",
        code: "public class Main {\n    public static void main(String[] args) {\n        java.util.Queue<String> oddiy = new java.util.LinkedList<>();\n        java.util.Queue<String> tez = new java.util.LinkedList<>();\n        oddiy.offer(\"Ali\");\n        tez.offer(\"Lola\");\n        tez.offer(\"Zebo\");\n        while (!tez.isEmpty() || !oddiy.isEmpty()) {\n            System.out.println(tez.isEmpty() ? oddiy.poll() : tez.poll());\n        }\n    }\n}",
        output: "Lola\nZebo\nAli",
        steps: [
          "Dastur Ali ni odatiy guruhga, Lola va Zebo ni tezkor guruhga qo‘yadi.",
          "Tezkor navbat boshida Lola, undan keyin Zebo turadi. Ikkalasi ketma-ket chiqadi.",
          "Tezkor navbat bo‘shagach Ali chiqadi. Har guruh ichida dastlabki tartib saqlanadi."
        ]
      },
      {
        title: "Xizmat guruhlarini ajratish",
        input: "4\nO Ali\nT Lola\nO Salim\nT Zebo",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        java.util.Queue<String> tez = new java.util.LinkedList<>();\n        java.util.Queue<String> oddiy = new java.util.LinkedList<>();\n        int n = sc.nextInt();\n        for (int i = 0; i < n; i++) {\n            String tur = sc.next();\n            String ism = sc.next();\n            if (tur.equals(\"T\")) tez.offer(ism);\n            else oddiy.offer(ism);\n        }\n        while (!tez.isEmpty() || !oddiy.isEmpty()) {\n            System.out.println(tez.isEmpty() ? oddiy.poll() : tez.poll());\n        }\n    }\n}",
        output: "Lola\nZebo\nAli\nSalim",
        steps: [
          "Birinchi son 4, undan keyin to‘rtta tur va ism juftligi o‘qiladi.",
          "T guruhida Lola va Zebo, O guruhida Ali va Salim hosil bo‘ladi.",
          "`poll` tezkorlarni, keyin odatiylarni kelish tartibida chiqaradi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Odatiy navbat",
        text: "n oddiy ismni xizmat tartibida bitta qatorda chiqaring.",
        constraints: "1 ≤ n ≤ 30, keyin n ta ism. Har biri 1–15 ta ASCII lotin harfi. Natija bitta qatorda.",
        samples: [
          {
            input: "2 Ali Zebo",
            output: "Ali Zebo"
          },
          {
            input: "1 Saida",
            output: "Saida"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Tezkor guruh avval",
        text: "T va O guruhlarini alohida navbatga yig‘ing. T guruhni, keyin O guruhni chiqaring.",
        constraints: "1 ≤ n ≤ 30, keyin n ta tur va ism juftligi. Tur `T` yoki `O`, ism 1–15 ta ASCII lotin harfi. Natija bitta qatorda.",
        samples: [
          {
            input: "3 O Ali T Zebo T Lola",
            output: "Zebo Lola Ali"
          },
          {
            input: "3 O Ali O Zebo O Salim",
            output: "Ali Zebo Salim"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Ikki tezkor, bir odatiy",
        text: "Har ikki T dan keyin kutayotgan bitta O ga xizmat qiling. T tugasa, qolgan O larni oling. Ismlarni bitta qatorda yozing.",
        constraints: "1 ≤ n ≤ 30 va n ta `T` yoki `O` turli ism juftligi. Ismlar 1–15 ta ASCII lotin harfi. Har guruh FIFO. Bir guruh tugasa, boshqasini uzluksiz chiqaring.",
        samples: [
          {
            input: "5 O Ali T Lola T Zebo T Temur O Otabek",
            output: "Lola Zebo Ali Temur Otabek"
          },
          {
            input: "4 T Lola T Zebo T Temur T Ali",
            output: "Lola Zebo Temur Ali"
          }
        ]
      }
    ],
    recap: "Har guruh alohida FIFO navbat. Guruhlar o‘rtasida xizmat qoidasini shart bilan tanlang.",
    questions: [
      "Nega Lola oldin chiqadi?",
      "Ustuvor yozuvlarni ketma-ket addFirst bilan qo‘shsak, qanday tartib hosil bo‘ladi?"
    ],
    readiness: "Ro‘yxat amallarini vaziyatga moslash, qoida bo‘yicha navbat tanlash va natijani qo‘lda oldindan yozish."
  },
  module_index: 4,
  module_title: '4-modul: Ma’lumotlar Tuzilmalari',
  title: 'Amaliy mashg‘ulot: LinkedList',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'linkedlist-node',
  labTitle: '6-laboratoriya: LinkedList Tugunlar (Node) Konstruktori',
  goals: [
    'LinkedList metodlarini real masalalarda mustahkamlash;',
    'LinkedList’dan Stack (addFirst/removeFirst) yoki Queue (addLast/removeFirst) sifatida foydalanishni o‘rganish;',
    'LinkedList bilan bog‘liq amaliy loyihalarni (kutubxona, VIP navbat) yechishni mashq qilish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Bir xil sinf, ikki xil rol: VIP navbat va Kutubxona',
    story:
      'Tasavvur qiling, bir xil poyezd tarkibi ham old tomondan (Stack kabi), ham orqa tomondan (Queue kabi) vagon ulashga ruxsat beradi! `LinkedList` aynan shunday universal vosita: `addFirst/removeFirst` bilan u Stack ga, `addLast/removeFirst` bilan esa Queue ga aylanadi.',
    whyNeeded:
      'Restoranlarda VIP va oddiy mijozlar navbatini boshqarish, kutubxona katalogidan kitob qidirish va matn muharririda "Bekor qilish" tarixini saqlashda `LinkedList` juda qo‘l keladi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Bir xil sinf, ikki xil «rol»',
      blocks: [
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Stack va Queue rollari',
          text: "`addFirst(x)` va `removeFirst()` bir uchdan ishlaydi, shuning uchun stek hosil qiladi. `addLast(x)` va `removeFirst()` turli uchdan ishlaydi va FIFO navbat hosil qiladi. Olishdan oldin bo‘shlikni tekshiring yoki bo‘sh holatda `null` beradigan `pollFirst()` dan foydalaning.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Mijozlar navbati (LinkedList Queue sifatida)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> navbat = new LinkedList<>();
        navbat.addLast("Ali");
        navbat.addLast("Vali");
        navbat.addLast("Salim");

        System.out.println("Navbat: " + navbat);
        while (!navbat.isEmpty()) {
            String xizmat = navbat.removeFirst();
            System.out.println(xizmat + "ga xizmat ko'rsatildi.");
        }
        System.out.println("Navbat bo'sh: " + navbat.isEmpty());
    }
}`,
      output: `Navbat: [Ali, Vali, Salim]
Aliga xizmat ko'rsatildi.
Valiga xizmat ko'rsatildi.
Salimga xizmat ko'rsatildi.
Navbat bo'sh: true`,
      lineByLine: [
        '6-8-qatorlar: Mijozlar navbat oxiriga qo‘shildi.',
        '11-14-qatorlar: Navbat bo‘shaguncha boshidan olinib xizmat ko‘rsatildi.',
      ],
    },
    {
      title: '2-misol. Kod bilan ishlash mashqi (Natijani bashorat qiling)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> m = new LinkedList<>();
        m.add(1);
        m.add(2);
        m.addFirst(0);
        m.removeLast();
        System.out.println(m);
    }
}`,
      output: `[0, 1]`,
      lineByLine: [
        '6-7-qatorlar: `[1, 2]` bo‘ldi.',
        '8-qator: `addFirst(0)` → `[0, 1, 2]` bo‘ldi.',
        '9-qator: `removeLast()` → oxirgi `2` o‘chib `[0, 1]` qoldi.',
      ],
    },
    {
      title: '3-misol. VIP va Oddiy navbat boshqaruvi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> vip = new LinkedList<>();
        LinkedList<String> oddiy = new LinkedList<>();

        oddiy.addLast("Oddiy-1");
        oddiy.addLast("Oddiy-2");
        vip.addLast("VIP-1");

        // Xizmat ko'rsatish: avval VIP, keyin oddiy
        while (!vip.isEmpty() || !oddiy.isEmpty()) {
            if (!vip.isEmpty()) {
                System.out.println("Xizmat: " + vip.removeFirst());
            } else {
                System.out.println("Xizmat: " + oddiy.removeFirst());
            }
        }
    }
}`,
      output: `Xizmat: VIP-1
Xizmat: Oddiy-1
Xizmat: Oddiy-2`,
      lineByLine: [
        '5-6-qatorlar: Ikkita alohida `LinkedList` yaratildi.',
        '14-18-qatorlar: VIP navbatda odam bor ekan, birinchi bo‘lib VIP xizmat oladi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Bo‘sh LinkedList da removeFirst() chaqirish',
      wrongCode: `LinkedList<String> l = new LinkedList<>();\nl.removeFirst(); // NoSuchElementException!`,
      rightCode: `if (!l.isEmpty()) l.removeFirst();`,
      explanation: 'Bo‘sh ro‘yxatdan `removeFirst()` yoki `removeLast()` chaqirish xato beradi; `pollFirst()` esa xavfsiz (`null` qaytaradi).',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'pollFirst() / pollLast()', def: 'Bo‘sh bo‘lsa xato bermasdan null qaytaradigan xavfsiz olish metodlari.' },
    ],
    reviewQuestions: [
      'LinkedList’dan Queue sifatida foydalanish uchun qaysi metod juftligi ishlatiladi?',
      'LinkedList’dan Stack sifatida foydalanish uchun qaysi metod juftligi ishlatiladi?',
    ],
    homework: [
      '«Bekor qilish» (undo) tizimini LinkedList (Stack sifatida) yordamida to‘liq amalga oshiring.',
      'Restoran «kutish ro‘yxati»ni LinkedList (Queue sifatida) yordamida yarating.',
      'Navbat o‘rtasidagi mijoz (3-o‘rindagi) voz kechsa, qaysi metod bilan o‘chiriladi? (remove(2)).',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'LinkedList Stack (Undo) modeli',
      description: "Uch qatorda bittadan amal beriladi. Har birini boshga qo‘shing. Oxirgi bajarilganini bekor qiling, qolgan amallarni stek tepasidan boshlab namuna shaklida yozing.",
      samples: [{ input: 'Chiz\nBo\'ya\nYoz', output: 'Bekor qilindi: Yoz\nQoldi: [Bo\'ya, Chiz]' }],
      hint: '`addFirst()` va `removeFirst()` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> st = new LinkedList<>();
        for (int i = 0; i < 3; i++) st.addFirst(sc.nextLine());
        System.out.println("Bekor qilindi: " + st.removeFirst());
        System.out.println("Qoldi: " + st);
    }
}`,
      solutionExplanation: '`addFirst` boshiga qo‘shgani uchun oxirgi amal birinchi bo‘lib turadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Kutubxona katalogidan qidirish',
      description: "Birinchi to‘rt qatorda bittadan kitob nomi, beshinchisida qidiriladigan to‘liq nom beriladi. Nom ichida bo‘sh joy bo‘lishi mumkin. Birinchi aniq moslikni `indexOf` bilan toping va o‘rnini 1 dan sanab chiqaring.",
      samples: [{ input: 'Alisher Navoiy\nO\'tkan kunlar\nSariq dev\nUfq\nSariq dev', output: 'O\'rni: 3' }],
      hint: '`int idx = l.indexOf(q);` agar `idx != -1` bo‘lsa `idx + 1` chiqaring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 4; i++) l.add(sc.nextLine());
        int idx = l.indexOf(sc.nextLine());
        System.out.println(idx != -1 ? "O'rni: " + (idx + 1) : "Topilmadi");
    }
}`,
      solutionExplanation: '0-indeksni 1-o‘rindan sanash uchun `+ 1` qo‘shiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'VIP va Oddiy mijozlar navbati',
      description: "0 ≤ n ≤ 30; keyin n qator. Har qatorda `VIP <ism>` yoki `ODDIY <ism>` yoziladi. Avval VIP, keyin oddiy guruh chiqsin. Har guruhda kelish tartibi saqlansin, har ism alohida qatorda yozilsin.",
      samples: [{ input: '4\nODDIY Ali\nVIP Aziz\nODDIY Vali\nVIP Madina', output: 'Aziz\nMadina\nAli\nVali' }],
      hint: 'Ikkita `LinkedList` (`vip` va `oddiy`) oching.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        LinkedList<String> vip = new LinkedList<>(), oddiy = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            String line = sc.nextLine();
            if (line.startsWith("VIP ")) vip.addLast(line.substring(4));
            else oddiy.addLast(line.substring(6));
        }
        while (!vip.isEmpty()) System.out.println(vip.removeFirst());
        while (!oddiy.isEmpty()) System.out.println(oddiy.removeFirst());
    }
}`,
      solutionExplanation: 'Ikkala navbat alohida FIFO tartibda saqlanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'O‘rtadagi mijoz navbatdan chiqib ketishi',
      description: "Besh qatorning har birida bir mijoz ismi beriladi. Uchinchi kelgan mijozni 2-indeks bo‘yicha olib tashlang. Qolgan ro‘yxatni `[A, B, D, E]` shaklida chiqaring.",
      samples: [{ input: 'A\nB\nC\nD\nE', output: '[A, B, D, E]' }],
      hint: '`l.remove(2);`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedList<String> l = new LinkedList<>();
        for (int i = 0; i < 5; i++) l.addLast(sc.nextLine());
        l.remove(2);
        System.out.println(l);
    }
}`,
      solutionExplanation: '`remove(2)` aniq indeksdagi tugunni zanjirdan uzadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Ikki tomonlama navbat (Deque) palindromi',
      description: "1–50 ta kichik ASCII lotin harfidan iborat so‘zni ro‘yxatga joylang. Har safar ikkala chetdan bittadan olib taqqoslang; bittagina belgi qolganida to‘xtang. Mos bo‘lsa `Palindrom`, aks holda `Palindrom emas` chiqaring.",
      samples: [
        {
          input: "radar",
          output: "Palindrom"
        },
        {
          input: "ab",
          output: "Palindrom emas"
        }
      ],
      hint: '`while (l.size() > 1)` da `l.removeFirst() != l.removeLast()` bo‘lsa false.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().toLowerCase();
        LinkedList<Character> l = new LinkedList<>();
        for (char c : s.toCharArray()) l.addLast(c);
        boolean ok = true;
        while (l.size() > 1) {
            if (!l.removeFirst().equals(l.removeLast())) { ok = false; break; }
        }
        System.out.println(ok ? "Palindrom" : "Palindrom emas");
    }
}`,
      solutionExplanation: "Ikki tomondan bir vaqtda olib solishtirish `LinkedList` da juda tez bajariladi.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`LinkedList` ni Stack (LIFO) sifatida ishlatish uchun qaysi juftlik mos?',
      options: ['addLast / removeLast', 'addFirst / removeFirst', 'addLast / removeFirst', 'get / set'],
      correctIndex: 1,
      explanation: 'Boshiga qo‘shib boshidan olish LIFO beradi.',
    },
    {
      question: '`m = [1, 2]`, `m.addFirst(0)`, `m.removeLast()` bajarilgach `m` qanday bo‘ladi?',
      options: ['[0, 1, 2]', '[0, 1]', '[1, 2]', '[0, 2]'],
      correctIndex: 1,
      explanation: '0 boshiga qo‘shiladi [0,1,2], so‘ng oxiridagi 2 o‘chiriladi [0,1].',
    },
    {
      question: 'Navbat o‘rtasidagi 3-o‘rindagi (2-indeks) elementni o‘chirish metodi qaysi?',
      options: ['removeFirst()', 'removeLast()', 'remove(2)', 'poll()'],
      correctIndex: 2,
      explanation: 'Indeks bo‘yicha o‘chirish uchun remove(index) ishlatiladi.',
    },
    {
      question: 'Bo‘sh ro‘yxatda `removeFirst()` chaqirishdan oldin nimani tekshirish kerak?',
      options: ['!list.isEmpty()', 'list.size() == 0', 'list == null', 'list.clear()'],
      correctIndex: 0,
      explanation: 'Ro‘yxat bo‘sh emasligiga ishonch hosil qilish kerak.',
    },
    {
      question: '`LinkedList` da `addLast` va `removeFirst` qaysi tuzilmani hosil qiladi?',
      options: ['Stack', 'Queue', 'Binary Tree', 'Array'],
      correctIndex: 1,
      explanation: 'Oxiriga qo‘shib boshidan olish — FIFO (Queue).',
    },
  ],
};

export default lesson14;
