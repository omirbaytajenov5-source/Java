const lesson19 = {
  id: 19,
  supplement: {
    goal: "Amallar sonini sanash va vaqt o‘lchovi bilan taqqoslash.",
    outcomes: [
      "Bir xil kirishdagi amallarni sanaydi va vaqt o‘lchovlarini ehtiyotkor talqin qiladi"
    ],
    sections: [
      {
        title: "Bir xil sharoitda taqqoslash",
        paragraphs: [
          "Ikki katalog usulini solishtirganda aynan bir xil katalog va izlanayotgan nomlar ishlatiladi. Bu mashqda qadam — ko‘rilgan bitta element. Chiziqli qidiruv birinchi moslikda yoki ro‘yxat tugaganda to‘xtaydi; ikkilik qidiruv faqat saralangan massivda ishlaydi."
        ]
      },
      {
        title: "Qadamlarni sanash",
        paragraphs: [
          "Hisoblagichni har usuldan oldin 0 qiling. Navbatdagi indeksga qaraganingizda oshiring, so‘ng topilganini tekshiring. Bitta elementli massivda muvaffaqiyatsiz qidiruv ham bitta qadam qiladi. Bo‘sh massivda 0 qadam bo‘ladi.",
          "`[2, 4, 6, 8, 10, 12, 14]` da 8 ni chiziqli usul to‘rtinchi qadamda, ikkilik usul birinchi qadamda ko‘radi. Taqqoslash uchun bu ikki sonni yozish kifoya."
        ]
      },
      {
        title: "Vaqt va mediana",
        paragraphs: [
          "`System.nanoTime()` ning boshlanish va tugash qiymatlari ayirmasi o‘tgan vaqtni taxminan beradi. Chop etishni o‘lchovdan keyin bajaring. Bir xil kod qayta ishlaganda ham qurilma yuki sababli o‘lchov o‘zgarishi mumkin.",
          "Toq sondagi o‘lchovlar uchun mediana tartiblangan ro‘yxatning o‘rtasidir. 30, 5, 12, 8, 9 saralanganda 5, 8, 9, 12, 30 bo‘ladi va o‘rta qiymat 9. Mediana bilan Big O bir xil narsa emas: biri o‘lchov, ikkinchisi o‘sish tavsifi."
        ]
      },
      {
        title: "Uchburchak qadamlar va teskari navbat",
        paragraphs: [
          "Ichki sikl `j = i` dan boshlansa, i=0 da n qadam, i=1 da n−1 qadam va oxirida bitta qadam bajariladi. Masalan n=4 uchun `4 + 3 + 2 + 1 = 10`. n=0 da ikkala siklga ham kirilmaydi.",
          "Navbatni teskari chiqarishda FIFO tartibida olingan qiymatlarni stekka qo‘ying. Stekdan olishda oxirgi qiymat birinchi chiqadi. Navbatdagi 1, 2, 3 shu yo‘l bilan 3, 2, 1 bo‘ladi."
        ]
      },
      {
        title: "Oxirgi uch natija qanday tartibda chiqadi?",
        paragraphs: [
          "Natijalar vaqt bo‘yicha beriladi. Stackga ham shu tartibda qo‘ying. Masalan 10, 20, 30, 40 kelsa, vaqt bo‘yicha oxirgi uch natija 20, 30, 40. Ularni eng yangisidan olish tartibi 40, 30, 20. Qolgan qiymatni chiqarish shart emas."
        ]
      },
    ],
    examples: [
      {
        title: "Oxirgi sonni izlashdagi qadamlar",
        code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 4, 6, 8, 10, 12, 14};\n        int x = 14, chap = 0, ong = a.length - 1, qadam = 0;\n        while (chap <= ong) {\n            int orta = chap + (ong - chap) / 2;\n            qadam++;\n            if (a[orta] == x) break;\n            if (a[orta] < x) chap = orta + 1;\n            else ong = orta - 1;\n        }\n        System.out.println(\"Chiziqli: \" + a.length);\n        System.out.println(\"Ikkilik: \" + qadam);\n    }\n}",
        output: "Chiziqli: 7\nIkkilik: 3",
        steps: [
          "Dastur 7 ta saralangan qiymatdan 14 ni qidiradi. U oxirida turibdi, shuning uchun chiziqli usul 7 qiymatni ko‘radi.",
          "Ikkilik usul markazda 8 ni, keyin 12 ni va so‘ng 14 ni ko‘radi.",
          "Belgili ikki qator `Chiziqli: 7` va `Ikkilik: 3` chiqadi. Bu misol vaqtni o‘lchamaydi."
        ]
      },
      {
        title: "Bir xil massivda ikki qidiruv",
        input: "7\n2 4 6 8 10 12 14\n8",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int x = sc.nextInt(), chiziqli = 0, ikkilik = 0;\n        for (int son : a) {\n            chiziqli++;\n            if (son == x) break;\n        }\n        int chap = 0, ong = n - 1;\n        while (chap <= ong) {\n            int orta = chap + (ong - chap) / 2;\n            ikkilik++;\n            if (a[orta] == x) break;\n            if (a[orta] < x) chap = orta + 1;\n            else ong = orta - 1;\n        }\n        System.out.println(chiziqli + \" \" + ikkilik);\n    }\n}",
        output: "4 1",
        steps: [
          "Kirishdan n=7, saralangan qiymatlar va x=8 olinadi.",
          "Chiziqli usul 2, 4, 6 va 8 ni ko‘rib to‘xtaydi.",
          "Ikkilik usulning birinchi markazi 8. Natijada `4 1` chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Chiziqli qidiruv qadamlari",
        text: "n, n ta son va x berilgan. Chiziqli qidiruv x ni topguncha yoki massiv tugaguncha ko‘rgan elementlar sonini yozing.",
        constraints: "0 ≤ n ≤ 100, sonlar va x −1000…1000. Format n, qiymatlar, x. Topilmasa ham ko‘rilgan elementlar sonini yozing.",
        samples: [
          {
            input: "4 3 6 9 12 8",
            output: "4"
          },
          {
            input: "3 8 8 2 8",
            output: "1"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Qadamlar taqqoslovi",
        text: "n ta o‘sish tartibida saralangan son va x uchun ikkala usulning ko‘rilgan elementlar sonini chiqaring.",
        constraints: "0 ≤ n ≤ 100, qiymatlar −1000…1000 va qat’iy o‘suvchi; x shu oraliqda. Avval chiziqli, keyin ikkilik qadam soni.",
        samples: [
          {
            input: "7 2 4 6 8 10 12 14 14",
            output: "7 3"
          },
          {
            input: "1 9 7",
            output: "1 1"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "O‘lchov medianasi",
        text: "Toq sondagi takroriy o‘lchovlar beriladi. Ularni saralab, o‘rtadagi qiymatni chiqaring.",
        constraints: "Birinchi son toq n (1–99). Keyin 0–1000000 oralig‘idagi n ta butun o‘lchov. Chiqish bitta mediana.",
        samples: [
          {
            input: "5 30 5 12 8 9",
            output: "9"
          },
          {
            input: "3 100 2 2",
            output: "2"
          }
        ]
      }
    ],
    recap: "Qadam soni va vaqt turli o‘lchovlar. Natijalarni ayni vaziyatda solishtiring.",
    questions: [
      "nanoTime ayirmasi nimani bildiradi?",
      "Nega bir martalik o‘lchov o‘zgaruvchan bo‘lishi mumkin?"
    ],
    readiness: "Chiziqli va ikkilik usul uchun qadamlarni sanash, kirish va o‘lchov shartlarini bir xil saqlash, Big O bilan aniq vaqtni farqlash."
  },
  module_index: 5,
  module_title: '5-modul: Qidirish, Saralash va Big O',
  title: 'Amaliy mashg‘ulot: aralash tuzilma va algoritm samaradorligini tahlil qilish',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'big-o-calc',
  labTitle: '8-laboratoriya: Big O Samaradorlik Kalkulyatori',
  goals: [
    'bir nechta ma’lumotlar tuzilmasini birgalikda qo‘llashni mashq qilish;',
    'System.nanoTime() yordamida turli algoritmlarning ishlash tezligini amaliy taqqoslash;',
    'Big O bilimlarini real kod ustida qo‘llashni chuqurlashtirish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Sekundomer bilan algoritmlarni musobaqaga qo‘yish!',
    story:
      'Qog‘ozda `O(log n)` ning `O(n)` dan tez ekanligini hisobladik. Lekin buni kompyuterda **haqiqiy nanosekundlarda** (`System.nanoTime()`) ko‘rsak qanday bo‘ladi? Bugun biz 100 000 ta elementli massivda chiziqli qidiruv va ikkilik qidiruvni, hamda `LinkedList` va `ArrayList` ni haqiqiy poygaga qo‘yamiz!',
    whyNeeded:
      'Nazariy Big O baholash va amaliy vaqt o‘lchash (benchmarking) bir-birini tasdiqlaydi va dasturchiga eng to‘g‘ri texnologiyani tanlashda yordam beradi.',
  },
  theory: [
    {
      sn: '§1',
      title: "System.nanoTime() bilan o‘tgan vaqtni o‘lchash",
      blocks: [
        {
          type: 'p',
          text: '`System.nanoTime()` faqat ayirmasi orqali o‘tgan vaqtni aniqlash mumkin bo‘lgan hisoblagich qiymatini **nanosekundlarda** (1 soniya = 1 000 000 000 ns) qaytaradi. Algoritm boshlanishidan oldin `boshlanish`, tugagandan keyin `tugash` vaqtini olib, `(tugash - boshlanish)` ayirmasi orqali o‘tgan vaqtni baholaymiz.',
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Kichik vs Katta ma’lumotlar',
          text: "Kichik kirishda o‘lchov farqi bir urinishda sezilmasligi mumkin. Natijaga qurilma yuki, JVM ishga tayyorlanishi va ish hajmi ta’sir qiladi. Big O ni bitta vaqt natijasiga qarab belgilamang.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. 100 000 elementda Chiziqli vs Ikkilik qidiruv poygasi',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] m = new int[100000];
        for (int i = 0; i < m.length; i++) m[i] = i;

        long boshlanish = System.nanoTime();
        int natija1 = -1;
        for (int i = 0; i < m.length; i++) {
            if (m[i] == 99999) { natija1 = i; break; }
        }
        long tugash = System.nanoTime();
        System.out.println("Chiziqli qidiruv vaqti: " + (tugash - boshlanish) + " ns");

        boshlanish = System.nanoTime();
        int chap = 0, ong = m.length - 1, natija2 = -1;
        while (chap <= ong) {
            int orta = chap + (ong - chap) / 2;
            if (m[orta] == 99999) { natija2 = orta; break; }
            else if (m[orta] < 99999) chap = orta + 1;
            else ong = orta - 1;
        }
        tugash = System.nanoTime();
        System.out.println("Ikkilik qidiruv vaqti: " + (tugash - boshlanish) + " ns");
    }
}`,
      output: `Chiziqli qidiruv vaqti: [o‘lchov] ns
Ikkilik qidiruv vaqti: [o‘lchov] ns`,
      lineByLine: [
        '8-14-qatorlar: Chiziqli qidiruv 100 000 ta elementni tekshiradi.',
        '16-25-qatorlar: Ikkilik qidiruv atigi ~17 ta qadamda topadi va o‘nlab marta tez chiqadi.',
      ],
    },
    {
      title: '2-misol. Kod bilan ishlash mashqi (Ichki sikl i dan boshlansa Big O nima?)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 5;
        int amallar = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i; j < n; j++) {
                amallar++;
            }
        }
        System.out.println("Amallar soni: " + amallar + " (Big O = O(n^2))");
    }
}`,
      output: `Amallar soni: 15 (Big O = O(n^2))`,
      lineByLine: [
        '7-11-qatorlar: `5 + 4 + 3 + 2 + 1 = n(n+1)/2 = (n² + n)/2`. Big O da konstantalar tashlanadi → **`O(n²)`**!',
      ],
    },
    {
      title: '3-misol. Kalkulyator tarixi (Massiv + Stack)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] natijalar = {15, 42, 8, 99, 120};
        Stack<Integer> tarix = new Stack<>();
        for (int r : natijalar) tarix.push(r);

        System.out.println("Oxirgi 3 ta natija:");
        for (int i = 0; i < 3 && !tarix.isEmpty(); i++) {
            System.out.println(tarix.pop());
        }
    }
}`,
      output: `Oxirgi 3 ta natija:
120
99
8`,
      lineByLine: [
        '7-qator: Barcha hisoblash natijalari stekka saqlandi.',
        '10-12-qatorlar: Oxirgi 3 ta natija LIFO tartibida olindi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. O(n(n+1)/2) ni O(n) deb o‘ylash',
      wrongCode: `for (int i = 0; i < n; i++) for (int j = i; j < n; j++) ... // O(n) EMAS!`,
      rightCode: `// n*(n+1)/2 = 0.5*n^2 + 0.5*n -> Big O darajasi O(n^2)!`,
      explanation: 'Ichki sikl `i` dan boshlansa ham, eng katta daraja `n²` bo‘lib qolaveradi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'System.nanoTime()', def: 'Algoritmning bajarilish vaqtini nanosekundlarda o‘lchovchi Java metodi.' },
    ],
    reviewQuestions: [
      'Nazariy Big O baholash va amaliy vaqt o‘lchash orasida qanday bog‘lanish bor?',
    ],
    homework: [
      '1000, 10000 va 100000 elementli massivlarda chiziqli qidiruv vaqtini o‘lchab, natijalarni jadvalga yozing.',
      'Massiv, Stack va o‘zgaruvchilarni birgalikda ishlatib, «kalkulyator tarixi» dasturi tuzing (oxirgi 3 tasi chiqarilsin).',
      'Kichik (10 ta element) massivda Big O farqi nima uchun unchalik muhim emas?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Massivni Stack orqali teskari chiqarish',
      description: "1 ≤ n ≤ 100; keyin n ta butun son. Massiv elementlarini Stack yordamida oxiridan boshiga qarab bitta qatorda chiqaring.",
      samples: [{ input: '4\n5 10 15 20', output: '20 15 10 5' }],
      hint: 'Massiv elementlarini `st.push()` qilib, keyin `st.pop()` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < n; i++) { m[i] = sc.nextInt(); st.push(m[i]); }
        while (!st.isEmpty()) System.out.print(st.pop() + " ");
    }
}`,
      solutionExplanation: 'Massiv + Stack aralash tuzilmasi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Kalkulyator tarixi (Oxirgi 3 ta amal)',
      description: "3 ≤ n ≤ 100; keyin n ta butun natija. Stack yordamida oxirgi uch natijani eng yangisidan boshlab bitta qatorda yozing.",
      samples: [
        {
          input: "5\n10 20 30 40 50",
          output: "50 40 30"
        },
        {
          input: "3\n-1 0 4",
          output: "4 0 -1"
        }
      ],
      hint: '3 marta `st.pop()` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < n; i++) st.push(sc.nextInt());
        StringJoiner javob = new StringJoiner(" ");
        for (int i = 0; i < 3; i++) javob.add(Integer.toString(st.pop()));
        System.out.println(javob);
    }
}`,
      solutionExplanation: 'Stekning tepasidagi 3 ta element oxirgi kiritilgan natijalardir.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'LinkedList vs ArrayList boshiga qo‘shish vaqti',
      description: "Kirish talab qilinmaydi. 10000 ta qiymatni `ArrayList` va `LinkedList` boshiga qo‘shish vaqtini alohida o‘lchang. Dastlab ikki o‘lchovni nanosekundda, so‘ng bu urinishda qaysi biri tezroq chiqqanini yoki vaqtlar tengligini yozing. Vaqt va natija har ishga tushirishda o‘zgarishi mumkin.",
      samples: [
        {
          input: "",
          output: "ArrayList: [o‘lchov] ns\nLinkedList: [o‘lchov] ns\n[LinkedList tezroq! / ArrayList tezroq! / Vaqtlar teng!]"
        }
      ],
      hint: '`long t1 = System.nanoTime(); ... long t2 = System.nanoTime();`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> al = new ArrayList<>();
        long s1 = System.nanoTime();
        for (int i = 0; i < 10000; i++) al.add(0, i);
        long d1 = System.nanoTime() - s1;

        LinkedList<Integer> ll = new LinkedList<>();
        long s2 = System.nanoTime();
        for (int i = 0; i < 10000; i++) ll.addFirst(i);
        long d2 = System.nanoTime() - s2;

        System.out.println("ArrayList: " + d1 + " ns");
        System.out.println("LinkedList: " + d2 + " ns");
        if (d1 == d2) {
            System.out.println("Vaqtlar teng!");
        } else {
            System.out.println(d2 < d1 ? "LinkedList tezroq!" : "ArrayList tezroq!");
        }
    }
}`,
      solutionExplanation: "`LinkedList` boshiga qo‘shishda tugunlar siljimaydi. `ArrayList` boshiga qo‘shishda mavjud elementlar siljiydi. Bitta o‘lchov faqat shu urinish natijasini ko‘rsatadi.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Ichma-ich sikl amallarini sanash',
      description: "0 ≤ n ≤ 1000000000. `i` 0 dan n−1 gacha, har i uchun `j` i dan n−1 gacha yursa, ichki siklning jami qadamlarini `long` yordamida hisoblang.",
      samples: [{ input: '5', output: '15' }],
      hint: 'Formula: `n * (n + 1) / 2`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println(n * (n + 1) / 2);
    }
}`,
      solutionExplanation: 'Bu O(n²) murakkablikdagi uchburchak sikldir.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Queue va Stack bilan navbatni teskari qilish',
      description: '`n` ta son `Queue` ga qo‘shiladi. `Stack` yordamida shu `Queue` ning elementlari tartibini teskari qilib chiqaring.',
      samples: [{ input: '4\n1 2 3 4', output: '4 3 2 1' }],
      hint: '`Queue` dan `poll()` qilib `Stack` ga `push()` qiling, keyin `Stack` dan `pop()` qilib `Queue` ga `offer()` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) q.offer(sc.nextInt());
        Stack<Integer> st = new Stack<>();
        while (!q.isEmpty()) st.push(q.poll());
        while (!st.isEmpty()) q.offer(st.pop());
        while (!q.isEmpty()) System.out.print(q.poll() + " ");
    }
}`,
      solutionExplanation: 'Queue + Stack hamkorligida O(n) da navbat teskari qilinadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`System.nanoTime()` vaqtni qaysi birlikda qaytaradi?',
      options: ['Soniya', 'Millisekund', 'Nanosekund', 'Daqiqa'],
      correctIndex: 2,
      explanation: '1 soniya = 1 milliard nanosekund.',
    },
    {
      question: '`for(i=0..n) for(j=i..n)` kodining Big O darajasi nima?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctIndex: 2,
      explanation: 'n(n+1)/2 amallar soni O(n²) ga kiradi.',
    },
    {
      question: "Qaysi tuzilmada boshiga bitta element qo‘shganda mavjud elementlarni siljitish shart emas?",
      options: ['ArrayList', 'LinkedList', 'Bir xil', 'Hech biri'],
      correctIndex: 1,
      explanation: "LinkedList yangi tugunni boshiga ulaydi. ArrayList esa mavjud elementlarni yangi indekslarga siljitadi.",
    },
    {
      question: "Bir xil kichik massivda ikkita algoritmni bir marta o‘lchasak, natijadan qanday xulosa qilish mumkin?",
      options: [
        "Vaqt farqi har doim 10 daqiqa bo‘ladi",
        "O‘lchov shu urinish vaqtini ko‘rsatadi, umumiy o‘sish tartibini emas",
        "Ikkala algoritm albatta xato beradi",
        "Kvadratik algoritm kichik kirishda ishlamaydi"
      ],
      correctIndex: 1,
      explanation: "Bir o‘lchov qurilma va sinov sharoitiga bog‘liq. Big O ni tushunish uchun kirish hajmi o‘sishidagi ish miqdorini tahlil qilamiz.",
    },
    {
      question: 'Queue elementlarini teskari tartibga keltirish uchun qaysi tuzilma yordamga keladi?',
      options: ['Yana bir Queue', 'Stack', 'int', 'String'],
      correctIndex: 1,
      explanation: 'Stack LIFO xususiyati bilan tartibni teskarisiga o‘giradi.',
    },
  ],
};

export default lesson19;
