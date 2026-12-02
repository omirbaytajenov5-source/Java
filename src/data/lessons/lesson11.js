const lesson11 = {
  id: 11,
  supplement: {
    goal: "Masalaga mos stek yoki navbatni tanlash va chiqish tartibini tushuntirish.",
    outcomes: [
      "Bir xil kirishda stek va navbat natijalarini bashorat qiladi",
      "bo‘sh navbat holatini tekshiradi"
    ],
    sections: [
      {
        title: "Stek va navbat nima qiladi?",
        paragraphs: [
          "Ma’lumotlar tuzilmasi elementlarni ma’lum tartibda saqlaydi. Stek ustma-ust kitoblar kabi ishlaydi: oxirgi qo‘yilgan birinchi olinadi (LIFO). Navbatga kelgan ilk buyurtma birinchi olinadi (FIFO)."
        ]
      },
      {
        title: "Amallar va bo‘sh holat",
        paragraphs: [
          "`Deque<String> stek = new ArrayDeque<>();` satrlarni stekka joylashga imkon beradi. `push` qo‘shadi, `pop` olib tashlaydi, `peek` faqat ko‘rsatadi. `Queue<String>` uchun `offer` oxiriga qo‘shadi, `poll` boshidagini oladi, `peek` boshidagini olmasdan ko‘rsatadi.",
          "`pop()` bo‘sh stekda xato beradi; `isEmpty()` bilan tekshiring. `poll()` va `peek()` bo‘sh navbatda `null` beradi. Bo‘shlikni ism yoki oddiy yozuv deb talqin qilmang."
        ]
      },
      {
        title: "Buyruqni amalga aylantirish",
        paragraphs: [
          "`+Ali` kabi buyruqda birinchi belgi amalni bildiradi, qolgan qismi ism. `?` dan so‘ng navbat o‘zgarmaydi, `-` boshini olib tashlaydi. Qog‘ozda har buyruqdan keyin navbatni yozing: qo‘shish, ko‘rish va olishni adashtirmaysiz."
        ]
      },
      {
        title: "Teskari chiqish va o‘rtacha qiymat",
        paragraphs: [
          "Stack ga qiymatlarni birinchi kelganidan boshlab qo‘ysangiz, `pop()` oxirgisidan boshlaydi. Har qiymat oralig‘iga ajratgich qo‘yish uchun `StringJoiner(\" \")` ishlatish mumkin. U oxiriga ortiqcha bo‘sh joy qo‘shmaydi.",
          "Eng katta qiymatni topishda birinchi mavjud elementdan boshlang. Yig‘indini alohida saqlang. O‘rtachaning butun qismi kerak bo‘lganda yig‘indini dastlabki elementlar soniga bo‘ling; stek bo‘shab qolganidan keyingi hajmga bo‘lmang."
        ]
      },
    ],
    examples: [
      {
        title: "Bir xil yozuvlarda LIFO va FIFO",
        code: "public class Main {\n    public static void main(String[] args) {\n        java.util.Deque<String> stek = new java.util.ArrayDeque<>();\n        stek.push(\"A\");\n        stek.push(\"B\");\n        java.util.Queue<String> navbat = new java.util.ArrayDeque<>();\n        navbat.offer(\"A\");\n        navbat.offer(\"B\");\n        System.out.println(stek.pop());\n        System.out.println(navbat.poll());\n    }\n}",
        output: "B\nA",
        steps: [
          "Dastur avval A, keyin B ni har ikkala tuzilmaga joylaydi.",
          "Stekda B tepada turgani uchun `pop()` B ni chiqaradi.",
          "Navbatda A oldinda. `poll()` A ni chiqaradi, natijadagi tartib B va A."
        ]
      },
      {
        title: "Printer navbati",
        input: "Ali Lola",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        java.util.Queue<String> navbat = new java.util.ArrayDeque<>();\n        navbat.offer(sc.next());\n        navbat.offer(sc.next());\n        System.out.println(navbat.peek());\n        System.out.println(navbat.poll());\n        System.out.println(navbat.poll());\n        if (navbat.isEmpty()) System.out.println(\"Navbat bo'sh\");\n    }\n}",
        output: "Ali\nAli\nLola\nNavbat bo'sh",
        steps: [
          "Kirishdagi Ali va Lola shu tartibda navbat oxiriga qo‘yiladi.",
          "`peek()` Ali ni ko‘rsatadi. U o‘chmaganligi uchun birinchi `poll()` yana Ali ni qaytaradi.",
          "Ikkinchi `poll()` Lola ni oladi va navbat bo‘shaydi. So‘ng bo‘shlik haqidagi xabar chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Kelish tartibi",
        text: "Uchta ism navbatga kiritilgan. Xizmat tartibini bitta qatorda bo‘sh joy bilan yozing.",
        constraints: "Bitta qatorda aniq 3 ta ism, har biri 1–15 ta ASCII lotin harfi. Chiqishda bo‘sh joyli bitta qator.",
        samples: [
          {
            input: "Ali Lola Zebo",
            output: "Ali Lola Zebo"
          },
          {
            input: "Zebo Ali Lola",
            output: "Zebo Ali Lola"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Amallarni bekor qilish",
        text: "Uchta amal birin-ketin stekka qo‘shilgan. Bekor qilish tartibini bitta qatorda yozing.",
        constraints: "Bitta qatorda aniq 3 ta amal nomi, har biri 1–15 ta kichik ASCII lotin harfi. Oxirgi amal birinchi chiqadi.",
        samples: [
          {
            input: "och yoz saqla",
            output: "saqla yoz och"
          },
          {
            input: "boshlash tahrir tugatish",
            output: "tugatish tahrir boshlash"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Navbat buyruqlari",
        text: "Buyruqlar ketma-ketligi: +ism qo‘shadi, ? boshini ko‘rsatadi, - boshini oladi. Har ? va - uchun ism yoki Bo‘sh yozing.",
        constraints: "1–30 ta bo‘sh joyli buyruq. `+ism` da ism 1–15 ta ASCII lotin harfi. `?` va `-` uchun bir qator chiqsin; bo‘sh holatda aynan `Bo‘sh`. Kamida bitta `?` yoki `-` bor.",
        samples: [
          {
            input: "+Ali ? - -",
            output: "Ali\nAli\nBo‘sh"
          },
          {
            input: "? +Lola +Ali - ?",
            output: "Bo‘sh\nLola\nAli"
          }
        ]
      }
    ],
    recap: "Stek oxiridan, navbat boshidan oladi. Ko‘rish va olib tashlashni ajrating.",
    questions: [
      "peek va poll qanday farq qiladi?",
      "Bo‘sh navbatda poll nima qaytaradi?"
    ],
    readiness: "LIFO va FIFO tartibini tanlash, `peek` bilan olib tashlashni farqlash va bo‘sh holatni tekshirish."
  },
  module_index: 4,
  module_title: '4-modul: Ma’lumotlar Tuzilmalari',
  title: 'Ma’lumotlar tuzilmasi tushunchasi. Stack, Queue',
  duration: '45 daqiqa',
  type: 'Nazariy',
  tools: 'Kompyuter, IDE',
  labId: 'stack-queue',
  labTitle: '5-laboratoriya: Stack (LIFO), Queue (FIFO) va Qavslar Tekshirgich',
  goals: [
    'ma’lumotlar tuzilmasi tushunchasi va uning zarurligini o‘rganish;',
    'Stack (stek) va Queue (navbat) tuzilmalarining ishlash mantig‘ini bilib olish;',
    'LIFO va FIFO tamoyillari orasidagi farqni tushunish;',
    'real hayotiy vaziyatlarda qaysi tuzilmani tanlashni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Ma’lumotlar tuzilmasi, Stack', duration: '15 daq' },
    { label: 'Queue, LIFO/FIFO', duration: '15 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Oshxonadagi likopchalar va Do‘kondagi kassa navbati',
    story:
      'Tasavvur qiling, oshxonada yuvilgan likopchalarni ustma-ust taxlayapsiz. Yangi likopchani faqat eng tepasiga qo‘yasiz, ovqat suzishda ham eng tepadagisini olasiz (oxiri qo‘yilgan — birinchi olinadi!). Endi do‘kon kassasini tasavvur qiling: kim birinchi navbatga tursa, o‘sha birinchi xizmat ko‘radi (birinchi kirgan — birinchi chiqadi!).',
    whyNeeded:
      'Brauzerdagi "Orqaga" tugmasi, Word’dagi `Ctrl+Z` (Bekor qilish), printer navbati va bankdagi elektron navbat tizimlari aynan `Stack` va `Queue` tuzilmalari ustiga qurilgan.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Ma’lumotlar tuzilmasi nima?',
      blocks: [
        {
          type: 'p',
          text: 'Shu paytgacha siz ma’lumotlarni saqlash uchun asosan <b>massiv</b>dan foydalanib keldingiz. Lekin massiv — bu faqat bitta variant, xolos. Ba’zi masalalar uchun ma’lumotlarni boshqacha «tartibda» saqlash va ular bilan boshqacha «qoidalar» asosida ishlash ancha qulayroq bo‘ladi.',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>Ma’lumotlar tuzilmasi</b> — ma’lumotlarni tashkil qilish, saqlash va ular ustida amallar bajarishning muayyan usuli.',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Stack (stek) — LIFO (Last In, First Out)',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 LIFO — Oxiri kirgan, birinchi chiqadi',
          text: '<b>Stack (stek)</b> — «oxiri kirgan, birinchi chiqadi» (LIFO) tamoyili bo‘yicha ishlaydigan tuzilma. Java’da `Stack<T>` sinfi quyidagi asosiy metodlarga ega:\n• `push(x)` — eng tepaga qo‘shish\n• `pop()` — eng tepadagini olib tashlash va qaytarish\n• `peek()` — eng tepadagisiga qarash (o‘chirmasdan)\n• `isEmpty()` — stek bo‘shligini tekshirish.',
        },
        {
          type: 'svg',
          caption: 'Stack — faqat tepadan (TOP) qo‘shish va olish mumkin (LIFO).',
          svg: `<svg viewBox="0 0 280 200" class="w-64 mx-auto" role="img" aria-label="Stack tuzilmasi">
            <g font-size="13" font-family="monospace">
              <rect x="60" y="130" width="140" height="40" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <text x="130" y="155" text-anchor="middle" fill="#6366f1">1 (birinchi)</text>
              <rect x="60" y="90" width="140" height="40" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
              <text x="130" y="115" text-anchor="middle" fill="currentColor">2</text>
              <rect x="60" y="50" width="140" height="40" fill="none" stroke-width="2" stroke="#10b981"></rect>
              <text x="130" y="75" text-anchor="middle" fill="#10b981" font-weight="bold">3 (oxirgi = TOP)</text>
              <text x="130" y="35" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor">↓ push / pop shu yerdan ↓</text>
            </g>
          </svg>`,
        },
      ],
    },
    {
      sn: '§3',
      title: 'Queue (navbat) — FIFO (First In, First Out)',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 FIFO — Birinchi kirgan, birinchi chiqadi',
          text: "Ko‘rsatilgan FIFO navbat uchun `Queue<String> q = new LinkedList<>();` yozish mumkin. `offer(x)` oxiriga qo‘shadi, `poll()` boshidan oladi, `peek()` boshini olib tashlamasdan ko‘rsatadi. Bo‘sh navbatda `poll()` va `peek()` `null` qaytaradi. Navbat turlari turlicha: masalan, ustuvor navbat kelish tartibidan foydalanmasligi mumkin.",
        },
      ],
    },
    {
      sn: '§4',
      title: 'Stack va Queue’ni qachon tanlash kerak?',
      blocks: [
        {
          type: 'table',
          headers: ['Vaziyat', 'Tuzilma', 'Nima uchun'],
          rows: [
            ['Brauzerdagi «Orqaga» tugmasi', 'Stack (LIFO)', "joriy sahifadan oldingi tashrifga qaytiladi"],
            ['Bosib chiqarish navbati (printer)', 'Queue (FIFO)', 'birinchi yuborilgan hujjat birinchi bosiladi'],
            ['«Bekor qilish» (Undo / Ctrl+Z)', 'Stack (LIFO)', 'oxirgi amal birinchi bekor qilinadi'],
            ['Mijozlar xizmat navbati', 'Queue (FIFO)', 'adolatli, kelish tartibiga asoslangan xizmat'],
          ],
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Java’da Stack (LIFO) ishlashi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Stack<String> kitoblar = new Stack<>();
        kitoblar.push("Matematika");
        kitoblar.push("Fizika");
        kitoblar.push("Informatika");

        System.out.println("Eng tepada: " + kitoblar.peek());
        while (!kitoblar.isEmpty()) {
            System.out.println("Olindi: " + kitoblar.pop());
        }
    }
}`,
      output: `Eng tepada: Informatika
Olindi: Informatika
Olindi: Fizika
Olindi: Matematika`,
      lineByLine: [
        '6-8-qatorlar: 3 ta kitob ustma-ust qo‘yildi.',
        '10-qator: `peek()` eng tepadagi kitobni ko‘rsatadi, lekin o‘chirmaydi.',
        '11-13-qatorlar: `pop()` oxirgi qo‘yilgan "Informatika" dan boshlab chiqaradi.',
      ],
    },
    {
      title: '2-misol. Java’da Queue (FIFO) interfeysi: offer, poll, peek',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Queue<String> navbat = new LinkedList<>();
        navbat.offer("Ali");
        navbat.offer("Vali");
        navbat.offer("Salim");

        System.out.println("Navbat boshi: " + navbat.peek());
        while (!navbat.isEmpty()) {
            System.out.println("Xizmat ko'rsatildi: " + navbat.poll());
        }
    }
}`,
      output: `Navbat boshi: Ali
Xizmat ko'rsatildi: Ali
Xizmat ko'rsatildi: Vali
Xizmat ko'rsatildi: Salim`,
      lineByLine: [
        '5-qator: `Queue` interfeysi `LinkedList` orqali yaratiladi.',
        '6-8-qatorlar: `offer()` navbat oxiriga qo‘shadi.',
        '12-qator: `poll()` navbat boshidan (birinchi kelgan "Ali" dan) oladi.',
      ],
    },
    {
      title: '3-misol. Brauzer "Orqaga" tugmasi simulyatsiyasi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Stack<String> tarix = new Stack<>();
        tarix.push("google.com");
        tarix.push("wikipedia.org");
        tarix.push("java.com");

        System.out.println("Hozirgi sahifa: " + tarix.peek());
        tarix.pop(); // Orqaga bosildi!
        System.out.println("Orqaga qaytgach: " + tarix.peek());
    }
}`,
      output: `Hozirgi sahifa: java.com
Orqaga qaytgach: wikipedia.org`,
      lineByLine: [
        '11-qator: `pop()` joriy sahifani olib tashlab, oldingi sahifaga qaytaradi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Bo‘sh Stack ustida pop() chaqirish',
      wrongCode: `Stack<Integer> s = new Stack<>();\ns.pop(); // EmptyStackException!`,
      rightCode: `if (!s.isEmpty()) {\n    s.pop();\n}`,
      explanation: '`pop()` yoki `peek()` chaqirishdan oldin har doim `!s.isEmpty()` ni tekshiring.',
    },
    {
      title: '2. new Queue<>() deb yozishga urinish',
      wrongCode: `Queue<Integer> q = new Queue<>(); // XATO: Queue bu interfeys!`,
      rightCode: `Queue<Integer> q = new LinkedList<>(); // TO'G'RI`,
      explanation: '`Queue` Java’da interfeys bo‘lgani uchun uni `LinkedList` yoki `ArrayDeque` orqali yaratish kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Ma’lumotlar tuzilmasi', def: 'Ma’lumotlarni saqlash va ular bilan ishlashning muayyan usuli.' },
      { term: 'Stack (LIFO)', def: 'Oxiri kirgan birinchi chiqadigan tuzilma.' },
      { term: 'Queue (FIFO)', def: 'Birinchi kirgan birinchi chiqadigan tuzilma.' },
    ],
    reviewQuestions: [
      'Ma’lumotlar tuzilmasi nima?',
      'LIFO va FIFO orasidagi farqni tushuntiring.',
      'Brauzerning «Orqaga» tugmasi qaysi tuzilmaga asoslangan?',
    ],
    homework: [
      'Kundalik hayotingizdan Stack tamoyiliga mos keladigan 2 ta va Queue tamoyiliga mos keladigan 2 ta misol toping.',
      'Matn muharriridagi bekor qilish (Ctrl+Z) tugmasi qanday tuzilmaga asoslanishi kerak? Nima uchun?',
      'Agar «Bekor qilish» (Undo) uchun Queue ishlatilsa, nima noto‘g‘ri bo‘lib qolar edi?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Stack bilan sonlarni teskari chiqarish',
      description: "1 ≤ n ≤ 100; keyin n ta butun son. Ularni stekka joylang va olish tartibida bo‘sh joy bilan ajratib chiqaring.",
      samples: [{ input: '4\n10 20 30 40', output: '40 30 20 10' }],
      hint: 'Avval siklda `stek.push(sc.nextInt())`, keyin `while (!stek.isEmpty()) System.out.print(stek.pop() + " ");`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i < n; i++) s.push(sc.nextInt());
        StringJoiner natija = new StringJoiner(" ");
        while (!s.isEmpty()) natija.add(Integer.toString(s.pop()));
        System.out.println(natija);
    }
}`,
      solutionExplanation: 'LIFO tamoyili tufayli elementlar kiritilganining teskari tartibida chiqadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Printer navbati (Queue)',
      description: "0 ≤ n ≤ 30. Keyingi n qatorning har birida hujjat nomi beriladi. Nom ichida bo‘sh joy bo‘lishi mumkin. Hujjatlarni kelish tartibida `Chop etildi: <nomi>` shaklida alohida qatorlarda yozing.",
      samples: [{ input: '3\nHisobot\nRasm\nTest', output: 'Chop etildi: Hisobot\nChop etildi: Rasm\nChop etildi: Test' }],
      hint: '`Queue<String> q = new LinkedList<>();`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        Queue<String> q = new LinkedList<>();
        for (int i = 0; i < n; i++) q.offer(sc.nextLine());
        while (!q.isEmpty()) {
            System.out.println("Chop etildi: " + q.poll());
        }
    }
}`,
      solutionExplanation: 'FIFO tamoyili birinchi yuborilgan hujjatni birinchi chop etadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Matn muharririda Undo (Ctrl+Z)',
      description: "0 ≤ n ≤ 50; keyin n qator. Har qator `Yoz <so‘z>` (1–20 ta ASCII lotin harfi) yoki `Undo`. Stek bo‘sh bo‘lsa `Undo` uni o‘zgartirmaydi. Qolgan so‘zlarni yozilish tartibida bitta qatorda, bo‘sh joy bilan ajrating.",
      samples: [
        {
          input: "4\nYoz Salom\nYoz Dunyo\nUndo\nYoz Java",
          output: "Salom Java"
        },
        {
          input: "3\nUndo\nYoz Kitob\nYoz Daftar",
          output: "Kitob Daftar"
        }
      ],
      hint: 'Stack dan foydalaning: `"Undo"` da `!s.isEmpty()` bo‘lsa `s.pop()` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        Stack<String> s = new Stack<>();
        for (int i = 0; i < n; i++) {
            String line = sc.nextLine();
            if (line.equals("Undo")) {
                if (!s.isEmpty()) s.pop();
            } else if (line.startsWith("Yoz ")) {
                s.push(line.substring(4));
            }
        }
        System.out.println(String.join(" ", s));
    }
}`,
      solutionExplanation: '`Stack` oxirgi amalni bekor qilish uchun ideal tuzilma.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Satrni Stack bilan teskari qilish',
      description: 'Kiritilgan so‘zning har bir belgisini `Stack<Character>` ga joylab, `pop()` orqali teskari ko‘rinishda chiqaring.',
      samples: [{ input: 'Informatika', output: 'akitamrofnI' }],
      hint: '`for (char c : s.toCharArray()) stek.push(c);`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        Stack<Character> st = new Stack<>();
        for (char c : s.toCharArray()) st.push(c);
        StringBuilder sb = new StringBuilder();
        while (!st.isEmpty()) sb.append(st.pop());
        System.out.println(sb.toString());
    }
}`,
      solutionExplanation: 'Harflar oxirgi kirgan birinchi chiqadi tartibida yig‘iladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Stack’dagi eng katta element',
      description: "1 ≤ n ≤ 100, keyin −10000…10000 oralig‘idagi n ta butun son. Stekdagi eng katta qiymat va o‘rtachani namuna shaklida chiqaring. Butun bo‘lish kasr qismini nol tomonga tashlaydi.",
      samples: [{ input: '5\n10 50 20 40 30', output: 'Max: 50\nOrtacha: 30' }],
      hint: 'Stack ni `while (!s.isEmpty())` bilan bo‘shatib, `max` va `sum` ni hisoblang.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i < n; i++) s.push(sc.nextInt());
        int max = s.peek(), sum = 0;
        while (!s.isEmpty()) {
            int val = s.pop();
            if (val > max) max = val;
            sum += val;
        }
        System.out.println("Max: " + max);
        System.out.println("Ortacha: " + (sum / n));
    }
}`,
      solutionExplanation: 'Har bir `pop()` qilingan element `max` va `sum` uchun ishlatiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'LIFO qisqartmasi nimani anglatadi?',
      options: [
        'Birinchi kirgan birinchi chiqadi',
        'Oxiri kirgan birinchi chiqadi',
        'Tasodifiy chiqadi',
        'Hech qachon chiqmaydi',
      ],
      correctIndex: 1,
      explanation: 'Last In, First Out — oxiri kirgan birinchi chiqadi (Stack).',
    },
    {
      question: 'Stack’da eng tepadagi elementni O‘CHIRMASDAN ko‘rish metodi qaysi?',
      options: ['push()', 'pop()', 'peek()', 'poll()'],
      correctIndex: 2,
      explanation: 'peek() faqat ko‘radi, pop() esa olib tashlaydi.',
    },
    {
      question: 'Printer hujjatlarni chop etishda qaysi tuzilmadan foydalanadi?',
      options: ['Stack (LIFO)', 'Queue (FIFO)', 'Tree', 'Graph'],
      correctIndex: 1,
      explanation: 'Birinchi yuborilgan hujjat birinchi chop etiladi (FIFO).',
    },
    {
      question: 'Bo‘sh Stack ustida `pop()` chaqirilsa qanday xato chiqadi?',
      options: ['NullPointerException', 'EmptyStackException', 'StackOverflowError', 'Xato chiqmaydi'],
      correctIndex: 1,
      explanation: 'Bo‘sh stekdan element olish EmptyStackException beradi.',
    },
    {
      question: 'Queue interfeysi Java’da odatda qaysi sinf orqali yaratiladi?',
      options: ['new Stack<>()', 'new LinkedList<>()', 'new String()', 'new Scanner()'],
      correctIndex: 1,
      explanation: 'LinkedList Queue interfeysini amalga oshiradi.',
    },
  ],
};

export default lesson11;
