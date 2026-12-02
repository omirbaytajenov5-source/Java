const lesson7 = {
  id: 7,
  supplement: {
    goal: "Bazaviy holatdan boshlab rekursiv chaqiruvlar va qaytish qiymatlarini kuzatish.",
    outcomes: [
      "Bazaviy va rekursiv qadamni ajratadi",
      "chaqiruvlarning qaytish tartibini qog‘ozda ko‘rsatadi"
    ],
    sections: [
      {
        title: "Kichik masalaga o‘tish",
        paragraphs: [
          "Rekursiv metod o‘zidan kichikroq vazifa uchun o‘zini chaqiradi. Ichma-ich qutilarni ochsangiz, har safar kichikroq quti qoladi. Eng kichik quti to‘xtash holatiga o‘xshaydi.",
          "Bazaviy holat yangi chaqiruv qilmasdan qiymat qaytaradi. `return n + yigindi(n - 1);` satrida ichki natija kelmaguncha qo‘shish yakunlanmaydi."
        ]
      },
      {
        title: "Chaqiruv va qaytish",
        paragraphs: [
          "`yigindi(2)` avval `yigindi(1)` ni, u esa `yigindi(0)` ni chaqiradi. 0 qaytgach 1 + 0, keyin 2 + 1 hisoblanadi. Chaqiruv steki tugallanmagan ishlarni eslab turadi.",
          "Bazaviy holatga yetish uchun n kamayishi shart. `yigindi(n)` ni yana shu n bilan chaqirish stekni to‘ldiradi. Bu yig‘indi uchun 0 javob, faktorialning 0 holatida esa ko‘paytirishning boshlang‘ich qiymati 1."
        ]
      },
      {
        title: "Raqamlarni bittadan ajratish",
        paragraphs: [
          "`n % 10` oxirgi raqamni, `n / 10` esa Java butun bo‘lishida qolgan qismini beradi. Masalan 2084 dan oxirgi raqam 4 olinadi va navbatdagi chaqiruv 208 bilan ishlaydi. Son 0 ga tushganda yangi raqam qolmaydi."
        ]
      },
      {
        title: "Chiqishni qachon yozish kerak?",
        paragraphs: [
          "Sonni rekursiv chaqiruvdan oldin chiqarsangiz, kattadan kichikka tartib hosil bo‘ladi. Chaqiruvdan keyin chiqarsangiz, dastlab eng ichkaridagi kichik son yoziladi. Bu qoida raqamlarni ikkilikka o‘girishda ham kerak.",
          "Ko‘paytirishni takroriy qo‘shish sifatida ko‘ring: uchta 4 yig‘indisi 12. Har qadamda nusxalar sonini bittaga kamaytiring. Nusxa qolmasa, qo‘shiladigan qiymat 0."
        ]
      },
      {
        title: "Fibonachchida ikkita bazaviy qiymat",
        paragraphs: [
          "Ketma-ketlikni 0-indeksdan boshlang: F(0)=0, F(1)=1. Keyingi qiymat oldingi ikki qiymat yig‘indisi. Masalan F(2)=1, F(3)=2. n 2 yoki undan katta bo‘lganda ikkala yangi argument ham kamayadi.",
          "Bir xil kichik chaqiruv turli yo‘llarda takrorlanadi. Shu sababli sodda rekursiv mashqda kirish kichik chegaralanadi. Katta qiymatlarda hisoblash usulini qayta tanlash kerak."
        ]
      },
    ],
    examples: [
      {
        title: "Yig‘indi metodining qaytish zanjiri",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(yigindi(4));\n        System.out.println(yigindi(0));\n    }\n\n    static int yigindi(int n) {\n        if (n == 0) return 0;\n        return n + yigindi(n - 1);\n    }\n}",
        output: "10\n0",
        steps: [
          "Kirish talab qilinmaydi. `yigindi(4)` chaqiruvi 3, 2, 1 va 0 gacha tushadi.",
          "Bazaviy 0 dan keyin qiymatlar 1, 3, 6 va 10 bo‘lib qaytadi. Birinchi qatorda 10 chiqadi.",
          "`yigindi(0)` darhol 0 qaytaradi. Bu ikkinchi qator."
        ]
      },
      {
        title: "Raqamlar sonini rekursiya bilan topish",
        input: "305",
        output: "3",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(raqamlarSoni(n));\n    }\n\n    static int raqamlarSoni(int n) {\n        if (n < 10) return 1;\n        return 1 + raqamlarSoni(n / 10);\n    }\n}",
        steps: [
          "Kirishdagi 305 `int` sifatida o‘qiladi. Misol manfiy bo‘lmagan sonlarni qabul qiladi.",
          "`n / 10` eng oxirgi raqamni olib tashlaydi: 305 dan 30, 30 dan 3 qoladi.",
          "3 bir xonali, shuning uchun bazaviy holat 1 qaytaradi. Ikki ichki qadam bittadan qo‘shadi va `3` chiqadi. 0 ham bitta raqam hisoblanadi."
        ]
      },
      {
        title: "Raqamlar yig‘indisini rekursiya bilan topish",
        input: "305",
        output: "8",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(raqamlarYigindisi(n));\n    }\n\n    static int raqamlarYigindisi(int n) {\n        if (n == 0) return 0;\n        return n % 10 + raqamlarYigindisi(n / 10);\n    }\n}",
        steps: [
          "Kirishdagi 305 son sifatida o‘qiladi. Dastur manfiy bo‘lmagan butun sonlar uchun yozilgan.",
          "Har qadamda qoldiq oxirgi raqamni, butun bo‘lish esa keyingi argumentni beradi. Qoldiqlar 5, 0 va 3, keyingi argumentlar 30, 3 va 0 bo‘ladi.",
          "Bazaviy 0 qaytgach qiymatlar qo‘shiladi. Natija 5 + 0 + 3 = 8."
        ]
      },
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "0 dan n gacha yig‘indi",
        text: "0 dan n gacha yig‘indini rekursiya bilan chiqaring. n manfiy emas.",
        constraints: "0 ≤ n ≤ 100. Rekursiv metoddan foydalaning. Faqat jami sonni chiqaring.",
        samples: [
          {
            input: "3",
            output: "6"
          },
          {
            input: "0",
            output: "0"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Raqamlar yig‘indisi",
        text: "Manfiy bo‘lmagan sonning raqamlari yig‘indisini rekursiya bilan toping.",
        constraints: "0 ≤ n ≤ 1000000000. Kirish bitta butun son, chiqish raqamlar yig‘indisi.",
        samples: [
          {
            input: "2084",
            output: "14"
          },
          {
            input: "10001",
            output: "2"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Faktorial",
        text: "0 ≤ n ≤ 10 uchun n faktorialini rekursiya bilan hisoblang.",
        constraints: "0 ≤ n ≤ 10. `0!` qiymati 1. Faqat faktorialni chiqaring.",
        samples: [
          {
            input: "5",
            output: "120"
          },
          {
            input: "0",
            output: "1"
          }
        ]
      }
    ],
    recap: "Bazaviy holat yangi chaqiruv qilmaydi. Har qadam parametrni shu holatga yaqinlashtiradi.",
    questions: [
      "n o‘zgarmasa nima bo‘ladi?",
      "yigindi(0) nega 0 qaytaradi?"
    ],
    readiness: "To‘xtash shartini tanlash, parametr kamayishini tekshirish va kichik kirish uchun chaqiruvlar jadvalini tuzish."
  },
  module_index: 2,
  module_title: '2-modul: Funksiyalar va Rekursiya',
  title: 'Rekursiya',
  duration: '45 daqiqa',
  type: 'Nazariy + amaliy',
  tools: 'Kompyuter, IDE',
  labId: 'recursion-viz',
  labTitle: '4-laboratoriya: Rekursiya Call-Stack Vizualizatori',
  goals: [
    'rekursiya tushunchasi va uning ishlash mantig‘ini o‘rganish;',
    'rekursiv funksiyaning majburiy qismlari (bazaviy holat, rekursiv chaqiruv) bilan tanishish;',
    'faktorial(4) va fibonachchi(5) chaqiruvlar daraxti hamda takroriy hisoblashlar muammosini tushunish;',
    'rekursiya va oddiy sikl orasidagi farqni hamda StackOverflowError sababini bilib olish.',
  ],
  timeDistribution: [
    { label: 'Tashkiliy qism, kirish', duration: '5 daq' },
    { label: 'Rekursiya tushunchasi, faktorial', duration: '18 daq' },
    { label: 'Rekursiya vs sikl, xatolar', duration: '12 daq' },
    { label: 'Amaliy misollar', duration: '5 daq' },
    { label: 'Mustahkamlash va yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Matryoshka qo‘g‘irchoqlari va Qarshi turgan ikki oyna',
    story:
      'Ikkita oyna bir-biriga qarab turgan holatni ko‘rganmisiz? Ichida yana oyna, uning ichida yana bittasi! Yoki ruscha "Matryoshka" qo‘g‘irchog‘ini ochsangiz, ichidan kichikroq matryoshka chiqadi, uni ochsangiz yanada kichigi — toki eng kichik, ochilmaydigan qo‘g‘irchoqqa (Bazaviy holatga!) yetguningizcha. Dasturlashda ham xuddi shunday: funksiya katta masalani kichikroq xuddi shunday masalaga bo‘lib, <b>o‘zini-o‘zi chaqiradi</b>.',
    whyNeeded:
      'Papka ichidagi barcha fayllarni qidirish (papka ichida yana papka bor!), shaxmat o‘yinida yurishlarni hisoblash, daraxtsimon menyular va murakkab algoritmlar aynan rekursiya yordamida bir necha qator kod bilan yoziladi.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Rekursiyaning 2 ta majburiy qismi',
      blocks: [
        {
          type: 'box',
          variant: 'def',
          title: '📘 Ta’rif',
          text: '<b>Rekursiya</b> — funksiyaning o‘z ichida o‘zini-o‘zi chaqirishi. Har qanday to‘g‘ri rekursiv funksiya ikkita majburiy qismga ega bo‘lishi kerak:\n1. <b>Bazaviy holat (Base Case):</b> Rekursiyani to‘xtatuvchi shart (eng kichik matryoshka).\n2. <b>Rekursiv qadam (Recursive Step):</b> Masalani kichraytirib, funksiyaning o‘zini qayta chaqirish.',
        },
        {
          type: 'box',
          variant: 'warn',
          title: '⚠️ StackOverflowError',
          text: "Rekursiya to‘xtash holatiga yetmasa, chaqiruvlar stekda yig‘iladi va Java oxir-oqibat `StackOverflowError` chiqaradi. Bazaviy shartni yozish bilan birga har yangi argument shu shartga yaqinlashayotganini ham tekshiring.",
        },
      ],
    },
    {
      sn: '§2',
      title: 'Klassik misol: faktorial(4) qadam-baqadam',
      blocks: [
        {
          type: 'p',
          text: 'Faktorial (`n!`) — 1 dan `n` gacha barcha sonlar ko‘paytmasi. Matematik ta’rifi: `n! = n × (n - 1)!` va `0! = 1`. Rekursiya avval «pastga» (bazaviy holatgacha) tushadi, so‘ng natijalar «yuqoriga» ko‘tarilib ko‘paytiriladi:',
        },
        {
          type: 'table',
          headers: ['Chaqiruv', 'Kutmoqda (pastga tushish)', 'Qaytish qiymati (yuqoriga)'],
          rows: [
            ['`faktorial(4)`', '`4 × faktorial(3)`', '`4 × 6 = 24`'],
            ['`faktorial(3)`', '`3 × faktorial(2)`', '`3 × 2 = 6`'],
            ['`faktorial(2)`', '`2 × faktorial(1)`', '`2 × 1 = 2`'],
            ['`faktorial(1)`', '`1 × faktorial(0)`', '`1 × 1 = 1`'],
            ['`faktorial(0)`', '`= 1` (Bazaviy holat!)', '`1`'],
          ],
        },
        {
          type: 'svg',
          caption: 'faktorial(4) rekursiv chaqiruvlar zanjiri: pastga tushish va yuqoriga qaytish',
          svg: `<svg viewBox="0 0 640 220" class="w-full max-w-xl mx-auto" role="img" aria-label="faktorial(4) rekursiv chaqiruvlar zanjiri">
            <defs>
              <marker id="gar5" markerWidth="10" markerHeight="10" refX="7.5" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="currentColor"></polygon>
              </marker>
            </defs>
            <g font-size="12" font-family="monospace">
              <rect x="10" y="10" width="130" height="34" rx="7" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <text x="75" y="32" text-anchor="middle" fill="#6366f1" font-weight="bold">faktorial(4)</text>
              <rect x="150" y="52" width="130" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
              <text x="215" y="74" text-anchor="middle" fill="currentColor">faktorial(3)</text>
              <rect x="290" y="94" width="130" height="34" rx="7" fill="none" stroke-width="2" stroke="#6366f1"></rect>
              <text x="355" y="116" text-anchor="middle" fill="#6366f1" font-weight="bold">faktorial(2)</text>
              <rect x="430" y="136" width="130" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
              <text x="495" y="158" text-anchor="middle" fill="currentColor">faktorial(1)</text>
              <rect x="500" y="178" width="130" height="34" rx="7" fill="none" stroke-width="2" stroke="#10b981"></rect>
              <text x="565" y="200" text-anchor="middle" fill="#10b981" font-weight="bold">faktorial(0)=1</text>
              <line x1="75" y1="44" x2="200" y2="55" stroke="currentColor" stroke-width="1.3" marker-end="url(#gar5)"></line>
              <line x1="215" y1="86" x2="340" y2="97" stroke="currentColor" stroke-width="1.3" marker-end="url(#gar5)"></line>
              <line x1="355" y1="128" x2="480" y2="139" stroke="currentColor" stroke-width="1.3" marker-end="url(#gar5)"></line>
              <line x1="495" y1="170" x2="545" y2="181" stroke="currentColor" stroke-width="1.3" marker-end="url(#gar5)"></line>
            </g>
          </svg>`,
        },
      ],
    },
    {
      sn: '§3',
      title: 'Fibonachchi(5) chaqiruvlar daraxti va Takroriy hisoblashlar muammosi',
      blocks: [
        {
          type: 'p',
          text: 'Fibonachchi ketma-ketligi: `0, 1, 1, 2, 3, 5, 8, 13, ...` — har bir son o‘zidan oldingi ikkitasining yig‘indisi (`fib(n) = fib(n-1) + fib(n-2)`). E’tibor bering, `fib(5)` ni hisoblash uchun funksiya naq <b>15 marta</b> chaqiriladi, chunki `fib(3)` 2 marta, `fib(2)` 3 marta qayta-qayta hisoblanadi!',
        },
        {
          type: 'svg',
          caption: 'fibonachchi(5) chaqiruvlar daraxti: takroriy hisoblashlar (masalan, fib(3) va fib(2)) yaqqol ko‘rinadi',
          svg: `<svg viewBox="0 0 640 240" class="w-full max-w-2xl mx-auto" role="img" aria-label="fibonachchi(5) chaqiruvlar daraxti">
            <g font-size="11" font-family="monospace" text-anchor="middle">
              <!-- Level 0 -->
              <rect x="285" y="8" width="70" height="26" rx="6" fill="none" stroke="#6366f1" stroke-width="2"/>
              <text x="320" y="25" fill="#6366f1" font-weight="bold">fib(5)</text>
              <!-- Level 1 -->
              <line x1="305" y1="34" x2="170" y2="56" stroke="currentColor" stroke-width="1.2"/>
              <line x1="335" y1="34" x2="470" y2="56" stroke="currentColor" stroke-width="1.2"/>
              <rect x="135" y="56" width="70" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.4"/>
              <text x="170" y="73" fill="currentColor">fib(4)</text>
              <rect x="435" y="56" width="70" height="26" rx="6" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
              <text x="470" y="73" fill="#f59e0b" font-weight="bold">fib(3)</text>
              <!-- Level 2 -->
              <line x1="155" y1="82" x2="90" y2="108" stroke="currentColor" stroke-width="1.2"/>
              <line x1="185" y1="82" x2="250" y2="108" stroke="currentColor" stroke-width="1.2"/>
              <line x1="455" y1="82" x2="400" y2="108" stroke="currentColor" stroke-width="1.2"/>
              <line x1="485" y1="82" x2="540" y2="108" stroke="currentColor" stroke-width="1.2"/>
              <rect x="55" y="108" width="70" height="24" rx="6" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
              <text x="90" y="124" fill="#f59e0b" font-weight="bold">fib(3)</text>
              <rect x="215" y="108" width="70" height="24" rx="6" fill="none" stroke="#10b981" stroke-width="1.5"/>
              <text x="250" y="124" fill="#10b981">fib(2)</text>
              <rect x="365" y="108" width="70" height="24" rx="6" fill="none" stroke="#10b981" stroke-width="1.5"/>
              <text x="400" y="124" fill="#10b981">fib(2)</text>
              <rect x="505" y="108" width="70" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="1.2"/>
              <text x="540" y="124" fill="currentColor">fib(1)=1</text>
              <!-- Level 3 -->
              <line x1="75" y1="132" x2="45" y2="160" stroke="currentColor" stroke-width="1"/>
              <line x1="105" y1="132" x2="135" y2="160" stroke="currentColor" stroke-width="1"/>
              <line x1="238" y1="132" x2="215" y2="160" stroke="currentColor" stroke-width="1"/>
              <line x1="262" y1="132" x2="285" y2="160" stroke="currentColor" stroke-width="1"/>
              <line x1="388" y1="132" x2="365" y2="160" stroke="currentColor" stroke-width="1"/>
              <line x1="412" y1="132" x2="435" y2="160" stroke="currentColor" stroke-width="1"/>
              <rect x="15" y="160" width="60" height="22" rx="5" fill="none" stroke="#10b981"/>
              <text x="45" y="175" fill="#10b981">fib(2)</text>
              <rect x="105" y="160" width="60" height="22" rx="5" fill="none" stroke="currentColor"/>
              <text x="135" y="175" fill="currentColor">f(1)=1</text>
              <rect x="185" y="160" width="60" height="22" rx="5" fill="none" stroke="currentColor"/>
              <text x="215" y="175" fill="currentColor">f(1)=1</text>
              <rect x="255" y="160" width="60" height="22" rx="5" fill="none" stroke="currentColor"/>
              <text x="285" y="175" fill="currentColor">f(0)=0</text>
              <rect x="335" y="160" width="60" height="22" rx="5" fill="none" stroke="currentColor"/>
              <text x="365" y="175" fill="currentColor">f(1)=1</text>
              <rect x="405" y="160" width="60" height="22" rx="5" fill="none" stroke="currentColor"/>
              <text x="435" y="175" fill="currentColor">f(0)=0</text>
              <!-- Level 4 -->
              <line x1="35" y1="182" x2="20" y2="205" stroke="currentColor" stroke-width="1"/>
              <line x1="55" y1="182" x2="75" y2="205" stroke="currentColor" stroke-width="1"/>
              <text x="20" y="220" fill="currentColor">f(1)=1</text>
              <text x="75" y="220" fill="currentColor">f(0)=0</text>
            </g>
          </svg>`,
        },
      ],
    },
    {
      sn: '§4',
      title: 'Rekursiya va oddiy sikl taqqoslamasi',
      blocks: [
        {
          type: 'table',
          headers: ['Xususiyat', 'Sikl (for/while)', 'Rekursiya'],
          rows: [
            ['Tushunish qulayligi', 'oddiy holatlarda oson', 'daraxtlar/bo‘lish masalalarida tabiiyroq'],
            ['Xotira sarfi', "Agar sikl o‘lchami o‘sadigan yangi tuzilma yaratmasa, qo‘shimcha O(1)", 'ko‘proq (har chaqiruv Call Stack da joy egallaydi)'],
            ['Chegara xatosi xavfi', 'cheksiz sikl', 'StackOverflowError'],
          ],
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Rekursiv faktorial',
      code: `import java.util.*;

public class Main {
    static int faktorial(int n) {
        if (n == 0) {           // bazaviy holat
            return 1;
        }
        return n * faktorial(n - 1); // rekursiv chaqiruv
    }

    public static void main(String[] args) {
        System.out.println("4! = " + faktorial(4));
        System.out.println("5! = " + faktorial(5));
    }
}`,
      output: `4! = 24
5! = 120`,
      lineByLine: [
        '5-7-qatorlar: `n == 0` bo‘lganda 1 qaytarib to‘xtaydi.',
        '8-qator: `n` ni `faktorial(n - 1)` ga ko‘paytiradi.',
      ],
    },
    {
      title: '2-misol. Fibonachchi sonlari (va chaqiruvlar soni)',
      code: `import java.util.*;

public class Main {
    static int chaqiruvlar = 0;

    static int fibonachchi(int n) {
        chaqiruvlar++;
        if (n <= 1) return n;
        return fibonachchi(n - 1) + fibonachchi(n - 2);
    }

    public static void main(String[] args) {
        System.out.println("fib(5) = " + fibonachchi(5));
        System.out.println("Jami chaqiruvlar: " + chaqiruvlar);
    }
}`,
      output: `fib(5) = 5
Jami chaqiruvlar: 15`,
      lineByLine: [
        '8-qator: `n == 0` da 0, `n == 1` da 1 qaytaradi (bazaviy holat).',
        '9-qator: Ikkita shoxga bo‘linib o‘zini chaqiradi.',
        '14-qator: Atigi `fib(5)` uchun 15 marta chaqiruv bo‘lganini ko‘ramiz!',
      ],
    },
    {
      title: '3-misol. Sonning raqamlari sonini rekursiya bilan topish',
      code: `import java.util.*;

public class Main {
    static int raqamSoni(int n) {
        if (n < 10) return 1; // bazaviy holat: 1 xonali son
        return 1 + raqamSoni(n / 10);
    }

    public static void main(String[] args) {
        System.out.println("4321 raqamlari: " + raqamSoni(4321));
    }
}`,
      output: `4321 raqamlari: 4`,
      lineByLine: [
        '5-qator: Son 10 dan kichik bo‘lsa, unda 1 ta raqam bor.',
        '6-qator: `n / 10` oxirgi raqamni olib tashlaydi va 1 qo‘shib rekursiv davom etadi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Bazaviy holatni yozmaslik',
      wrongCode: `static int f(int n) {\n    return n * f(n - 1); // StackOverflowError!\n}`,
      rightCode: `static int f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}`,
      explanation: 'To‘xtash sharti bo‘lmasa, funksiya manfiy sonlarga ham cheksiz kirib ketadi.',
    },
    {
      title: '2. Bazaviy holatga yaqinlashmaslik',
      wrongCode: `static int yigindi(int n) {\n    if (n == 0) return 0;\n    return n + yigindi(n); // n o'zgarmadi!\n}`,
      rightCode: `static int yigindi(int n) {\n    if (n == 0) return 0;\n    return n + yigindi(n - 1); // n kamaymoqda\n}`,
      explanation: 'Har bir chaqiruvda parametr albatta bazaviy holatga yaqinlashishi kerak.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'Rekursiya', def: 'Funksiyaning o‘zini-o‘zi chaqirishi.' },
      { term: 'Bazaviy holat', def: 'Rekursiyani to‘xtatuvchi shart.' },
      { term: 'StackOverflowError', def: 'Rekursiya cheksiz davom etganda yuzaga keluvchi xato.' },
    ],
    reviewQuestions: [
      'Rekursiya nima va uning ikkita majburiy qismi qanday?',
      'Bazaviy holat bo‘lmasa nima yuz beradi?',
      'Rekursiya va sikl orasidagi asosiy farqlarni ayting.',
    ],
    homework: [
      'Berilgan sondan 1 gacha bo‘lgan sonlarni teskari tartibda (kamayish bilan) chiqaruvchi rekursiv funksiya yozing.',
      'Ikkita sonning ko‘paytmasini faqat qo‘shish amali va rekursiya yordamida hisoblovchi funksiya yozing.',
      'fibonachchi(5) ni hisoblashda funksiya nechta marta chaqirilishini daraxt chizib hisoblang (15 marta!).',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: '1 dan n gacha yig‘indi (Rekursiya)',
      description: "0 ≤ n ≤ 100. 1 dan n gacha sonlar yig‘indisini rekursiya bilan toping. n=0 bo‘lsa yig‘indi 0.",
      samples: [{ input: '5', output: '15' }],
      hint: '`if (n <= 1) return n; return n + yigindi(n - 1);`',
      solutionCode: `import java.util.*;

public class Main {
    static int yigindi(int n) {
        if (n <= 1) return n;
        return n + yigindi(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(yigindi(sc.nextInt()));
    }
}`,
      solutionExplanation: 'Har qadamda `n` qo‘shiladi va masala `n - 1` ga kichrayadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'n dan 1 gacha kamayish tartibida chiqarish',
      description: "1 ≤ n ≤ 100. Har chaqiruvda joriy sonni yozib, keyingi chaqiruvga bittaga kichik son uzating. Natija n dan 1 gacha bitta qatorda bo‘sh joy bilan ajratilsin.",
      samples: [{ input: '5', output: '5 4 3 2 1' }],
      hint: 'Avval `System.out.print(n + " ");`, keyin `chopEt(n - 1);` chaqiring.',
      solutionCode: `import java.util.*;

public class Main {
    static void chopEt(int n) {
        if (n <= 0) return;
        System.out.print(n + " ");
        chopEt(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        chopEt(sc.nextInt());
    }
}`,
      solutionExplanation: 'Chiqarish rekursiv chaqiruvdan oldin turgani uchun sonlar kamayish tartibida chiqadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Raqamlar sonini topish',
      description: "0 ≤ n ≤ 1000000000. Rekursiya yordamida o‘nlikdagi raqamlar sonini chiqaring. Nol bitta raqam hisoblanadi.",
      samples: [
        {
          input: "4321",
          output: "4"
        },
        {
          input: "0",
          output: "1"
        }
      ],
      hint: '`if (n < 10) return 1; return 1 + soni(n / 10);`',
      solutionCode: `import java.util.*;

public class Main {
    static int soni(int n) {
        if (n < 10) return 1;
        return 1 + soni(n / 10);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(soni(sc.nextInt()));
    }
}`,
      solutionExplanation: '`n / 10` sonni har safar bitta raqamga qisqartiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Qo‘shish orqali ko‘paytirish',
      description: "1 ≤ a, b ≤ 100. Ko‘paytirish operatoridan foydalanmasdan, qo‘shish va rekursiya bilan a va b ko‘paytmasini hisoblang.",
      samples: [{ input: '4 3', output: '12' }],
      hint: '`if (b == 0) return 0; return a + kopaytir(a, b - 1);`',
      solutionCode: `import java.util.*;

public class Main {
    static int kopaytir(int a, int b) {
        if (b == 0) return 0;
        return a + kopaytir(a, b - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(kopaytir(sc.nextInt(), sc.nextInt()));
    }
}`,
      solutionExplanation: '`a` sonini `b` marta o‘ziga qo‘shadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: 'n-chi Fibonachchi soni',
      description: "0 ≤ n ≤ 20. F(0)=0, F(1)=1. Keyingi qiymatlar oldingi ikkitasining yig‘indisi. n-indeksdagi qiymatni rekursiv metod orqali chiqaring.",
      samples: [{ input: '7', output: '13' }],
      hint: '`if (n <= 1) return n; return fib(n - 1) + fib(n - 2);`',
      solutionCode: `import java.util.*;

public class Main {
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(fib(sc.nextInt()));
    }
}`,
      solutionExplanation: '`fib(7) = 13` (0, 1, 1, 2, 3, 5, 8, 13).',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: 'Rekursiv funksiyaning ikkita majburiy qismi qaysilar?',
      options: [
        'for va while',
        'Bazaviy holat va rekursiv chaqiruv',
        'String va char',
        'Scanner va System.out',
      ],
      correctIndex: 1,
      explanation: 'Bazaviy holat to‘xtatadi, rekursiv chaqiruv masalani kichraytiradi.',
    },
    {
      question: 'Bazaviy holat bo‘lmasa qanday xato yuz beradi?',
      options: ['NullPointerException', 'StackOverflowError', 'ArrayIndexOutOfBoundsException', 'Xato chiqmaydi'],
      correctIndex: 1,
      explanation: 'Call Stack xotirasi to‘lib ketadi va StackOverflowError beradi.',
    },
    {
      question: '`faktorial(4)` nechaga teng?',
      options: ['10', '16', '24', '120'],
      correctIndex: 2,
      explanation: '4 * 3 * 2 * 1 = 24.',
    },
    {
      question: '`fibonachchi(5)` ni oddiy rekursiya bilan hisoblashda funksiya jami necha marta chaqiriladi?',
      options: ['5 marta', '8 marta', '15 marta', '25 marta'],
      correctIndex: 2,
      explanation: 'Daraxt bo‘yicha 15 ta chaqiruv amalga oshiriladi.',
    },
    {
      question: 'Rekursiya va oddiy siklning xotira sarfi bo‘yicha farqi qanday?',
      options: [
        'Rekursiya kamroq xotira sarflaydi',
        'Rekursiya ko‘proq xotira sarflaydi (Call Stack)',
        'Bir xil',
        'Sikl xotira ishlatmaydi',
      ],
      correctIndex: 1,
      explanation: 'Har bir rekursiv chaqiruv stekda alohida kadr (frame) ochadi.',
    },
  ],
};

export default lesson7;
