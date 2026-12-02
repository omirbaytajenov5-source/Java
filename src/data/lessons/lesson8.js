const lesson8 = {
  id: 8,
  supplement: {
    goal: "Evklid algoritmida qoldiqlar ketma-ketligini tushuntirish.",
    outcomes: [
      "Evklid chaqiruvlarini kuzatadi va Hanoy masalasini kichik disklar orqali yechadi"
    ],
    sections: [
      {
        title: "Qoldiq bilan kichraytirish",
        paragraphs: [
          "EKUBni hisoblashda `ekub(a, b)` o‘rniga `ekub(b, a % b)` chaqiriladi. Ikkinchi son musbat bo‘lsa, yangi qoldiq undan kichik. Qoldiq 0 bo‘lganda birinchi son javob.",
          "`(20, 8) → (8, 4) → (4, 0)` zanjirini kuzating. Qadamlarni ko‘rsatish kerak bo‘lsa, metodga kirgan juftlikni bazaviy holatni tekshirishdan oldin yozing. `b == 0` bo‘lganda `%` ishlatish nolga bo‘lish xatosiga olib keladi."
        ]
      },
      {
        title: "Hanoyda uchta ustun",
        paragraphs: [
          "Katta disk ustiga kichik disk qo‘yish mumkin. Eng katta diskni ko‘chirish uchun avval n−1 diskni yordamchi ustunga olib o‘ting. Katta diskni manzilga ko‘chiring, so‘ng yordamchi ustundagi disklarni uning ustiga joylang.",
          "Metod argumentlari boshlang‘ich, yordamchi va oxirgi ustunni bildiradi. Har kichik masalada bu vazifalar almashadi. Ikki diskda birinchi kichik disk vaqtincha B ga o‘tadi, katta disk A dan C ga o‘tadi."
        ]
      },
      {
        title: "Harakatlar soni",
        paragraphs: [
          "Disk bo‘lmasa ko‘chirishlar soni 0. Katta disk uchun bitta ko‘chirish va ikki tomonda n−1 diskli ish bor. Bir diskda 1 harakat, ikki diskda `1 + 1 + 1 = 3`; uch diskda `3 + 1 + 3 = 7`."
        ]
      },
      {
        title: "Ikkilik raqamlar va daraja",
        paragraphs: [
          "Ikkilikda faqat 0 va 1 ishlatiladi. `n % 2` eng o‘ng raqamni beradi. Raqamlarni chapdan o‘ngga chiqarish uchun avval `n / 2` bilan ichki chaqiruvni tugating, qoldiqni esa undan keyin yozing. 6 ning qoldiqlari olinishi tartibida 0, 1, 1; chiqish teskari, ya’ni `110`.",
          "Darajada har qadamda b bittaga kamayadi va natija a ga ko‘paytiriladi. b=0 bo‘lganda 1 qaytadi, chunki bu ko‘paytirishning boshlang‘ich qiymati."
        ]
      },
      {
        title: "Ko‘chirishni yozish va sanash",
        paragraphs: [
          "Yo‘nalishlarni dastur ishlash tartibida yozing. Bitta disk bo‘lsa, faqat boshlang‘ich ustundan manzilga o‘tiladi. Qadamlar soni bilan yo‘nalishlar ro‘yxati bir xil n dan olinadi; ularni alohida tekshirib, qatorlar soni jami bilan mosligini ko‘ring."
        ]
      },
    ],
    examples: [
      {
        title: "Evklid metodida qoldiq zanjiri",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(ekub(18, 12));\n        System.out.println(ekub(7, 7));\n    }\n\n    static int ekub(int a, int b) {\n        if (b == 0) return a;\n        return ekub(b, a % b);\n    }\n}",
        output: "6\n7",
        steps: [
          "Kirish talab qilinmaydi. `(18, 12)` juftligi `(12, 6)` ga o‘tadi.",
          "Keyingi juftlik `(6, 0)`. Bazaviy holat 6 ni qaytaradi va birinchi qatorga yozadi.",
          "Teng `(7, 7)` juftligi darhol `(7, 0)` ga o‘tadi. Ikkinchi qator 7."
        ]
      },
      {
        title: "Ikki diskni ko‘chirish",
        input: "2",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        kochirish(n, 'A', 'B', 'C');\n    }\n\n    static void kochirish(int n, char bosh, char yordamchi, char oxir) {\n        if (n == 0) return;\n        kochirish(n - 1, bosh, oxir, yordamchi);\n        System.out.println(bosh + \" -> \" + oxir);\n        kochirish(n - 1, yordamchi, bosh, oxir);\n    }\n}",
        output: "A -> B\nA -> C\nB -> C",
        steps: [
          "Kirishdagi 2 ikkita diskni bildiradi. Dastlab A boshlang‘ich, B yordamchi, C manzil.",
          "Birinchi ichki chaqiruv kichik diskni A dan B ga qo‘yadi. So‘ng asosiy chaqiruv katta diskni A dan C ga o‘tkazadi.",
          "Oxirgi ichki chaqiruv B dan C ga ko‘chiradi. Uch satr vaqt tartibida chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Ikki sonning EKUBi",
        text: "Ikki musbat sonning EKUBini rekursiya bilan chiqaring.",
        constraints: "1 ≤ a, b ≤ 10000. Bitta qatorda ikki butun son, chiqishda faqat EKUB.",
        samples: [
          {
            input: "20 8",
            output: "4"
          },
          {
            input: "9 6",
            output: "3"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "EKUB juftliklarini kuzatish",
        text: "EKUB hisobini boshlagan holat va oxirgi (a, 0) holatini ham satrma-satr chiqaring.",
        constraints: "1 ≤ a, b ≤ 10000. Boshlang‘ich va oxirgi `(a, 0)` juftligi ham chiqsin. Har qatorda ikkita son; alohida natija qatori yo‘q.",
        samples: [
          {
            input: "20 8",
            output: "20 8\n8 4\n4 0"
          },
          {
            input: "6 9",
            output: "6 9\n9 6\n6 3\n3 0"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Hanoy harakatlari soni",
        text: "A dan C ga B yordamida ko‘chirish uchun qadamlar sonini rekursiya bilan hisoblang. 0 ≤ n ≤ 10.",
        constraints: "0 ≤ n ≤ 10. Yo‘nalishlarni yozmang; faqat ko‘chirishlar sonini chiqaring.",
        samples: [
          {
            input: "3",
            output: "7"
          },
          {
            input: "0",
            output: "0"
          }
        ]
      }
    ],
    recap: "Evklidda qoldiq kamayadi. Hanoyda katta disk ikki kichik masala orasida ko‘chadi.",
    questions: [
      "Qoldiq nega ikkinchi sondan kichik?",
      "Hanoyda eng katta diskni qachon ko‘chirasiz?"
    ],
    readiness: "EKUB va Hanoy bazaviy holatlarini tushuntirish, argumentlar tartibini yozish va kichik holatlarni qo‘lda tekshirish."
  },
  module_index: 2,
  module_title: '2-modul: Funksiyalar va Rekursiya',
  title: 'Amaliy mashg‘ulot: rekursiya',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'recursion-viz',
  labTitle: '4-laboratoriya: Rekursiya Call-Stack Vizualizatori',
  goals: [
    'rekursiya bo‘yicha bilimlarni real masalalarda mustahkamlash;',
    'Evklid algoritmini rekursiv shaklda amalga oshirishni o‘rganish;',
    '«Hanoy minoralari» kabi klassik rekursiv masalaning to‘liq kodi va bosqichlarini tushunish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: '2300 yillik Evklid algoritmi va Qadimiy Hanoy afsonasi',
    story:
      'Miloddan avvalgi III asrda yunon matematigi Evklid ikki sonning eng katta umumiy bo‘luvchisini topishning shunday tez usulini yaratdiki, u bugungi kunda ham barcha bank shifrlash tizimlarida ishlaydi! Shuningdek, 3 ta ustunda joylashgan oltin disklarni ko‘chirish haqidagi «Hanoy minoralari» jumboqini sikl bilan yozish juda qiyin, lekin rekursiya bilan atigi 5 qator kod kifoya!',
    whyNeeded:
      'Rekursiyani haqiqiy qudrati oddiy sikllar qiynaladigan masalalarda — Evklid algoritmi, ikkilik sanoq tizimiga o‘tkazish va Hanoy minoralari kabi bo‘lib-tashlash (Divide & Conquer) masalalarida namoyon bo‘ladi.',
  },
  theory: [
    {
      sn: '§1',
      title: "Evklid algoritmi yordamida EKUBni topish",
      blocks: [
        {
          type: 'box',
          variant: 'ex',
          title: '🏛️ Tarixiy ma’lumot',
          text: "<b>Evklid algoritmi</b> ikki musbat sonning EKUBini qoldiqlar orqali topadi. `EKUB(a,b) = EKUB(b,a % b)`. Ikkinchi qiymat nolga tushganda birinchi qiymat EKUB bo‘ladi.",
        },
        {
          type: 'table',
          headers: ['Chaqiruv', 'a % b', 'Keyingi chaqiruv'],
          rows: [
            ['`ekub(48, 18)`', '`48 % 18 = 12`', '`ekub(18, 12)`'],
            ['`ekub(18, 12)`', '`18 % 12 = 6`', '`ekub(12, 6)`'],
            ['`ekub(12, 6)`', '`12 % 6 = 0`', '`ekub(6, 0)`'],
            ['`ekub(6, 0)`', '`b = 0`, bazaviy holat', '`= 6`'],
          ],
        },
      ],
    },
    {
      sn: '§2',
      title: 'Hanoy minoralari (Towers of Hanoi) — To‘liq izoh',
      blocks: [
        {
          type: 'p',
          text: '<b>Masala sharti:</b> 3 ta ustun (`A` — boshlang‘ich, `B` — yordamchi, `C` — maqsad) bor. `A` ustunida `n` ta disk kattadan kichikka qarab taxlangan. Maqsad: barcha disklarni `C` ustuniga ko‘chirish. Qoidalar: 1) Bir vaqtda faqat 1 ta eng tepadagi disk ko‘chiriladi; 2) Kattaroq diskni kichikroq disk ustiga qo‘yish mumkin emas!',
        },
        {
          type: 'p',
          text: '<b>Rekursiv mantiq (3 qadam):</b>\n1. Yuqoridagi `n - 1` ta diskni `A` dan `B` ga (`C` yordamida) ko‘chir.\n2. Eng katta `n`-diskni `A` dan `C` ga ko‘chir.\n3. `B` dagi `n - 1` ta diskni `B` dan `C` ga (`A` yordamida) ko‘chir.\nMinimal ko‘chirishlar soni har doim `2^n - 1` ga teng (masalan, 3 ta disk uchun `2³ - 1 = 7` qadam).',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Rekursiv Evklid algoritmi',
      code: `import java.util.*;

public class Main {
    static int ekub(int a, int b) {
        if (b == 0) {           // bazaviy holat
            return a;
        }
        return ekub(b, a % b);  // rekursiv chaqiruv
    }

    public static void main(String[] args) {
        System.out.println("EKUB(48, 18) = " + ekub(48, 18));
    }
}`,
      output: `EKUB(48, 18) = 6`,
      lineByLine: [
        '5-7-qatorlar: Ikkinchi son `b` 0 ga tenglashsa, javob `a` bo‘ladi.',
        '8-qator: `a` o‘rniga `b`, `b` o‘rniga `a % b` qoldig‘i uzatiladi.',
      ],
    },
    {
      title: '2-misol. Hanoy minoralarining to‘liq kodi (n = 3)',
      code: `import java.util.*;

public class Main {
    static void hanoy(int n, char dan, char ga, char yordamchi) {
        if (n == 1) {
            System.out.println("1-diskni " + dan + " -> " + ga + " ga ko'chir");
            return;
        }
        hanoy(n - 1, dan, yordamchi, ga);
        System.out.println(n + "-diskni " + dan + " -> " + ga + " ga ko'chir");
        hanoy(n - 1, yordamchi, ga, dan);
    }

    public static void main(String[] args) {
        hanoy(3, 'A', 'C', 'B');
    }
}`,
      output: `1-diskni A -> C ga ko'chir
2-diskni A -> B ga ko'chir
1-diskni C -> B ga ko'chir
3-diskni A -> C ga ko'chir
1-diskni B -> A ga ko'chir
2-diskni B -> C ga ko'chir
1-diskni A -> C ga ko'chir`,
      lineByLine: [
        '5-8-qatorlar: Bazaviy holat — faqat 1 ta disk qolsa, to‘g‘ridan-to‘g‘ri ko‘chir.',
        '9-qator: Yuqoridagi `n - 1` diskni yordamchi ustunga olib qo‘y.',
        '10-qator: Eng katta `n`-diskni maqsad ustunga qo‘y.',
        '11-qator: Yordamchi ustundagi `n - 1` diskni maqsad ustunga olib kel.',
      ],
    },
    {
      title: '3-misol. Kod bilan ishlash mashqi (f(4))',
      code: `import java.util.*;

public class Main {
    static int f(int n) {
        if (n == 1) return 1;
        return n + f(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(f(4));
    }
}`,
      output: `10`,
      lineByLine: [
        '10-qator: `f(4) = 4 + f(3) = 4 + 3 + 2 + 1 = 10`.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Evklid algoritmida a va b o‘rnini almashtirmaslik',
      wrongCode: `return ekub(a, a % b); // XATO: a hech qachon b ga o'tmaydi!`,
      rightCode: `return ekub(b, a % b); // TO'G'RI`,
      explanation: 'Har qadamda ikkinchi parametr `a % b` bo‘lib kamayib borishi kerak.',
    },
    {
      title: '2. Binar sanoqqa o‘tkazishda chop etish tartibini adashtirish',
      wrongCode: `System.out.print(n % 2);\nbinar(n / 2); // Teskari chiqib qoladi!`,
      rightCode: `binar(n / 2);\nSystem.out.print(n % 2); // TO'G'RI tartibda chiqadi`,
      explanation: 'Qoldiqlar oxiridan boshiga o‘qilishi kerakligi uchun `print` rekursiv chaqiruvdan KEYIN yoziladi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Evklid algoritmi', def: 'EKUB(a, b) = EKUB(b, a % b) qoidasi asosida ishlovchi tezkor algoritm.' },
      { term: 'Hanoy minoralari', def: '3 ta ustun va n ta diskni 2^n - 1 qadamda ko‘chiruvchi klassik rekursiv masala.' },
    ],
    reviewQuestions: [
      'Evklid algoritmi qanday ishlaydi?',
      'Nima uchun bu algoritm hozirgacha ishlatilib kelinmoqda?',
    ],
    homework: [
      'Berilgan sonning barcha raqamlari yig‘indisini rekursiya yordamida hisoblovchi funksiya yozing.',
      'N-darajali sonni (masalan, 2 ning 5-darajasi) faqat ko‘paytirish va rekursiya yordamida hisoblovchi funksiya yozing.',
      'Evklid algoritmini rekursiyasiz, oddiy while sikli bilan yozib solishtiring.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Rekursiv Evklid (EKUB)',
      description: "Bitta qatorda 1–10000 oralig‘idagi a va b beriladi. Rekursiv Evklid metodi yordamida EKUBni bitta son shaklida chiqaring.",
      samples: [{ input: '48 18', output: '6' }],
      hint: '`if (b == 0) return a; return ekub(b, a % b);`',
      solutionCode: `import java.util.*;

public class Main {
    static int ekub(int a, int b) {
        if (b == 0) return a;
        return ekub(b, a % b);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(ekub(sc.nextInt(), sc.nextInt()));
    }
}`,
      solutionExplanation: '`b == 0` bazaviy holati topilguncha qoldiq olinadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Sonni ikkilik (binar) sanoq tizimiga o‘tkazish',
      description: "0 ≤ n ≤ 1000000000. O‘nlikdagi n ni rekursiya yordamida ikkilik sanoq tizimida yozing. Nol uchun `0` chiqaring.",
      samples: [
        {
          input: "13",
          output: "1101"
        },
        {
          input: "0",
          output: "0"
        }
      ],
      hint: '`if (n == 0) return; binar(n / 2); System.out.print(n % 2);`',
      solutionCode: `import java.util.*;

public class Main {
    static void binar(int n) {
        if (n == 0) return;
        binar(n / 2);
        System.out.print(n % 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n == 0) System.out.print(0);
        else binar(n);
    }
}`,
      solutionExplanation: 'Rekursiya qaytishda qoldiqlarni to‘g‘ri tartibda chiqaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Raqamlar yig‘indisi (Rekursiya)',
      description: "0 ≤ n ≤ 1000000000. Raqamlar yig‘indisini rekursiv toping. 0 uchun 0 chiqadi.",
      samples: [
        {
          input: "472",
          output: "13"
        },
        {
          input: "0",
          output: "0"
        }
      ],
      hint: "Oxirgi raqamni ajrating va qolgan raqamlarga ayni amalni qo‘llang. Eng kichik holatni avval qo‘lda tekshiring.",
      solutionCode: `import java.util.*;

public class Main {
    static int sumDigits(int n) {
        if (n == 0) return 0;
        return (n % 10) + sumDigits(n / 10);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(sumDigits(sc.nextInt()));
    }
}`,
      solutionExplanation: "`n % 10` oxirgi raqamni ajratadi, `n / 10` qolgan qismini uzatadi.",
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: "Rekursiya bilan darajani hisoblash",
      description: "−10 ≤ a ≤ 10 va 0 ≤ b ≤ 18. `a` ning `b`-darajasini rekursiya bilan toping. Mashqda b=0 bo‘lsa natija 1 deb olinadi. Natija `long` ga sig‘adi.",
      samples: [{ input: '2 5', output: '32' }],
      hint: '`if (b == 0) return 1; return a * daraja(a, b - 1);`',
      solutionCode: `import java.util.*;

public class Main {
    static long daraja(long a, int b) {
        if (b == 0) return 1;
        return a * daraja(a, b - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(daraja(sc.nextLong(), sc.nextInt()));
    }
}`,
      solutionExplanation: 'Har qanday sonning 0-darajasi 1 ga teng (bazaviy holat).',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Hanoy minoralari qadamlarini chiqarish',
      description: "1 ≤ n ≤ 5. Disklarni A dan C ga B yordamida ko‘chiring. Har qadamni `A -> C` kabi alohida qatorda, oxirida `Jami: <son>` formatida yozing.",
      samples: [{ input: '2', output: 'A -> B\nA -> C\nB -> C\nJami: 3' }],
      hint: 'Qadamlar soni `(1 << n) - 1` yoki hisoblagich bilan sanaladi.',
      solutionCode: `import java.util.*;

public class Main {
    static int qadam = 0;

    static void hanoy(int n, char a, char c, char b) {
        if (n == 1) {
            System.out.println(a + " -> " + c);
            qadam++;
            return;
        }
        hanoy(n - 1, a, b, c);
        System.out.println(a + " -> " + c);
        qadam++;
        hanoy(n - 1, b, c, a);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        hanoy(sc.nextInt(), 'A', 'C', 'B');
        System.out.println("Jami: " + qadam);
    }
}`,
      solutionExplanation: 'Har bir disk ko‘chirilganda `qadam++` bajariladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Evklid algoritmida bazaviy holat qachon yuzaga keladi?',
      options: ['a == 1 bo‘lganda', 'b == 0 bo‘lganda', 'a == b bo‘lganda', 'a % b == 1 bo‘lganda'],
      correctIndex: 1,
      explanation: 'Ikkinchi son (b) 0 ga tenglashganda javob birinchi son (a) bo‘ladi.',
    },
    {
      question: 'Hanoy minoralarida 3 ta disk uchun minimal necha marta ko‘chirish kerak?',
      options: ['3 marta', '6 marta', '7 marta', '9 marta'],
      correctIndex: 2,
      explanation: 'Formula: 2^3 - 1 = 8 - 1 = 7.',
    },
    {
      question: '4 ta diskli Hanoy minorasi uchun nechta qadam kerak?',
      options: ['8', '15', '16', '31'],
      correctIndex: 1,
      explanation: '2^4 - 1 = 16 - 1 = 15.',
    },
    {
      question: '`ekub(48, 18)` ning birinchi rekursiv chaqiruvi qanday bo‘ladi?',
      options: ['ekub(48, 12)', 'ekub(18, 12)', 'ekub(18, 6)', 'ekub(12, 6)'],
      correctIndex: 1,
      explanation: 'ekub(b, a % b) -> ekub(18, 48 % 18) = ekub(18, 12).',
    },
    {
      question: 'Ikkilik sanoqqa o‘tkazishda `System.out.print(n % 2)` qayerda turishi kerak?',
      options: [
        'Rekursiv chaqiruvdan oldin',
        'Rekursiv chaqiruvdan keyin',
        'main() ichida',
        'Farqi yo‘q',
      ],
      correctIndex: 1,
      explanation: 'Qoldiqlar teskari tartibda (oxiridan boshiga) chiqishi uchun chaqiruvdan keyin yoziladi.',
    },
  ],
};

export default lesson8;
