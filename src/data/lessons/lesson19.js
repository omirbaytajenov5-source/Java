const lesson19 = {
  id: 19,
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
      title: 'System.nanoTime() bilan real vaqtni o‘lchash',
      blocks: [
        {
          type: 'p',
          text: '`System.nanoTime()` kompyuter protsessorining joriy vaqtini **nanosekundlarda** (1 soniya = 1 000 000 000 ns) qaytaradi. Algoritm boshlanishidan oldin `boshlanish`, tugagandan keyin `tugash` vaqtini olib, `(tugash - boshlanish)` ayirmasi orqali aniq vaqtni o‘lchaymiz.',
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Kichik vs Katta ma’lumotlar',
          text: 'Agar massivda atigi 10 ta element bo‘lsa, `O(n²)` ham, `O(n log n)` ham 1 millisekunddan kam vaqtda ishlaydi — farq sezilmaydi. Lekin ma’lumotlar 10 000 yoki 100 000 ga yetganda Big O hal qiluvchi ahamiyat kasb etadi!',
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
      output: `Chiziqli qidiruv vaqti: ~1200000 ns
Ikkilik qidiruv vaqti: ~8000 ns`,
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
      description: '`n` ta son massivga o‘qiladi. `Stack` yordamida massiv elementlarini teskari tartibda chiqaring.',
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
      description: '`n` (`n >= 3`) ta hisoblash natijasi kiritiladi. `Stack` yordamida oxirgi 3 ta natijani chiqaring.',
      samples: [{ input: '5\n10 20 30 40 50', output: '50 40 30' }],
      hint: '3 marta `st.pop()` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < n; i++) st.push(sc.nextInt());
        for (int i = 0; i < 3 && !st.isEmpty(); i++) {
            System.out.print(st.pop() + " ");
        }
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
      description: '`n = 10000` ta elementni `ArrayList` boshiga (`add(0, i)`) va `LinkedList` boshiga (`addFirst(i)`) qo‘shish vaqtini `System.nanoTime()` bilan o‘lchab, qaysi biri tezroq chiqqanini chiqaring.',
      samples: [{ input: '', output: 'LinkedList tezroq!' }],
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
        System.out.println(d2 < d1 ? "LinkedList tezroq!" : "ArrayList tezroq!");
    }
}`,
      solutionExplanation: 'Boshiga qo‘shish LinkedList da O(1), ArrayList da O(n).',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Ichma-ich sikl amallarini sanash',
      description: '`n` beriladi. `for (int i = 0; i < n; i++) for (int j = i; j < n; j++)` sikli jami necha marta aylanishini hisoblang.',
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
      question: '10 000 ta elementni boshiga qo‘shishda qaysi biri ancha tez ishlaydi?',
      options: ['ArrayList', 'LinkedList', 'Bir xil', 'Hech biri'],
      correctIndex: 1,
      explanation: 'LinkedList boshiga O(1) da qo‘shadi.',
    },
    {
      question: '10 ta elementli kichik massivda O(n²) va O(n log n) orasidagi farq amalda qanday?',
      options: [
        '10 daqiqa farq qiladi',
        'Deyarli sezilmaydi (mikrosekundlar)',
        'Xato beradi',
        'O(n²) ishlamaydi',
      ],
      correctIndex: 1,
      explanation: 'Big O asosan katta n lar uchun muhim.',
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
