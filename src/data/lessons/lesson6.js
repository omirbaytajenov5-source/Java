const lesson6 = {
  id: 6,
  supplement: {
    goal: "Tub sonni metod orqali tekshirish va chegaraviy kirishlarni sinash.",
    outcomes: [
      "Tub son va EKUK hisobini alohida metodlarda sinaydi",
      "1 va teng qiymatlarni nazorat qiladi"
    ],
    sections: [
      {
        title: "Tub sonni tekshirish",
        paragraphs: [
          "Tub sonning aynan ikki musbat bo‘luvchisi bor: 1 va o‘zi. 1 tub emas. `%` bo‘lish qoldig‘ini beradi: `25 % 5` natijasi 0.",
          "Murakkab sonning kamida bitta bo‘luvchisi kvadrat ildizidan oshmaydi. `d <= n / d` sharti 25 uchun d=5 ni ham tekshiradi. Birinchi bo‘luvchi topilsa `false` qaytariladi. Hech biri topilmasa `true` qaytariladi."
        ]
      },
      {
        title: "Oraliqda metodni qayta chaqirish",
        paragraphs: [
          "M dan N gacha bo‘lgan har bir son uchun tub son metodini chaqiring. `true` qaytgan sonlargina chiqishga qo‘shiladi. Masalan 8 dan 11 gacha faqat 11 mos. Natija bo‘lmasa uni alohida belgilash mumkin."
        ]
      },
      {
        title: "EKUB va EKUK",
        paragraphs: [
          "EKUB ikki sonni qoldiqsiz bo‘ladigan eng katta musbat son. EKUK ikkala songa bo‘linadigan eng kichik musbat son. Ikkita lenta 18 va 24 metr bo‘lsa, 6 metrlik teng bo‘laklar eng uzunidir. `a / ekub(a,b) * b` avval umumiy bo‘luvchini qisqartirib, keyin EKUKni hisoblaydi."
        ]
      },
      {
        title: "Eng katta qiymat va raqam kublari",
        paragraphs: [
          "Eng kattani izlashda boshlang‘ich javobga birinchi elementni yozish barcha son manfiy bo‘lganda ham ishlaydi. Javobni 0 deb boshlasangiz, `[-6, -2]` uchun ro‘yxatda yo‘q 0 chiqishi mumkin.",
          "Armstrong sonini tekshirishda `n % 10` oxirgi raqamni beradi, `n / 10` uni olib tashlaydi. Har ajratilgan raqamning kubini yig‘ing. Tekshiruv tugagach yig‘indini asl son bilan solishtiring."
        ]
      },
      {
        title: "Faktorial va unli sanash",
        paragraphs: [
          "Faktorial — 1 dan n gacha sonlarni ko‘paytirish. Yig‘indi 0 dan boshlanadi, ko‘paytma esa 1 dan. Aks holda har qanday ko‘paytma 0 bo‘lib qoladi. n=0 da siklga kirilmaydi va javob 1 bo‘ladi.",
          "Gapdagi unlilarni hisoblashda harfni bir registrga keltiring, so‘ng ruxsat etilgan unli belgilar bilan solishtiring. Bo‘sh joy va tinish belgisi hisoblagichni o‘zgartirmaydi."
        ]
      },
    ],
    examples: [
      {
        title: "25 va 29 ni bo‘luvchilar bilan tekshirish",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(tubmi(25));\n        System.out.println(tubmi(29));\n    }\n\n    static boolean tubmi(int n) {\n        if (n < 2) return false;\n        for (int d = 2; d <= n / d; d++) {\n            if (n % d == 0) return false;\n        }\n        return true;\n    }\n}",
        output: "false\ntrue",
        steps: [
          "Dastur `tubmi(25)` va `tubmi(29)` chaqiruvlaridan boshlaydi.",
          "25 sonida d=5 ga yetganda qoldiq 0 chiqadi va `false` qaytadi.",
          "29 uchun 2, 3, 4 va 5 bo‘luvchi emas. Qidiruv tugaydi va `true` qaytadi."
        ]
      },
      {
        title: "Ikki davrning umumiy vaqti",
        input: "6 8",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt(), b = sc.nextInt();\n        int umumiy = ekub(a, b);\n        System.out.println(umumiy);\n        System.out.println(a / umumiy * b);\n    }\n\n    static int ekub(int a, int b) {\n        while (b != 0) {\n            int qoldiq = a % b;\n            a = b;\n            b = qoldiq;\n        }\n        return a;\n    }\n}",
        output: "2\n24",
        steps: [
          "Kirishdan 6 va 8 o‘qiladi. EKUB sikli `(6,8) → (8,6) → (6,2) → (2,0)` juftliklariga o‘tadi.",
          "Ikkinchi qiymat 0 bo‘lganda EKUB 2. Bu birinchi qator.",
          "`6 / 2 * 8` natijasi 24. Ikkinchi qatorda ikki davrning eng kichik umumiy vaqti chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Bitta sonning tubligi",
        text: "Bitta musbat son tub bo‘lsa Ha, bo‘lmasa Yo'q chiqaring.",
        constraints: "1 ≤ n ≤ 10000. Chiqishda aynan `Ha` yoki `Yo'q`.",
        samples: [
          {
            input: "1",
            output: "Yo'q"
          },
          {
            input: "2",
            output: "Ha"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Tub sonlar oralig‘i",
        text: "M va N berilgan. M dan N gacha tub sonlarni bo‘sh joy bilan ajratib yozing.",
        constraints: "1 ≤ M ≤ N ≤ 1000. Ikkala chegara ham kiradi. Natijalarni o‘sish tartibida yozing. Tub son bo‘lmasa `-1` chiqaring.",
        samples: [
          {
            input: "10 20",
            output: "11 13 17 19"
          },
          {
            input: "14 16",
            output: "-1"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "EKUB va EKUK",
        text: "Ikkita musbat sonning EKUB hamda EKUK qiymatini ikki qatorda chiqaring.",
        constraints: "1 ≤ a, b ≤ 10000. Birinchi qatorda EKUB, ikkinchi qatorda EKUK.",
        samples: [
          {
            input: "18 24",
            output: "6\n72"
          },
          {
            input: "7 7",
            output: "7\n7"
          }
        ]
      }
    ],
    recap: "Bo‘linish `%` bilan tekshiriladi. EKUB umumiy bo‘luvchi, EKUK umumiy karrali.",
    questions: [
      "Nega 1 tub son emas?",
      "25 uchun 5 ni ham tekshirish kerakmi?"
    ],
    readiness: "Qoldiqdan foydalanish, tub sonning chegara holatlarini sinash va EKUBdan EKUK hisoblash."
  },
  module_index: 2,
  module_title: '2-modul: Funksiyalar va Rekursiya',
  title: 'Amaliy mashg‘ulot: funksiyalar',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'call-stack-scope',
  labTitle: '3-laboratoriya: Funksiya Call-Stack & Scope Simulyatori',
  goals: [
    'funksiyalar yaratish va chaqirish bo‘yicha bilimlarni amaliyotda mustahkamlash;',
    'parametrli va qiymat qaytaruvchi funksiyalarni real masalalarda qo‘llashni mashq qilish;',
    'bir nechta funksiyani birgalikda ishlatib, murakkabroq dastur tuzishni o‘rganish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Matematik zavod: Tub sonlar, EKUB va Armstrong sonlari',
    story:
      'Katta zavodda bitta dastgoh detallarni kesadi, ikkinchisi silliqlaydi, uchinchisi qadoqlaydi. Agar hamma ishni bitta odam qilsa, charchaydi va adashadi. Dasturlashda ham `tubSonMi()`, `ekub()`, `ekuk()` kabi alohida funksiyalar yozib, keyin ularni `main` da xuddi konstruktor kubiklaridek birlashtiramiz!',
    whyNeeded:
      'Masalan, EKUK (eng kichik umumiy karrali) ni topish uchun avval EKUB funksiyasini yozib olib, `(a * b) / ekub(a, b)` formulasidan foydalanish — funksiyalar hamkorligining eng chiroyli misolidir.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Tub sonni tez tekshirish (`Math.sqrt(son)` siri)',
      blocks: [
        {
          type: 'p',
          text: "Tub sonni tekshirishda ildizgacha bo‘lgan bo‘luvchilar yetadi. Masalan, 36 da `2×18`, `3×12`, `4×9`, `6×6`. Katta butun sonlarda `i * i` chegaradan oshishi mumkin. Shuning uchun `i <= son / i` yoki `i <= Math.sqrt(son)` ishlating.",
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Erta chiqish (Early Return)',
          text: 'Agar `son < 2` bo‘lsa darhol `return false;` qilamiz. Sikl ichida birorta bo‘luvchi topilsa ham darhol `return false;` bilan funksiyadan chiqamiz — qolgan sonlarni tekshirishga hojat yo‘q!',
        },
      ],
    },
    {
      sn: '§2',
      title: 'EKUB va EKUK bog‘lanishi',
      blocks: [
        {
          type: 'p',
          text: "Musbat a va b uchun `EKUK(a,b) = a / EKUB(a,b) * b`. Avval EKUBga bo‘lish oraliq ko‘paytmani kichraytiradi. Katta sonlarda natija uchun `long` tanlang.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. 1 dan 50 gacha tub sonlarni chiqarish',
      code: `import java.util.*;

public class Main {
    static boolean tubSonMi(int son) {
        if (son < 2) return false;
        for (int i = 2; i <= Math.sqrt(son); i++) {
            if (son % i == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 50; i++) {
            if (tubSonMi(i)) {
                System.out.print(i + " ");
            }
        }
    }
}`,
      output: `2 3 5 7 11 13 17 19 23 29 31 37 41 43 47`,
      lineByLine: [
        '5-qator: 0 va 1 tub son emas, shuning uchun darhol `false` qaytariladi.',
        '6-qator: Sikl `i = 2` dan `Math.sqrt(son)` gacha yuradi.',
        '7-9-qatorlar: Agar bo‘linsa — tub emas (`return false`).',
        '11-qator: Hech biriga bo‘linmasa — tub son (`return true`).',
      ],
    },
    {
      title: '2-misol. Kod bilan ishlash mashqi (Erta return)',
      code: `import java.util.*;

public class Main {
    static int hisobla(int x) {
        if (x < 0) return 0;
        return x * 2;
    }

    public static void main(String[] args) {
        System.out.println(hisobla(5));
        System.out.println(hisobla(-3));
    }
}`,
      output: `10
0`,
      lineByLine: [
        '5-qator: Agar `x` manfiy bo‘lsa, `0` qaytarib funksiyadan chiqadi.',
        '6-qator: Aks holda `x * 2` qaytariladi.',
        '10-11-qatorlar: `5` uchun `10`, `-3` uchun `0` chiqadi.',
      ],
    },
    {
      title: '3-misol. EKUB va EKUK funksiyalari hamkorligi',
      code: `import java.util.*;

public class Main {
    static int ekub(int a, int b) {
        while (b != 0) {
            int qoldiq = a % b;
            a = b;
            b = qoldiq;
        }
        return a;
    }

    static int ekuk(int a, int b) {
        return (a * b) / ekub(a, b);
    }

    public static void main(String[] args) {
        System.out.println("EKUB(12, 18) = " + ekub(12, 18));
        System.out.println("EKUK(12, 18) = " + ekuk(12, 18));
    }
}`,
      output: `EKUB(12, 18) = 6
EKUK(12, 18) = 36`,
      lineByLine: [
        '4-11-qatorlar: Evklid usuli bilan `b` 0 bo‘lguncha qoldiq olib EKUB topiladi.',
        '14-qator: `ekuk` funksiyasi tayyor `ekub(a, b)` funksiyasidan foydalanadi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. 1 sonini tub son deb hisoblash',
      wrongCode: `for (int i = 2; i < son; i++) ... // son=1 bo'lsa siklga kirmaydi va true qaytaradi!`,
      rightCode: `if (son < 2) return false; // 1 va manfiy sonlar tub emas`,
      explanation: 'Matematik qoidaga ko‘ra 1 tub son ham, murakkab son ham emas. Eng kichik tub son — 2.',
    },
    {
      title: '2. Qaytish turi return qiymatiga mos kelmasligi',
      wrongCode: `static int xabar() {\n    return "Salom"; // XATO: String ni int ga qaytarib bo'lmaydi\n}`,
      rightCode: `static String xabar() {\n    return "Salom";\n}`,
      explanation: 'Funksiya sarlavhasidagi qaytish turi `return` ortidan yozilgan qiymat turiga aniq mos kelishi kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Tub son', def: 'Faqat 1 ga va o‘ziga bo‘linadigan, 1 dan katta natural son.' },
      { term: 'EKUB / EKUK', def: 'Eng katta umumiy bo‘luvchi va Eng kichik umumiy karrali.' },
      { term: 'Armstrong soni', def: 'Raqamlari darajalari yig‘indisi o‘ziga teng bo‘lgan son (masalan, 153 = 1³ + 5³ + 3³).' },
    ],
    reviewQuestions: [
      'Tub sonni tekshirishda nima uchun faqat kvadrat ildizgacha bo‘lgan sonlarni tekshirish yetarli?',
    ],
    homework: [
      'Berilgan massivdagi eng katta elementni qaytaruvchi funksiya yozing.',
      'Berilgan gapdagi unli harflar sonini qaytaruvchi funksiya yozing.',
      'EKUK = (a * b) / EKUB(a, b) formulasini ishlatib EKUK funksiyasini yozing.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Faktorial funksiyasi',
      description: 'Berilgan `n` (0 ≤ n ≤ 12) sonining faktorialini hisoblovchi `faktorial(int n)` funksiyasini sikl yordamida yozing.',
      samples: [
        {
          input: "5",
          output: "120"
        },
        {
          input: "0",
          output: "1"
        }
      ],
      hint: '`int res = 1; for (int i = 2; i <= n; i++) res *= i; return res;`',
      solutionCode: `import java.util.*;

public class Main {
    static long faktorial(int n) {
        long res = 1;
        for (int i = 2; i <= n; i++) res *= i;
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(faktorial(sc.nextInt()));
    }
}`,
      solutionExplanation: '`0! = 1` bo‘lgani uchun `res = 1` dan boshlanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'EKUB va EKUK',
      description: "1 ≤ a, b ≤ 1000000000. `ekub(a,b)` va `ekuk(a,b)` metodlarini yozing. Natijalarni namuna shaklida ikki qatorda chiqaring.",
      samples: [
        {
          input: "12 18",
          output: "EKUB: 6\nEKUK: 36"
        },
        {
          input: "1000000000 999999999",
          output: "EKUB: 1\nEKUK: 999999999000000000"
        }
      ],
      hint: '`ekuk(a, b) = (a * b) / ekub(a, b)`.',
      solutionCode: `import java.util.*;

public class Main {
    static int ekub(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long ekuk(int a, int b) {
        return (long) (a / ekub(a, b)) * b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        System.out.println("EKUB: " + ekub(a, b));
        System.out.println("EKUK: " + ekuk(a, b));
    }
}`,
      solutionExplanation: 'Evklid algoritmi tezda EKUB ni topadi, so‘ng EKUK hisoblanadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Massivdagi eng katta element',
      description: "1 ≤ n ≤ 100; keyin n ta butun son. `engKatta(int[] m)` metodida boshlang‘ich eng katta qiymatni birinchi elementdan oling, so‘ng qolganlari bilan solishtiring.",
      samples: [{ input: '5\n4 19 2 88 15', output: '88' }],
      hint: '`int max = m[0];` deb oling va qolgan elementlar bilan solishtiring.',
      solutionCode: `import java.util.*;

public class Main {
    static int engKatta(int[] m) {
        int max = m[0];
        for (int x : m) {
            if (x > max) max = x;
        }
        return max;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = sc.nextInt();
        System.out.println(engKatta(m));
    }
}`,
      solutionExplanation: 'Massiv funksiyaga parametr sifatida uzatiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Gapdagi unli harflar soni',
      description: "Bir qatorda 0–100 ta ASCII belgisidan iborat gap beriladi. `unliSoni(String gap)` faqat a, e, i, o, u va ularning katta shakllarini sanasin. Natijani bitta son shaklida chiqaring.",
      samples: [{ input: 'Assalomu Alaykum', output: '7' }],
      hint: 'Satrni `toLowerCase()` qilib, har bir belgisini tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    static int unliSoni(String gap) {
        int count = 0;
        for (char c : gap.toLowerCase().toCharArray()) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(unliSoni(sc.nextLine()));
    }
}`,
      solutionExplanation: '`toLowerCase()` katta unlilarni ham hisobga olishni osonlashtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Armstrong sonlarini topish',
      description: "100 ≤ a ≤ b ≤ 999. Shu oraliqdagi Armstrong sonlarini o‘sish tartibida chiqaring. Bunday sonning raqamlari kublari yig‘indisi sonning o‘ziga teng. Mos son topilmasa, bo‘sh qator chiqaring.",
      samples: [
        {
          input: "100 500",
          output: "153 370 371 407"
        },
        {
          input: "100 101",
          output: ""
        }
      ],
      hint: '`n % 10` bilan oxirgi raqamni oling, `d * d * d` ni qo‘shing va `n /= 10` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    static int kubYigindi(int n) {
        int sum = 0;
        while (n > 0) {
            int d = n % 10;
            sum += d * d * d;
            n /= 10;
        }
        return sum;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        StringJoiner natija = new StringJoiner(" ");
        for (int i = a; i <= b; i++) {
            if (i == kubYigindi(i)) natija.add(Integer.toString(i));
        }
        System.out.println(natija);
    }
}`,
      solutionExplanation: 'Har bir raqam kubi yig‘indisi sonning o‘ziga teng bo‘lsa chop etiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Tub sonni tekshirishda sikl qaysi qiymatgacha borishi yetarli?',
      options: ['son / 2', 'Math.sqrt(son)', 'son - 1', '10'],
      correctIndex: 1,
      explanation: 'Kvadrat ildizdan katta bo‘luvchilar undan kichik bo‘luvchilarning juftidir.',
    },
    {
      question: '1 soni tub sonmi?',
      options: ['Ha', 'Yo‘q', 'Faqat juft bo‘lsa', 'Ba’zan'],
      correctIndex: 1,
      explanation: 'Eng kichik tub son 2 hisoblanadi.',
    },
    {
      question: 'EKUK(a, b) formulasi qaysi?',
      options: ['a + b', '(a * b) / ekub(a, b)', 'a % b', 'ekub(a, b) * 2'],
      correctIndex: 1,
      explanation: 'Ikki son ko‘paytmasi ularning EKUB va EKUK ko‘paytmasiga teng.',
    },
    {
      question: '153 soni nima uchun Armstrong soni deyiladi?',
      options: ['3 ga bo‘linadi', '1³ + 5³ + 3³ = 153', 'Toq son', 'Palindrom'],
      correctIndex: 1,
      explanation: '1 + 125 + 27 = 153.',
    },
    {
      question: 'Funksiyaning qaytish turi `boolean` bo‘lsa, u nima qaytarishi shart?',
      options: ['Butun son', 'true yoki false', 'Matn', 'Hech narsa'],
      correctIndex: 1,
      explanation: 'boolean turi faqat true yoki false qiymat qaytaradi.',
    },
  ],
};

export default lesson6;
