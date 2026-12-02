const lesson4 = {
  id: 4,
  supplement: {
    goal: "Tartibsiz kiritilgan matnni tozalab, so‘zlarga ajratish.",
    outcomes: [
      "To‘liq qatorni tozalaydi, so‘zlarga ajratadi va tartibni saqlab taqqoslaydi"
    ],
    sections: [
      {
        title: "Butun qatorni o‘qish",
        paragraphs: [
          "`nextLine()` butun qatorni, ichidagi bo‘sh joylari bilan oladi. `trim()` bilan chetlarini tozalang. Tozalangan qator `isEmpty()` bo‘lsa, unda so‘z yo‘q.",
          "`split(\"\\\\s+\")` bir yoki bir nechta ketma-ket bo‘sh belgini bitta chegara deb oladi. `  kitob   daftar  ` tozalangach ikkita so‘z beradi. `split(\" \")` takroriy joylar orasidan bo‘sh bo‘laklar chiqarishi mumkin."
        ]
      },
      {
        title: "Eng qisqa so‘zni topish",
        paragraphs: [
          "Vaqtincha javobga birinchi so‘zni yozing. Navbatdagi so‘zning `length()` qiymati javobnikidan kichik bo‘lsa, uni almashtiring. Teng uzunlikda `<` sharti yolg‘on bo‘ladi, demak avvalgi so‘z qoladi."
        ]
      },
      {
        title: "Takrorlangan so‘zni tanish",
        paragraphs: [
          "Har bir so‘zni shu paytgacha tanlangan so‘zlar bilan `equalsIgnoreCase()` orqali solishtirish mumkin. Mos so‘z uchramasa, yangi so‘zni asl yozilishida saqlang. Masalan `Non non Suv` dan `Non Suv` hosil bo‘ladi. So‘zlarni solishtirishda registrni chetlab o‘tish ularning asl yozilishini o‘zgartirishni talab qilmaydi."
        ]
      },
      {
        title: "Anagramma va yonma-yon takror",
        paragraphs: [
          "Anagrammada harflar soni ham bir xil bo‘lishi kerak. So‘zlarni bir registrga keltirib, belgilarini tartiblasangiz, tartiblangan massivlarni `Arrays.equals` bilan solishtirish mumkin. `aa` va `ab` bir xil uzunlikda, lekin anagramma emas.",
          "Yonma-yon takrorlarni olib tashlashda joriy belgini oldingisi bilan solishtiring. `abbaa` da ikki b ketma-ket, oxiridagi ikki a ham ketma-ket. Boshlang‘ich a alohida guruh bo‘lgani uchun natija `aba`."
        ]
      },
      {
        title: "Ismning bosh harfi va uzunlik bo‘yicha tanlash",
        paragraphs: [
          "Bo‘sh joylari olib tashlangan ism kamida bitta harfli bo‘lsa, `substring(0, 1)` birinchi bo‘lak, `substring(1)` qolgan bo‘lak. Bitta harfli ismda ikkinchi bo‘lak bo‘sh satr bo‘ladi. Har bo‘lakning registrini alohida o‘zgartiring.",
          "Eng uzun so‘z mashqida eng qisqa so‘zdagi usulning taqqoslash yo‘nalishini almashtiring. Teng uzunlikda birinchisini saqlash uchun faqat navbatdagi so‘z qat’iy uzunroq bo‘lsa tanlovni yangilang."
        ]
      },
    ],
    examples: [
      {
        title: "Notekis bo‘sh joylarni bitta ajratgichga keltirish",
        code: "public class Main {\n    public static void main(String[] args) {\n        String matn = \"  Java   darsi  \".trim();\n        String[] sozlar = matn.isEmpty() ? new String[0] : matn.split(\"\\\\s+\");\n        System.out.println(sozlar.length);\n        System.out.println(String.join(\"-\", sozlar));\n    }\n}",
        output: "2\nJava-darsi",
        steps: [
          "Dastur `  Java   darsi  ` satridan boshlaydi. `trim()` chetlardagi joylarni olib tashlaydi.",
          "Qator bo‘sh qolmagan. `split` ichkaridagi uchta joyni bitta chegara deb oladi va ikki so‘z ajraladi.",
          "Uzunlikdan `2` chiqadi. `String.join` so‘zlar orasiga defis yozib `Java-darsi` ni hosil qiladi."
        ]
      },
      {
        title: "Birinchi eng qisqa so‘z",
        input: "kitob suv non",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String satr = sc.nextLine().trim();\n        if (satr.isEmpty()) {\n            System.out.println(\"So'z yo'q\");\n            return;\n        }\n        String[] sozlar = satr.split(\"\\\\s+\");\n        String qisqa = sozlar[0];\n        for (String soz : sozlar) {\n            if (soz.length() < qisqa.length()) qisqa = soz;\n        }\n        System.out.println(qisqa);\n    }\n}",
        output: "suv",
        steps: [
          "`kitob suv non` qatori `nextLine()` bilan o‘qiladi va uchta so‘zga ajraladi.",
          "Avval `kitob` tanlanadi. `suv` qisqaroq bo‘lgani uchun tanlov almashtiriladi.",
          "`non` 3 belgili, `suv` ham 3 belgili. Shart faqat qat’iy qisqarishda ishlaydi, shuning uchun `suv` chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "So‘zlar soni",
        text: "Bir qator berilgan. So‘zlar sonini chiqaring; bo‘sh qatorda 0 chiqsin.",
        constraints: "0–100 ta belgi. Faqat ASCII lotin harflari va oddiy bo‘sh joylar. Faqat bo‘sh joy bo‘lsa ham 0 yozing.",
        samples: [
          {
            input: "  Java   darsi  ",
            output: "2"
          },
          {
            input: "   ",
            output: "0"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Birinchi eng qisqa so‘z",
        text: "Bo‘sh bo‘lmagan qatorda eng qisqa so‘zni chiqaring. Tenglikda birinchisini tanlang.",
        constraints: "1–100 ta belgi. Kamida bitta so‘z; so‘zlar ASCII lotin harflaridan, ajratgich bo‘sh joy. Kirish bir qator.",
        samples: [
          {
            input: "olma suv non",
            output: "suv"
          },
          {
            input: "anor    uzum   olma",
            output: "anor"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Takrorsiz so‘zlar",
        text: "Takroriy so‘zlarni harf registridan qat’i nazar tashlab, birinchi uchrash tartibida bir bo‘sh joy bilan chiqaring.",
        constraints: "1–100 ta belgi va kamida bitta ASCII lotin so‘zi. So‘zlarni bo‘sh joy ajratadi. Birinchi nusxaning registri saqlansin.",
        samples: [
          {
            input: "Olma nok olma NOK anor",
            output: "Olma nok anor"
          },
          {
            input: "Suv SUV suv",
            output: "Suv"
          }
        ]
      }
    ],
    recap: "Qatorni o‘qing, chetlarni tozalang, bo‘sh holatni tekshiring, keyin so‘zlarga ajrating.",
    questions: [
      "Bo‘sh kirishni nega alohida tekshiramiz?",
      "equalsIgnoreCase qayerda foydali?"
    ],
    readiness: "Bo‘sh qatorni tekshirish, so‘z chegarasini tanlash va tenglikda natija qoidasini saqlash."
  },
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
          text: "Avval `trim()` bilan chetdagi bo‘sh joylarni olib tashlang. Natija bo‘sh bo‘lsa, unda so‘z yo‘q. Aks holda `satr.split(\"\\\\s+\")` so‘zlarni bir yoki undan ortiq ketma-ket bo‘sh belgi bo‘yicha ajratadi.",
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
      description: "Bitta qatorda 0–100 ta ASCII lotin harfi va oddiy bo‘sh joy beriladi. So‘zlar bir yoki bir nechta bo‘sh joy bilan ajraladi. `split()` yordamida so‘zlar sonini chiqaring; so‘z bo‘lmasa `0` chiqsin.",
      samples: [
        {
          input: "Men maktabga bordim",
          output: "3"
        },
        {
          input: "   ",
          output: "0"
        }
      ],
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
      description: "Chetlaridagi bo‘sh joylar olib tashlangandan keyin qoladigan ism kamida bitta ASCII lotin harfidan iborat. Faqat birinchi harfni katta, qolganlarini kichik qilib chiqaring.",
      samples: [{ input: 'mADINA', output: 'Madina' }],
      hint: '`s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase()`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        String natija = s.substring(0, 1).toUpperCase(Locale.ROOT) + s.substring(1).toLowerCase(Locale.ROOT);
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
      description: "Bitta qatorda kamida bitta ASCII lotin so‘zi beriladi. Eng uzun so‘zni chiqaring. Tenglikda birinchi uchragan so‘zni tanlang.",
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
      description: "Ikki bo‘sh joysiz ASCII lotin so‘zi beriladi. Harf registrini hisobga olmang. Har bir harf ikkala so‘zda ham bir xil marta uchrasa `Ha`, aks holda `Yo'q` chiqaring.",
      samples: [
        { input: 'tola\nlota', output: 'Ha' },
        { input: 'salom\nkalom', output: "Yo'q" },
      ],
      hint: 'Ikkala so‘zni `toCharArray()` qilib, `Arrays.sort()` bilan saralang va `Arrays.equals(a, b)` bilan solishtiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] a = sc.next().toLowerCase(Locale.ROOT).toCharArray();
        char[] b = sc.next().toLowerCase(Locale.ROOT).toCharArray();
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
      description: "Bitta qatorda 1–100 ta ASCII lotin harfi beriladi. Yonma-yon kelgan bir xil harflar guruhidan bittasini qoldiring. Katta va kichik harflar farqli hisoblanadi.",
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
