const lesson2 = {
  id: 2,
  supplement: {
    goal: "Belgilar orasidan raqamlarni ajratish va ularning qiymatini hisoblash.",
    outcomes: [
      "Belgi qiymatlarini sanaydi va ikki indeks yordamida palindromni tekshiradi"
    ],
    sections: [
      {
        title: "Belgini turiga qarab ajratish",
        paragraphs: [
          "`char[]` massivini yorliqdagi belgilar qatori deb tasavvur qiling. `for (char c : a)` har qadamda keyingi belgini `c` ga beradi. Raqam kodi bilan hisoblashdan oldin `c >= '0' && c <= '9'` shartini tekshiring.",
          "`A4B0` da A va B o‘tib ketadi. `'4' - '0'` qiymati 4, `'0' - '0'` qiymati 0. Hisoblagich 2, yig‘uvchi 4 bo‘ladi. `jami += c` yozilsa, qiymatlar o‘rniga 52 va 48 kodlari qo‘shiladi."
        ]
      },
      {
        title: "Harf registrini bir xil qilish",
        paragraphs: [
          "`Character.toLowerCase(c)` katta lotin harfini mos kichik harfga aylantiradi. Natijani alohida o‘zgaruvchiga saqlab, `a`, `e`, `i`, `o`, `u` bilan solishtiring. `MaktAb` da ikkala A bir xil ko‘rinishga kelib sanaladi."
        ]
      },
      {
        title: "So‘zni ikki chetdan solishtirish",
        paragraphs: [
          "Palindrom chapdan va o‘ngdan bir xil o‘qiladi. `chap = 0`, `ong = a.length - 1` deb boshlang. Teng juftlikdan so‘ng chap indeksni oshiring, o‘ng indeksni kamaytiring.",
          "`kiyik` da k/k va i/i tekshiriladi. O‘rtadagi y o‘ziga mos. Birinchi nomos juftlik javobni belgilaydi. `ong = a.length` mavjud bo‘lmagan indeksdan boshlaydi."
        ]
      },
      {
        title: "Belgini qidirish va shartlarni alohida eslab qolish",
        paragraphs: [
          "Tanlangan harf necha marta borligini topishda har bir belgini `==` bilan shu harfga solishtiring. `A` bilan `a` ASCII’da turli belgilar. Ikki harf kodining masofasi kerak bo‘lsa, kichikdan kattani yoki kattadan kichikni ayirganingizdan qat’i nazar `Math.abs` ayirma modulini beradi. Teng harflarda masofa 0.",
          "Bitta satr bir necha talabga javob berishini tekshirishda katta harf uchradimi, kichik harf uchradimi va raqam uchradimi degan uchta belgi saqlang. Biror talab bajarilganini bilsangiz, keyingi belgida o‘sha xotirani tozalab yubormang."
        ]
      },
    ],
    examples: [
      {
        title: "Yorliqdagi raqamlar soni va yig‘indisi",
        code: "public class Main {\n    public static void main(String[] args) {\n        int soni = 0, jami = 0;\n        for (char c : \"A3B5\".toCharArray()) {\n            if (c >= '0' && c <= '9') {\n                soni++;\n                jami += c - '0';\n            }\n        }\n        System.out.println(soni + \" \" + jami);\n    }\n}",
        output: "2 8",
        steps: [
          "Massiv `A3B5` yozuvidan tuziladi. Boshlang‘ich hisoblagich va yig‘indi 0.",
          "A va B raqam shartiga mos kelmaydi. 3 ni ko‘rganda soni 1, jami 3, 5 ni ko‘rganda soni 2, jami 8 bo‘ladi.",
          "Natijada bir qatorda `2 8` chiqadi."
        ]
      },
      {
        title: "Ikki tomondan tekshirish",
        input: "kiyik",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char[] a = sc.next().toCharArray();\n        int chap = 0, ong = a.length - 1;\n        while (chap < ong && a[chap] == a[ong]) {\n            chap++;\n            ong--;\n        }\n        System.out.println(chap >= ong ? \"Ha\" : \"Yo'q\");\n    }\n}",
        output: "Ha",
        steps: [
          "Kirishdagi `kiyik` so‘zi belgilar massiviga aylanadi. Chegaralar 0 va 4.",
          "Chap va o‘ng belgilar teng bo‘lgan ikki qadamdan keyin indekslar 2 da uchrashadi.",
          "`chap >= ong` rost bo‘lgani uchun `Ha` chiqadi."
        ]
      }
    ],
    practice: [
      {
        level: "Boshlang‘ich",
        title: "Raqamlar soni va yig‘indisi",
        text: "Bitta yorliqdagi ASCII raqamlarini sanang, so‘ng qiymatlari yig‘indisini yozing.",
        constraints: "1–50 ta ASCII lotin harfi yoki raqam, bo‘sh joysiz. Ikki sonni bitta bo‘sh joy bilan ajrating.",
        samples: [
          {
            input: "B0C4",
            output: "2 4"
          },
          {
            input: "abc",
            output: "0 0"
          }
        ]
      },
      {
        level: "O‘rta",
        title: "Unlilarni topish",
        text: "Lotin harflari berilgan. Registrni hisobga olmasdan a, e, i, o, u harflarini sanang.",
        constraints: "1–50 ta ASCII lotin harfi. Faqat a, e, i, o, u va ularning katta shakllari sanaladi.",
        samples: [
          {
            input: "MaktAb",
            output: "2"
          },
          {
            input: "BCDf",
            output: "0"
          }
        ]
      },
      {
        level: "Murakkab",
        title: "Palindromni aniqlash",
        text: "Kichik lotin harflaridan tuzilgan so‘z palindrom bo‘lsa Ha, aks holda Yo'q chiqaring.",
        constraints: "1–50 ta kichik ASCII lotin harfi. Chiqish aynan `Ha` yoki `Yo'q`.",
        samples: [
          {
            input: "kitob",
            output: "Yo'q"
          },
          {
            input: "alla",
            output: "Ha"
          }
        ]
      }
    ],
    recap: "Raqamni avval tekshiring, keyin `'0'` ni ayiring. Palindrom ikki chetdan tekshiriladi.",
    questions: [
      "Nega raqam oralig‘ini oldin tekshiramiz?",
      "Ikki indeks qachon uchrashadi?"
    ],
    readiness: "Hisoblagichni yig‘indidan farqlash, belgini tekshirib o‘girish va ikki indeksni uchrashtirish."
  },
  module_index: 1,
  module_title: '1-modul: Belgilar va Satrlar',
  title: 'Amaliy mashg‘ulot: char, char[]',
  duration: '45 daqiqa',
  type: 'Amaliy mashg‘ulot',
  tools: 'Kompyuter, IDE',
  labId: 'ascii-char',
  labTitle: '1-laboratoriya: ASCII & char Konvertor',
  goals: [
    'char va char[] bo‘yicha bilimlarni amaliyotda mustahkamlash;',
    'ASCII kodlar bilan real masalalarni yechishni mashq qilish;',
    'belgilar massivini tahlil qilish (unlilar, undoshlar, raqamlar sonini hisoblash) ko‘nikmasini rivojlantirish.',
  ],
  timeDistribution: [
    { label: 'Uy vazifasini tekshirish', duration: '5 daq' },
    { label: 'Namunaviy masalani birga yechish', duration: '12 daq' },
    { label: 'Mustaqil amaliy ish', duration: '23 daq' },
    { label: 'Natijalarni tekshirish, yakun', duration: '5 daq' },
  ],
  intro: {
    hookTitle: 'Kassa chekidagi raqamlarni hisoblash',
    story:
      'Tasavvur qiling, do‘kon skaneri mahsulot narxini matn ko‘rinishida "472" deb o‘qidi. Kompyuter uchun bu hali son emas — uchta belgi: \'4\', \'7\', \'2\'. Agar siz ularni shunchaki qo‘shsangiz, 52 + 55 + 50 = 157 chiqib qoladi! Bugun biz raqam belgilarini haqiqiy songa aylantirish va belgilar massivini tahlil qilish sirlarini amalda qo‘llaymiz.',
    whyNeeded:
      'Olimpiada masalalarida, katta sonlarni (100 xonali son!) hisoblashda va matn tahlilida belgilarni songa aylantirish (`c - \'0\'`) hamda massivlarni aylanish eng ko‘p ishlatiladigan usuldir.',
  },
  theory: [
    {
      sn: '§1',
      title: 'Kirish va Unli/Undosh tahlili',
      blocks: [
        {
          type: 'p',
          text: 'O‘tgan darsda `char` ning eng muhim sirini — u aslida son ekanligini — o‘rgandingiz. Bugun shu bilimni amaliyotga tatbiq qilamiz: matnlarni tahlil qilish, harflarni o‘zgartirish va oddiy shifrlash kabi qiziqarli masalalarni yechamiz.',
        },
        {
          type: 'box',
          variant: 'ex',
          title: '🧩 Namunaviy masala',
          text: '`char[]` massivida saqlangan so‘zdagi unli va undosh harflar sonini alohida-alohida hisoblovchi dastur tuzing. Massivning har bir elementi (`for-each` sikli `for (char harf : soz)`) bilan tekshiriladi va mos hisoblagich oshiriladi.',
        },
      ],
    },
    {
      sn: '§2',
      title: 'Belgi-raqamni haqiqiy songa aylantirish (`c - \'0\'` triki)',
      blocks: [
        {
          type: 'p',
          text: 'Ba’zan matndagi raqam belgisini (masalan, `\'5\'`) haqiqiy songa (`5`) aylantirish kerak bo‘ladi. Buning uchun quyidagi mashhur trikdan foydalaniladi:',
        },
        {
          type: 'code',
          code: `char c = '5';\nint son = c - '0'; // 5`,
        },
        {
          type: 'box',
          variant: 'tip',
          title: '💡 Bu nima uchun ishlaydi?',
          text: "ASCII raqamlarining kodlari ketma-ket: `'0'` 48, `'5'` 53. Faqat `'0'`–`'9'` oralig‘i tekshirilgandan keyin `c - '0'` raqam qiymatini beradi. `Character.isDigit(c)` boshqa Unicode raqamlarini ham tanishi mumkin; ularga bu ayirishni umumlashtirmang.",
        },
      ],
    },
    {
      sn: '§3',
      title: 'Palindrom va ikki ko‘rsatkich (Two Pointers) usuli',
      blocks: [
        {
          type: 'p',
          text: "Palindrom ikki chetdan bir xil o‘qiladi, masalan `alla` yoki `kiyik`. Qo‘shimcha nusxa yaratmasdan indekslarni 0 va `length - 1` dan bir-biriga yaqinlashtiring. Birinchi nomos juftlikda tekshiruvni tugating.",
        },
      ],
    },
  ],
  codeExamples: [
    {
      title: '1-misol. Unli va undosh harflarni hisoblash',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] soz = {'i', 'n', 'f', 'o', 'r', 'm', 'a', 't', 'i', 'k', 'a'};
        int unliSoni = 0, undoshSoni = 0;

        for (char harf : soz) {
            if (harf == 'a' || harf == 'e' || harf == 'i' ||
                harf == 'o' || harf == 'u') {
                unliSoni++;
            } else {
                undoshSoni++;
            }
        }

        System.out.println("Unlilar soni: " + unliSoni);
        System.out.println("Undoshlar soni: " + undoshSoni);
    }
}`,
      output: `Unlilar soni: 5
Undoshlar soni: 6`,
      lineByLine: [
        '5-qator: 11 ta harfdan iborat `soz` massivi yaratildi.',
        '8-qator: `for-each` sikli massivning har bir harfini navbat bilan `harf` o‘zgaruvchisiga oladi.',
        '9-11-qatorlar: Agar harf 5 ta unlidan biri bo‘lsa, `unliSoni` 1 ga oshadi.',
        '12-14-qatorlar: Aks holda `undoshSoni` 1 ga oshadi.',
      ],
    },
    {
      title: '2-misol. Raqam belgilar yig‘indisi (c - \'0\' triki)',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] m = {'5', '2', '8'};
        int yigindi = 0;

        for (char c2 : m) {
            yigindi += (c2 - '0');
        }

        System.out.println("Raqamlar yig'indisi: " + yigindi);
    }
}`,
      output: `Raqamlar yig'indisi: 15`,
      lineByLine: [
        '5-qator: Uchta raqam belgisidan iborat massiv.',
        '9-qator: `\'5\' - \'0\' = 5`, `\'2\' - \'0\' = 2`, `\'8\' - \'0\' = 8` bo‘lib, `yigindi` ga qo‘shiladi.',
        '12-qator: Natija `5 + 2 + 8 = 15` chiqadi.',
      ],
    },
    {
      title: '3-misol. char[] massivida palindromni tekshirish',
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        char[] m = {'k', 'i', 'y', 'i', 'k'};
        boolean palindrom = true;

        int chap = 0, ong = m.length - 1;
        while (chap < ong) {
            if (m[chap] != m[ong]) {
                palindrom = false;
                break;
            }
            chap++;
            ong--;
        }

        System.out.println(palindrom ? "Palindrom!" : "Palindrom emas");
    }
}`,
      output: `Palindrom!`,
      lineByLine: [
        '8-qator: Ikki chetdan ko‘rsatkichlar (`0` va `4`) qo‘yildi.',
        '9-qator: Ko‘rsatkichlar o‘rtada uchrashguncha sikl davom etadi.',
        '10-13-qatorlar: Agar mos juftlik teng bo‘lmasa, `palindrom = false` qilinib, sikl to‘xtatiladi.',
        '14-15-qatorlar: `chap` oldinga, `ong` orqaga siljiydi.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: '1. Raqam belgisini to‘g‘ridan-to‘g‘ri (int) ga o‘girish',
      wrongCode: `char c = '5';\nint son = (int) c; // XATO: son = 53 bo'lib qoladi!`,
      rightCode: `char c = '5';\nint son = c - '0'; // TO'G'RI: 53 - 48 = 5`,
      explanation: '`(int) \'5\'` bu \'5\' belgisining ASCII kodi (53) dir. Haqiqiy 5 sonini olish uchun albatta `\'0\'` ni ayirish kerak.',
    },
    {
      title: '2. Massivning oxirgi indeksini m.length deb olish',
      wrongCode: `int ong = m.length; // XATO: ArrayIndexOutOfBoundsException beradi!`,
      rightCode: `int ong = m.length - 1; // TO'G'RI: indekslash 0 dan boshlanadi`,
      explanation: 'Massiv uzunligi 5 bo‘lsa, oxirgi element 4-indeksda turadi.',
    },
  ],
  originalExtras: {
    terms: [
      { term: 'c - \'0\'', def: 'Raqam belgisini haqiqiy butun songa aylantirish usuli.' },
      { term: 'for-each sikli', def: 'Massivning barcha elementlarini indeksiz, navbat bilan aylanish sikli.' },
      { term: 'Palindrom', def: 'Chapdan ham, o‘ngdan ham bir xil o‘qiladigan so‘z.' },
    ],
    reviewQuestions: [
      'Belgi-raqamni haqiqiy songa aylantirishda qanday amaldan foydalaniladi?',
      'Katta harfni kichikka aylantirishda qanday arifmetik amal ishlatiladi?',
    ],
    homework: [
      'char[] massividagi so‘zning palindrom ekanligini aniqlovchi dastur tuzing.',
      'Foydalanuvchi kiritgan ikkita harfning ASCII kodlari orasidagi farqni hisoblovchi dastur tuzing.',
      'Uch xonali raqam belgilaridan iborat satr ("472") berilgan bo‘lsa, c - \'0\' triki bilan raqamlari yig‘indisini toping.',
    ],
  },
  tasks: [
    {
      id: 1,
      level: 'Boshlang‘ich',
      title: 'Katta harflarni kichikka aylantirish',
      description: "Bitta satr beriladi. Faqat ASCII `A`–`Z` harflarini arifmetika (`+ 32`) bilan kichik harfga aylantiring. Qolgan belgilarni o‘zgartirmang.",
      samples: [{ input: 'SaLoM', output: 'salom' }],
      hint: '`char[] m = sc.nextLine().toCharArray();` qilib oling. Agar `m[i] >= \'A\' && m[i] <= \'Z\'` bo‘lsa, `m[i] = (char)(m[i] + 32);`.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] m = sc.nextLine().toCharArray();
        for (int i = 0; i < m.length; i++) {
            if (m[i] >= 'A' && m[i] <= 'Z') {
                m[i] = (char) (m[i] + 32);
            }
        }
        System.out.println(m);
    }
}`,
      solutionExplanation: 'Katta lotin harflari 65..90 oralig‘ida. +32 qo‘shish ularni 97..122 oralig‘iga o‘tkazadi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char[] m = sc.nextLine().toCharArray();\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 15,
    },
    {
      id: 2,
      level: 'O‘rta',
      title: 'Belgi nechta marta uchrashgan?',
      description: "Birinchi qatorda 1–50 ta ASCII lotin harfidan iborat so‘z, ikkinchi qatorda bitta ASCII lotin harfi beriladi. Katta-kichik harf farqlanadi. Mos kelgan belgilar sonini chiqaring.",
      samples: [{ input: 'informatika\ni', output: '2' }],
      hint: '`char[]` bo‘ylab `for` sikli bilan yurib, `c == qidirilgan` bo‘lsa `soni++` qiling.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] soz = sc.nextLine().toCharArray();
        char q = sc.next().charAt(0);
        int soni = 0;
        for (char c : soz) {
            if (c == q) soni++;
        }
        System.out.println(soni);
    }
}`,
      solutionExplanation: '`for-each` sikli har bir belgini `q` bilan solishtiradi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 3,
      level: 'Amaliy',
      title: 'Raqam belgilar yig‘indisi',
      description: 'Kiritilgan satr ichidagi barcha raqamlarning yig‘indisini `c - \'0\'` usuli bilan toping (masalan, `"472"` → `13`, `"a5b3"` → `8`).',
      samples: [
        { input: '472', output: '13' },
        { input: 'a5b3c', output: '8' },
      ],
      hint: '`if (Character.isDigit(c)) yigindi += (c - \'0\');`',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] m = sc.nextLine().toCharArray();
        int sum = 0;
        for (char c : m) {
            if (c >= '0' && c <= '9') {
                sum += (c - '0');
            }
        }
        System.out.println(sum);
    }
}`,
      solutionExplanation: 'Faqat \'0\'..\'9\' oralig‘idagi belgilar songa aylantirilib yig‘indiga qo‘shiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 4,
      level: 'Mantiqiy',
      title: 'Ikkita harf orasidagi ASCII farqi',
      description: "Bo‘sh joy bilan ajratilgan ikkita ASCII lotin harfi beriladi. Kodlar ayirmasining modulini chiqaring. Bir xil harflarda javob 0.",
      samples: [
        {
          input: "a d",
          output: "3"
        },
        {
          input: "A A",
          output: "0"
        }
      ],
      hint: '`Math.abs(c1 - c2)` ishlating.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c1 = sc.next().charAt(0);
        char c2 = sc.next().charAt(0);
        System.out.println(Math.abs(c1 - c2));
    }
}`,
      solutionExplanation: '`c1 - c2` ikkita belgi kodlarining ayirmasini beradi, `Math.abs` esa musbat qiladi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 20,
    },
    {
      id: 5,
      level: 'Olimpiada/Bonus',
      title: "Parol uchun to‘rtta shartni tekshirish",
      description: "Bitta ASCII satr beriladi. Kamida 8 ta belgi, bitta katta harf, bitta kichik harf va bitta raqam bo‘lsa `Kuchli`, aks holda `Kuchsiz` chiqaring. Bu mashq faqat to‘rtta shartni tekshiradi; u haqiqiy hisob uchun parol xavfsizligini baholamaydi.",
      samples: [
        { input: 'Salom2025', output: 'Kuchli' },
        { input: 'salom123', output: 'Kuchsiz' },
      ],
      hint: '3 ta boolean flag oching: `kattaBor`, `kichikBor`, `raqamBor` va uzunlik `>= 8` ekanligini tekshiring.',
      solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] p = sc.nextLine().toCharArray();
        boolean katta = false, kichik = false, raqam = false;
        for (char c : p) {
            if (Character.isUpperCase(c)) katta = true;
            else if (Character.isLowerCase(c)) kichik = true;
            else if (Character.isDigit(c)) raqam = true;
        }
        if (p.length >= 8 && katta && kichik && raqam) {
            System.out.println("Kuchli");
        } else {
            System.out.println("Kuchsiz");
        }
    }
}`,
      solutionExplanation: 'Massivni bir marta aylanib barcha shartlarni tekshiramiz — bu O(n) tezlikda ishlaydi.',
      starterCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Kodingizni yozing\n    }\n}`,
      maxScore: 25,
    },
  ],
  quiz: [
    {
      question: '`\'7\' - \'0\'` ifodasining natijasi nechaga teng?',
      options: ['48', '55', '7', '0'],
      correctIndex: 2,
      explanation: '55 - 48 = 7.',
    },
    {
      question: '`char[] m = {\'5\', \'2\', \'8\'};` elementlarining `c - \'0\'` yig‘indisi nechaga teng?',
      options: ['528', '15', '159', 'Xato'],
      correctIndex: 1,
      explanation: '5 + 2 + 8 = 15.',
    },
    {
      question: 'Katta harfni kichikka aylantirish uchun ASCII kodiga necha qo‘shiladi?',
      options: ['16', '26', '32', '64'],
      correctIndex: 2,
      explanation: 'Katta harflardan kichik harflarga o‘tish uchun +32 qo‘shiladi.',
    },
    {
      question: 'Quyidagilardan qaysi biri palindrom so‘z?',
      options: ['kitob', 'maktab', 'kiyik', 'daftar'],
      correctIndex: 2,
      explanation: '"kiyik" so‘zi chapdan ham, o‘ngdan ham bir xil o‘qiladi.',
    },
    {
      question: '5 ta elementli `char[]` massivning oxirgi elementi indeksi nechaga teng?',
      options: ['5', '4', '1', '0'],
      correctIndex: 1,
      explanation: 'Indekslash 0 dan boshlangani uchun oxirgi indeks m.length - 1 = 4.',
    },
  ],
};

export default lesson2;
