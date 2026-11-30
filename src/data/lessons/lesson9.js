const lesson9 = {
  id: 9,
  module_index: 3,
  module_title: '3-modul: BSB-3 va Xatolar Tahlili',
  title: 'BSB-3 — II-chorak birinchi summativ baholash',
  duration: '45 daqiqa',
  type: 'Nazorat ishi (BSB-3)',
  isBsb: true,
  bsbTimerMinutes: 35,
  tools: 'IDE yoki o‘rnatilgan Java kompilyatori',
  labId: null,
  labTitle: null,
  goals: [
    'II bobning 1–8-mavzulari (char, String, funksiyalar, rekursiya) bo‘yicha bilim va ko‘nikmalarni yakuniy tekshirish;',
    'o‘rganilgan mavzularni umumlashtirish;',
    'nazorat ishiga psixologik va bilim jihatdan tayyor bo‘lish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, yo‘riqnoma', duration: '5 daq' },
    { label: 'BSB-3 nazorat ishini yozish', duration: '35 daq' },
    { label: 'Ishlarni yig‘ish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'II-chorak Birinchi Summativ Baholash (BSB-3)',
    story:
      'Tabriklaymiz! Siz II bobning birinchi yarmini — belgilar (`char`), satrlar (`String`), funksiyalar va rekursiya olamini muvaffaqiyatli bosib o‘tdingiz. Endi bilimlaringizni rasmiy **BSB-3** nazorat ishida sinab ko‘rish vaqti keldi.',
    whyNeeded:
      'BSB-3 da sizga **35 daqiqa** vaqt beriladi va **faqat 1 marta** topshirish huquqi mavjud (qayta topshirishga faqat o‘qituvchi ruxsat bera oladi). Shuning uchun taymerni boshlashdan oldin mavzularni bir bor takrorlab oling!',
  },
  theory: [
    {
      sn: '§1',
      title: 'BSB-3 haqida ma’lumot va qamrab olinadigan mavzular',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 BSB-3 nima?',
          text: '<b>BSB-3</b> — II-chorakning birinchi yarmi, ya’ni <b>belgi va satrlar, funksiyalar, rekursiya</b> bo‘limi (1–8-mavzular) bo‘yicha o‘tkaziladigan yakuniy nazorat ishi.',
        },
        {
          type: 'table',
          headers: ['Mavzu №', 'Qamrab olinadigan mavzu'],
          rows: [
            ['1–2', 'Belgili o‘zgaruvchilar, belgili massivlar, ASCII/Unicode'],
            ['3–4', 'Satrlar bilan ishlash (String metodlari, immutability)'],
            ['5–6', 'Funksiyalar, parametrlar, qiymat qaytarish'],
            ['7–8', 'Rekursiya, bazaviy holat, rekursiv chaqiruv'],
          ],
        },
      ],
    },
    {
      sn: '§2',
      title: 'Tayyorgarlik bo‘yicha tavsiyalar',
      blocks: [
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Nazorat ishidan oldin eslab oling',
          text: '• ASCII kod va `char`-`int` o‘zaro aylanishini mashq qiling (`\'A\'=65`, `\'a\'=97`, `\'0\'=48`).\n• `String` ning asosiy metodlarini (`length()`, `charAt()`, `substring()`, `equals()`) qayta ko‘rib chiqing.\n• Funksiya sintaksisi (qaytish turi, parametrlar, `return`) ni yodda tuting.\n• Rekursiv funksiyalarda har doim **bazaviy holat**ni birinchi tekshiring.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: 'Namuna: BSB-3 darajasidagi palindrom funksiyasi',
      code: `import java.util.*;

public class Main {
    static boolean palindromMi(String soz) {
        String k = soz.toLowerCase();
        int chap = 0, ong = k.length() - 1;
        while (chap < ong) {
            if (k.charAt(chap) != k.charAt(ong)) return false;
            chap++;
            ong--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("Aziza -> " + palindromMi("Aziza"));
        System.out.println("Kitob -> " + palindromMi("Kitob"));
    }
}`,
      output: `Aziza -> true
Kitob -> false`,
      lineByLine: [
        '4-qator: `boolean` qaytaruvchi funksiya.',
        '5-qator: Katta-kichik harflarni bir xil qilish uchun `toLowerCase()`.',
        '6-10-qatorlar: Ikki chetdan qarab harflar mosligini tekshiradi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'BSB-3 da eng ko‘p ball yo‘qotiladigan holat',
      wrongCode: `if (s1 == s2) ... // XATO: String ni == bilan solishtirish`,
      rightCode: `if (s1.equals(s2)) ... // TO'G'RI: equals() ishlatish`,
      explanation: 'Scanner bilan kiritilgan satrlar doim `equals()` bilan solishtirilishi shart.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'BSB-3', def: 'II-chorak 1–8-mavzular bo‘yicha birinchi summativ baholash.' },
    ],
    reviewQuestions: [
      'char va int orasidagi bog‘lanishni tushuntira olasizmi?',
      'String’ning immutability xususiyatini misol bilan izohlay olasizmi?',
      'Funksiya va rekursiya orasidagi bog‘liqlikni tushuntira olasizmi?',
    ],
    homework: [
      '1–8-mavzular bo‘yicha shaxsiy «xato daftari»ni tuzing.',
      'Keyingi darsda muhokama qilish uchun eng qiyin bo‘lgan 2–3 ta savolingizni ajratib qo‘ying.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'BSB-3 · 1-masala',
      title: 'Palindrom funksiyasi',
      description: 'Berilgan so‘zning palindrom ekanligini tekshiruvchi `boolean palindromMi(String soz)` funksiyasini yozing. Kiritilgan so‘z palindrom bo‘lsa `"Palindrom"`, aks holda `"Palindrom emas"` chiqaring.',
      samples: [
        { input: 'Kiyik', output: 'Palindrom' },
        { input: 'Maktab', output: 'Palindrom emas' },
      ],
      hint: 'So‘zni `toLowerCase()` qilib, `StringBuilder.reverse()` yoki `while` sikli bilan tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    static boolean palindromMi(String soz) {
        String s = soz.toLowerCase();
        return s.equals(new StringBuilder(s).reverse().toString());
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String soz = sc.next();
        System.out.println(palindromMi(soz) ? "Palindrom" : "Palindrom emas");
    }
}`,
      solutionExplanation: '`toLowerCase()` katta-kichik harflarni tenglashtiradi, `StringBuilder.reverse()` teskarisini hosil qiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    static boolean palindromMi(String soz) {\n        // Kodingizni yozing\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String soz = sc.next();\n        System.out.println(palindromMi(soz) ? "Palindrom" : "Palindrom emas");\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 2,
      level: 'BSB-3 · 2-masala',
      title: 'Matndagi harf va raqamlarni sanash',
      description: 'Kiritilgan satrda nechta harf va nechta raqam borligini `Character.isLetter()` va `Character.isDigit()` yordamida hisoblang.',
      samples: [{ input: 'Java2025!', output: 'Harflar: 4\nRaqamlar: 4' }],
      hint: '`toCharArray()` qilib, har bir belgi uchun `Character.isLetter(c)` va `Character.isDigit(c)` ni tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        int harf = 0, raqam = 0;
        for (char c : s.toCharArray()) {
            if (Character.isLetter(c)) harf++;
            else if (Character.isDigit(c)) raqam++;
        }
        System.out.println("Harflar: " + harf);
        System.out.println("Raqamlar: " + raqam);
    }
}`,
      solutionExplanation: 'Har bir belgi `Character` metodlari yordamida tahlil qilinadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'BSB-3 · 3-masala',
      title: 'Rekursiv raqamlar yig‘indisi',
      description: 'Musbat butun son `n` beriladi. Rekursiv funksiya yordamida uning barcha raqamlari yig‘indisini hisoblab chiqaring.',
      samples: [{ input: '985', output: '22' }],
      hint: '`if (n == 0) return 0; return (n % 10) + yigindi(n / 10);`',
      solutionCode: `import java.util.*;

public class Main {
    static int yigindi(int n) {
        if (n == 0) return 0;
        return (n % 10) + yigindi(n / 10);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(yigindi(sc.nextInt()));
    }
}`,
      solutionExplanation: 'Har rekursiv qadamda `n % 10` qo‘shiladi va `n / 10` keyingi chaqiruvga beriladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`char` va `int` orasidagi bog‘lanish haqida qaysi javob to‘g‘ri?',
      options: [
        'Ular Java dasturlash tilida umuman bog‘liq emas',
        'Har bir belgi jadvalda o‘ziga xos raqamli kodga ega',
        'char turi faqatgina kichik lotin harflarini saqlaydi',
        'int turini hech qachon char turiga o‘girib bo‘lmaydi',
      ],
      correctIndex: 1,
      explanation: 'ASCII va Unicode jadvallarida har bir belgi aniq raqamli kodga ega.',
    },
    {
      question: 'String obyektlari xususiyati haqida qaysi fikr to‘g‘ri?',
      options: [
        'Ular xotirada istalgan payt o‘zgaruvchan (mutable)',
        'Ular yaratilgach tarkibi o‘zgarmas (immutable)',
        'Ular faqatgina raqamli belgilarni saqlay oladi',
        'Ularni equals metodi orqali solishtirib bo‘lmaydi',
      ],
      correctIndex: 1,
      explanation: 'String obyektlari o‘zgarmas (immutable) hisoblanadi.',
    },
    {
      question: 'Ikki satrning mazmunini to‘g‘ri solishtirish uchun qaysi usul ishlatiladi?',
      options: [
        'Ikki barobar belgisi (==) operatori orqali',
        'Obyektning equals() metodi yordamida',
        'Faqatgina compare() funksiyasi orqali',
        'Maxsus same() buyrug‘i yordamida',
      ],
      correctIndex: 1,
      explanation: 'equals() satrlarning ichki harflarini, == esa xotira manzillarini solishtiradi.',
    },
    {
      question: 'Funksiya parametri va argument orasidagi asosiy farq nimada?',
      options: [
        'Ularning orasida hech qanday farq mavjud emas',
        'Parametr e’londa yoziladi, argument chaqiruvda beriladi',
        'Argument e’londa yoziladi, parametr chaqiruvda beriladi',
        'Ikkalasi ham funksiyaning qaytish turini bildiradi',
      ],
      correctIndex: 1,
      explanation: 'Parametr — funksiya sarlavhasidagi o‘zgaruvchi, argument — chaqiruvda uzatilgan qiymat.',
    },
    {
      question: 'Rekursiv funksiyada bazaviy holat (to‘xtash sharti) bo‘lmasa nima bo‘ladi?',
      options: [
        'Hech qanday muammo yuzaga kelmaydi',
        'Dastur odatdagidan ancha tezroq ishlaydi',
        'Xotira to‘lib StackOverflowError xatosi chiqadi',
        'Kompilyator darhol sintaksis xatosi ko‘rsatadi',
      ],
      correctIndex: 2,
      explanation: 'Cheksiz rekursiya Call Stack xotirasini to‘ldirib StackOverflowError beradi.',
    },
    {
      question: '`static int f(int n){ if(n==1) return 1; return n*f(n-1); }` kodida `f(4)` natijasi nima?',
      options: [
        'Natija 4 ga teng bo‘ladi',
        'Natija 10 ga teng bo‘ladi',
        'Natija 24 ga teng bo‘ladi',
        'Natija 120 ga teng bo‘ladi',
      ],
      correctIndex: 2,
      explanation: '4 * 3 * 2 * 1 = 24.',
    },
    {
      question: '`"Informatika".substring(0, 4)` chaqiruvi qaysi satrni qaytaradi?',
      options: [
        '"Info" satrini qaytaradi',
        '"Infor" satrini qaytaradi',
        '"nfor" satrini qaytaradi',
        '"orma" satrini qaytaradi',
      ],
      correctIndex: 0,
      explanation: '0, 1, 2, 3-indekslardagi belgilar olinadi: "Info".',
    },
    {
      question: 'ASCII jadvalida `\'A\'` harfining kodi 65 bo‘lsa, `\'D\'` harfining kodi necha?',
      options: [
        'Kod 67 ga teng bo‘ladi',
        'Kod 68 ga teng bo‘ladi',
        'Kod 69 ga teng bo‘ladi',
        'Kod 99 ga teng bo‘ladi',
      ],
      correctIndex: 1,
      explanation: 'A=65, B=66, C=67, D=68.',
    },
    {
      question: '`\'9\' - \'0\'` arifmetik ifodasining natijasi nimaga teng?',
      options: [
        'Natija 48 soniga teng',
        'Natija 57 soniga teng',
        'Natija 9 soniga teng',
        'Kompilyatsiya xatosi beradi',
      ],
      correctIndex: 2,
      explanation: '57 - 48 = 9.',
    },
    {
      question: 'Katta matnlarni sikl ichida birlashtirish uchun qaysi sinf eng samarali?',
      options: [
        'Oddiy String sinfi eng tez',
        'StringBuilder sinfi eng samarali',
        'Character sinfi eng qulay',
        'Scanner sinfi ishlatiladi',
      ],
      correctIndex: 1,
      explanation: 'StringBuilder har safar yangi obyekt yaratmasdan tez birlashtiradi.',
    },
    {
      question: 'Method Overloading nimani anglatadi?',
      options: [
        'Bir funksiya ichida sikl yozishni',
        'Bir xil nomli, har xil parametrli funksiyalarni',
        'Funksiyani boshqa faylga ko‘chirishni',
        'Funksiyada return so‘zini o‘chirishni',
      ],
      correctIndex: 1,
      explanation: 'Bir xil nom, lekin har xil parametrlar ro‘yxati Method Overloading deyiladi.',
    },
    {
      question: 'Java’da oddiy `int` o‘zgaruvchi funksiyaga uzatilganda nima sodir bo‘ladi?',
      options: [
        'Asl o‘zgaruvchi manzili uzatiladi',
        'Qiymatining nusxasi (pass-by-value) uzatiladi',
        'O‘zgaruvchi xotiradan o‘chiriladi',
        'Global o‘zgaruvchiga aylanadi',
      ],
      correctIndex: 1,
      explanation: 'Java’da argumentlar qiymat nusxasi orqali uzatiladi.',
    },
    {
      question: 'Evklid algoritmida `ekub(24, 16)` ning keyingi rekursiv chaqiruvi qanday?',
      options: [
        'ekub(24, 8) chaqiriladi',
        'ekub(16, 8) chaqiriladi',
        'ekub(8, 16) chaqiriladi',
        'ekub(16, 0) chaqiriladi',
      ],
      correctIndex: 1,
      explanation: 'ekub(b, a % b) -> ekub(16, 24 % 16) = ekub(16, 8).',
    },
    {
      question: 'Hanoy minoralarida 3 ta disk uchun minimal necha qadam kerak?',
      options: [
        'Minimal 5 ta qadam kerak',
        'Minimal 6 ta qadam kerak',
        'Minimal 7 ta qadam kerak',
        'Minimal 8 ta qadam kerak',
      ],
      correctIndex: 2,
      explanation: '2^3 - 1 = 7 ta qadam.',
    },
    {
      question: '`"  salom  ".trim().length()` ifodasi nimani qaytaradi?',
      options: [
        'Qiymat 9 ga teng bo‘ladi',
        'Qiymat 7 ga teng bo‘ladi',
        'Qiymat 5 ga teng bo‘ladi',
        'Qiymat 4 ga teng bo‘ladi',
      ],
      correctIndex: 2,
      explanation: 'trim() chetdagi bo‘sh joylarni olib tashlaydi, "salom" uzunligi 5.',
    },
  ],
};

export default lesson9;
