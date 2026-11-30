const lesson4 = {
  id: 4,
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Amaliy mashg‘ulot: satrlar bilan ishlash',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'string-lab',
  labTitle: '2-laboratoriya: String Metodlari Sinovxonasi',
  goals: [
    'String metodlari bo‘yicha bilimlarni amaliyotda mustahkamlash;',
    'satrlarni tahlil qilish (palindrom, so‘zlarni sanash, eng uzun so‘z) masalalarini yechish;',
    'StringBuilder tushunchasini amalda qo‘llash.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Matn muharriri va Anagramma o‘yini',
    story:
      'Microsoft Word’da insho yozganingizda pastki burchakda "So‘zlar soni: 245" deb avtomatik hisoblab turishini ko‘rgansiz. Yoki "tola" va "lota" so‘zlari bir xil harflardan tuzilgan bo‘lib, faqat o‘rni almashgan! Bugun biz `split()`, `equalsIgnoreCase()`, `StringBuilder` yordamida matnlarni professional darajada tahlil qilishni mashq qilamiz.',
    whyNeeded:
      'Satrlar bilan ishlash dasturlash olimpiadalarida ham, real veb-saytlar yaratishda ham (foydalanuvchi ismini chiroyli formatlash, so‘zlarni sanash, palindrom va anagrammalarni topish) eng ko‘p uchraydigan vazifadir.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Palindrom tekshirish va String += muammosi',
      blocks: [
        {
          type: 'p',
          text: 'Satrni teskarisiga aylantirish uchun siklni oxiridan (`soz.length() - 1`) boshiga (`0`) qarab yurgizish mumkin. Lekin ehtiyot bo‘ling:',
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ String += samarali emas!',
          text: '`teskari += soz.charAt(i)` har safar <b>yangi</b> String obyekti yaratadi (chunki String o‘zgarmas). Katta hajmdagi matnlar bilan ko‘p marta birlashtirish uchun Java’ning `StringBuilder` sinfi ancha samaraliroq (`sb.append(...)`).',
        },
      ],
    },
    {
      sn: '§2',
      title: 'equalsIgnoreCase() va split() bilan ishlash',
      blocks: [
        {
          type: 'box',
          variant: 'tip',
          title: '💡 equalsIgnoreCase()',
          text: 'Bu metod `equals()` ga o‘xshaydi, lekin katta-kichik harflarni farqlamaydi. Masalan, `"Java".equalsIgnoreCase("java")` → `true`.',
        },
        {
          type: 'p',
          text: '`gap.trim().split("\\\\s+")` — bir yoki bir nechta ketma-ket bo‘sh joylar bo‘lsa ham gapni toza so‘zlar massiviga (`String[]`) ajratib beradi.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Scanner va StringBuilder bilan Palindrom tekshirish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String soz = "Aziza".toLowerCase();
        StringBuilder sb = new StringBuilder(soz);
        String teskari = sb.reverse().toString();

        if (soz.equals(teskari)) {
            System.out.println("Bu palindrom!");
        } else {
            System.out.println("Bu palindrom emas.");
        }
    }
}`,
      output: `Bu palindrom!`,
      lineByLine: [
        '5-qator: Katta-kichik harflar xalaqit bermasligi uchun `toLowerCase()` qo‘llandi.',
        '6-7-qatorlar: `StringBuilder` orqali satr bir zumda teskari qilindi.',
        '9-qator: `equals()` orqali asl satr va teskari satr solishtirildi.',
      ],
    },
    {
      title: '2-misol. equals vs equalsIgnoreCase',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "java";
        System.out.println("equals: " + a.equals(b));
        System.out.println("equalsIgnoreCase: " + a.equalsIgnoreCase(b));
    }
}`,
      output: `equals: false
equalsIgnoreCase: true`,
      lineByLine: [
        '7-qator: `\'J\'` va `\'j\'` har xil kodga ega bo‘lgani uchun `equals` `false` qaytaradi.',
        '8-qator: `equalsIgnoreCase` harf registriga qaramaydi va `true` qaytaradi.',
      ],
    },
    {
      title: '3-misol. Gapdagi so‘zlar soni va eng uzun so‘zni topish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String gap = "Men Java dasturlash tilini yaxshi ko'raman";
        String[] sozlar = gap.trim().split("\\\\s+");
        System.out.println("So'zlar soni: " + sozlar.length);

        String engUzun = "";
        for (String s : sozlar) {
            if (s.length() > engUzun.length()) {
                engUzun = s;
            }
        }
        System.out.println("Eng uzun so'z: " + engUzun);
    }
}`,
      output: `So'zlar soni: 6
Eng uzun so'z: dasturlash`,
      lineByLine: [
        '6-qator: `split("\\\\s+")` gapni bo‘sh joylar bo‘yicha `String[]` massiviga bo‘ldi.',
        '7-qator: Massiv uzunligi so‘zlar sonini beradi.',
        '10-14-qatorlar: Har bir so‘z uzunligi solishtirilib, eng uzuni topildi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Bo‘sh gapda split(" ") ishlatish',
      wrongCode: `String gap = "";\nSystem.out.println(gap.split(" ").length); // 1 chiqarib qo'yadi!`,
      rightCode: `String gap = s.trim();\nint son = gap.isEmpty() ? 0 : gap.split("\\\\s+").length;`,
      explanation: 'Bo‘sh satrga `split` chaqirilsa, 1 ta bo‘sh elementli massiv qaytaradi. Shuning uchun `isEmpty()` ni tekshirish kerak.',
    },
    {
      title: '2. StringBuilder va String ni == yoki equals bilan solishtirish',
      wrongCode: `StringBuilder sb = new StringBuilder("test");\nSystem.out.println("test".equals(sb)); // FALSE!`,
      rightCode: `System.out.println("test".equals(sb.toString())); // TRUE!`,
      explanation: '`StringBuilder` `String` turiga kirmaydi, solishtirishdan oldin `.toString()` chaqiring.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'StringBuilder', def: 'Katta hajmdagi satrlarni tez va xotirani tejamkor birlashtirish sinfi.' },
      { term: 'equalsIgnoreCase()', def: 'Katta-kichik harflarni farqlamasdan satrlarni solishtiruvchi metod.' },
      { term: 'split()', def: 'Satrni belgilangan ajratuvchi bo‘yicha massivga bo‘luvchi metod.' },
    ],
    reviewQuestions: [
      'Palindromni aniqlash algoritmi qanday ishlaydi?',
      'Nima uchun katta hajmdagi matn birlashtirishda StringBuilder tavsiya etiladi?',
    ],
    homework: [
      'Berilgan gapdagi eng uzun so‘zni topuvchi dastur tuzing (split() va length() yordamida).',
      'Foydalanuvchi kiritgan matndagi raqamlar sonini (0-9) hisoblovchi dastur tuzing.',
      'Ketma-ket takrorlangan harflarni ("aaabbc" -> "abc") olib tashlash g‘oyasini kodda yozing.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Gapdagi so‘zlar soni',
      description: 'Scanner orqali kiritilgan gapdagi so‘zlar sonini `split()` yordamida hisoblang.',
      samples: [{ input: 'Men maktabga bordim', output: '3' }],
      hint: '`String s = sc.nextLine().trim();` agar bo‘sh bo‘lmasa `s.split("\\\\s+").length` chiqaring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        System.out.println(s.isEmpty() ? 0 : s.split("\\\\s+").length);
    }
}`,
      solutionExplanation: '`trim()` chetdagi bo‘sh joylarni tozalaydi, `\\\\s+` esa ketma-ket bo‘sh joylardan ham to‘g‘ri ajratadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Ismni chiroyli formatlash',
      description: 'Kiritilgan ismning faqat birinchi harfini katta, qolgan barcha harflarini kichik qilib chiqaring (`"aLI"` → `"Ali"`).',
      samples: [{ input: 'mADINA', output: 'Madina' }],
      hint: '`s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase()`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        String natija = s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
        System.out.println(natija);
    }
}`,
      solutionExplanation: 'Birinchi belgi katta, 1-indeksdan oxirigacha bo‘lgan qism kichik harfga o‘tkaziladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Gapdagi eng uzun so‘z',
      description: 'Berilgan gapdagi eng uzun so‘zni topib chiqaring.',
      samples: [{ input: 'Bugun havo juda ajoyib', output: 'ajoyib' }],
      hint: '`split("\\\\s+")` qilib, har bir element uzunligini `engUzun.length()` bilan solishtiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] words = sc.nextLine().trim().split("\\\\s+");
        String best = "";
        for (String w : words) {
            if (w.length() > best.length()) best = w;
        }
        System.out.println(best);
    }
}`,
      solutionExplanation: 'Har safar uzunroq so‘z uchrasa `best` yangilanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Ikki so‘z anagrammami?',
      description: 'Ikki so‘z beriladi (masalan, `"tola"` va `"lota"`). Agar ular bir xil harflardan tuzilgan bo‘lsa `"Ha"`, aks holda `"Yo\'q"` chiqaring.',
      samples: [
        { input: 'tola\nlota', output: 'Ha' },
        { input: 'salom\nkalom', output: "Yo'q" },
      ],
      hint: 'Ikkala so‘zni `toCharArray()` qilib, `Arrays.sort()` bilan saralang va `Arrays.equals(a, b)` bilan solishtiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] a = sc.next().toLowerCase().toCharArray();
        char[] b = sc.next().toLowerCase().toCharArray();
        Arrays.sort(a);
        Arrays.sort(b);
        System.out.println(Arrays.equals(a, b) ? "Ha" : "Yo'q");
    }
}`,
      solutionExplanation: 'Anagramma so‘zlar saralanganda harflari ketma-ketligi bir xil bo‘lib qoladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Ketma-ket takrorlangan harflarni siqish',
      description: 'Berilgan satrda yonma-yon takrorlangan bir xil harflarni bittaga keltiring (`"aaabbc"` → `"abc"`).',
      samples: [{ input: 'aaabbcca', output: 'abca' }],
      hint: '`StringBuilder` ochib, birinchi harfni qo‘shing, keyin `i = 1` dan boshlab `s.charAt(i) != s.charAt(i - 1)` bo‘lsa qo‘shing.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        if (s.isEmpty()) return;
        StringBuilder sb = new StringBuilder();
        sb.append(s.charAt(0));
        for (int i = 1; i < s.length(); i++) {
            if (s.charAt(i) != s.charAt(i - 1)) {
                sb.append(s.charAt(i));
            }
        }
        System.out.println(sb.toString());
    }
}`,
      solutionExplanation: 'Har bir belgini o‘zidan oldingi belgi bilan solishtiramiz, faqat farqli bo‘lsa `StringBuilder` ga qo‘shamiz.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`"Java".equalsIgnoreCase("JAVA")` natijasi nima?',
      options: ['false', 'true', 'Xato', 'null'],
      correctIndex: 1,
      explanation: 'equalsIgnoreCase katta-kichik harflarni farqlamaydi.',
    },
    {
      question: 'Sikl ichida ko‘p marta matn qo‘shishda qaysi sinf eng samarali?',
      options: ['String', 'Scanner', 'StringBuilder', 'Character'],
      correctIndex: 2,
      explanation: 'StringBuilder o‘zgaruvchan bo‘lib, har safar yangi obyekt yaratmaydi.',
    },
    {
      question: '`"bir ikki uch".split(" ").length` nechaga teng?',
      options: ['12', '3', '2', '4'],
      correctIndex: 1,
      explanation: 'Gap 3 ta so‘zdan iborat massivga bo‘linadi.',
    },
    {
      question: 'StringBuilder’da satrni teskari aylantiruvchi metod qaysi?',
      options: ['flip()', 'invert()', 'reverse()', 'back()'],
      correctIndex: 2,
      explanation: 'StringBuilder.reverse() satrni bir zumda teskari qiladi.',
    },
    {
      question: 'Anagramma so‘zlarni tekshirishning eng oson usuli qaysi?',
      options: [
        'Uzunligini qo‘shish',
        'Ikkalasini char[] ga o‘tkazib saralash va solishtirish',
        'Faqat birinchi harfini tekshirish',
        'toUpperCase() qilish',
      ],
      correctIndex: 1,
      explanation: 'Harflar saralanganda anagrammalar bir xil ko‘rinishga keladi.',
    },
  ],
};

export default lesson4;
