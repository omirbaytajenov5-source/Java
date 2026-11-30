const lesson10 = {
  id: 10,
  module_index: 3,
  module_title: '3-modul: BSB-3 va Xatolar Tahlili',
  title: 'Xatolar ustida ishlash',
  duration: '45 daqiqa',
  type: 'Amaliy (tahlil)',
  tools: 'Kompyuter, IDE',
  labId: null,
  labTitle: null,
  goals: [
    'char, String, funksiya va rekursiyaga oid tipik xatolarni tahlil qilish;',
    'Sintaksis, Kompilyatsiya va Runtime xatolarni bir-biridan farqlash;',
    'BSB-3 nazorat ishida uchragan xatolarni muhokama qilish;',
    'StringIndexOutOfBoundsException va rekursiya xatolarini tuzatish ko‘nikmasini rivojlantirish.',
  ],
  timeDistribution: [
    { label: 'BSB-3 natijalarini muhokama qilish', duration: '8 daq' },
    { label: 'String va funksiyaga oid xatolar', duration: '17 daq' },
    { label: 'Xatolarni topish mashqi', duration: '15 daq' },
    { label: 'Yakun, tavsiyalar', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Detektiv bo‘lib kod ichidan "jinoyatchi" xatolarni topish',
    story:
      'Dasturlashda hatto 10 yillik tajribaga ega mutaxassislar ham xato qiladi. Muhimi — xatodan qo‘rqmaslik, balki qizil rangda chiqqan xabar (Stack Trace) ni o‘qiy olish! Kompyuter sizga "xato qilding" deb urishmaydi, aksincha qaysi qatorda nima yetishmayotganini aniq aytib beradi.',
    whyNeeded:
      'Xatolar 3 turga bo‘linadi: 1) **Sintaksis/Kompilyatsiya xatolari** (dastur ishga tushmasdan oldin tutib olinadi, masalan `;` unutish yoki `return` yo‘qligi); 2) **Runtime xatolari** (dastur ishlayotganda portlaydi, masalan `StringIndexOutOfBoundsException` yoki `StackOverflowError`); 3) **Mantiqiy xatolar** (dastur ishlaydi, lekin noto‘g‘ri natija chiqaradi, masalan `==` bilan String solishtirish).',
  },
  theory: [
    {
      sn: '§1',
      title: '1-xato: String’ni == bilan solishtirish & 2-xato: Natijani saqlamaslik',
      blocks: [
        {
          type: 'p',
          text: 'Agar `String a = new String("salom");` va `String b = "salom";` bo‘lsa, `a == b` mantiqiy xato berib `false` chiqaradi! To‘g‘risi: `a.equals(b)`. Shuningdek, `soz.toUpperCase();` chaqiruvining natijasini `soz = soz.toUpperCase();` deb saqlab qolmaslik ham eng ko‘p uchraydigan mantiqiy xatodir.',
        },
      ],
    },
    {
      sn: '§2',
      title: '3-xato: substring() chegaralarini adashtirish & 4-xato: return yo‘qligi',
      blocks: [
        {
          type: 'p',
          text: '`String soz = "Dasturlash";` (uzunligi 10) da `soz.substring(5, 15)` chaqirilsa, 15-indeks mavjud emasligi uchun **Runtime xato** — `StringIndexOutOfBoundsException` chiqadi. To‘g‘risi: `soz.substring(5, soz.length())`.',
        },
        {
          type: 'p',
          text: 'Agar funksiya `int` yoki `boolean` qaytarsa, lekin `return` faqat `if` ichida yozilib, `else` yo‘li bo‘sh qolsa — **Kompilyatsiya xatosi** ("missing return statement") chiqadi. Barcha yo‘llarda `return` bo‘lishi shart!',
        },
      ],
    },
    {
      sn: '§3',
      title: '5- va 6-xatolar: Rekursiyada bazaviy holat va kamaytirmaslik',
      blocks: [
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ Diqqat: Rekursiya tuzoqlari',
          text: '1) Bazaviy holatni unutish → `StackOverflowError`.\n2) Rekursiv chaqiruvda masalani kichraytirmaslik (`notogri(n)` o‘rniga `togri(n - 1)` yozmaslik) → cheksiz rekursiya va yana `StackOverflowError`!',
        },
      ],
    },
    {
      sn: '§4',
      title: '7-xato: Lokal o‘zgaruvchini boshqa funksiyada ishlatish (Scope)',
      blocks: [
        {
          type: 'p',
          text: 'Bir funksiya ichida e’lon qilingan `int x = 5;` o‘zgaruvchisi boshqa funksiya ichida ko‘rinmaydi (`cannot find symbol` kompilyatsiya xatosi). Uni parametr orqali uzatish kerak.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. String == va toUpperCase() xatolarini tuzatish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String a = new String("salom");
        String b = "salom";

        // TO'G'RI: equals() ishlatish
        if (a.equals(b)) {
            System.out.println("Satrlar teng!");
        }

        // TO'G'RI: natijani saqlab olish
        b = b.toUpperCase();
        System.out.println("Katta: " + b);
    }
}`,
      output: `Satrlar teng!
Katta: SALOM`,
      lineByLine: [
        '9-qator: `equals()` mazmunni solishtirgani uchun `true` qaytaradi.',
        '14-qator: `toUpperCase()` qaytargan yangi satr `b` ga qayta yozildi.',
      ],
    },
    {
      title: '2-misol. Barcha yo‘llarda return va substring chegarasi',
      code: `import java.util.*;

public class Main {
    static int tekshir(int son) {
        if (son > 0) {
            return 1;
        }
        return 0; // son <= 0 bo'lganda ham return bor!
    }

    public static void main(String[] args) {
        String soz = "Dasturlash";
        System.out.println("Tekshir(-5): " + tekshir(-5));
        System.out.println("Qism: " + soz.substring(5, soz.length()));
    }
}`,
      output: `Tekshir(-5): 0
Qism: rlash`,
      lineByLine: [
        '8-qator: `if` bajarilmasa ham funksiya `0` qaytaradi — kompilyator xato bermaydi.',
        '14-qator: `soz.length()` dan oshmagani uchun `StringIndexOutOfBoundsException` chiqmaydi.',
      ],
    },
    {
      title: '3-misol. Rekursiyada bazaviy holat va n-1 qadami',
      code: `import java.util.*;

public class Main {
    static int yigindi(int n) {
        if (n <= 0) return 0; // bazaviy holat
        return n + yigindi(n - 1); // n kamaymoqda!
    }

    public static void main(String[] args) {
        System.out.println("1..5 yig'indi: " + yigindi(5));
    }
}`,
      output: `1..5 yig'indi: 15`,
      lineByLine: [
        '5-qator: `n <= 0` bo‘lsa rekursiya to‘xtaydi.',
        '6-qator: `n - 1` har safar bazaviy holatga yaqinlashtiradi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'Xato 1: substring(a, b) da b ni uzunlikdan katta olish',
      wrongCode: `String s = "Test";\nSystem.out.println(s.substring(1, 10)); // Runtime xato!`,
      rightCode: `String s = "Test";\nSystem.out.println(s.substring(1, Math.min(10, s.length())));`,
      explanation: 'Ikkinchi indeks hech qachon `s.length()` dan katta bo‘lmasligi kerak.',
    },
    {
      title: 'Xato 2: Barcha shoxlarda return yozmaslik',
      wrongCode: `static boolean katta(int x) {\n    if (x > 5) return true;\n} // Kompilyatsiya xatosi!`,
      rightCode: `static boolean katta(int x) {\n    if (x > 5) return true;\n    return false;\n}`,
      explanation: '`x <= 5` bo‘lgan holat uchun ham qaytish qiymati ko‘rsatilishi shart.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'StringIndexOutOfBoundsException', def: 'substring() yoki charAt() da mavjud bo‘lmagan indeksga murojaat qilinganda yuzaga keladigan xatolik.' },
      { term: '«Barcha yo‘llar uchun return»', def: 'Funksiyaning har bir mumkin bo‘lgan holatida qiymat qaytarishi shartligi.' },
    ],
    reviewQuestions: [
      'String’larni solishtirishda nima uchun == emas, equals() ishlatiladi?',
      'Funksiyaning barcha yo‘llarida return bo‘lishi nima uchun muhim?',
      'Rekursiv funksiyada eng ko‘p uchraydigan ikkita xato qanday?',
    ],
    homework: [
      'BSB-3 ishingizda yo‘l qo‘ygan xatolarni qayta ko‘rib chiqing va ularni ushbu darsda o‘rgangan xatolik turlari bilan solishtiring.',
      '3 ta o‘zingiz «ataylab xato» yozilgan Java kod namunasini tuzing va ularning to‘g‘ri variantini yozing.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Xatoni tuzat: String taqqoslash',
      description: 'Quyidagi xato kodni tuzating: `s1` va `s2` satrlari teng bo‘lsa `"Bir xil"`, aks holda `"Har xil"` chiqaring.\nXato kod: `if (s1 == s2)` ishlatilgan.',
      samples: [{ input: 'test\ntest', output: 'Bir xil' }],
      hint: '`==` o‘rniga `s1.equals(s2)` yozing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.nextLine();
        String s2 = new String(sc.nextLine());
        if (s1.equals(s2)) {
            System.out.println("Bir xil");
        } else {
            System.out.println("Har xil");
        }
    }
}`,
      solutionExplanation: '`equals()` mazmunni solishtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s1 = sc.nextLine();\n        String s2 = new String(sc.nextLine());\n        if (s1 == s2) {\n            System.out.println("Bir xil");\n        } else {\n            System.out.println("Har xil");\n        }\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Xatoni tuzat: Rekursiyada bazaviy holat',
      description: 'Quyidagi rekursiv funksiya `StackOverflowError` bermoqda: `static int son(int n) { return n + son(n - 1); }`. Uni 1 dan `n` gacha yig‘indini to‘g‘ri hisoblaydigan qilib tuzating.',
      samples: [{ input: '5', output: '15' }],
      hint: '`if (n <= 0) return 0;` bazaviy holatini qo‘shing.',
      solutionCode: `import java.util.*;

public class Main {
    static int son(int n) {
        if (n <= 0) return 0;
        return n + son(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(son(sc.nextInt()));
    }
}`,
      solutionExplanation: 'Bazaviy holat rekursiyani 0 da to‘xtatadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    static int son(int n) {\n        return n + son(n - 1);\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(son(sc.nextInt()));\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Xatoni tuzat: Barcha yo‘llarda return',
      description: '`tekshir(int x)` funksiyasi `x > 5` bo‘lsa `true`, aks holda `false` qaytarishi kerak, lekin hozir kompilyatsiya xatosi bermoqda. Tuzating.',
      samples: [{ input: '3', output: 'false' }],
      hint: '`if` dan keyin `return false;` qo‘shing.',
      solutionCode: `import java.util.*;

public class Main {
    static boolean tekshir(int x) {
        if (x > 5) {
            return true;
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(tekshir(sc.nextInt()));
    }
}`,
      solutionExplanation: 'Barcha shoxlar qiymat qaytargani uchun kompilyatsiya muvaffaqiyatli o‘tadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    static boolean tekshir(int x) {\n        if (x > 5) {\n            return true;\n        }\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(tekshir(sc.nextInt()));\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Xavfsiz substring funksiyasi',
      description: 'Satr `s` va ikkita indeks `a`, `b` beriladi. Agar `b > s.length()` bo‘lsa ham `StringIndexOutOfBoundsException` bermasdan, satr oxirigacha kesib beradigan `xavfsizKesish(s, a, b)` funksiyasini yozing.',
      samples: [{ input: 'Salom\n2 100', output: 'lom' }],
      hint: '`b = Math.min(b, s.length()); a = Math.max(0, a);`',
      solutionCode: `import java.util.*;

public class Main {
    static String xavfsizKesish(String s, int a, int b) {
        a = Math.max(0, Math.min(a, s.length()));
        b = Math.max(a, Math.min(b, s.length()));
        return s.substring(a, b);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        int a = sc.nextInt(), b = sc.nextInt();
        System.out.println(xavfsizKesish(s, a, b));
    }
}`,
      solutionExplanation: 'Indekslar satr chegarasiga moslab tekislanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: '3 ta xatoli dasturni to‘liq tuzatish',
      description: 'Kiritilgan so‘zni katta harfga o‘tkazib, oxirgi 2 ta harfini chiqaruvchi dasturda 3 ta xato bor (natijani saqlamaslik, `==` bilan solishtirish, indeks xatosi). To‘g‘ri kodni yozing: agar so‘z `"salom"` ga teng bo‘lsa `"OM"`, aks holda uzunligi >= 2 bo‘lsa oxirgi 2 harfini katta qilib chiqaring.',
      samples: [{ input: 'salom', output: 'OM' }],
      hint: '`s = s.toUpperCase();`, `s.substring(s.length() - 2)`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim().toUpperCase();
        if (s.length() >= 2) {
            System.out.println(s.substring(s.length() - 2));
        } else {
            System.out.println(s);
        }
    }
}`,
      solutionExplanation: 'String natijasi saqlandi va indeks uzunlik bilan tekshirildi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Nuqtali vergul (;) unutib qoldirilsa, bu qaysi turdagi xato hisoblanadi?',
      options: ['Runtime xato', 'Sintaksis / Kompilyatsiya xatosi', 'Mantiqiy xato', 'Xato emas'],
      correctIndex: 1,
      explanation: 'Sintaksis xatolari dastur ishga tushishidan oldin kompilyator tomonidan aniqlanadi.',
    },
    {
      question: '`"Salom".substring(2, 20)` qanday xato keltirib chiqaradi?',
      options: ['NullPointerException', 'StringIndexOutOfBoundsException', 'StackOverflowError', 'Sintaksis xatosi'],
      correctIndex: 1,
      explanation: '20-indeks satr uzunligidan katta bo‘lgani uchun StringIndexOutOfBoundsException chiqadi.',
    },
    {
      question: 'Quyidagilardan qaysi biri Mantiqiy xatoga misol?',
      options: [
        'Qavs yopilmagan',
        'String’larni == bilan solishtirish',
        'int o‘rniga boolean qaytarish',
        'Massivning 100-indeksiga murojaat',
      ],
      correctIndex: 1,
      explanation: 'Kod kompilyatsiya bo‘ladi va ishlaydi, lekin kutilgan natijani bermaydi.',
    },
    {
      question: 'Bir funksiya ichidagi o‘zgaruvchini boshqa funksiyada chaqirsak nima bo‘ladi?',
      options: ['0 chiqadi', 'Kompilyatsiya xatosi (Scope tashqarisi)', 'Avtomatik ko‘chiriladi', 'Runtime xato'],
      correctIndex: 1,
      explanation: 'Lokal o‘zgaruvchi faqat o‘z funksiyasi ichida ko‘rinadi.',
    },
    {
      question: 'Rekursiv funksiya `f(n)` ichida `f(n)` chaqirilsa (`n-1` o‘rniga) nima bo‘ladi?',
      options: ['Tez ishlaydi', 'StackOverflowError', '0 qaytaradi', 'Kompilyatsiya xatosi'],
      correctIndex: 1,
      explanation: 'Parametr bazaviy holatga yaqinlashmagani uchun cheksiz rekursiya yuz beradi.',
    },
  ],
};

export default lesson10;
