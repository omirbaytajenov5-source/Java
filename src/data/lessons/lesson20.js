const lesson20 = {
  id: 20,
  module_index: 6,
  module_title: '6-modul: BSB-4 va Yakuniy Tahlil',
  title: 'BSB-4 — II-chorak yakuniy summativ baholash',
  duration: '45 daqiqa',
  type: 'Nazorat ishi (BSB-4)',
  isBsb: true,
  bsbTimerMinutes: 35,
  tools: 'IDE yoki o‘rnatilgan Java kompilyatori',
  labId: null,
  labTitle: null,
  goals: [
    'II-chorak davomida (1–19-mavzular) o‘tilgan mavzular bo‘yicha bilim va ko‘nikmalarni yakuniy tekshirish;',
    'char, String, funksiya, rekursiya, Stack, Queue, LinkedList, qidirish, saralash va Big O bo‘yicha bilimlarni umumlashtirish;',
    'nazorat ishiga psixologik va bilim jihatdan tayyor bo‘lish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, yo‘riqnoma', duration: '5 daq' },
    { label: 'BSB-4 nazorat ishini yozish', duration: '35 daq' },
    { label: 'Ishlarni yig‘ish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'II-chorak Yakuniy Summativ Baholash (BSB-4)',
    story:
      'Siz II bobning barcha 19 ta mavzusini muvaffaqiyatli o‘rgandingiz! Endi char va String’dan tortib, Stack, Queue, LinkedList, Binary Search, Insertion Sort va Big O gacha bo‘lgan barcha bilimlaringizni yakuniy **BSB-4** da sinab ko‘rasiz.',
    whyNeeded:
      'BSB-4 da **35 daqiqalik taymer** va **1 marta topshirish** cheklovi amal qiladi. 15 ta test va 3 ta amaliy kod masalasini diqqat bilan ishlang!',
  },
  theory: [
    {
      sn: '§1',
      title: 'BSB-4 qamrab oladigan mavzular',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 BSB-4 nima?',
          text: '<b>BSB-4</b> — II-chorak davomida o‘tilgan barcha mavzular (1–19-mavzular) bo‘yicha o‘tkaziladigan yakuniy nazorat ishi.',
        },
        {
          type: 'table',
          headers: ['Mavzu №', 'Mavzu nomi'],
          rows: [
            ['1–4', 'Belgili o‘zgaruvchilar (char), ASCII/Unicode, Satrlar (String metodlari)'],
            ['5–8', 'Funksiyalar, parametrlar, scope, Rekursiya'],
            ['11–14', 'Ma’lumotlar tuzilmasi: Stack, Queue, LinkedList'],
            ['15–17', 'Qidirish (chiziqli, ikkilik) va Saralash (Bubble, Insertion Sort)'],
            ['18–19', 'Algoritm samaradorligi (Big O) va aralash tuzilmalar'],
          ],
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: 'Namuna: char[] palindrom va ASCII kodlari',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String s = "aziza";
        char[] m = s.toCharArray();
        boolean pal = true;
        for (int i = 0; i < m.length / 2; i++) {
            if (m[i] != m[m.length - 1 - i]) { pal = false; break; }
        }
        System.out.println("Palindrom: " + pal);
        for (char c : m) {
            System.out.print(c + "(" + (int) c + ") ");
        }
    }
}`,
      output: `Palindrom: true
a(97) z(122) i(105) z(122) a(97) `,
      lineByLine: [
        '6-10-qatorlar: `char[]` massivida ikki chetdan tekshirish.',
        '12-13-qatorlar: Har bir harf o‘zining ASCII kodi bilan chop etiladi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'BSB-4 da e’tibor beriladigan nuqta',
      wrongCode: `// Binary Search da saralanmagan massiv berish`,
      rightCode: `Arrays.sort(m); // Avval saralab, keyin binarySearch chaqiring!`,
      explanation: 'Ikkilik qidiruv faqat saralangan massivda to‘g‘ri ishlaydi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'BSB-4', def: 'II-chorak 1–19-mavzular bo‘yicha yakuniy summativ baholash.' },
    ],
    reviewQuestions: [
      'char va int orasidagi bog‘lanishni tushuntira olasizmi?',
      'String nima uchun o‘zgarmas (immutable) hisoblanadi?',
      'Rekursiyaning ikkita majburiy qismini ayta olasizmi?',
      'Stack va Queue’ni bir-biridan qanday farqlaysiz?',
      'Big O yozuvi nima uchun kerak ekanligini tushuntira olasizmi?',
    ],
    homework: [
      '1–19-mavzular bo‘yicha shaxsiy «xato daftari»ni tuzing.',
      'Keyingi darsda muhokama qilish uchun eng qiyin 2–3 ta savolingizni ajratib qo‘ying.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'BSB-4 · 1-masala',
      title: 'char[] palindrom va ASCII kodlari',
      description: 'So‘z kiritiladi. `char[]` massividan foydalanib uning palindrom ekanligini (`Ha` / `Yo\'q`) va har bir harfini ASCII kodi bilan (`a:97`) chiqaring.',
      samples: [{ input: 'non', output: 'Ha\nn:110 o:111 n:110' }],
      hint: '`toCharArray()` qilib, `i` va `m.length - 1 - i` ni solishtiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] m = sc.next().toCharArray();
        boolean ok = true;
        for (int i = 0; i < m.length / 2; i++) {
            if (m[i] != m[m.length - 1 - i]) { ok = false; break; }
        }
        System.out.println(ok ? "Ha" : "Yo'q");
        for (char c : m) System.out.print(c + ":" + (int) c + " ");
    }
}`,
      solutionExplanation: 'Ikki ko‘rsatkichli tekshirish va `(int) c` casting.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 2,
      level: 'BSB-4 · 2-masala',
      title: 'Qavslar balansini Stack bilan tekshirish',
      description: 'Ifoda beriladi. `Stack<Character>` yordamida `(` va `)` qavslar to‘g‘ri juftlashgan bo‘lsa `"To\'g\'ri"`, aks holda `"Noto\'g\'ri"` chiqaring.',
      samples: [{ input: '((2+3)*4)', output: "To'g'ri" }],
      hint: '`(` da `push`, `)` da `!isEmpty()` bo‘lsa `pop`.',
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
      solutionExplanation: 'LIFO stek qavslar juftligini tekshiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'BSB-4 · 3-masala',
      title: 'Insertion Sort va Binary Search',
      description: '`n` ta son va `x` beriladi. Massivni Insertion Sort bilan saralab, `x` ning indeksini Binary Search bilan toping (topilmasa `-1`).',
      samples: [{ input: '5\n25 10 35 5 15\n25', output: '3' }],
      hint: 'Saralangach `[5, 10, 15, 25, 35]` hosil bo‘ladi.',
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
      solutionExplanation: 'Avval saralash, keyin logarifmik qidiruv.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`char c = \'a\'; System.out.println((char)(c + 1));` kodining natijasi nima?',
      options: [
        'Ekranga a harfi chiqadi',
        'Ekranga b harfi chiqadi',
        'Ekranga 98 soni chiqadi',
        'Kompilyatsiya xatosi beradi',
      ],
      correctIndex: 1,
      explanation: '\'a\' (97) + 1 = 98, (char) 98 esa \'b\' harfidir.',
    },
    {
      question: 'Satrlarni to‘g‘ri solishtirish uchun qaysi metod ishlatilishi kerak?',
      options: [
        'Ikki barobar (==) belgisi',
        'Satrning equals() metodi',
        'Satrning compare() metodi',
        'Satrning same() metodi',
      ],
      correctIndex: 1,
      explanation: 'equals() satrlarning mazmunini solishtiradi.',
    },
    {
      question: 'Rekursiv funksiyada bazaviy holat bo‘lmasa nima yuz beradi?',
      options: [
        'Dastur odatdagidan tezroq ishlaydi',
        'StackOverflowError xatosi yuzaga keladi',
        'Natija har doim nolga teng bo‘ladi',
        'Dastur avtomatik ravishda to‘xtaydi',
      ],
      correctIndex: 1,
      explanation: 'Call Stack xotirasi to‘lib StackOverflowError beradi.',
    },
    {
      question: '«Oxiri kirgan, birinchi chiqadi» (LIFO) tamoyili qaysi tuzilmaga tegishli?',
      options: [
        'Queue (navbat) tuzilmasiga',
        'Stack (stek) tuzilmasiga',
        'Oddiy massiv tuzilmasiga',
        'Big O yozuviga tegishli',
      ],
      correctIndex: 1,
      explanation: 'Stack LIFO tamoyilida ishlaydi.',
    },
    {
      question: 'Ikkilik qidiruv (Binary Search) ishlashi uchun massiv qanday bo‘lishi shart?',
      options: [
        'Faqat musbat sonlardan iborat',
        'Oldindan saralangan bo‘lishi',
        'Kamida 10 ta elementli',
        'Hech qanday shart yo‘q',
      ],
      correctIndex: 1,
      explanation: 'Binary Search faqat saralangan massivda ishlaydi.',
    },
    {
      question: 'Bubble Sort va Insertion Sort ning eng yomon holatdagi Big O murakkabligi qanday?',
      options: [
        'Chiziqli O(n) murakkablik',
        'Logarifmik O(log n) murakkablik',
        'Kvadratik O(n²) murakkablik',
        'Doimiy O(1) murakkablik',
      ],
      correctIndex: 2,
      explanation: 'Ichma-ich ikki sikl sababli O(n²).',
    },
    {
      question: 'LinkedList’ning ArrayList’dan asosiy afzalligi nimada?',
      options: [
        'Indeks orqali murojaat tezroq',
        'Boshiga/o‘rtasiga qo‘shish tezroq',
        'Xotirada kamroq joy egallaydi',
        'Ular orasida farq yo‘q',
      ],
      correctIndex: 1,
      explanation: 'LinkedList da faqat tugun havolalari o‘zgaradi.',
    },
    {
      question: 'Queue (navbat) tuzilmasi qaysi tamoyil asosida ishlaydi?',
      options: [
        'LIFO — oxiri kirgan birinchi chiqadi',
        'FIFO — birinchi kirgan birinchi chiqadi',
        'Tasodifiy tanlash tamoyili asosida',
        'Alifbo tartibi tamoyili asosida',
      ],
      correctIndex: 1,
      explanation: 'Queue — First In, First Out (FIFO).',
    },
    {
      question: 'LinkedList’ning oxirgi tuguni (Node) nimaga ishora qiladi?',
      options: [
        'Birinchi tugun manziliga ishora qiladi',
        'Bo‘sh qiymat (null) ga ishora qiladi',
        'Nol raqamiga (0) ishora qiladi',
        'O‘zining manziliga ishora qiladi',
      ],
      correctIndex: 1,
      explanation: 'Oxirgi tugundan keyin tugun yo‘q, shuning uchun next = null.',
    },
    {
      question: 'Massiv elementiga `m[5]` orqali murojaat qilishning Big O darajasi qanday?',
      options: [
        'Doimiy O(1) vaqt murakkabligi',
        'Chiziqli O(n) vaqt murakkabligi',
        'Logarifmik O(log n) murakkabligi',
        'Kvadratik O(n²) murakkabligi',
      ],
      correctIndex: 0,
      explanation: 'Indeks orqali murojaat 1 qadamda bajariladi.',
    },
    {
      question: 'Binary Search da `chap + (ong - chap) / 2` formulasi nima uchun afzal?',
      options: [
        'Kodni chiroyliroq ko‘rsatish uchun',
        'Katta sonlarda int toshishini (overflow) oldini olish uchun',
        'Massivni avtomatik saralash uchun',
        'Manfiy sonlarni o‘chirish uchun',
      ],
      correctIndex: 1,
      explanation: 'chap + ong qo‘shilganda Integer.MAX_VALUE dan oshib ketish xavfi bor.',
    },
    {
      question: 'Deyarli saralangan massivda qaysi saralash algoritmi juda tez ishlaydi?',
      options: [
        'Bubble Sort algoritmi juda tez',
        'Insertion Sort algoritmi juda tez',
        'Ikkalasi ham bir xil sekin',
        'Ikkalasi ham ishlamay qoladi',
      ],
      correctIndex: 1,
      explanation: 'Insertion Sort da elementlar deyarli siljitilmaydi.',
    },
    {
      question: '`for (int i = 0; i < n; i++)` bitta siklning Big O darajasi nima?',
      options: [
        'Doimiy O(1) murakkablik',
        'Chiziqli O(n) murakkablik',
        'Kvadratik O(n²) murakkablik',
        'Logarifmik O(log n) murakkablik',
      ],
      correctIndex: 1,
      explanation: 'Sikl n marta aylanadi -> O(n).',
    },
    {
      question: 'Bo‘sh Stack ustida `pop()` chaqirilsa qaysi xato yuzaga keladi?',
      options: [
        'StringIndexOutOfBoundsException chiqadi',
        'EmptyStackException xatosi chiqadi',
        'StackOverflowError xatosi chiqadi',
        'Hech qanday xato chiqmaydi',
      ],
      correctIndex: 1,
      explanation: 'Bo‘sh stekdan olish EmptyStackException beradi.',
    },
    {
      question: '`StringBuilder` nima uchun `String +=` dan ustun?',
      options: [
        'Faqat raqamlarni saqlay olgani uchun',
        'Har safar yangi obyekt yaratmasdan tez birlashtirgani uchun',
        'Avtomatik saralash qilgani uchun',
        'Ular orasida farq bo‘lmagani uchun',
      ],
      correctIndex: 1,
      explanation: 'StringBuilder o‘zgaruvchan (mutable) buferdan foydalanadi.',
    },
  ],
};

export default lesson20;
