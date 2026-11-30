const lesson14 = {
  id: 14,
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
          text: '`LinkedList` sinfi ikkala uchidan ham tez ishlash imkoniyatiga ega:\n• `addFirst()` + `removeFirst()` → **Stack (LIFO)**\n• `addLast()` + `removeFirst()` → **Queue (FIFO)**\nAmal bajarishdan oldin doim `!navbat.isEmpty()` ni tekshirishni unutmang!',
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
      description: '3 ta amal (`"Chiz"`, `"Bo\'ya"`, `"Yoz"`) kiritiladi. Ularni `addFirst` bilan qo‘shing va `removeFirst` bilan oxirgisini bekor qilib, qolganini chiqaring.',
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
      description: '4 ta kitob nomi va oxirida qidirilayotgan kitob nomi beriladi. `indexOf()` yordamida kitob o‘rnini (1 dan boshlab) yoki `"Topilmadi"` chiqaring.',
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
      description: '`n` ta buyruq beriladi: `"VIP <ism>"` yoki `"ODDIY <ism>"`. Avval barcha VIP larni, keyin barcha oddiy mijozlarni chiqaring.',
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
      description: '5 ta mijoz ismi navbatda turibdi. 3-o‘rindagi mijoz (2-indeks) navbatdan voz kechdi. Uni o‘chirib, qolgan navbatni chiqaring.',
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
      description: 'So‘z beriladi. Harflarini `LinkedList<Character>` ga joylang va `removeFirst()` hamda `removeLast()` ni taqqoslab palindrom ekanligini tekshiring.',
      samples: [{ input: 'radar', output: 'Palindrom' }],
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
      solutionExplanation: 'Ikki tomondan bir vaqtda olib solishtirish `LinkedList` da juda tez bajariladi.',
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
