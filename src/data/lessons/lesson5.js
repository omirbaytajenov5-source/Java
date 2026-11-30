const lesson5 = {
  id: 5,
  module_index: 2,
  module_title: '2-modul: Funksiyalar va Rekursiya',
  title: 'Funksiyalar. Bir nechta funksiyalardan foydalanish',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'call-stack-scope',
  labTitle: '3-laboratoriya: Funksiya Call-Stack & Scope Simulyatori',
  goals: [
    'funksiya (metod) tushunchasi va uning zarurligini o‘rganish;',
    'funksiya imzosi (signature), sintaksisi, Method Overloading va Pass-by-value qoidalarini bilib olish;',
    'parametrli va qiymat qaytaruvchi funksiyalarni yaratishni mashq qilish;',
    'Call Stack (chaqiruvlar steki) va o‘zgaruvchilarning qamrov doirasi (scope) bilan tanishish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Funksiya sintaksisi, parametrlar', duration: '18 daq' },
    { label: 'Bir nechta funksiya, scope', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Oshxonadagi "Mikser" va DRY tamoyili',
    story:
      'Tasavvur qiling, har safar sharbat tayyorlamoqchi bo‘lganingizda dvigatel, pichoq va simlarni noldan yig‘ishingizga to‘g‘ri kelsa! Buning o‘rniga oshxonada tayyor "Mikser" bor: unga meva (parametr) solasiz, tugmani bosasiz (chaqirasiz) va u sizga tayyor sharbat (return qiymat) qaytaradi. Dasturlashda ham xuddi shunday: bir xil kodni 5 joyda qayta yozmaslik uchun biz o‘zimizning kichik "mikserlarimiz" — <b>funksiyalar (metodlar)</b>ni yaratamiz.',
    whyNeeded:
      'Katta dasturlar (masalan, o‘yinlar yoki Telegram) minglab qator koddan iborat. Funksiyalar kodni kichik, tushunarli bo‘laklarga ajratish, xatolarni tez topish va DRY ("Don\'t Repeat Yourself" — O‘zingni takrorlama) tamoyiliga amal qilish imkonini beradi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Funksiya nima va uning imzosi (Signature)',
      blocks: [
        {
          type: 'p',
          text: 'Agar dasturingizda ikkita sonning yig‘indisini 5 xil joyda hisoblash kerak bo‘lsa-chi? Har safar bir xil kodni qayta yozish — vaqt yo‘qotish va xatolarga yo‘l ochish demakdir. <b>Funksiya</b> (Java’da <b>metod</b> deb ham ataladi) — bir marta yozib, xohlagancha marta «chaqirish» mumkin bo‘lgan kod bo‘lagi.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🏛️ Siz allaqachon funksiyalardan foydalangansiz!',
          text: '`main()`, `System.out.println()`, `Math.sqrt()`, `scanner.nextInt()` — bularning barchasi tayyor funksiya (metod)lardir.',
        },
        {
          type: 'code',
          code: `static qaytish_turi funksiyaNomi(parametrlar) {\n    // funksiya tanasi\n    return qiymat;\n}`,
        },
        {
          type: 'p',
          text: '<b>Funksiya imzosi (Method Signature):</b> Java bir funksiyani boshqasidan <b>nomi + parametrlar ro‘yxati (turi va soni)</b> orqali ajratadi. Masalan, `qoshish(int a, int b)` ning imzosi `qoshish(int, int)`. Qaytish turi (`int` yoki `void`) imzoga kirmaydi!',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Parametr vs Argument va Method Overloading',
      blocks: [
        {
          type: 'p',
          text: '<b>Parametr</b> — funksiya e’lon qilinganda qavs ichida turgan o‘zgaruvchi (`static int qoshish(int a, int b)` da `a` va `b`). <b>Argument</b> — funksiyani chaqirganda uzatiladigan haqiqiy qiymat (`qoshish(5, 3)` da `5` va `3`).',
        },
        {
          type: 'box',
          variant: 'def',
          title: '📘 Method Overloading (Bir xil nomli funksiyalar)',
          text: 'Java’da bir xil nomli, lekin <b>parametrlari soni yoki turi har xil</b> bo‘lgan bir nechta funksiya yaratish mumkin! Masalan: `qoshish(int a, int b)`, `qoshish(int a, int b, int c)` va `qoshish(double a, double b)`. Java qaysi birini chaqirishni uzatilgan argumentlarga qarab o‘zi topadi.',
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 return darhol funksiyani tugatadi',
          text: '`return` ishga tushgan zahoti, funksiya darhol to‘xtaydi va chaqirgan joyga qiymatni qaytaradi. Agar funksiya hech narsa qaytarmasa, qaytish turi `void` deb yoziladi.',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Call Stack (Chaqiruvlar steki), Pass-by-value va Scope',
      blocks: [
        {
          type: 'p',
          text: '<b>Call Stack (Chaqiruvlar steki):</b> `main()` funksiyasi `kublasi(3)` ni chaqirganda, `main()` vaqtincha pauzaga tushadi va stek (taxlangan qutilar) ustiga `kublasi(3)` qutisi qo‘yiladi. U esa `kvadrat(3)` ni chaqirganda, eng tepaga `kvadrat(3)` qutisi qo‘yiladi. `kvadrat(3)` tugagach (`9` qaytarib), uning qutisi olib tashlanadi, keyin `kublasi(3)` tugaydi (`27`) va nihoyat `main()` davom etadi!',
        },
        {
          type: 'p',
          text: '<b>Pass-by-value (Qiymat uzatish):</b> Java’da funksiyaga `int x = 10;` ni uzatsangiz, funksiyaga `x` ning o‘zi emas, uning <b>nusxasi (10)</b> beriladi. Funksiya ichida parametrni o‘zgartirsangiz ham, `main` dagi asl `x` o‘zgarmaydi!',
        },
        {
          type: 'p',
          text: '<b>Scope (Qamrov doirasi):</b> Funksiya ichida (yoki `{ ... }` blok ichida) e’lon qilingan o‘zgaruvchi — <b>lokal o‘zgaruvchi</b> bo‘lib, u faqat o‘sha funksiya tirik paytida ko‘rinadi. Boshqa funksiya uni ko‘ra olmaydi.',
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Parametrsiz (void) va parametrli funksiyalar',
      code: `import java.util.*;

public class Main {
    static void salomlash() {
        System.out.println("Assalomu alaykum!");
    }

    static void salomlash(String ism) { // Method Overloading!
        System.out.println("Salom, " + ism + "!");
    }

    public static void main(String[] args) {
        salomlash();
        salomlash("Azizbek");
    }
}`,
      output: `Assalomu alaykum!
Salom, Azizbek!`,
      lineByLine: [
        '4-6-qatorlar: Parametrsiz `salomlash()` funksiyasi.',
        '8-10-qatorlar: Xuddi shu nomli, lekin `String ism` parametrli funksiya (Overloading).',
        '13-14-qatorlar: Java argument bor-yo‘qligiga qarab mos funksiyani tanlaydi.',
      ],
    },
    {
      title: '2-misol. Bir nechta funksiyani birgalikda ishlatish (DRY)',
      code: `import java.util.*;

public class Main {
    static int kvadrat(int son) {
        return son * son;
    }

    static int kublasi(int son) {
        return kvadrat(son) * son; // kvadrat() dan foydalanish
    }

    public static void main(String[] args) {
        int natija = kublasi(4);
        System.out.println("4 ning kubi: " + natija);
    }
}`,
      output: `4 ning kubi: 64`,
      lineByLine: [
        '4-6-qatorlar: Sonning kvadratini hisoblab qaytaruvchi funksiya.',
        '8-10-qatorlar: `kublasi` tayyor `kvadrat(son)` funksiyasini chaqirib, natijani `son` ga ko‘paytiradi.',
        '13-qator: `main` dan `kublasi(4)` chaqiriladi → Call Stack: `main` -> `kublasi(4)` -> `kvadrat(4)`.',
      ],
    },
    {
      title: '3-misol. Pass-by-value (Qiymat uzatish) isboti',
      code: `import java.util.*;

public class Main {
    static void ozgartir(int a) {
        a = a + 100;
        System.out.println("Funksiya ichida a = " + a);
    }

    public static void main(String[] args) {
        int x = 10;
        ozgartir(x);
        System.out.println("main ichida x = " + x);
    }
}`,
      output: `Funksiya ichida a = 110
main ichida x = 10`,
      lineByLine: [
        '10-qator: `x` ga 10 qiymati berildi.',
        '11-qator: `ozgartir(x)` chaqirilganda `10` ning nusxasi `a` ga berildi.',
        '5-qator: `a` 110 ga o‘zgardi, lekin `main` dagi `x` hamon 10 ligicha qoldi!',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Lokal o‘zgaruvchini boshqa funksiyada ishlatishga urinish',
      wrongCode: `static void f1() {\n    int x = 10;\n}\nstatic void f2() {\n    System.out.println(x); // XATO: cannot find symbol\n}`,
      rightCode: `static void f2(int x) {\n    System.out.println(x); // TO'G'RI: parametr orqali uzatish\n}`,
      explanation: 'Bir funksiya ichida ochilgan o‘zgaruvchi boshqa funksiyaga ko‘rinmaydi (Scope qoidasi).',
    },
    {
      title: '2. void funksiyadan qiymat qaytarishga urinish',
      wrongCode: `static void yigindi(int a, int b) {\n    return a + b; // XATO: void funksiya qiymat qaytarmaydi\n}`,
      rightCode: `static int yigindi(int a, int b) {\n    return a + b; // TO'G'RI: int turi ko'rsatilgan\n}`,
      explanation: 'Agar funksiya `return` bilan qiymat qaytarsa, `void` o‘rniga o‘sha qiymat turi (`int`, `String`, `boolean`) yozilishi shart.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Funksiya (metod)', def: 'Ma’lum vazifani bajaruvchi, qayta chaqirilishi mumkin bo‘lgan kod bo‘lagi.' },
      { term: 'Parametr / Argument', def: 'Funksiya e’lonidagi o‘zgaruvchi / chaqiruvda uzatiladigan qiymat.' },
      { term: 'Scope', def: 'O‘zgaruvchining ko‘rinadigan va ishlatilishi mumkin bo‘lgan kod qismi.' },
    ],
    reviewQuestions: [
      'Funksiya nima va u nima uchun kerak?',
      'Parametr va argument orasidagi farq nima?',
      'Scope nima?',
    ],
    homework: [
      'Ikkita sondan kattasini qaytaruvchi katta(int a, int b) funksiyasini yozing.',
      'Doira yuzasi va perimetrini hisoblovchi ikkita alohida funksiya yozib, ularni maindan chaqiring.',
      'Agar bitta funksiya ikkita return qatoriga ega bo‘lsa (if ichida bittasi, keyin yana bittasi), qaysi biri bajariladi?',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Ko‘paytirish funksiyasi',
      description: 'Ikkita butun sonning ko‘paytmasini qaytaruvchi `kopaytirish(int a, int b)` funksiyasini yozing va `main` dan chaqirib natijani chiqaring.',
      samples: [{ input: '6 7', output: '42' }],
      hint: '`static int kopaytirish(int a, int b) { return a * b; }`',
      solutionCode: `import java.util.*;

public class Main {
    static int kopaytirish(int a, int b) {
        return a * b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(kopaytirish(a, b));
    }
}`,
      solutionExplanation: 'Funksiya `a * b` ni hisoblab `main` ga qaytaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    // kopaytirish funksiyasini shu yerga yozing\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt(), b = sc.nextInt();\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Juft yoki toqlikni tekshirish',
      description: 'Berilgan sonning juft ekanligini tekshiruvchi `boolean juftmi(int n)` funksiyasini yozing. Juft bo‘lsa `"Juft"`, aks holda `"Toq"` chiqaring.',
      samples: [
        { input: '14', output: 'Juft' },
        { input: '9', output: 'Toq' },
      ],
      hint: '`return n % 2 == 0;`',
      solutionCode: `import java.util.*;

public class Main {
    static boolean juftmi(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(juftmi(n) ? "Juft" : "Toq");
    }
}`,
      solutionExplanation: '`n % 2 == 0` sharti `true` yoki `false` qaytaradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    // juftmi funksiyasi\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Kvadrat funksiyasi yordamida 4-daraja',
      description: 'Bitta `kvadrat(int x)` funksiyasini yozing, so‘ng undan foydalanib `tortinchiDaraja(int x)` funksiyasini (`kvadrat(kvadrat(x))`) yarating.',
      samples: [{ input: '3', output: '81' }],
      hint: '`return kvadrat(kvadrat(x));`',
      solutionCode: `import java.util.*;

public class Main {
    static int kvadrat(int x) {
        return x * x;
    }

    static int tortinchiDaraja(int x) {
        return kvadrat(kvadrat(x));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        System.out.println(tortinchiDaraja(x));
    }
}`,
      solutionExplanation: '3² = 9, 9² = 81. Bir funksiya boshqasini ikki marta chaqiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Doira yuzasi va perimetri',
      description: 'Radius `r` (double) beriladi. `yuza(double r)` (`Math.PI * r * r`) va `perimetr(double r)` (`2 * Math.PI * r`) funksiyalarini yozing va natijalarni 2 xona aniqlikda chiqaring.',
      samples: [{ input: '5', output: 'Yuza: 78.54\nPerimetr: 31.42' }],
      hint: '`System.out.printf("Yuza: %.2f%nPerimetr: %.2f%n", yuza(r), perimetr(r));`',
      solutionCode: `import java.util.*;

public class Main {
    static double yuza(double r) {
        return Math.PI * r * r;
    }

    static double perimetr(double r) {
        return 2 * Math.PI * r;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double r = sc.nextDouble();
        System.out.printf(Locale.US, "Yuza: %.2f%nPerimetr: %.2f%n", yuza(r), perimetr(r));
    }
}`,
      solutionExplanation: '`Locale.US` nuqta bilan formatlashni kafolatlaydi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'Method Overloading: 2 va 3 ta sondan kattasi',
      description: 'Bir xil `katta` nomli ikkita funksiya yozing: `katta(int a, int b)` va `katta(int a, int b, int c)`. Kiritilgan 3 ta sondan eng kattasini chiqaring.',
      samples: [{ input: '12 45 27', output: '45' }],
      hint: '3 parametrli `katta` ichida 2 parametrli `katta(katta(a, b), c)` ni chaqiring!',
      solutionCode: `import java.util.*;

public class Main {
    static int katta(int a, int b) {
        return a > b ? a : b;
    }

    static int katta(int a, int b, int c) {
        return katta(katta(a, b), c);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        System.out.println(katta(a, b, c));
    }
}`,
      solutionExplanation: 'Method Overloading hamda funksiyalarni qayta ishlatishning eng toza namunasi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Funksiya chaqirilganda qavs ichida uzatiladigan haqiqiy qiymat nima deyiladi?',
      options: ['Parametr', 'Argument', 'Scope', 'Return'],
      correctIndex: 1,
      explanation: 'E’londa — parametr, chaqiruvda — argument.',
    },
    {
      question: 'Method Overloading nima?',
      options: [
        'Funksiyani o‘chirish',
        'Bir xil nomli, lekin har xil parametrli funksiyalar yaratish',
        'Funksiyani siklga qo‘yish',
        'void funksiyada return yozish',
      ],
      correctIndex: 1,
      explanation: 'Java parametrlar soni yoki turiga qarab bir xil nomli funksiyalarni ajrata oladi.',
    },
    {
      question: 'Java’da oddiy `int` o‘zgaruvchisi funksiyaga qanday uzatiladi?',
      options: ['Manzili uzatiladi', 'Qiymatining nusxasi (Pass-by-value)', 'O‘chirib yuboriladi', 'Global bo‘ladi'],
      correctIndex: 1,
      explanation: 'Pass-by-value tufayli funksiya ichidagi o‘zgarish tashqaridagi asl o‘zgaruvchiga ta’sir qilmaydi.',
    },
    {
      question: 'Funksiya ichida `return` bajarilgandan keyingi qatorlar nima bo‘ladi?',
      options: ['Baribir ishlaydi', 'Ishlamaydi, funksiya darhol tugaydi', 'Xato beradi', 'Ikki marta ishlaydi'],
      correctIndex: 1,
      explanation: 'return darhol funksiyadan chiqadi.',
    },
    {
      question: 'Scope nima?',
      options: [
        'O‘zgaruvchining ko‘rinish doirasi',
        'Funksiya tezligi',
        'Massiv uzunligi',
        'Xotira xatosi',
      ],
      correctIndex: 0,
      explanation: 'Scope — o‘zgaruvchi ishlatilishi mumkin bo‘lgan kod bloki.',
    },
  ],
};

export default lesson5;
