const lesson2 = {
  id: 2,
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
          text: 'ASCII jadvalida `\'0\'`-`\'9\'` raqamlari <b>ketma-ket</b> kodlarga ega (`\'0\'=48`, `\'1\'=49`, ..., `\'5\'=53`, ..., `\'9\'=57`). Shu sababli har qanday raqam belgisidan `\'0\'` ning kodini ayirsak, aynan shu raqamning o‘zini olamiz: `\'5\' - \'0\' = 53 - 48 = 5`.',
        },
      ],
    },
    {
      sn: '§3',
      title: 'Palindrom va ikki ko‘rsatkich (Two Pointers) usuli',
      blocks: [
        {
          type: 'p',
          text: '"alla", "kiyik", "aziza" kabi so‘zlar chapdan ham, o‘ngdan ham bir xil o‘qiladi — bular <b>palindrom</b> deyiladi. `char[]` massivida buni tekshirishning eng tez usuli: chapdan `i = 0` va o‘ngdan `j = m.length - 1` ko‘rsatkichlarini bir-biriga qarab yurgizib, `m[i] != m[j]` bo‘lsa darhol `false` deyishdir.',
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
      description: 'Kiritilgan satrning barcha katta harflarini arifmetika (`+ 32`) yordamida kichik harfga aylantirib chiqaring (tayyor `toLowerCase()` ishlatmasdan!).',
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
      description: '1-qatorda so‘z, 2-qatorda bitta harf beriladi. So‘zda o‘sha harf nechta marta uchrashganini sanang.',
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
      description: 'Foydalanuvchi ikkita harf kiritadi. Ularning ASCII kodlari orasidagi musbat farqni (modulini) chiqaring.',
      samples: [{ input: 'a d', output: '3' }],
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
      title: 'Parol kuchliligini tekshirish',
      description: 'Kiritilgan parol (char[]) kamida 8 ta belgidan iborat, kamida 1 ta katta harf, 1 ta kichik harf va 1 ta raqam saqlasa `"Kuchli"`, aks holda `"Kuchsiz"` chiqaring.',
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
